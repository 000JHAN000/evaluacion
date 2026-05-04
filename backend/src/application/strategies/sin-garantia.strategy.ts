import { Reserva } from '../../domain/entities/reserva.entity';
import { IPoliticaCobro } from '../../domain/interfaces/politica-cobro.interface';

export class SinGarantiaStrategy implements IPoliticaCobro {
  calcularMonto(reserva: Reserva): number {
    return 0; 
  }

  descripcion(): string {
    return 'Sin garantía: no se requiere pago anticipado.';
  }
}
