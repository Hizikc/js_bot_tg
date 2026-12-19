import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('queue.db');
db.exec('CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, url TEXT, domain TEXT, status TEXT)');