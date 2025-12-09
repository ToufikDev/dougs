import { Injectable } from '@nestjs/common';
import { CreateBalancePointInput } from './dto/create-balance-point.input';
import { UpdateBalancePointInput } from './dto/update-balance-point.input';
import { PrismaService } from '~modules/prisma/prisma.service';

@Injectable()
export class BalancePointService {
  constructor(private prisma: PrismaService) { }

  create(createBalancePointInput: CreateBalancePointInput) {
    return 'This action adds a new balancePoint';
  }

  findAll() {
    return this.prisma.balancePoint.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} balancePoint`;
  }

  update(id: number, updateBalancePointInput: UpdateBalancePointInput) {
    return `This action updates a #${id} balancePoint`;
  }

  remove(id: number) {
    return `This action removes a #${id} balancePoint`;
  }

  status(balance_point_id: number) {
    return this.prisma.balanceStatus.findMany({ where: { balance_point_id } });
  }
}
