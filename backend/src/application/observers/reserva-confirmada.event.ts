import { Reserva } from '../../domain/entities/reserva.entity';

export class ReservaConfirmadaEvent {
  constructor(public readonly reserva: Reserva) {}
}
