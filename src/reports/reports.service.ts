import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Attendance } from "src/attendances/entities/attendance.entity";
import { Repository } from "typeorm";


@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Attendance)
    private attendanceRepo: Repository<Attendance>
  ) {}

  async studentAttendanceReport(studentId: number) {
    const total = await this.attendanceRepo.count({
      where: { student: { id: studentId } },
    });

    const present = await this.attendanceRepo.count({
      where: {
        student: { id: studentId },
        status: "present",
      },
    });

    return {
      studentId,
      totalLessons: total,
      presentLessons: present,
      percentage: total === 0 ? 0 : Math.round((present / total) * 100),
    };

    
}

  async groupAttendanceReport(groupId: number) {
    const total = await this.attendanceRepo.count({
      where: { student: { group: { id: groupId } } },
    });

    const present = await this.attendanceRepo.count({
      where: {
        student: { group: { id: groupId } },
        status: "present",
      },
    });

    return {
      groupId,
      totalLessons: total,
      presentLessons: present,
      percentage: total === 0 ? 0 : Math.round((present / total) * 100),
    };
  }
}
