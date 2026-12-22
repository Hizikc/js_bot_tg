import { mkdirSync, renameSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { folders } from './config.js';
import { getDownloadedTasks, markDone } from './db.js';

export function sortFiles() {
    for (const task of getDownloadedTasks()) {
        if (!task.file || !existsSync(task.file)) continue;

        const cleanDomain = task.domain.replace(/^www\./, '');
        const folder = folders[cleanDomain] || 'other';
        const targetDir = join('downloads', folder);

        mkdirSync(targetDir, { recursive: true });
        renameSync(task.file, join(targetDir, basename(task.file)));
        markDone(task.id);
    }
}
