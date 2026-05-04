import { Reserva } from '../../domain/entities/reserva.entity';
import { IPoliticaCobro } from '../../domain/interfaces/politica-cobro.interface';

export class GarantiaTarjetaStrategy implements IPoliticaCobro {
  private readonly PORCENTAJE_GARANTIA = 0.2; 

  calcularMonto(reserva: Reserva): number {

    const consumoEstimadoPorSilla = 50;
    return reserva.cantidadSillas * consumoEstimadoPorSilla * this.PORCENTAJE_GARANTIA;
  }

  descripcion(): string {
    return 'Garantía con tarjeta: se retiene el 20% del consumo estimado como garantía.';
  }
}
