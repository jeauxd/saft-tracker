import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { AgreementsService } from './agreements.service';
import { CreateAgreementDto } from './dto/create-agreement.dto';
import { UpdateAgreementDto } from './dto/update-agreement.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api/agreements')
@UseGuards(JwtAuthGuard)
export class AgreementsController {
  constructor(private readonly agreementsService: AgreementsService) {}

  @Post()
  create(@Request() req, @Body() createAgreementDto: CreateAgreementDto) {
    return this.agreementsService.create(req.user.userId, createAgreementDto);
  }

  @Get()
  findAll(@Request() req) {
    return this.agreementsService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.agreementsService.findOne(id, req.user.userId);
  }

  @Patch(':id')
  update(@Request() req, @Param('id') id: string, @Body() updateAgreementDto: UpdateAgreementDto) {
    return this.agreementsService.update(id, req.user.userId, updateAgreementDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.agreementsService.remove(id, req.user.userId);
  }
}