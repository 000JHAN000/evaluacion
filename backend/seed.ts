import { DataSource } from 'typeorm';
import { SucursalOrm } from './src/infrastructure/database/entities/sucursal.entity';
import { FranjaOrm } from './src/infrastructure/database/entities/franja.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  database: process.env.DB_NAME || 'reservas',
  entities: [SucursalOrm, FranjaOrm],
  synchronize: true,
});

async function seed() {
  await AppDataSource.initialize();

  const tenantId = '11111111-1111-1111-1111-111111111111';
  const sucursalId = '22222222-2222-2222-2222-222222222222';
  const franjaId = '33333333-3333-3333-3333-333333333333';

  const sucursalRepo = AppDataSource.getRepository(SucursalOrm);
  const franjaRepo = AppDataSource.getRepository(FranjaOrm);

  let sucursal = await sucursalRepo.findOne({ where: { id: sucursalId } });
  if (!sucursal) {
    sucursal = sucursalRepo.create({
      id: sucursalId,
      tenant_id: tenantId,
      nombre: 'Sucursal Principal',
      direccion: 'Calle Falsa 123',
      telefono: '+573001234567',
    });
    await sucursalRepo.save(sucursal);
    console.log('Sucursal creada:', sucursal.id);
  } else {
    console.log('Sucursal ya existe:', sucursal.id);
  }

  let franja = await franjaRepo.findOne({ where: { id: franjaId } });
  if (!franja) {
    const now = new Date();
    franja = franjaRepo.create({
      id: franjaId,
      tenant_id: tenantId,
      sucursal_id: sucursalId,
      hora_inicio: now,
      hora_fin: new Date(now.getTime() + 2 * 60 * 60 * 1000),
      capacidad_total: 20,
    });
    await franjaRepo.save(franja);
    console.log('Franja creada:', franja.id);
  } else {
    console.log('Franja ya existe:', franja.id);
  }

  await AppDataSource.destroy();
  console.log('Seed finalizado.');
}

seed().catch((err) => {
  console.error('Error en seed:', err);
  process.exit(1);
});
