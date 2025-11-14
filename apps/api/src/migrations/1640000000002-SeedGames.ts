import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedGames1640000000002 implements MigrationInterface {
  name = 'SeedGames1640000000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO games (id, name, type, status, description, house_edge, min_bet, max_bet, max_win, odds, created_at, updated_at)
      VALUES
        (gen_random_uuid(), 'Lucky Slots', 'slots', 'active', 'Classic slot machine with fruit symbols', 5.0, 0.1, 1000, 10000, '{"seven": 10, "diamond": 5, "cherry": 2, "lemon": 1.5, "orange": 1.2}', NOW(), NOW()),
        (gen_random_uuid(), 'European Roulette', 'roulette', 'active', 'Classic European roulette with single zero', 2.7, 0.5, 5000, 50000, '{"red": 2, "black": 2, "even": 2, "odd": 2, "low": 2, "high": 2, "number": 36}', NOW(), NOW()),
        (gen_random_uuid(), 'Blackjack 21', 'blackjack', 'active', 'Classic blackjack game', 1.0, 1.0, 2000, 20000, '{"blackjack": 2.5, "win": 2, "push": 1}', NOW(), NOW()),
        (gen_random_uuid(), 'Crash Game', 'crash', 'active', 'Multiplayer crash game with real-time odds', 5.0, 0.1, 1000, 10000, '{}', NOW(), NOW()),
        (gen_random_uuid(), 'Coin Toss', 'coin_toss', 'active', 'Simple 50/50 coin flip game', 1.0, 0.1, 5000, 50000, '{"heads": 2, "tails": 2}', NOW(), NOW()),
        (gen_random_uuid(), 'Dice Roll', 'dice', 'active', 'Predict if dice roll is over or under target', 1.0, 0.1, 5000, 50000, '{}', NOW(), NOW()),
        (gen_random_uuid(), 'Spin & Win', 'spin_win', 'active', 'Spin the wheel for instant prizes', 3.0, 0.5, 1000, 10000, '{"1": 2, "2": 3, "5": 5, "10": 10, "20": 20, "50": 50}', NOW(), NOW()),
        (gen_random_uuid(), 'Aviator', 'aviator', 'active', 'Fly the plane and cash out before it crashes', 5.0, 0.1, 1000, 10000, '{}', NOW(), NOW())
      ON CONFLICT DO NOTHING;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM games WHERE type IN ('slots', 'roulette', 'blackjack', 'crash', 'coin_toss', 'dice', 'spin_win', 'aviator')`);
  }
}
