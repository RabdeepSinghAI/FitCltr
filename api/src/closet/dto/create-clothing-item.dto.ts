import { IsArray, IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
import { ClothingCategory } from '@prisma/client';

export class CreateClothingItemDto {
  @IsEnum(ClothingCategory)
  category: ClothingCategory;

  @IsOptional()
  @IsString()
  color?: string;

  @IsOptional()
  @IsString()
  occasion?: string;

  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  isGymItem?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Transform(({ value }) => (typeof value === 'string' ? JSON.parse(value) : value))
  performanceTags?: string[];
}
