import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ReservaConfirmadaEvent } from './reserva-confirmada.event';

@Injectable()
export class AuditoriaListener {
  @OnEvent('reserva.confirmada')
  async guardarAuditoria(payload: ReservaConfirmadaEvent): Promise<void> {
    const { reserva } = payload;

    console.log('[AUDITORIA] Reserva confirmada:', {
      tenantId: reserva.tenantId,
      reservaId: reserva.id,
      cliente: reserva.nombreCliente,
      franjaId: reserva.franjaId,
      sillas: reserva.cantidadSillas,
      fecha: new Date().toISOString(),
    });

  }
}
