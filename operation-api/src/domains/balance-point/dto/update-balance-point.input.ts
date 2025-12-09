import { CreateBalancePointInput } from './create-balance-point.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateBalancePointInput extends PartialType(CreateBalancePointInput) {
  @Field(() => Int)
  id: number;
}
