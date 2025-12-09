import { Module } from '@nestjs/common';
import { BalancePointService } from './balance-point.service';
import { BalancePointResolver } from './balance-point.resolver';
import { PrismaService } from '~modules/prisma/prisma.service';

@Module({
  providers: [BalancePointResolver, BalancePointService, PrismaService],
})
export class BalancePointModule {}
