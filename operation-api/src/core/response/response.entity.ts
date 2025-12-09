import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class ResponseEntity {
  @Field(() => String)
  status: string;
}