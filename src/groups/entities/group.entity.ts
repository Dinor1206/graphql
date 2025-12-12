import { ObjectType, Field, Int } from "@nestjs/graphql";
import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Teacher } from "src/teachers/entities/teacher.entity";

@ObjectType()
@Entity()
export class Group {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  description?: string;

  @Field()
  @Column()
  schedule: string; // dars jadvali ("Du-Chor-Juma 18:00")

  @Field(() => Teacher)
  @ManyToOne(() => Teacher, (teacher) => teacher.groups, { eager: true })
  teacher: Teacher;

  @Field(() => Int)
  @Column()
  teacherId: number;
  students: any;
}
