import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Attendance } from "./entities/attendance.entity";
import { CreateAttendanceInput } from "./dto/create-attendance.input";
import { UpdateAttendanceInput } from "./dto/update-attendance.input";
import { Student } from "../students/entities/student.entity";

@Injectable()
export class AttendancesService {
  constructor(
    @InjectRepository(Attendance)
    private attendanceRepo: Repository<Attendance>,
    @InjectRepository(Student)
    private studentsRepo: Repository<Student>
  ) {}

  // Yangi attendance qo'shish
  async create(input: CreateAttendanceInput): Promise<Attendance> {
    const student = await this.studentsRepo.findOne({
      where: { id: input.studentId },
    });
    if (!student)
      throw new NotFoundException(
        `Student with ID ${input.studentId} not found`
      );

    const attendance = this.attendanceRepo.create({ ...input, student });
    return this.attendanceRepo.save(attendance);
  }

  // Barcha attendance-larni olish
  findAll() {
    return this.attendanceRepo.find({ relations: ["student"] });
  }

  // Bitta attendance olish
  async findOne(id: number) {
    const attendance = await this.attendanceRepo.findOne({
      where: { id },
      relations: ["student"],
    });
    if (!attendance)
      throw new NotFoundException(`Attendance with ID ${id} not found`);
    return attendance;
  }

  // Attendance update qilish
  async update(input: UpdateAttendanceInput) {
    const attendance = await this.attendanceRepo.findOne({
      where: { id: input.id },
      relations: ["student"],
    });
    if (!attendance)
      throw new NotFoundException(`Attendance with ID ${input.id} not found`);

    Object.assign(attendance, input);
    return this.attendanceRepo.save(attendance);
  }

  // Attendance o'chirish
  async remove(id: number) {
    const attendance = await this.attendanceRepo.findOne({ where: { id } });
    if (!attendance)
      throw new NotFoundException(`Attendance with ID ${id} not found`);

    return this.attendanceRepo.remove(attendance);
  }
}
