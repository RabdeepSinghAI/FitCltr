import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './common/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ClosetModule } from './closet/closet.module.js';
import { OutfitsModule } from './outfits/outfits.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    ClosetModule,
    OutfitsModule,
  ],
})
export class AppModule {}
