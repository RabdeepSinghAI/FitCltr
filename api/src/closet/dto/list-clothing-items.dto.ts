import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { ClothingCategory } from '@prisma/client';

export class ListClothingItemsDto {
  @IsOptional()
  @IsEnum(ClothingCategory)
  category?: ClothingCategory;

  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  gymOnly?: boolean;
}
