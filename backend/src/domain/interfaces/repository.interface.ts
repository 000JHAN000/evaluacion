import { Reserva } from '../entities/reserva.entity';

export interface IReservaRepository {
  crear(reserva: Reserva): Promise<Reserva>;
  buscarPorId(id: string, tenantId: string): Promise<Reserva | null>;
  buscarPorFranja(franjaId: string, tenantId: string): Promise<Reserva[]>;
  guardar(reserva: Reserva): Promise<Reserva>;
}

export interface IFranjaRepository {
  buscarPorId(id: string, tenantId: string): Promise<{ id: string; tenantId: string; sucursalId: string; capacidadTotal: number } | null>;
}
