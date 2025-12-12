import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { TeachersService } from "./teachers.service";
import { Teacher } from "./entities/teacher.entity";
import { CreateTeacherInput } from "./dto/create-teacher.input";
import { UpdateTeacherInput } from "./dto/update-teacher.input";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "src/auth/auth.guard";

@Resolver(() => Teacher)
export class TeachersResolver {
  constructor(private readonly teachersService: TeachersService) {}

  @UseGuards(AuthGuard)
  @Mutation(() => Teacher)
  createTeacher(
    @Args("createTeacherInput") createTeacherInput: CreateTeacherInput
  ) {
    return this.teachersService.create(createTeacherInput);
  }

  @UseGuards(AuthGuard)
  @Query(() => [Teacher], { name: "teachers" })
  findAll() {
    return this.teachersService.findAll();
  }

  @UseGuards(AuthGuard)
  @Query(() => Teacher, { name: "teacher" })
  findOne(@Args("id", { type: () => Int }) id: number) {
    return this.teachersService.findOne(id);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Teacher)
  updateTeacher(
    @Args("updateTeacherInput") updateTeacherInput: UpdateTeacherInput
  ) {
    return this.teachersService.update(
      updateTeacherInput.id,
      updateTeacherInput
    );
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Teacher)
  removeTeacher(@Args("id", { type: () => Int }) id: number) {
    return this.teachersService.remove(id);
  }
}
