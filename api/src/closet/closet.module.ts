import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { ClosetController } from './closet.controller.js';
import { ClosetService } from './closet.service.js';
import { S3Service } from './s3.service.js';
import { VisionService } from './vision.service.js';

@Module({
  imports: [AuthModule],
  controllers: [ClosetController],
  providers: [ClosetService, S3Service, VisionService],
})
export class ClosetModule {}
