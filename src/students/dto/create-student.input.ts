import { Field, InputType, Int } from "@nestjs/graphql";

@InputType()
export class CreateStudentInput {
  @Field()
  name: string;

  @Field(() => Int, { nullable: true })
  age?: number;

  @Field(() => Int)
  groupId: number;
}
