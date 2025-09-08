import { Module } from '@nestjs/common';
import { SurcosService } from './surcos.service';
import { SurcosController } from './surcos.controller';

@Module({
  controllers: [SurcosController],
  providers: [SurcosService],
})
export class SurcosModule {}
