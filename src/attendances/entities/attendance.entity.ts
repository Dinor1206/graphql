import { Field, Int, ObjectType } from "@nestjs/graphql";
import { Student } from "src/students/entities/student.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@ObjectType()
@Entity()
export class Attendance {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Field()
  @Column()
  date: Date;

  @Field({ defaultValue: "absent" })
  @Column({ default: "absent" })
  status: string; // "present" yoki "absent"


  @Field(() => Student)
  @ManyToOne(() => Student, (student) => student.attendances)
  student: Student;
}
