import { ObjectType, Field, Int } from "@nestjs/graphql";

@ObjectType()
export class GroupAttendanceReport {
  @Field(() => Int)
  groupId: number;

  @Field(() => Int)
  totalLessons: number;

  @Field(() => Int)
  presentLessons: number;

  @Field(() => Int)
  percentage: number;
}
