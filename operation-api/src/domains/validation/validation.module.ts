import { Module } from '@nestjs/common';
import { MovementService } from '~domains/movement/movement.service';
import { ValidationService } from '~domains/validation/validation.service';
import { ValidationResolver } from './validation.resolver';
import { PrismaService } from '~modules/prisma/prisma.service';

@Module({
  providers: [ValidationService, ValidationResolver, MovementService, PrismaService],
})
export class ValidationModule {}
