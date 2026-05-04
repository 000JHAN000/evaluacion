import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1715000000001 implements MigrationInterface {
  name = 'InitialSchema1715000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

      CREATE TABLE sucursales (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        tenant_id UUID NOT NULL,
        nombre VARCHAR(255) NOT NULL,
        direccion VARCHAR(500) NOT NULL,
        telefono VARCHAR(50) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE INDEX idx_sucursales_tenant ON sucursales(tenant_id);

      CREATE TABLE franjas (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        tenant_id UUID NOT NULL,
        sucursal_id UUID NOT NULL REFERENCES sucursales(id),
        hora_inicio TIMESTAMPTZ NOT NULL,
        hora_fin TIMESTAMPTZ NOT NULL,
        capacidad_total INT NOT NULL CHECK (capacidad_total > 0),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE INDEX idx_franjas_tenant ON franjas(tenant_id);

      CREATE TABLE reservas (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        tenant_id UUID NOT NULL,
        sucursal_id UUID NOT NULL REFERENCES sucursales(id),
        franja_id UUID NOT NULL REFERENCES franjas(id),
        nombre_cliente VARCHAR(255) NOT NULL,
        email_cliente VARCHAR(255) NOT NULL,
        telefono_cliente VARCHAR(50) NOT NULL,
        cantidad_sillas INT NOT NULL CHECK (cantidad_sillas > 0),
        estado VARCHAR(50) NOT NULL DEFAULT 'PENDIENTE',
        tipo_garantia VARCHAR(50) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE INDEX idx_reservas_tenant ON reservas(tenant_id);
      CREATE INDEX idx_reservas_franja ON reservas(franja_id);

      CREATE TABLE auditoria_reservas (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        tenant_id UUID NOT NULL,
        reserva_id UUID NOT NULL,
        accion VARCHAR(100) NOT NULL,
        detalle JSONB,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS auditoria_reservas;
      DROP TABLE IF EXISTS reservas;
      DROP TABLE IF EXISTS franjas;
      DROP TABLE IF EXISTS sucursales;
    `);
  }
}
