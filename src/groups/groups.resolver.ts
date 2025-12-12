import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { GroupsService } from "./groups.service";
import { Group } from "./entities/group.entity";
import { CreateGroupInput } from "./dto/create-group.input";
import { UpdateGroupInput } from "./dto/update-group.input";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "src/auth/auth.guard";

@Resolver(() => Group)
export class GroupsResolver {
  constructor(private readonly groupsService: GroupsService) {}

  @UseGuards(AuthGuard)
  @Mutation(() => Group)
  createGroup(@Args("createGroupInput") createGroupInput: CreateGroupInput) {
    return this.groupsService.create(createGroupInput);
  }

  @UseGuards(AuthGuard)
  @Query(() => [Group], { name: "groups" })
  findAll() {
    return this.groupsService.findAll();
  }

  @UseGuards(AuthGuard)
  @Query(() => Group, { name: "group" })
  findOne(@Args("id", { type: () => Int }) id: number) {
    return this.groupsService.findOne(id);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Group)
  updateGroup(@Args("updateGroupInput") updateGroupInput: UpdateGroupInput) {
    return this.groupsService.update(updateGroupInput.id, updateGroupInput);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Group)
  removeGroup(@Args("id", { type: () => Int }) id: number) {
    return this.groupsService.remove(id);
  }
}
