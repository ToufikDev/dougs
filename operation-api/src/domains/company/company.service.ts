import { Injectable } from '@nestjs/common';
import { CreateCompanyInput } from './dto/create-company.input';
import { UpdateCompanyInput } from './dto/update-company.input';
import { PrismaService } from '~modules/prisma/prisma.service';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) { }

  create(createCompanyInput: CreateCompanyInput) {
    return 'This action adds a new company';
  }

  findAll() {
    return this.prisma.company.findMany();
  }

  findOne(id: number) {
    return this.prisma.company.findFirst({ where: { id } });
  }

  update(id: number, updateCompanyInput: UpdateCompanyInput) {
    return `This action updates a #${id} company`;
  }

  remove(id: number) {
    return `This action removes a #${id} company`;
  }

  findBalancePoints(company_id: number) {
    return this.prisma.balancePoint.findMany({
      where: { company_id },
      orderBy: {date: 'asc'}
    });
  }
}
