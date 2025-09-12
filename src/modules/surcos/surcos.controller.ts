import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SurcosService } from './surcos.service';
import { CreateSurcoDto } from './dto/create-surco.dto';
import { UpdateSurcoDto } from './dto/update-surco.dto';

@Controller('surcos')
export class SurcosController {
  constructor(private readonly surcosService: SurcosService) {}

  @Post()
  create(@Body() createSurcoDto: CreateSurcoDto) {
    return this.surcosService.create(createSurcoDto);
  }

  @Get()
  findAll() {
    return this.surcosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.surcosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSurcoDto: UpdateSurcoDto) {
    return this.surcosService.update(+id, updateSurcoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.surcosService.remove(+id);
  }
}
