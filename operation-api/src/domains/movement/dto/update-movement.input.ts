import { CreateMovementInput } from './create-movement.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateMovementInput extends PartialType(CreateMovementInput) {
  @Field(() => Int)
  movement_id: number;

  @Field(() => String)
  label: string;

  @Field(() => Int)
  amount: number;

  @Field(() => Date)
  date: Date;
}
