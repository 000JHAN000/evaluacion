import { IsString, IsUUID, IsInt, Min, IsEmail, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TipoGarantia } from '../../domain/enums/tipo-garantia.enum';

export class CrearReservaDto {
  @ApiProperty({ example: 'uuid-sucursal-123' })
  @IsUUID()
  sucursalId: string;

  @ApiProperty({ example: 'uuid-franja-456' })
  @IsUUID()
  franjaId: string;

  @ApiProperty()
  @IsString()
  nombreCliente: string;

  @ApiProperty()
  @IsEmail()
  emailCliente: string;

  @ApiProperty()
  @IsString()
  telefonoCliente: string;

  @ApiProperty({ example: 4 })
  @IsInt()
  @Min(1)
  cantidadSillas: number;

  @ApiProperty({ enum: TipoGarantia })
  @IsEnum(TipoGarantia)
  tipoGarantia: TipoGarantia;
}
