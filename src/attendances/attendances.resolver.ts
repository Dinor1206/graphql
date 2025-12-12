import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { AttendancesService } from "./attendances.service";
import { Attendance } from "./entities/attendance.entity";
import { CreateAttendanceInput } from "./dto/create-attendance.input";
import { UpdateAttendanceInput } from "./dto/update-attendance.input";

@Resolver(() => Attendance)
export class AttendancesResolver {
  constructor(private readonly attendancesService: AttendancesService) {}

  @Mutation(() => Attendance)
  createAttendance(
    @Args("createAttendanceInput") input: CreateAttendanceInput
  ) {
    return this.attendancesService.create(input);
  }

  @Query(() => [Attendance], { name: "attendances" })
  findAll() {
    return this.attendancesService.findAll();
  }

  @Query(() => Attendance, { name: "attendance" })
  findOne(@Args("id", { type: () => Int }) id: number) {
    return this.attendancesService.findOne(id);
  }

  @Mutation(() => Attendance)
  updateAttendance(
    @Args("updateAttendanceInput") input: UpdateAttendanceInput
  ) {
    return this.attendancesService.update(input);
  }

  @Mutation(() => Attendance)
  removeAttendance(@Args("id", { type: () => Int }) id: number) {
    return this.attendancesService.remove(id);
  }
}
