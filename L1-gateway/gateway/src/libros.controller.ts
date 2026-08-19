import { Controller, Get, Headers, UnauthorizedException } from '@nestjs/common';

@Controller('v1/libros')
export class LibrosController {
  @Get()
  async listar(@Headers('authorization') authorization?: string) {
    if (!authorization) {
      throw new UnauthorizedException('falta el header Authorization');
    }
    const respuesta = await fetch('http://localhost:3001/libros');
    return respuesta.json();
  }
}