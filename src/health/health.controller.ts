import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';
import { TerminusModule, HealthCheck, HealthCheckService } from '@nestjs/terminus';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly healthService: HealthService,
  ) {}

  @Get()
  @HealthCheck()
  @ApiOperation({ summary: 'Check application health' })
  @ApiResponse({ status: 200, description: 'Application is healthy' })
  async check() {
    return this.health.check([
      async () => ({
        app: {
          status: 'up',
          info: { status: await this.healthService.checkApplication() },
        },
      }),
      async () => ({
        database: {
          status: (await this.healthService.checkDatabase()) ? 'up' : 'down',
          info: { status: await this.healthService.checkDatabase() },
        },
      }),
    ]);
  }

  @Get('readiness')
  @ApiOperation({ summary: 'Check application readiness' })
  @ApiResponse({ status: 200, description: 'Application is ready' })
  @ApiResponse({ status: 503, description: 'Application is not ready' })
  async readiness() {
    const dbHealthy = await this.healthService.checkDatabase();
    const appHealthy = await this.healthService.checkApplication();

    return {
      status: dbHealthy && appHealthy ? 'ready' : 'not ready',
      checks: {
        database: dbHealthy ? 'ready' : 'not ready',
        application: appHealthy ? 'ready' : 'not ready',
      },
      timestamp: new Date().toISOString(),
    };
  }

  @Get('liveness')
  @ApiOperation({ summary: 'Check application liveness' })
  @ApiResponse({ status: 200, description: 'Application is alive' })
  async liveness() {
    return {
      status: 'alive',
      timestamp: new Date().toISOString(),
    };
  }
}