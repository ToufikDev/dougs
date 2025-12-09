import { Module } from '@nestjs/common';
import { CompanyModule } from './company/company.module';
import { BalancePointModule } from './balance-point/balance-point.module';
import { MovementModule } from './movement/movement.module';
import { ValidationModule } from './validation/validation.module';


@Module({
  imports: [
    CompanyModule,
    BalancePointModule,
    MovementModule,
    ValidationModule
  ]
})
export class DomainModule {}
