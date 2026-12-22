import sqlite3

conn = sqlite3.connect('queue.db', timeout=10)
cursor = conn.cursor()

def get_pending():
    return cursor.execute("SELECT id, url FROM tasks WHERE status = 'pending'").fetchall()

def mark_done(task_id):
    cursor.execute("UPDATE tasks SET status = 'downloaded' WHERE id = ?", (task_id,))
    conn.commit()