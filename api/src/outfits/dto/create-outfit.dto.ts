import { ArrayMinSize, IsArray, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateOutfitDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  occasion?: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  clothingItemIds: string[];

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number;
}
