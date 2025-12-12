import { Module } from "@nestjs/common";
import { TeachersService } from "./teachers.service";
import { TeachersResolver } from "./teachers.resolver";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Teacher } from "./entities/teacher.entity";
import { AuthModule } from "src/auth/auth.module";
import { AuthGuard } from "src/auth/auth.guard";

@Module({
  imports: [TypeOrmModule.forFeature([Teacher]), AuthModule],
  providers: [TeachersResolver, TeachersService, AuthGuard],
})
export class TeachersModule {}
