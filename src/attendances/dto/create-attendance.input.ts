import { Field, InputType, Int } from "@nestjs/graphql";

@InputType()
export class CreateAttendanceInput {
  @Field()
  date: Date;

  @Field({ defaultValue: "absent", nullable: true })
  status?: string;

  @Field(() => Int)
  studentId: number;
}
