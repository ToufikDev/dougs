import { ObjectType, Field, Int } from '@nestjs/graphql';
import { BalancePoint } from '~domains/balance-point/entities/balance-point.entity';
import { Company as CompanyDB } from '~modules/prisma/generated/prisma/client';

@ObjectType()
export class Company {
  @Field(() => Int)
  id: CompanyDB[`id`];

  @Field(() => String)
  name: CompanyDB[`name`];

  @Field(() => [BalancePoint], { defaultValue: [] })
  balance_points: BalancePoint[];
}
