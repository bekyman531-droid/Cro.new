import { registerAs } from '@nestjs/config';

export interface AdminConfig {
  user: string;
  password: string;
}

export default registerAs('admin', (): AdminConfig => ({
  user: process.env.ADMIN_USER,
  password: process.env.ADMIN_PASSWORD,
}));