import pool from './database.js';

async function createTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS produtos_Guilherme (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      size VARCHAR(50),
      color VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await pool.query(query);
    console.log('Tabela "produtos_Guilherme" verificada/criada com sucesso.');
  } catch (error) {
    console.error('Erro ao criar tabela:', error);
  }
}

createTable();
