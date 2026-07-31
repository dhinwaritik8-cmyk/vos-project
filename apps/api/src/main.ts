import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app =
    await NestFactory.create<NestExpressApplication>(
      AppModule,
    );

  app.setGlobalPrefix('api');
  app.enableCors({
  origin: true,
  credentials: true,
});

 app.useStaticAssets(
  join(
    process.cwd(),
    'uploads'
  ),
  {
    prefix:'/uploads/',
  },
);

  app.useGlobalPipes(
    new ValidationPipe(),
  );

  await app.listen(3005);

  console.log(
    `🚀 API running on http://localhost:3005/api`,
  );
}

bootstrap();