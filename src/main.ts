import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
 
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
 
  app.enableCors({ origin: true, credentials: true });
 
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
 
  const config = new DocumentBuilder()
    .setTitle('ERP API')
    .setDescription('Documentación de endpoints (Products CRUD)')
    .setVersion('1.0.0')
    .addTag('products')
    .build();
 
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
 
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3000);
}
bootstrap();
