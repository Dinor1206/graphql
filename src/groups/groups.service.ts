import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Group } from "./entities/group.entity";
import { CreateGroupInput } from "./dto/create-group.input";
import { UpdateGroupInput } from "./dto/update-group.input";
import { Teacher } from "../teachers/entities/teacher.entity"; // Teacher entity

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private groupsRepository: Repository<Group>, // groups repository

    @InjectRepository(Teacher) // teachers repository
    private teachersRepository: Repository<Teacher>
  ) {}

  async create(createGroupInput: CreateGroupInput): Promise<Group> {
    const teacher = await this.teachersRepository.findOne({
      where: { id: createGroupInput.teacherId },
    });

    if (!teacher) {
      throw new Error("Teacher not found"); // teacher mavjudligini tekshirish
    }

    const group = this.groupsRepository.create({
      ...createGroupInput,
      teacher,
    });

    return this.groupsRepository.save(group);
  }

  findAll() {
    return this.groupsRepository.find({ relations: ["teacher"] });
  }

  findOne(id: number) {
    return this.groupsRepository.findOne({
      where: { id },
      relations: ["teacher"],
    });
  }

  async update(id: number, data: UpdateGroupInput) {
    await this.groupsRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    const g = await this.findOne(id);
    await this.groupsRepository.delete(id);
    return g;
  }
}
