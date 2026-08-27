import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';
import { CreateOutfitDto } from './dto/create-outfit.dto.js';
import { UpdateOutfitDto } from './dto/update-outfit.dto.js';
import { ListOutfitsDto } from './dto/list-outfits.dto.js';

const outfitInclude = { items: { include: { clothingItem: true } } } as const;

@Injectable()
export class OutfitsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateOutfitDto) {
    await this.assertItemsOwnedByUser(userId, dto.clothingItemIds);

    return this.prisma.outfit.create({
      data: {
        userId,
        name: dto.name,
        occasion: dto.occasion,
        rating: dto.rating,
        items: {
          create: dto.clothingItemIds.map((clothingItemId) => ({ clothingItemId })),
        },
      },
      include: outfitInclude,
    });
  }

  async findAll(userId: string, filters: ListOutfitsDto) {
    const outfits = await this.prisma.outfit.findMany({
      where: { userId },
      include: outfitInclude,
      orderBy: { createdAt: 'desc' },
    });

    if (!filters.gymOnly) return outfits;
    return outfits.filter((outfit) => outfit.items.every((item) => item.clothingItem.isGymItem));
  }

  async findOne(userId: string, id: string) {
    const outfit = await this.prisma.outfit.findUnique({ where: { id }, include: outfitInclude });
    if (!outfit) throw new NotFoundException('Outfit not found');
    if (outfit.userId !== userId) throw new ForbiddenException();
    return outfit;
  }

  async update(userId: string, id: string, dto: UpdateOutfitDto) {
    await this.findOne(userId, id);

    if (dto.clothingItemIds) {
      await this.assertItemsOwnedByUser(userId, dto.clothingItemIds);
      await this.prisma.outfitItem.deleteMany({ where: { outfitId: id } });
    }

    return this.prisma.outfit.update({
      where: { id },
      data: {
        name: dto.name,
        occasion: dto.occasion,
        rating: dto.rating,
        ...(dto.clothingItemIds
          ? { items: { create: dto.clothingItemIds.map((clothingItemId) => ({ clothingItemId })) } }
          : {}),
      },
      include: outfitInclude,
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    await this.prisma.outfit.delete({ where: { id } });
  }

  private async assertItemsOwnedByUser(userId: string, clothingItemIds: string[]) {
    const count = await this.prisma.clothingItem.count({
      where: { id: { in: clothingItemIds }, userId },
    });
    if (count !== clothingItemIds.length) {
      throw new BadRequestException('One or more clothing items were not found in your closet');
    }
  }
}
