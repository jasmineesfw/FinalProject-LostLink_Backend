import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ClaimsService } from './claims.service';
import { CreateClaimDto } from './dto/create-claim.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('claims')
export class ClaimsController {
  constructor(
    private readonly claimsService: ClaimsService,
  ) {}

  // CREATE
  @Post()
  @ApiOperation({ summary: 'Mengajukan klaim baru' })
  @Roles(UserRole.STUDENT)
  create(
    @Body() createClaimDto: CreateClaimDto,
    @Req() req: any,
  ) {
    return this.claimsService.create(
      createClaimDto,
      req.user.id,
    );
  }

  // READ ALL
  @Get()
  @ApiOperation({ summary: 'Melihat semua klaim' })
  findAll(@Req() req: any) {
    return this.claimsService.findAll(
      req.user.id,
      req.user.role,
    );
  }

  // READ ONE
  @Get(':id')
  @ApiOperation({ summary: 'Melihat klaim berdasarkan ID' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
  ) {
    return this.claimsService.findOne(
      id,
      req.user.id,
      req.user.role,
    );
  }

  // APPROVE
  @Patch(':id/approve')
  @ApiOperation({ summary: '(STAFF/ADMIN) Menyetujui klaim berdasarkan ID' })
  @Roles(UserRole.STAFF, UserRole.ADMIN)
  approve(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.claimsService.approve(id);
  }

  // REJECT
  @Patch(':id/reject')
  @ApiOperation({ summary: '(STAFF/ADMIN) Menolak klaim berdasarkan ID' })
  @Roles(UserRole.STAFF, UserRole.ADMIN)
  reject(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.claimsService.reject(id);
  }

  // RETURN ITEM
  @Patch(':id/return')
  @ApiOperation({ summary: '(STAFF/ADMIN) Mengembalikan klaim berdasarkan ID' })
  @Roles(UserRole.STAFF, UserRole.ADMIN)
  returnItem(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.claimsService.returnItem(id);
  }
}
