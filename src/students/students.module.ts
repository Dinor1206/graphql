import { Module } from "@nestjs/common";
import { StudentsService } from "./students.service";
import { StudentsResolver } from "./students.resolver";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Student } from "./entities/student.entity";
import { Group } from "../groups/entities/group.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Student, Group])],
  providers: [StudentsService, StudentsResolver],
  exports: [StudentsService],
})
export class StudentsModule {}
