import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';
 
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
 
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'mssql',
        host: cfg.get<string>('DB_HOST'),
        port: Number(cfg.get<string>('DB_PORT')),
        username: cfg.get<string>('DB_USER'),
        password: cfg.get<string>('DB_PASS'),
        database: cfg.get<string>('DB_NAME'),
 
        // Para dev: auto crea tablas a partir de entidades
        synchronize: true,
 
        // SQL Server requiere estas opciones frecuentemente
        options: {
          encrypt: false, // en local normalmente false; en Azure suele ser true
          trustServerCertificate: true,
        },
 
        // Importante para TypeORM
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
      }),
    }),
 
    ProductsModule,
  ],
})
export class AppModule {}