import { MigrationInterface, QueryRunner } from 'typeorm';

export class TriggerAntiOverbooking1715000000002 implements MigrationInterface {
  name = 'TriggerAntiOverbooking1715000000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION fn_prevenir_overbooking()
      RETURNS TRIGGER AS $$
      DECLARE
        v_capacidad_total INT;
        v_sillas_ocupadas INT;
      BEGIN
        -- Obtener capacidad total de la franja
        SELECT capacidad_total INTO v_capacidad_total
        FROM franjas
        WHERE id = NEW.franja_id AND tenant_id = NEW.tenant_id;

        IF NOT FOUND THEN
          RAISE EXCEPTION 'Franja no encontrada';
        END IF;

        -- Sumar sillas ya reservadas (solo PENDIENTE o CONFIRMADA)
        SELECT COALESCE(SUM(cantidad_sillas), 0)
        INTO v_sillas_ocupadas
        FROM reservas
        WHERE franja_id = NEW.franja_id
          AND tenant_id = NEW.tenant_id
          AND estado IN ('PENDIENTE', 'CONFIRMADA');

        -- Abortar si se supera el límite (incluyendo la nueva reserva)
        IF (v_sillas_ocupadas + NEW.cantidad_sillas) > v_capacidad_total THEN
          RAISE EXCEPTION 'Overbooking: Capacidad excedida para la franja. Disponible: %, Solicitado: %, Total: %',
            v_capacidad_total - v_sillas_ocupadas, NEW.cantidad_sillas, v_capacidad_total;
        END IF;

        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;

      DROP TRIGGER IF EXISTS trg_prevenir_overbooking ON reservas;
      CREATE TRIGGER trg_prevenir_overbooking
      BEFORE INSERT ON reservas
      FOR EACH ROW
      EXECUTE FUNCTION fn_prevenir_overbooking();
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TRIGGER IF EXISTS trg_prevenir_overbooking ON reservas;
      DROP FUNCTION IF EXISTS fn_prevenir_overbooking();
    `);
  }
}
