import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsInt,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { ReportType, ReportStatus } from '../entities/report.entity';

export class CreateReportDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  location: string;

  @IsEnum(ReportType)
  type: ReportType;

  @IsInt()
  categoryId: number;
}
