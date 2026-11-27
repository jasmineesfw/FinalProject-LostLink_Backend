import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report, ReportStatus } from './entities/report.entity';
import { User } from '../users/entities/user.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private reportRepository: Repository<Report>,

    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  // CREATE
  async create(createReportDto: CreateReportDto, userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const category = await this.categoryRepository.findOne({
      where: { id: createReportDto.categoryId },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    const report = this.reportRepository.create({
      name: createReportDto.name,
      description: createReportDto.description,
      location: createReportDto.location,
      type: createReportDto.type,
      status: ReportStatus.OPEN,
      user,
      category,
    });

    return this.reportRepository.save(report);
  }

  // READ ALL
  async findAll() {
    return this.reportRepository.find({
      relations: {
        user: true,
        category: true,
      },
      order: {
        created_at: 'DESC',
      },
    });
  }

  // READ ONE
  async findOne(id: number) {
    const report = await this.reportRepository.findOne({
      where: { id },
      relations: {
        user: true,
        category: true,
      },
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    return report;
  }

  // UPDATE
  async update(id: number, updateReportDto: UpdateReportDto, userId: number) {
    const report = await this.findOne(id);

    // Check report owner
    if (report.user.id !== userId) {
      throw new ForbiddenException('You are not allowed to update this report');
    }

    // Only open reports can be updated
    if (report.status !== ReportStatus.OPEN) {
      throw new ForbiddenException('Only open reports can be updated');
    }

    // Update category if provided
    if (updateReportDto.categoryId !== undefined) {
      const category = await this.categoryRepository.findOne({
        where: { id: updateReportDto.categoryId },
      });

      if (!category) {
        throw new NotFoundException('Category not found');
      }

      report.category = category;
    }

    const { categoryId, ...data } = updateReportDto;

    Object.assign(report, data);

    return this.reportRepository.save(report);
  }

  // DELETE
  async remove(id: number, userId: number) {
    const report = await this.findOne(id);

    // Check report owner
    if (report.user.id !== userId) {
      throw new ForbiddenException('You are not allowed to delete this report');
    }

    if (report.status !== ReportStatus.OPEN) {
      throw new ForbiddenException('Only open reports can be deleted');
    }

    await this.reportRepository.remove(report);

    return {
      message: 'Report deleted successfully',
    };
  }

  // STAFF / ADMIN UPDATE
  async updateByStaff(id: number, updateReportDto: UpdateReportDto) {
    const report = await this.findOne(id);

    if (updateReportDto.categoryId !== undefined) {
      const category = await this.categoryRepository.findOne({
        where: { id: updateReportDto.categoryId },
      });

      if (!category) {
        throw new NotFoundException('Category not found');
      }

      report.category = category;
    }

    const { categoryId, ...data } = updateReportDto;

    Object.assign(report, data);

    return this.reportRepository.save(report);
  }

  // STAFF / ADMIN DELETE
  async removeByStaff(id: number) {
    const report = await this.findOne(id);

    if (report.status !== ReportStatus.OPEN) {
      throw new ForbiddenException('Only open reports can be deleted');
    }

    await this.reportRepository.remove(report);

    return {
      message: 'Report deleted successfully',
    };
  }
}
