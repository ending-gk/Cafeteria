
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

console.log('CAMINHO DO BANCO:', path.join(__dirname, '..', 'cafeteria_banco.db'));

const db = new sqlite3.Database(
    path.join(__dirname, '..', 'cafeteria_banco.db'),
    (erro) => {
        if (erro) {
            console.error('Erro ao conectar:', erro.message);
        } else {
            console.log('Banco SQLite conectado!');
        }
    }
);

// Ativar chaves estrangeiras
db.run('PRAGMA foreign_keys = ON');

// Criar tabela de pedidos
db.run(`
    CREATE TABLE IF NOT EXISTS pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente_id INTEGER NOT NULL,
        valor REAL NOT NULL,
        valor_total REAL NOT NULL,
        data_pedido DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (cliente_id) REFERENCES clientes(id)
    )
`, (erro) => {
    if (erro) {
        console.error('Erro ao criar tabela de pedidos:', erro.message);
        return;
    }

    // Verificar se a coluna valor_total existe
    db.run(
        'ALTER TABLE pedidos ADD COLUMN valor_total REAL',
        (erro) => {
            if (erro && !erro.message.includes('duplicate column name')) {
                console.error('Erro ao adicionar coluna:', erro.message);
            } else {
                console.log('Coluna valor_total verificada!');
            }
        }
    );
});

// Criar tabela de cupons utilizados
db.run(`
    CREATE TABLE IF NOT EXISTS cupons_utilizados (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente_id INTEGER NOT NULL,
        cupom_nome TEXT NOT NULL,
        pedido_id INTEGER,
        FOREIGN KEY (cliente_id) REFERENCES clientes(id),
        FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
        UNIQUE (cliente_id, cupom_nome)
    )
`, (erro) => {
    if (erro) {
        console.error('Erro ao criar tabela de cupons:', erro.message);
    } else {
        console.log('Tabela de cupons criada!');
    }
});

db.run(`
    CREATE TABLE IF NOT EXISTS administradores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        codigo_admin TEXT NOT NULL UNIQUE
    )
`, (erro) => {
    if (erro) {
        console.error('Erro ao criar tabela de administradores:', erro.message);
    } else {
        console.log('Tabela de administradores criada!');
    }
});

module.exports = db;
