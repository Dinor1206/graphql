import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { StudentsService } from "./students.service";
import { Student } from "./entities/student.entity";
import { CreateStudentInput } from "./dto/create-student.input";
import { UpdateStudentInput } from "./dto/update-student.input";

@Resolver(() => Student)
export class StudentsResolver {
  constructor(private readonly studentsService: StudentsService) {}

  @Mutation(() => Student)
  createStudent(
    @Args("createStudentInput") createStudentInput: CreateStudentInput
  ) {
    return this.studentsService.create(createStudentInput);
  }

  @Query(() => [Student], { name: "students" })
  findAll() {
    return this.studentsService.findAll();
  }

  @Query(() => Student, { name: "student" })
  findOne(@Args("id", { type: () => Int }) id: number) {
    return this.studentsService.findOne(id);
  }

  @Mutation(() => Student)
  updateStudent(
    @Args("updateStudentInput") updateStudentInput: UpdateStudentInput
  ) {
    return this.studentsService.update(updateStudentInput);
  }

  @Mutation(() => Student)
  removeStudent(@Args("id", { type: () => Int }) id: number) {
    return this.studentsService.remove(id);
  }

  @Query(() => [Student])
  studentsPaginated(
    @Args("limit", { type: () => Int, nullable: true }) limit?: number,
    @Args("offset", { type: () => Int, nullable: true }) offset?: number
  ) {
    return this.studentsService.findAllPaginated(limit, offset);
  }
}
