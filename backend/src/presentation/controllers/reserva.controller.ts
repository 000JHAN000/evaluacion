import { Controller, Post, Body, Patch, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ReservaService } from '../../application/services/reserva.service';
import { CrearReservaDto } from '../dto/crear-reserva.dto';
import { ConfirmarReservaDto } from '../dto/confirmar-reserva.dto';

const DEFAULT_TENANT_ID = '11111111-1111-1111-1111-111111111111';

@ApiTags('Reservas')
@Controller('reservas')
export class ReservaController {
  constructor(private readonly reservaService: ReservaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva reserva' })
  async crear(@Body() dto: CrearReservaDto) {
    return this.reservaService.crearReserva({ ...dto, tenantId: DEFAULT_TENANT_ID });
  }

  @Patch(':id/confirmar')
  @ApiOperation({ summary: 'Confirmar una reserva (con bloqueo pesimista)' })
  async confirmar(
    @Param('id') id: string,
    @Body() _dto: ConfirmarReservaDto,
  ) {
    return this.reservaService.confirmarReserva(id, DEFAULT_TENANT_ID);
  }
}
