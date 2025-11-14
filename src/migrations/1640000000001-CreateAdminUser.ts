import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAdminUser1640000000001 implements MigrationInterface {
  name = 'CreateAdminUser1640000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create admin user with default password
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@betting.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123456';
    
    await queryRunner.query(`
      INSERT INTO users (id, email, password, role, status, kyc_status, is_email_verified, is_phone_verified, created_at, updated_at)
      VALUES (
        gen_random_uuid(),
        '${adminEmail}',
        crypt('${adminPassword}', gen_salt('bf')),
        'admin',
        'active',
        'verified',
        true,
        true,
        NOW(),
        NOW()
      )
      ON CONFLICT (email) DO NOTHING;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM users WHERE email = '${process.env.ADMIN_EMAIL || 'admin@betting.com'}'
    `);
  }
}
