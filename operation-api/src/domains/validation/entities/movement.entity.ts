import { InputType, Field, Int, ObjectType } from "@nestjs/graphql";

export enum ValidationReasonCode {
  VALID = 'VALID',
  PENDING = 'PENDING',
  DUPLICATE_MOVEMENTS = 'DUPLICATE_MOVEMENTS',
  BALANCE_MISMATCH = 'BALANCE_MISMATCH',
  INCONSISTENT_DATES = 'INCONSISTENT_DATES',
  MISSING_MOVEMENTS = 'MISSING_MOVEMENTS'
}

@ObjectType()
export class Anomaly {
  @Field(() => String)
  code: ValidationReasonCode;

  @Field(() => String)
  message: string;

  @Field(() => Int)
  balance_id: number;
}

@ObjectType()
export class ValidationResult {
  @Field(() => String)
  status: string;
}

@InputType()
export class MovementInput {
  @Field(() => Int)
  id: number;

  @Field(() => Date)
  date: Date;

  @Field(() => String)
  label: string;

  @Field(() => Int)
  amount: number;
}

@InputType()
export class BalancePointInput {
  @Field(() => Int)
  id: number;

  @Field(() => Date)
  date: Date;

  @Field(() => Int)
  balance: number;
}