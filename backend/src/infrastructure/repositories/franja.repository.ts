import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IFranjaRepository } from '../../domain/interfaces/repository.interface';
import { FranjaOrm } from '../database/entities/franja.entity';

@Injectable()
export class FranjaRepository implements IFranjaRepository {
  constructor(
    @InjectRepository(FranjaOrm)
    private readonly repo: Repository<FranjaOrm>,
  ) {}

  async buscarPorId(id: string, tenantId: string): Promise<{ id: string; tenantId: string; sucursalId: string; capacidadTotal: number } | null> {
    const f = await this.repo.findOne({ where: { id, tenant_id: tenantId } });
    if (!f) return null;
    return {
      id: f.id,
      tenantId: f.tenant_id,
      sucursalId: f.sucursal_id,
      capacidadTotal: f.capacidad_total,
    };
  }
}
