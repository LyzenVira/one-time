import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { constants } from './constants';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configuration = new DocumentBuilder()
    .setTitle('Swagger backend')
    .setDescription(
      'Swagger backend documentation of endpoints for [authentication] modules',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();

    const document = SwaggerModule.createDocument(app, configuration);
    SwaggerModule.setup('api', app, document);

  app.enableCors({
    origin: constants.FRONTEND_URLS,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Origin',
      'Accept',
      'X-API-KEY',
      'X-NONCE',
      'X-SIGNATURE',
      'X-TIMESTAMP',
    ],
    exposedHeaders: ['Content-Range', 'X-Total-Count', 'Set-Cookie'],
    credentials: true,
    withCredentials: true,
  });

  await app.listen(constants.APP_PORT, () => {
    console.log(`The server is running on ${constants.BASE_URL}`);
  });
}
bootstrap();
