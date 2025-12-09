import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import setupCors from '~core/cors/cors';

async function bootstrap() {
  const API_PORT = process.env.API_PORT!;

  const app = await NestFactory.create(AppModule);
  setupCors(app);

  await app.listen(API_PORT);
  console.log(`http://localhost:${API_PORT}`);

}
bootstrap();
