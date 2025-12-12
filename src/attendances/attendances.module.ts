import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AttendancesService } from "./attendances.service";
import { AttendancesResolver } from "./attendances.resolver";
import { Attendance } from "./entities/attendance.entity";
import { Student } from "../students/entities/student.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Attendance, Student])],
  providers: [AttendancesService, AttendancesResolver],
})
export class AttendancesModule {}
