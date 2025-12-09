import { Injectable } from '@nestjs/common';
import { CreateMovementInput } from './dto/create-movement.input';
import { UpdateMovementInput } from './dto/update-movement.input';
import { PrismaService } from '~modules/prisma/prisma.service';
import { ValidationService } from '~domains/validation/validation.service';
import { Movement } from './entities/movement.entity';

@Injectable()
export class MovementService {
  constructor(
    private prisma: PrismaService,
    private validationService: ValidationService,
  ) { }


  async create({ label, amount, date, company_id }: CreateMovementInput) {
    const company = await this.prisma.company.findFirst({ where: { id: company_id } });
    const lastMovement = await this.prisma.movement.findFirst({ where: { provider_name: "Dougs" }, orderBy: { provider_id: "desc" } });
    const provider_id = lastMovement ? (+lastMovement.provider_id + 1).toString() : "1";
    await this.prisma.movement.create({ data: { label, amount, date, provider_id, provider_name: "Dougs", company_id } });
    await this.validationService.validate(company!);
    return { status: "OK" };
  }

  async update({ movement_id, company_id, label, amount, date }: UpdateMovementInput) {
    await this.prisma.movement.update({ where: { id: movement_id }, data: { company_id, label, amount, date } });
    const company = await this.prisma.company.findFirst({ where: { movements: { some: { id: movement_id } } } });
    await this.validationService.validate(company!);
    return { status: "OK" };
  }

  async findAll(company_id: number) {
    const balances = await this.prisma.balancePoint.findMany({
      where: { company_id }, orderBy: { date: 'asc' }
    });

    const movements = await this.prisma.movement.findMany({
      where: { company_id }, orderBy: { date: 'asc' }
    });

    let data: Movement[] = [];

    for (const [index, balance] of balances.entries()) {
      const balanceDate = new Date(balance.date);
      const prevBalance = balances[index - 1];

      const movementList = movements.filter(movement => {
        const movementDate = new Date(movement.date);
        if (prevBalance) return movementDate <= balanceDate && movementDate >= new Date(prevBalance.date);
        else return movementDate <= balanceDate;
      });
      if (!movementList.length) continue;
      movementList[movementList.length - 1]['balance_point'] = balance;
      data = [...data, ...movementList];
    }

    const lastMovements = movements.filter(movement => {
      const movementDate = new Date(movement.date);
      const balanceDate = new Date(balances[balances.length - 1].date);
      return movementDate < balanceDate;
    });

    return [...data];
  }


  findOne(id: number) {
    return `This action returns a #${id} movement`;
  }

  async delete(id: number) {
    const company = await this.prisma.company.findFirst({ where: { movements: { some: { id } } } });
    await this.prisma.movement.delete({ where: { id } });
    await this.validationService.validate(company!);
    return { status: "OK" }
  }

  findNextClosestDate(balances: any[], targetDate: Date) {
    return balances
      .filter(balance => new Date(balance.date) > targetDate)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 1)[0] || null;
  }
}
