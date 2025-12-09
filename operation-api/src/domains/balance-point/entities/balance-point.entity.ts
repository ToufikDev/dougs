import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Company } from '~domains/company/entities/company.entity';

@ObjectType()
export class BalancePoint {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  id: number;

  @Field(() => Date, { description: 'Example field (placeholder)' })
  date: Date;

  @Field(() => Float, { description: 'Example field (placeholder)' })
  balance: number;

  @Field(() => [BalancePointStatus], { description: 'Example field (placeholder)' })
  status: BalancePointStatus[];

  @Field(() => String, { description: 'Example field (placeholder)' })
  company: Company;
}


@ObjectType()
export class BalancePointStatus {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  id: number;

  @Field(() => String, { description: 'Example field (placeholder)' })
  code: string;

  @Field(() => String, { description: 'Example field (placeholder)' })
  message: string;
}
