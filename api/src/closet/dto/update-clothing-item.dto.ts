import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateClothingItemDto } from './create-clothing-item.dto.js';

export class UpdateClothingItemDto extends PartialType(
  OmitType(CreateClothingItemDto, [] as const),
) {}
