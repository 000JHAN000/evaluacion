import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { EstadoReserva } from '../../../domain/enums/estado-reserva.enum';
import { TipoGarantia } from '../../../domain/enums/tipo-garantia.enum';

@Entity('reservas')
export class ReservaOrm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  tenant_id: string;

  @Column({ type: 'uuid' })
  sucursal_id: string;

  @Column({ type: 'uuid' })
  franja_id: string;

  @Column()
  nombre_cliente: string;

  @Column()
  email_cliente: string;

  @Column()
  telefono_cliente: string;

  @Column({ type: 'int' })
  cantidad_sillas: number;

  @Column({ type: 'enum', enum: EstadoReserva, default: EstadoReserva.PENDIENTE })
  estado: EstadoReserva;

  @Column({ type: 'enum', enum: TipoGarantia })
  tipo_garantia: TipoGarantia;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
