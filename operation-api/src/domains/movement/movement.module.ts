import { Module } from '@nestjs/common';
import { MovementService } from './movement.service';
import { MovementResolver } from './movement.resolver';
import { PrismaService } from '~modules/prisma/prisma.service';
import { ValidationService } from '~domains/validation/validation.service';

@Module({
  providers: [MovementResolver, MovementService, PrismaService, ValidationService],
})
export class MovementModule {}
