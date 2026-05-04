import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('franjas')
export class FranjaOrm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  tenant_id: string;

  @Column({ type: 'uuid' })
  sucursal_id: string;

  @Column({ type: 'timestamptz' })
  hora_inicio: Date;

  @Column({ type: 'timestamptz' })
  hora_fin: Date;

  @Column({ type: 'int' })
  capacidad_total: number;

  @CreateDateColumn()
  created_at: Date;
}
