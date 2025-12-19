import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import cors from 'cors';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);


  app.use(helmet());

  app.enableCors(); 

  app.setGlobalPrefix('api');

  const PORT = 3001;
  await app.listen(PORT);
  console.log(`Backend running on http://localhost:${PORT}/api`);
}

bootstrap();
