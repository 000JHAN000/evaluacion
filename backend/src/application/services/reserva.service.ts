import { Injectable, BadRequestException, NotFoundException, Inject } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DataSource } from 'typeorm';
import { Reserva } from '../../domain/entities/reserva.entity';
import { EstadoReserva } from '../../domain/enums/estado-reserva.enum';
import { IReservaRepository, IFranjaRepository } from '../../domain/interfaces/repository.interface';
import { PoliticaCobroFactory } from '../strategies/politica-cobro.factory';
import { ReservaConfirmadaEvent } from '../observers/reserva-confirmada.event';

@Injectable()
export class ReservaService {
  constructor(
    @Inject('IReservaRepository')
    private readonly reservaRepo: IReservaRepository,
    @Inject('IFranjaRepository')
    private readonly franjaRepo: IFranjaRepository,
    private readonly eventEmitter: EventEmitter2,
    private readonly dataSource: DataSource, 
  ) {}

  async crearReserva(dto: {
    tenantId: string;
    sucursalId: string;
    franjaId: string;
    nombreCliente: string;
    emailCliente: string;
    telefonoCliente: string;
    cantidadSillas: number;
    tipoGarantia: string;
  }): Promise<Reserva> {

    if (dto.cantidadSillas <= 0) {
      throw new BadRequestException('La cantidad de sillas debe ser mayor a cero');
    }

    const franja = await this.franjaRepo.buscarPorId(dto.franjaId, dto.tenantId);
    if (!franja) {
      throw new NotFoundException('Franja horaria no encontrada');
    }

    const reserva = new Reserva(
      crypto.randomUUID(),
      dto.tenantId,
      dto.sucursalId,
      dto.franjaId,
      dto.nombreCliente,
      dto.emailCliente,
      dto.telefonoCliente,
      dto.cantidadSillas,
      EstadoReserva.PENDIENTE,
      dto.tipoGarantia as any,
    );

    const politica = PoliticaCobroFactory.crear(reserva.tipoGarantia);
    const monto = politica.calcularMonto(reserva);
    console.log(`[STRATEGY] Política aplicada: ${politica.descripcion()} - Monto: ${monto}`);

    return this.reservaRepo.crear(reserva);
  }

  async confirmarReserva(id: string, tenantId: string): Promise<Reserva> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction('SERIALIZABLE');

    try {

      const franja = await queryRunner.manager.query(
        'SELECT * FROM franjas WHERE id = $1 AND tenant_id = $2 FOR UPDATE',
        [id, tenantId],
      );

      const reserva = await this.reservaRepo.buscarPorId(id, tenantId);
      if (!reserva) {
        throw new NotFoundException('Reserva no encontrada');
      }

      reserva.confirmar(); 

      const guardada = await this.reservaRepo.guardar(reserva);

      await queryRunner.commitTransaction();

      this.eventEmitter.emit('reserva.confirmada', new ReservaConfirmadaEvent(guardada));

      return guardada;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
