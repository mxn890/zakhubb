import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { pool } from '../config/database.js';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('✅ Connected to Neon PostgreSQL database');
    console.log('🔄 Starting database migration...');

    // Transaction start
    await client.query('BEGIN');

    // Execute Main Schema
    console.log('⏳ Executing schema.sql...');
    const schema = readFileSync(join(__dirname, 'schema.sql'), 'utf-8');
    await client.query(schema);
    console.log('✅ Main schema successful');

    // Execute Payment Schema
    console.log('⏳ Executing payment-schema.sql...');
    const paymentSchema = readFileSync(join(__dirname, 'payment-schema.sql'), 'utf-8');
    await client.query(paymentSchema);
    console.log('✅ Payment schema successful');

    // Commit changes
    await client.query('COMMIT');
    console.log('🎉 ALL MIGRATIONS COMPLETED SUCCESSFULLY!');

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    client.release();
    process.exit(0);
  }
}

migrate();