import { Field, InputType, Int, PartialType } from "@nestjs/graphql";
import { CreateAttendanceInput } from "./create-attendance.input";

@InputType()
export class UpdateAttendanceInput extends PartialType(CreateAttendanceInput) {
  @Field(() => Int)
  id: number;
}
