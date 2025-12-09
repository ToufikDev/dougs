import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateBalancePointInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
