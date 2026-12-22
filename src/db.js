import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('queue.db');

const columns = [
    'id INTEGER PRIMARY KEY AUTOINCREMENT',
    'url TEXT',
    'domain TEXT',
    'status TEXT',
    'file TEXT',
];

db.exec(`CREATE TABLE IF NOT EXISTS tasks (${columns.join(', ')})`);

export function addTask(url, domain, status = 'pending') {
    const fields = [
        'url',
        'domain',
        'status',
    ];

    const stmt = db.prepare(`INSERT INTO tasks (${fields.join(', ')}) VALUES (?, ?, ?)`);
    stmt.run(url, domain, status);
}

const errrorColumns = [
    'id INTEGER PRIMARY KEY AUTOINCREMENT',
    'url TEXT',
    'time TEXT',
];

db.exec(`CREATE TABLE IF NOT EXISTS errors (${errrorColumns.join(', ')})`);

export function addError(url) {
    const fields = [
        'url',
        'time',
    ];

    const stmt = db.prepare(`INSERT INTO errors (${fields.join(', ')}) VALUES (?, ?)`);
    stmt.run(url, new Date().toLocaleDateString());
}

export function getDownloadedTasks() {
    return db.prepare("SELECT id, domain, file FROM tasks WHERE status = 'downloaded'").all();
}

export function markDone(id) {
    db.prepare("UPDATE tasks SET status = 'done' WHERE id = ?").run(id);
}
