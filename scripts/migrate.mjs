// Creates the tables used by the auth routes.
//
// Run with: npm run db:migrate
//
// This is deliberately kept out of the Worker runtime: Cloudflare Workers must not
// create TCP connections in global scope, and running DDL on every cold start is
// wasteful (and slower through Hyperdrive).
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error('DATABASE_URL is not set. Add it to .env.local or export it first.');
  process.exit(1);
}

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

const statements = [
  // Add verified column if it doesn't exist
  `
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'verified') THEN
        ALTER TABLE users ADD COLUMN verified BOOLEAN DEFAULT false;
      END IF;
    END $$;
  `,
  // Create verification_tokens table
  `
    CREATE TABLE IF NOT EXISTS verification_tokens (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      token VARCHAR(255) UNIQUE NOT NULL,
      expires_at TIMESTAMP NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `,
  // Create users table if it doesn't exist
  `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(50),
      password VARCHAR(255) NOT NULL,
      verified BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `,
];

try {
  for (const statement of statements) {
    await pool.query(statement);
  }
  console.log('Database initialized: all tables ready');
} catch (error) {
  console.error('Database initialization error:', error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
