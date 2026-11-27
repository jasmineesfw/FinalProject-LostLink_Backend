import {
  IsString,
  IsNotEmpty,
  IsInt,
  MaxLength,
} from 'class-validator';

export class CreateClaimDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description: string;

  @IsInt()
  reportId: number;
}
