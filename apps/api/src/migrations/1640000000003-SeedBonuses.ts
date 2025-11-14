import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedBonuses1640000000003 implements MigrationInterface {
  name = 'SeedBonuses1640000000003';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO bonuses (id, code, name, description, type, status, amount, percentage, min_deposit, max_bonus, wagering_requirement, duration, is_one_time, created_at, updated_at)
      VALUES
        (gen_random_uuid(), 'WELCOME100', 'Welcome Bonus', 'Get 100% bonus on your first deposit up to $100', 'welcome', 'active', 100, 100.0, 10, 100, 30, 30, true, NOW(), NOW()),
        (gen_random_uuid(), 'DEPOSIT50', 'Deposit Bonus', 'Get 50% bonus on deposits over $20', 'deposit', 'active', 0, 50.0, 20, 200, 25, 30, false, NOW(), NOW()),
        (gen_random_uuid(), 'DAILY5', 'Daily Login Bonus', 'Get $5 bonus for daily login', 'daily_login', 'active', 5, 0, 0, 0, 10, 1, true, NOW(), NOW()),
        (gen_random_uuid(), 'FRIEND10', 'Referral Bonus', 'Get $10 for each friend who deposits $10+', 'referral', 'active', 10, 0, 0, 0, 1, 1, true, NOW(), NOW()),
        (gen_random_uuid(), 'LUCKY777', 'Lucky Promo', 'Special promo code for $7 bonus', 'promo_code', 'active', 7, 0, 0, 0, 20, 1, true, NOW(), NOW())
      ON CONFLICT DO NOTHING;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM bonuses WHERE code IN ('WELCOME100', 'DEPOSIT50', 'DAILY5', 'FRIEND10', 'LUCKY777')`);
  }
}
