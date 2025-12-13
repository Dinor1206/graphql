import { ObjectType, Field, Int } from "@nestjs/graphql";

@ObjectType()
export class StudentAttendanceReport {
  @Field(() => Int)
  studentId: number;

  @Field(() => Int)
  totalLessons: number;

  @Field(() => Int)
  presentLessons: number;

  @Field(() => Int)
  percentage: number;
}
