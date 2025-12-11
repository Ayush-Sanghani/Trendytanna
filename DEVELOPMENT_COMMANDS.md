# Trendytanna Development Commands Reference

This file contains all terminal commands you'll need during development, including Prisma commands, Next.js commands, and other useful development tools.

---

## 📦 Prisma Database Commands

### Schema & Client Generation

#### Generate Prisma Client
```bash
npm run db:generate
# OR
npx prisma generate
```
**What it does:** Generates TypeScript types for all your database models. Run this after every schema change.
**When to use:** After modifying `prisma/schema.prisma` file.

---

#### Validate Prisma Schema
```bash
npx prisma validate
```
**What it does:** Checks your schema for syntax errors, missing relations, or invalid field types.
**When to use:** Before generating client or pushing to database.

---

#### Format Prisma Schema
```bash
npx prisma format
```
**What it does:** Automatically formats your `schema.prisma` file for consistent styling.
**When to use:** After manual edits to keep code style consistent.

---

### Database Migration Commands

#### Push Schema to Database (Development)
```bash
npm run db:push
# OR
npx prisma db push
```
**What it does:** Pushes your schema changes directly to the database without creating migration files. Fast for development.
**When to use:** During development when you want quick schema updates.
**⚠️ Warning:** This doesn't create migration files, so use `db:migrate` for production.

---

#### Create Migration (Production)
```bash
npm run db:migrate
# OR
npx prisma migrate dev
# OR with custom name
npx prisma migrate dev --name migration_name
```
**What it does:** Creates versioned migration files and applies them to your database. Safe for production.
**When to use:** Before deploying to production or when you want to track schema changes.
**Example:** `npx prisma migrate dev --name add_user_phone_field`

---

#### Apply Migrations (Production)
```bash
npx prisma migrate deploy
```
**What it does:** Applies pending migrations to production database without creating new ones.
**When to use:** In production environment to apply migrations created in development.

---

#### Check Migration Status
```bash
npx prisma migrate status
```
**What it does:** Shows which migrations have been applied and which are pending.
**When to use:** To check if your database is in sync with migrations.

---

#### Reset Database (⚠️ DANGER: Deletes all data)
```bash
npx prisma migrate reset
```
**What it does:** Drops the database, recreates it, and applies all migrations. Also runs seed script if configured.
**When to use:** When you want to start fresh with test data.
**⚠️ WARNING:** This deletes ALL data in your database!

---

### Database Inspection Commands

#### Open Prisma Studio (Visual Database Editor)
```bash
npm run db:studio
# OR
npx prisma studio
```
**What it does:** Opens a web-based visual database editor at `http://localhost:5555`. View and edit data through a GUI.
**When to use:** To view/edit database records, test queries, or debug data issues.

---

#### View Database Schema
```bash
npx prisma db pull
```
**What it does:** Pulls the current database schema and updates your `schema.prisma` file to match.
**When to use:** When database was modified outside of Prisma (e.g., manually in SQL).

---

#### Introspect Database
```bash
npx prisma db pull --force
```
**What it does:** Forces introspection of database and overwrites schema file.
**When to use:** When you need to sync schema file with existing database structure.

---

### Seed Database (Optional)

#### Seed Database with Initial Data
```bash
npm run db:seed
# OR
npx prisma db seed
```
**What it does:** Runs seed script to populate database with initial/test data.
**When to use:** After resetting database or setting up new environment.
**Note:** Requires seed script configuration in `package.json`.

---

## 🚀 Next.js Development Commands

### Development Server

#### Start Development Server
```bash
npm run dev
```
**What it does:** Starts Next.js development server at `http://localhost:3000` with hot reload.
**When to use:** During active development. Keep this running while coding.

---

#### Build for Production
```bash
npm run build
```
**What it does:** Creates optimized production build of your Next.js application.
**When to use:** Before deploying or testing production build locally.

---

#### Start Production Server
```bash
npm run start
```
**What it does:** Starts Next.js production server (must run `npm run build` first).
**When to use:** To test production build locally.

---

### Code Quality

#### Run ESLint
```bash
npm run lint
```
**What it does:** Checks your code for linting errors and code quality issues.
**When to use:** Before committing code or to find potential bugs.

---

#### Format Code with Prettier
```bash
npx prettier --write "**/*.{ts,tsx,js,jsx,json,md}"
```
**What it does:** Automatically formats all code files according to Prettier rules.
**When to use:** To format code before committing.

---

#### Check Code Formatting
```bash
npx prettier --check "**/*.{ts,tsx,js,jsx,json,md}"
```
**What it does:** Checks if code is properly formatted without making changes.
**When to use:** In CI/CD or before committing to ensure consistent formatting.

---

## 🗄️ Database Management Commands

### PostgreSQL Commands (if using local PostgreSQL)

#### Connect to PostgreSQL Database
```bash
psql -U username -d trendytanna
# OR
psql -U trendytanna -d trendytanna
```
**What it does:** Opens PostgreSQL command-line interface.
**When to use:** To run SQL queries directly or inspect database.

---

#### List All Databases
```bash
psql -U postgres -l
# OR
sudo -u postgres psql -l
```
**What it does:** Shows all PostgreSQL databases.
**When to use:** To verify database exists or see all databases.

---

#### Check PostgreSQL Status (Arch Linux)
```bash
sudo systemctl status postgresql
```
**What it does:** Shows if PostgreSQL service is running.
**When to use:** If database connection fails.

---

#### Start PostgreSQL Service (Arch Linux)
```bash
sudo systemctl start postgresql
```
**What it does:** Starts PostgreSQL service.
**When to use:** If PostgreSQL is not running.

---

#### Enable PostgreSQL on Boot (Arch Linux)
```bash
sudo systemctl enable postgresql
```
**What it does:** Makes PostgreSQL start automatically on system boot.
**When to use:** One-time setup to ensure database is always available.

---

## 📁 File & Directory Commands

### View Schema File
```bash
cat prisma/schema.prisma
```

### View First N Lines of Schema
```bash
head -50 prisma/schema.prisma
```

### Count Models in Schema
```bash
grep -c "^model " prisma/schema.prisma
```

### List All Model Names
```bash
grep "^model " prisma/schema.prisma | sed 's/model //' | sed 's/ {.*//'
```

### View Environment Variables
```bash
cat .env.local | grep DATABASE_URL
```

### Check if File Exists
```bash
ls -lh prisma/schema.prisma
```

---

## 🔧 Utility Commands

### Check Node.js Version
```bash
node --version
```

### Check npm Version
```bash
npm --version
```

### Check Prisma Version
```bash
npx prisma --version
```

### Check Next.js Version
```bash
npx next --version
```

### List All npm Scripts
```bash
npm run
```

### Install Dependencies
```bash
npm install
```

### Install Specific Package
```bash
npm install package-name
```

### Install Dev Dependency
```bash
npm install -D package-name
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Remove node_modules and Reinstall
```bash
rm -rf node_modules package-lock.json && npm install
```

---

## 🐛 Debugging Commands

### Check Database Connection
```bash
npx prisma db pull
```
**What it does:** Attempts to connect and pull schema. Will fail if connection is wrong.

### View Prisma Logs
```bash
# Add to schema.prisma datasource:
# log = ["query", "info", "warn", "error"]
```
**What it does:** Enables query logging to see all database queries.

### Check TypeScript Errors
```bash
npx tsc --noEmit
```
**What it does:** Type-checks your TypeScript code without building.

---

## 📝 Git Commands (Optional)

### Check Git Status
```bash
git status
```

### Add All Changes
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Your commit message"
```

### Push to Remote
```bash
git push
```

### View Git Log
```bash
git log --oneline
```

---

## 🔄 Common Development Workflows

### Complete Schema Update Workflow
```bash
# 1. Edit schema.prisma
# 2. Validate schema
npx prisma validate

# 3. Format schema
npx prisma format

# 4. Generate client
npm run db:generate

# 5. Push to database
npm run db:push
```

### Production Migration Workflow
```bash
# 1. Edit schema.prisma
# 2. Validate schema
npx prisma validate

# 3. Create migration
npm run db:migrate
# Enter migration name when prompted

# 4. Generate client
npm run db:generate

# 5. In production, apply migrations
npx prisma migrate deploy
```

### Fresh Start Workflow
```bash
# 1. Reset database (⚠️ deletes all data)
npx prisma migrate reset

# 2. Start development server
npm run dev

# 3. Open Prisma Studio in another terminal
npm run db:studio
```

### Debugging Database Issues
```bash
# 1. Check database connection
cat .env.local | grep DATABASE_URL

# 2. Check PostgreSQL is running
sudo systemctl status postgresql

# 3. Open Prisma Studio to inspect data
npm run db:studio

# 4. Check migration status
npx prisma migrate status
```

---

## 📋 Quick Reference Cheat Sheet

### Most Used Commands
```bash
# Development
npm run dev                    # Start dev server
npm run db:studio              # Open database editor
npm run db:push                # Update database schema

# Schema Changes
npx prisma validate            # Check schema
npx prisma format              # Format schema
npm run db:generate            # Generate types
npm run db:push                # Apply to database

# Production
npm run build                  # Build for production
npm run start                  # Start production server
npm run db:migrate             # Create migration
```

---

## ⚠️ Important Notes

1. **Always validate schema** before pushing to database
2. **Use `db:push` for development**, `db:migrate` for production
3. **Generate client** after every schema change
4. **Never commit** `.env.local` file (contains secrets)
5. **Backup database** before running `migrate reset`
6. **Check DATABASE_URL** if connection fails

---

## 🆘 Troubleshooting

### Database Connection Error
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Check DATABASE_URL in .env.local
cat .env.local | grep DATABASE_URL

# Test connection
npx prisma db pull
```

### Prisma Client Not Found
```bash
# Regenerate Prisma Client
npm run db:generate
```

### Migration Conflicts
```bash
# Check migration status
npx prisma migrate status

# Reset if needed (⚠️ deletes data)
npx prisma migrate reset
```

### TypeScript Errors After Schema Change
```bash
# Regenerate Prisma Client
npm run db:generate

# Restart TypeScript server in your IDE
```

---

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

**Last Updated:** 2024
**Project:** Trendytanna E-Commerce Platform
