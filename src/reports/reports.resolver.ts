import { Resolver, Query, Args, Int } from "@nestjs/graphql";
import { ReportsService } from "./reports.service";
import { StudentAttendanceReport } from "./dto/student-attendance-report.dto";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "src/auth/auth.guard";
import { GroupAttendanceReport } from "./dto/group-attendance-report.dto";


@Resolver()
export class ReportsResolver {
  constructor(private readonly reportsService: ReportsService) {}

  @UseGuards(AuthGuard)
  @Query(() => StudentAttendanceReport)
  studentAttendanceReport(
    @Args("studentId", { type: () => Int }) studentId: number
  ) {
    return this.reportsService.studentAttendanceReport(studentId);
  }
  @UseGuards(AuthGuard)
  @Query(() => GroupAttendanceReport)
  groupAttendanceReport(@Args("groupId", { type: () => Int }) groupId: number) {
    return this.reportsService.groupAttendanceReport(groupId);
  }
}
