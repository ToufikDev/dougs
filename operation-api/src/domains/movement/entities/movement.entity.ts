import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { BalancePoint } from '~domains/balance-point/entities/balance-point.entity';

@ObjectType()
export class Movement {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  id: number;

  @Field(() => Date, { description: 'Example field (placeholder)' })
  date: Date;

  @Field(() => String, { description: 'Example field (placeholder)' })
  label: string;

  @Field(() => Float, { description: 'Example field (placeholder)' })
  amount: number;

  @Field(() => String, { description: 'Example field (placeholder)' })
  provider_name: string;

  @Field(() => String, { description: 'Example field (placeholder)' })
  provider_id: string;

  @Field(() => BalancePoint, { nullable: true })
  balance_point?: BalancePoint;
}
