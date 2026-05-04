import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reserva } from '../../domain/entities/reserva.entity';
import { IReservaRepository } from '../../domain/interfaces/repository.interface';
import { ReservaOrm } from '../database/entities/reserva.entity';

@Injectable()
export class ReservaRepository implements IReservaRepository {
  constructor(
    @InjectRepository(ReservaOrm)
    private readonly repo: Repository<ReservaOrm>,
  ) {}

  async crear(reserva: Reserva): Promise<Reserva> {
    const orm = this.toOrm(reserva);
    const guardada = await this.repo.save(orm);
    return this.toDomain(guardada);
  }

  async buscarPorId(id: string, tenantId: string): Promise<Reserva | null> {
    const encontrada = await this.repo.findOne({ where: { id, tenant_id: tenantId } });
    return encontrada ? this.toDomain(encontrada) : null;
  }

  async buscarPorFranja(franjaId: string, tenantId: string): Promise<Reserva[]> {
    const lista = await this.repo.find({ where: { franja_id: franjaId, tenant_id: tenantId } });
    return lista.map((r) => this.toDomain(r));
  }

  async guardar(reserva: Reserva): Promise<Reserva> {
    const orm = this.toOrm(reserva);
    const guardada = await this.repo.save(orm);
    return this.toDomain(guardada);
  }

  private toOrm(r: Reserva): ReservaOrm {
    const orm = new ReservaOrm();
    orm.id = r.id;
    orm.tenant_id = r.tenantId;
    orm.sucursal_id = r.sucursalId;
    orm.franja_id = r.franjaId;
    orm.nombre_cliente = r.nombreCliente;
    orm.email_cliente = r.emailCliente;
    orm.telefono_cliente = r.telefonoCliente;
    orm.cantidad_sillas = r.cantidadSillas;
    orm.estado = r.estado;
    orm.tipo_garantia = r.tipoGarantia;
    orm.created_at = r.createdAt;
    orm.updated_at = r.updatedAt;
    return orm;
  }

  private toDomain(r: ReservaOrm): Reserva {
    return new Reserva(
      r.id,
      r.tenant_id,
      r.sucursal_id,
      r.franja_id,
      r.nombre_cliente,
      r.email_cliente,
      r.telefono_cliente,
      r.cantidad_sillas,
      r.estado,
      r.tipo_garantia,
      r.created_at,
      r.updated_at,
    );
  }
}
