import { InputType, Field, Int } from "@nestjs/graphql";

@InputType()
export class CreateGroupInput {
  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  schedule: string;

  @Field(() => Int)
  teacherId: number;
}
