import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ReservaConfirmadaEvent } from './reserva-confirmada.event';
import { MailService } from '../../infrastructure/config/mail.config';

@Injectable()
export class NotificacionListener {
  constructor(private readonly mailService: MailService) {}

  @OnEvent('reserva.confirmada')
  async enviarCorreoConfirmacion(payload: ReservaConfirmadaEvent): Promise<void> {
    const { reserva } = payload;

    await this.mailService.enviarCorreo({
      para: reserva.emailCliente,
      asunto: 'Reserva Confirmada',
      cuerpo: `Hola ${reserva.nombreCliente}, tu reserva para ${reserva.cantidadSillas} sillas ha sido confirmada exitosamente.`,
    });
  }
}
