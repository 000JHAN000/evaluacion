import { EstadoReserva } from '../enums/estado-reserva.enum';
import { TipoGarantia } from '../enums/tipo-garantia.enum';

export class Reserva {
  constructor(
    public readonly id: string,
    public readonly tenantId: string,
    public readonly sucursalId: string,
    public readonly franjaId: string,
    public nombreCliente: string,
    public emailCliente: string,
    public telefonoCliente: string,
    public cantidadSillas: number,
    public estado: EstadoReserva,
    public tipoGarantia: TipoGarantia,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
  ) {}

  confirmar(): void {
    if (this.estado !== EstadoReserva.PENDIENTE) {
      throw new Error('Solo se pueden confirmar reservas pendientes');
    }
    this.estado = EstadoReserva.CONFIRMADA;
    this.updatedAt = new Date();
  }

  cancelar(): void {
    if (this.estado === EstadoReserva.CANCELADA) {
      throw new Error('La reserva ya está cancelada');
    }
    this.estado = EstadoReserva.CANCELADA;
    this.updatedAt = new Date();
  }
}
