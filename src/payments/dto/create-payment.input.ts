import { Field, Float, InputType, Int } from "@nestjs/graphql";

@InputType()
export class CreatePaymentInput {
  @Field(() => Float)
  amount: number;

  @Field()
  date: Date;

  @Field(() => Int)
  studentId: number;

  @Field({ defaultValue: "pending", nullable: true })
  status?: string;
}
