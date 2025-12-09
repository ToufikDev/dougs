import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateMovementInput {
  @Field(() => Int)
  company_id: number;

  @Field(() => String)
  label: string;

  @Field(() => Int)
  amount: number;

  @Field(() => Date)
  date: Date;
}
