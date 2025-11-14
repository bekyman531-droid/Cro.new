import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import * as compression from 'compression';
import * as cors from 'cors';

import { AppModule } from './app.module';
import { logger } from './common/utils/logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  const configService = app.get(ConfigService);
  const appConfig = configService.get('app');
  const adminConfig = configService.get('admin');

  // Security middleware
  app.use(helmet());
  app.use(compression());
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
      credentials: true,
    }),
  );

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // API prefix
  app.setGlobalPrefix(appConfig.apiPrefix);

  // Swagger documentation with basic auth
  const config = new DocumentBuilder()
    .setTitle('Backend Base API')
    .setDescription('Secure, extensible NestJS foundation for backend services')
    .setVersion('1.0')
    .addBearerAuth()
    .addBasicAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  // Add basic auth middleware for Swagger
  app.use('/api-docs', (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Basic ')) {
      res.setHeader('WWW-Authenticate', 'Basic realm="Swagger"');
      return res.status(401).json({ message: 'Authentication required' });
    }

    const base64Credentials = authHeader.split(' ')[1];
    const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
    const [username, password] = credentials.split(':');

    if (username !== adminConfig.user || password !== adminConfig.password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    next();
  });

  SwaggerModule.setup('api-docs', app, document, {
    customSiteTitle: 'Backend Base API Documentation',
    customCss: '.swagger-ui .topbar { display: none }',
    customfavIcon: '/favicon.ico',
  });

  // Health check endpoint (outside API prefix) - will be handled by the health module

  const port = appConfig.port;
  await app.listen(port);

  logger.info(`🚀 Application is running on: http://localhost:${port}/${appConfig.apiPrefix}`);
  logger.info(`📚 API Documentation: http://localhost:${port}/api-docs (Basic Auth: ${adminConfig.user}/${adminConfig.password})`);
  logger.info(`🏥 Health Check: http://localhost:${port}/health`);
}

bootstrap().catch((error: any) => {
  logger.error({ error }, 'Failed to start application');
  process.exit(1);
});