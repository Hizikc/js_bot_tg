import { Databasesync } from 'node:sqlite';

const db = new Databasesync('queue.db');
db.exec('CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMERY KEY, chat_id INTEGER, url TEXT, status TEXT)')