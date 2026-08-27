import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';
import { S3Service } from './s3.service.js';
import { VisionService } from './vision.service.js';
import { CreateClothingItemDto } from './dto/create-clothing-item.dto.js';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto.js';
import { ListClothingItemsDto } from './dto/list-clothing-items.dto.js';

const GYM_PERFORMANCE_KEYWORDS = ['compression', 'breathable', 'moisture-wicking'];

@Injectable()
export class ClosetService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly s3Service: S3Service,
    private readonly visionService: VisionService,
  ) {}

  async create(userId: string, dto: CreateClothingItemDto, file: Express.Multer.File) {
    const [imageUrl, autoTag] = await Promise.all([
      this.s3Service.uploadClothingImage(userId, file.buffer, file.mimetype),
      this.visionService.autoTag(file.buffer),
    ]);

    return this.prisma.clothingItem.create({
      data: {
        userId,
        imageUrl,
        category: dto.category,
        color: dto.color ?? autoTag.suggestedColor ?? undefined,
        occasion: dto.occasion,
        isGymItem: dto.isGymItem ?? false,
        performanceTags: dto.performanceTags?.filter((tag) => GYM_PERFORMANCE_KEYWORDS.includes(tag)) ?? [],
        aiLabels: autoTag.labels,
      },
    });
  }

  findAll(userId: string, filters: ListClothingItemsDto) {
    return this.prisma.clothingItem.findMany({
      where: {
        userId,
        category: filters.category,
        ...(filters.gymOnly ? { isGymItem: true } : {}),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(userId: string, id: string) {
    const item = await this.prisma.clothingItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Clothing item not found');
    if (item.userId !== userId) throw new ForbiddenException();
    return item;
  }

  async update(userId: string, id: string, dto: UpdateClothingItemDto) {
    await this.findOne(userId, id);
    return this.prisma.clothingItem.update({ where: { id }, data: dto });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    await this.prisma.clothingItem.delete({ where: { id } });
  }
}
