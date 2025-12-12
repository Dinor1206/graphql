import { Field, ID, Int, ObjectType, Float } from "@nestjs/graphql";
import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Student } from "../../students/entities/student.entity";

@ObjectType()
@Entity()
export class Payment {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => Float)
  @Column("float")
  amount: number;

  @Field()
  @Column()
  date: Date;

  @Field()
  @Column({ default: "pending" })
  status: string;

  @Field(() => Student)
  @ManyToOne(() => Student, (student) => student.id)
  student: Student;
}
