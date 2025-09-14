# Database Migrations

This folder contains SQL migration scripts for the PioneerOS Agency Management System database.

## Migration Process

1. **Create Migration**: Create a new SQL file with timestamp prefix
   ```
   YYYYMMDD_HHMMSS_description.sql
   ```

2. **Run Migration**: Execute the SQL against your Supabase database
   - Go to Supabase Dashboard → SQL Editor
   - Copy and paste the migration SQL
   - Run the query

3. **Track Migration**: Update the migrations log in this README

## Current Schema

### Core Tables

1. **employees** - Employee information and relationships
2. **departments** - Department definitions
3. **roles** - Role definitions with permissions
4. **clients** - Client company information
5. **projects** - Client projects and assignments
6. **leads** - Sales pipeline and lead tracking
7. **monthly_reports** - Monthly tactical updates
8. **monthly_report_entries** - Individual report line items
9. **quarterly_reports** - Auto-generated quarterly reviews
10. **audit_logs** - System activity tracking

### Relationships

- employees → departments (many-to-one)
- employees → roles (many-to-one)
- projects → clients (many-to-one)
- monthly_reports → employees (many-to-one)
- monthly_report_entries → monthly_reports (many-to-one)

## Migration Log

| Date | File | Description | Status |
|------|------|-------------|--------|
| 2024-01-01 | 20240101_000000_initial_schema.sql | Initial database schema | Pending |

## Best Practices

1. Always backup before running migrations
2. Test migrations on staging first
3. Include rollback instructions
4. Document breaking changes
5. Use transactions for complex migrations