import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  Req,
} from '@nestjs/common';
import { ReportsService } from './reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../users/entities/user.entity';

@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportsController {
  constructor(
    private readonly reportsService: ReportsService,
  ) {}

  // CREATE
  @Post()
  @ApiOperation({ summary: 'Membuat laporan baru' })
  @UseGuards(RolesGuard)
  @Roles(UserRole.STUDENT)
  create(
    @Body() createReportDto: CreateReportDto,
    @Req() req: any,
  ) {
    return this.reportsService.create(
      createReportDto,
      req.user.id,
    );
  }


  // READ ALL
  @Get()
  @ApiOperation({ summary: 'Melihat semua laporan' })
  findAll() {
    return this.reportsService.findAll();
  }

  // READ ONE
  @Get(':id')
  @ApiOperation({ summary: 'Melihat laporan berdasarkan ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.reportsService.findOne(id);
  }

  // UPDATE
  @Patch(':id')
  @ApiOperation({ summary: 'Mengedit laporan berdasarkan ID' })
  @UseGuards(RolesGuard)
  @Roles(UserRole.STUDENT)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateReportDto: UpdateReportDto,
    @Req() req: any,
  ) {
    return this.reportsService.update(
      id,
      updateReportDto,
      req.user.id,
    );
  }

  // DELETE
  @Delete(':id')
  @ApiOperation({ summary: 'Menghapus laporan berdasarkan ID' })
  @UseGuards(RolesGuard)
  @Roles(UserRole.STUDENT)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
  ) {
    return this.reportsService.remove(
      id,
      req.user.id,
    );
  }

  // STAFF / ADMIN UPDATE
  @Patch('manage/:id')
  @ApiOperation({ summary: '(STAFF/ADMIN) Mengubah laporan berdasarkan ID' })
  @UseGuards(RolesGuard)
  @Roles(UserRole.STAFF, UserRole.ADMIN)
  updateByStaff(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateReportDto: UpdateReportDto,
  ) {
    return this.reportsService.updateByStaff(
      id,
      updateReportDto,
    );
  }

  // STAFF / ADMIN DELETE
  @Delete('manage/:id')
  @ApiOperation({ summary: '(STAFF/ADMIN) Menghapus laporan berdasarkan ID' })
  @UseGuards(RolesGuard)
  @Roles(UserRole.STAFF, UserRole.ADMIN)
  removeByStaff(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.reportsService.removeByStaff(id);
  }
}
