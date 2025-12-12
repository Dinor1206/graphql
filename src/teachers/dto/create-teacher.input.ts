import { InputType, Field } from "@nestjs/graphql";

@InputType()
export class CreateTeacherInput {
  @Field()
  fullName: string;

  @Field()
  phone: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  avatar?: string;
}
