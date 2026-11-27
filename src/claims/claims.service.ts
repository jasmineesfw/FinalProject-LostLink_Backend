import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Claim, ClaimStatus } from './entities/claim.entity';
import { Report, ReportStatus } from '../reports/entities/report.entity';
import { User } from '../users/entities/user.entity';
import { UserRole } from '../users/entities/user.entity';
import { CreateClaimDto } from './dto/create-claim.dto';

@Injectable()
export class ClaimsService {
  constructor(
    @InjectRepository(Claim)
    private claimRepository: Repository<Claim>,

    @InjectRepository(Report)
    private reportRepository: Repository<Report>,

    private dataSource: DataSource,
  ) {}

  // CREATE CLAIM
  async create(createClaimDto: CreateClaimDto, userId: number) {
    const user = await this.claimRepository.manager
      .getRepository(User)
      .findOne({
        where: { id: userId },
      });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const report = await this.reportRepository.findOne({
      where: { id: createClaimDto.reportId },
      relations: {
        user: true,
      },
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    if (report.status !== ReportStatus.OPEN) {
      throw new BadRequestException(
        'This report is no longer available for claiming',
      );
    }

    if (report.user.id === userId) {
      throw new BadRequestException('You cannot claim your own report');
    }

    const existingClaim = await this.claimRepository.findOne({
      where: {
        user: { id: userId },
        report: { id: report.id },
        status: ClaimStatus.PENDING,
      },
    });

    if (existingClaim) {
      throw new ConflictException(
        'You already have a pending claim for this report',
      );
    }

    const claim = this.claimRepository.create({
      description: createClaimDto.description,
      status: ClaimStatus.PENDING,
      user,
      report,
    });

    return this.claimRepository.save(claim);
  }

  // READ ALL CLAIMS
  async findAll(userId: number, role: UserRole) {
    if (role === UserRole.STUDENT) {
      return this.claimRepository.find({
        where: {
          user: { id: userId },
        },
        relations: {
          user: true,
          report: true,
        },
        order: {
          created_at: 'DESC',
        },
      });
    }

    return this.claimRepository.find({
      relations: {
        user: true,
        report: true,
      },
      order: {
        created_at: 'DESC',
      },
    });
  }

  // READ ONE CLAIM
  async findOne(id: number, userId: number, role: UserRole) {
    const claim = await this.claimRepository.findOne({
      where: { id },
      relations: {
        user: true,
        report: true,
      },
    });

    if (!claim) {
      throw new NotFoundException('Claim not found');
    }

    if (role === UserRole.STUDENT && claim.user.id !== userId) {
      throw new ForbiddenException('You cannot access this claim');
    }

    return claim;
  }

  // APPROVE CLAIM
  async approve(id: number) {
    return this.dataSource.transaction(async (manager) => {
      const claimRepo = manager.getRepository(Claim);
      const reportRepo = manager.getRepository(Report);

      // Lock hanya tabel claims
      const claim = await claimRepo
        .createQueryBuilder('claim')
        .leftJoinAndSelect('claim.report', 'report')
        .where('claim.id = :id', { id })
        .setLock('pessimistic_write', undefined, ['claim'])
        .getOne();

      if (!claim) {
        throw new NotFoundException('Claim not found');
      }

      if (claim.status !== ClaimStatus.PENDING) {
        throw new BadRequestException('Only pending claims can be approved');
      }

      // Lock tabel reports secara terpisah
      const report = await reportRepo.findOne({
        where: { id: claim.report.id },
        lock: {
          mode: 'pessimistic_write',
        },
      });

      if (!report) {
        throw new NotFoundException('Report not found');
      }

      if (report.status !== ReportStatus.OPEN) {
        throw new ConflictException('This report is no longer available');
      }

      claim.status = ClaimStatus.APPROVED;
      report.status = ReportStatus.CLAIMED;

      await claimRepo.save(claim);
      await reportRepo.save(report);

      return {
        message: 'Claim approved successfully',
        data: {
          ...claim,
          report,
        },
      };
    });
  }

  // REJECT CLAIM
  async reject(id: number) {
    const claim = await this.claimRepository.findOne({
      where: { id },
    });

    if (!claim) {
      throw new NotFoundException('Claim not found');
    }

    if (claim.status !== ClaimStatus.PENDING) {
      throw new BadRequestException('Only pending claims can be rejected');
    }

    claim.status = ClaimStatus.REJECTED;

    return this.claimRepository.save(claim);
  }

  // RETURN ITEM
  async returnItem(id: number) {
    return this.dataSource.transaction(async (manager) => {
      const claimRepo = manager.getRepository(Claim);
      const reportRepo = manager.getRepository(Report);

      // Lock hanya tabel claims
      const claim = await claimRepo
        .createQueryBuilder('claim')
        .leftJoinAndSelect('claim.report', 'report')
        .where('claim.id = :id', { id })
        .setLock('pessimistic_write', undefined, ['claim'])
        .getOne();

      if (!claim) {
        throw new NotFoundException('Claim not found');
      }

      if (claim.status !== ClaimStatus.APPROVED) {
        throw new BadRequestException('Only approved claims can be returned');
      }

      // Lock tabel reports secara terpisah
      const report = await reportRepo.findOne({
        where: { id: claim.report.id },
        lock: {
          mode: 'pessimistic_write',
        },
      });

      if (!report) {
        throw new NotFoundException('Report not found');
      }

      if (report.status !== ReportStatus.CLAIMED) {
        throw new BadRequestException('Report is not in claimed status');
      }

      report.status = ReportStatus.RETURNED;

      await reportRepo.save(report);

      return {
        message: 'Item returned successfully',
        data: {
          ...claim,
          report,
        },
      };
    });
  }
}
