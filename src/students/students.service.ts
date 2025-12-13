import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Student } from "./entities/student.entity";
import { CreateStudentInput } from "./dto/create-student.input";
import { UpdateStudentInput } from "./dto/update-student.input";
import { Group } from "../groups/entities/group.entity";

@Injectable()
export class StudentsService {
  studentRepo: any;
  constructor(
    @InjectRepository(Student)
    private readonly studentsRepository: Repository<Student>,
    @InjectRepository(Group)
    private readonly groupsRepository: Repository<Group>
  ) {}

  async create(createStudentInput: CreateStudentInput): Promise<Student> {
    const group = await this.groupsRepository.findOne({
      where: { id: createStudentInput.groupId },
    });

    if (!group) throw new NotFoundException("Group not found");

    const student = this.studentsRepository.create({
      name: createStudentInput.name,
      age: createStudentInput.age,
      group,
    });

    return await this.studentsRepository.save(student);
  }

  async findAll(): Promise<Student[]> {
    return await this.studentsRepository.find({ relations: ["group"] });
  }

  async findOne(id: number): Promise<Student> {
    const student = await this.studentsRepository.findOne({
      where: { id },
      relations: ["group"],
    });
    if (!student) throw new NotFoundException("Student not found");
    return student;
  }

  async update(updateStudentInput: UpdateStudentInput): Promise<Student> {
    const student = await this.studentsRepository.findOne({
      where: { id: updateStudentInput.id },
      relations: ["group"],
    });
    if (!student) throw new NotFoundException("Student not found");

    if (updateStudentInput.groupId) {
      const group = await this.groupsRepository.findOne({
        where: { id: updateStudentInput.groupId },
      });
      if (!group) throw new NotFoundException("Group not found");
      student.group = group;
    }

    if (updateStudentInput.name !== undefined)
      student.name = updateStudentInput.name;
    if (updateStudentInput.age !== undefined)
      student.age = updateStudentInput.age;

    return await this.studentsRepository.save(student);
  }

  async remove(id: number): Promise<Student> {
    const student = await this.studentsRepository.findOne({ where: { id } });
    if (!student) throw new NotFoundException("Student not found");
    return await this.studentsRepository.remove(student);
  }

  async findAllPaginated(skip = 0, take = 10) {
    const students = await this.studentsRepository.find({
      skip,
      take,
    });
    return students;
  }
}
