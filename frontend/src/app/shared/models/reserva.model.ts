export interface Reserva {
  id: string;
  tenantId: string;
  sucursalId: string;
  franjaId: string;
  nombreCliente: string;
  emailCliente: string;
  telefonoCliente: string;
  cantidadSillas: number;
  estado: 'PENDIENTE' | 'CONFIRMADA' | 'CANCELADA';
  tipoGarantia: 'SIN_GARANTIA' | 'GARANTIA_TARJETA';
  createdAt: string;
  updatedAt: string;
}
