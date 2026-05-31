require('dotenv').config();
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function runSeed() {
  try {
    console.log('Conectando ao banco de dados...');
    const client = await pool.connect();
    
    // Ler os SQLs
    const schemaSql = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf-8');
    const seedSql = fs.readFileSync(path.join(__dirname, '../database/seed.sql'), 'utf-8');

    console.log('Criando schema.sql (tabelas e triggers)...');
    await client.query(schemaSql);

    console.log('Inserindo seed.sql (dados iniciais)...');
    await client.query(seedSql);

    console.log('✅ Seed executado com sucesso!');
    client.release();
  } catch (err) {
    console.error('❌ Erro ao executar o seed:', err);
  } finally {
    await pool.end();
  }
}

runSeed();
