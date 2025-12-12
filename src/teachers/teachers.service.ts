import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Teacher } from "./entities/teacher.entity";
import { CreateTeacherInput } from "./dto/create-teacher.input";
import { UpdateTeacherInput } from "./dto/update-teacher.input";

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private repo: Repository<Teacher>
  ) {}

  create(data: CreateTeacherInput) {
    const teacher = this.repo.create(data);
    return this.repo.save(teacher);
  }

  findAll() {
    return this.repo.find({ relations: ["groups"] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ["groups"] });
  }

  async update(id: number, data: UpdateTeacherInput) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    const teacher = await this.findOne(id);
    await this.repo.delete(id);
    return teacher;
  }
}
