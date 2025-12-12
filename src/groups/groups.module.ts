import { Module } from "@nestjs/common";
import { GroupsService } from "./groups.service";
import { GroupsResolver } from "./groups.resolver";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Group } from "./entities/group.entity";
import { AuthModule } from "src/auth/auth.module";
import { Teacher } from "src/teachers/entities/teacher.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Group,Teacher]), AuthModule],
  providers: [GroupsResolver, GroupsService],
})
export class GroupsModule {}
