import { TipoGarantia } from '../../domain/enums/tipo-garantia.enum';
import { IPoliticaCobro } from '../../domain/interfaces/politica-cobro.interface';
import { SinGarantiaStrategy } from './sin-garantia.strategy';
import { GarantiaTarjetaStrategy } from './garantia-tarjeta.strategy';

export class PoliticaCobroFactory {
  static crear(tipo: TipoGarantia): IPoliticaCobro {
    switch (tipo) {
      case TipoGarantia.SIN_GARANTIA:
        return new SinGarantiaStrategy();
      case TipoGarantia.GARANTIA_TARJETA:
        return new GarantiaTarjetaStrategy();
      default:
        throw new Error(`Tipo de garantía no soportado: ${tipo}`);
    }
  }
}
