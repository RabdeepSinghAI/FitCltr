import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/current-user.decorator.js';
import { ClosetService } from './closet.service.js';
import { CreateClothingItemDto } from './dto/create-clothing-item.dto.js';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto.js';
import { ListClothingItemsDto } from './dto/list-clothing-items.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('closet')
export class ClosetController {
  constructor(private readonly closetService: ClosetService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image'))
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateClothingItemDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.closetService.create(user.userId, dto, file);
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser, @Query() filters: ListClothingItemsDto) {
    return this.closetService.findAll(user.userId, filters);
  }

  @Get(':id')
  findOne(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.closetService.findOne(user.userId, id);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() dto: UpdateClothingItemDto,
  ) {
    return this.closetService.update(user.userId, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.closetService.remove(user.userId, id);
  }
}
