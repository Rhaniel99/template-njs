import 'dotenv/config';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import sequelize from './sequelize.js';

async function seed() {

}

seed().catch(err => {
  console.error("❌ Erro no seed:", err);
  process.exit(1);
});