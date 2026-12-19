import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('queue.db');

const columns = [
    'id INTEGER PRIMARY KEY AUTOINCREMENT',
    'url TEXT',
    'domain TEXT',
    'status TEXT',
];

db.exec(`CREATE TABLE IF NOT EXISTS tasks (${columns.join(', ')})`);