import { Injectable } from '@nestjs/common';
import { CreateSurcoDto } from './dto/create-surco.dto';
import { UpdateSurcoDto } from './dto/update-surco.dto';

@Injectable()
export class SurcosService {
  create(createSurcoDto: CreateSurcoDto) {
    return 'This action adds a new surco';
  }

  findAll() {
    return `This action returns all surcos`;
  }

  findOne(id: number) {
    return `This action returns a #${id} surco`;
  }

  update(id: number, updateSurcoDto: UpdateSurcoDto) {
    return `This action updates a #${id} surco`;
  }

  remove(id: number) {
    return `This action removes a #${id} surco`;
  }
}
