import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BookService {
  constructor(@InjectRepository(Book)private bookRepo:Repository<Book>){}
  async create(createBookInput: CreateBookInput) {
    const book=await this.bookRepo.create(createBookInput)
    return this.bookRepo.save(book) ;
  }

   async findAll() {
    const book=await this.bookRepo.find()
    return book;
  }

   async findOne(id: number) {
    const book=await this.bookRepo.findOne({where:{id}})

    if(!book){
      throw new NotFoundException('No value found')
    }
    return `This action returns a #${id} book`;
  }

   async update(id: number, updateBookInput: UpdateBookInput) {
    const book=await this.findOne(id)

    return this.bookRepo.update(id,updateBookInput);
  }

 async remove(id: number) {
  const book=await this.findOne(id)
    return this.bookRepo.delete(id);
  }
}
