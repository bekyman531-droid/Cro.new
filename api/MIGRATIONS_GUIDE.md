# Database Migrations Guide

## Overview

This guide explains how to manage database migrations in the Gaming Platform using TypeORM.

## Prerequisites

Ensure you have TypeORM CLI installed and configured:
```bash
npm install
```

## Creating Migrations

### Option 1: Auto-generate from Entities (Recommended)

Generate migrations automatically from entity changes:

```bash
npm run migration:generate -- -n InitialSchema
```

This creates a migration file in `src/migrations/` that reflects differences between your current database and entities.

### Option 2: Create Empty Migration

For manual migrations:
```bash
npm run typeorm migration:create src/migrations/InitialSchema
```

## Running Migrations

### Run all pending migrations:
```bash
npm run migration:run
```

### Run with auto-sync (for development):

Update `.env`:
```
DB_SYNCHRONIZE=true
DB_MIGRATIONS_RUN=true
```

## Reverting Migrations

### Revert the last migration:
```bash
npm run migration:revert
```

## Initial Database Setup

### Create the gaming_platform database:
```sql
CREATE DATABASE gaming_platform;
```

### Run TypeORM CLI to generate the schema:
```bash
npm run migration:run
```

## Entity-to-Migration Flow

### 1. Modify Entity File

Example: `src/entities/user.entity.ts`
```typescript
@Column({ type: 'varchar', length: 255 })
phoneNumber: string;  // New column
```

### 2. Generate Migration

```bash
npm run migration:generate -- -n AddPhoneNumberToUser
```

### 3. Review Generated Migration

Migration file example:
```typescript
export class AddPhoneNumberToUser1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "phoneNumber" varchar(255)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "phoneNumber"`,
    );
  }
}
```

### 4. Run Migration

```bash
npm run migration:run
```

## Common Migration Scenarios

### Adding a New Column

```typescript
export class AddNewColumnToTable1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "table_name" ADD COLUMN "new_column" type`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "table_name" DROP COLUMN "new_column"`,
    );
  }
}
```

### Modifying a Column

```typescript
export class ModifyColumnInTable1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "table_name" ALTER COLUMN "column_name" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "table_name" ALTER COLUMN "column_name" DROP NOT NULL`,
    );
  }
}
```

### Creating an Index

```typescript
export class CreateIndexOnTable1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE INDEX "idx_table_column" ON "table_name" ("column_name")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."idx_table_column"`,
    );
  }
}
```

### Adding a Unique Constraint

```typescript
export class AddUniqueConstraintToTable1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "table_name" ADD CONSTRAINT "uq_unique_column" UNIQUE ("column_name")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "table_name" DROP CONSTRAINT "uq_unique_column"`,
    );
  }
}
```

## Production Deployment

### 1. Environment Setup

Create a `.env.production` file:
```
DB_HOST=production-db-host
DB_PORT=5432
DB_USERNAME=prod_user
DB_PASSWORD=secure_password
DB_NAME=gaming_platform_prod
DB_SYNCHRONIZE=false
DB_MIGRATIONS_RUN=true
```

### 2. Run Migrations Before Deploy

```bash
NODE_ENV=production npm run migration:run
```

### 3. Backup Database Before Migration

```bash
pg_dump gaming_platform > backup_$(date +%s).sql
```

## Best Practices

1. **Always test migrations locally first** before running on production
2. **Never use DB_SYNCHRONIZE=true in production** - always use migrations
3. **Review generated migrations** for correctness before running
4. **Keep migrations small and focused** on a single change
5. **Name migrations descriptively** (e.g., `AddEmailVerificationToUsers`)
6. **Test both up and down** migrations before deploying
7. **Backup production database** before running migrations
8. **Document non-obvious migrations** with comments
9. **Use transactions** in migrations for data consistency
10. **Test migrations on a staging environment** first

## Troubleshooting

### Migration Fails

1. Check the error message
2. Review the migration file for SQL syntax errors
3. Revert the migration: `npm run migration:revert`
4. Fix the issue and regenerate

### Migration Stuck

1. Connect to database
2. Check `typeorm_migrations` table:
```sql
SELECT * FROM typeorm_migrations;
```
3. Manually mark as run (if safe):
```sql
UPDATE typeorm_migrations SET executed_on = now() WHERE name = 'MigrationName1234567890';
```

### Data Loss Prevention

Always include a `down()` method in migrations to allow rollback:

```typescript
export class SafeMigration1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Apply changes
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Revert changes
  }
}
```

## Checking Migration Status

View pending migrations:
```bash
npm run typeorm migration:show
```

View all migrations in the database:
```bash
psql gaming_platform -c "SELECT * FROM typeorm_migrations;"
```

## Resources

- [TypeORM Migrations Documentation](https://typeorm.io/migrations)
- [PostgreSQL Migrations Best Practices](https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis)
