import { Reserva } from '../entities/reserva.entity';

export interface IPoliticaCobro {
  calcularMonto(reserva: Reserva): number;
  descripcion(): string;
}
