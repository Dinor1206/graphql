import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Payment } from "./entities/payment.entity";
import { CreatePaymentInput } from "./dto/create-payment.input";
import { UpdatePaymentInput } from "./dto/update-payment.input";
import { Student } from "../students/entities/student.entity";

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentsRepository: Repository<Payment>,
    @InjectRepository(Student)
    private readonly studentsRepository: Repository<Student>
  ) {}

  async create(createPaymentInput: CreatePaymentInput): Promise<Payment> {
    const student = await this.studentsRepository.findOne({
      where: { id: createPaymentInput.studentId },
    });
    if (!student) throw new NotFoundException("Student not found");

    const payment = this.paymentsRepository.create({
      amount: createPaymentInput.amount,
      date: createPaymentInput.date,
      status: createPaymentInput.status ?? "pending",
      student,
    });

    return await this.paymentsRepository.save(payment);
  }

  async findAll(): Promise<Payment[]> {
    return await this.paymentsRepository.find({ relations: ["student"] });
  }

  async findOne(id: number): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({
      where: { id },
      relations: ["student"],
    });
    if (!payment) throw new NotFoundException("Payment not found");
    return payment;
  }

  async update(updatePaymentInput: UpdatePaymentInput): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({
      where: { id: updatePaymentInput.id },
      relations: ["student"],
    });
    if (!payment) throw new NotFoundException("Payment not found");

    if (updatePaymentInput.studentId) {
      const student = await this.studentsRepository.findOne({
        where: { id: updatePaymentInput.studentId },
      });
      if (!student) throw new NotFoundException("Student not found");
      payment.student = student;
    }

    if (updatePaymentInput.amount !== undefined)
      payment.amount = updatePaymentInput.amount;
    if (updatePaymentInput.date !== undefined)
      payment.date = updatePaymentInput.date;
    if (updatePaymentInput.status !== undefined)
      payment.status = updatePaymentInput.status;

    return await this.paymentsRepository.save(payment);
  }

  async remove(id: number): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({ where: { id } });
    if (!payment) throw new NotFoundException("Payment not found");
    return await this.paymentsRepository.remove(payment);
  }
}
