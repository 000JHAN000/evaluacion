import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ConfirmarReservaDto {
  @ApiProperty({ example: 'uuid-reserva-789' })
  @IsUUID()
  reservaId: string;
}
