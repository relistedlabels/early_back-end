import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import { PaginationQuery } from 'src/utils/paginate-query';

export class CreateProductDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  subText?: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsString()
  condition: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  composition?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  measurement?: string;

  @ApiProperty()
  @IsNumber()
  originalValue: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  color?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  warning?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  careInstruction?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  careSteps?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  stylingTip?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  size?: string;

  @ApiPropertyOptional()
  @IsArray()
  @IsOptional()
  attachments?: string[];

  @ApiProperty()
  @IsString()
  categoryId: string;

  @ApiProperty()
  @IsString()
  brandId: string;
}
export class ListProductQuery extends PaginationQuery {}

export class UpdateProductStatusDto {
  @ApiProperty()
  isActive: boolean;
}

export class CreateFavouriteDto {
  @ApiProperty()
  @IsString()
  productId: string;
}
