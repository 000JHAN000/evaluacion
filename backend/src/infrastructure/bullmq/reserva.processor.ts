import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('reservas')
export class ReservaProcessor extends WorkerHost {
  async process(job: Job<any, any, string>): Promise<any> {
    switch (job.name) {
      case 'enviar-correo-confirmacion':
        console.log('[BullMQ] Procesando envío de correo para reserva:', job.data);

        break;
      default:
        console.log('[BullMQ] Job desconocido:', job.name);
    }
  }
}
