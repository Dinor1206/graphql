import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookModule } from './book/book.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AuthModule } from './auth/auth.module';
import { TeachersModule } from './teachers/teachers.module';
import { GroupsModule } from './groups/groups.module';
import { StudentsModule } from './students/students.module';
import { PaymentsModule } from './payments/payments.module';
import { AttendancesModule } from './attendances/attendances.module';
import { ReportsModule } from './reports/reports.module';


@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      playground:true,
      autoSchemaFile: join(process.cwd(), "/graphql"),
    }),

    TypeOrmModule.forRoot({
      type: "postgres",
      port: 5000,
      username: "postgres",
      host: "localhost",
      password: "dinor",
      database: "graphql",
      autoLoadEntities: true,
      synchronize: true,
    }),
    BookModule,
    AuthModule,
    TeachersModule,
    GroupsModule,
    StudentsModule,
    PaymentsModule,
    AttendancesModule,
    ReportsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
