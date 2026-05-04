import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { BullModule } from '@nestjs/bullmq';

import { ReservaOrm } from './infrastructure/database/entities/reserva.entity';
import { SucursalOrm } from './infrastructure/database/entities/sucursal.entity';
import { FranjaOrm } from './infrastructure/database/entities/franja.entity';
import { ReservaRepository } from './infrastructure/repositories/reserva.repository';
import { FranjaRepository } from './infrastructure/repositories/franja.repository';
import { MailService } from './infrastructure/config/mail.config';
import { ReservaProcessor } from './infrastructure/bullmq/reserva.processor';

import { ReservaService } from './application/services/reserva.service';
import { AuditoriaListener } from './application/observers/auditoria.listener';
import { NotificacionListener } from './application/observers/notificacion.listener';

import { ReservaController } from './presentation/controllers/reserva.controller';
import { TenantGuard } from './presentation/guards/tenant.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USER', 'postgres'),
        password: config.get<string>('DB_PASS', 'postgres'),
        database: config.get<string>('DB_NAME', 'reservas'),
        entities: [ReservaOrm, SucursalOrm, FranjaOrm],
        synchronize: config.get<string>('NODE_ENV') !== 'production',
        logging: true,
      }),
    }),
    TypeOrmModule.forFeature([ReservaOrm, SucursalOrm, FranjaOrm]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'super-secret-key',
      signOptions: { expiresIn: '1d' },
    }),
    EventEmitterModule.forRoot(),
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connection: {
          host: config.get<string>('REDIS_HOST', 'localhost'),
          port: config.get<number>('REDIS_PORT', 6379),
        },
      }),
    }),
    BullModule.registerQueue({ name: 'reservas' }),
  ],
  controllers: [ReservaController],
  providers: [
    TenantGuard,
    ReservaService,
    {
      provide: 'IReservaRepository',
      useClass: ReservaRepository,
    },
    {
      provide: 'IFranjaRepository',
      useClass: FranjaRepository,
    },
    AuditoriaListener,
    NotificacionListener,
    MailService,
    ReservaProcessor,
  ],
})
export class AppModule {}
