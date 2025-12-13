import { Module } from "@nestjs/common";
import { ReportsService } from "./reports.service";
import { ReportsResolver } from "./reports.resolver";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Attendance } from "src/attendances/entities/attendance.entity";
import { AuthModule } from "src/auth/auth.module";


@Module({
  imports: [TypeOrmModule.forFeature([Attendance]), AuthModule],
  providers: [ReportsResolver, ReportsService],
})
export class ReportsModule {}
