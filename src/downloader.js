import { mkdirSync, copyFileSync, unlinkSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { folders } from './config.js';
import { getDownloadedTasks, markDone } from './db.js';

export function sortFiles() {
    const baseDir = folders._path || 'downloads';

    for (const task of getDownloadedTasks()) {
        if (!task.file || !existsSync(task.file)) continue;

        const cleanDomain = task.domain.replace(/^www\./, '');
        const folder = folders[cleanDomain] || 'other';
        const targetDir = join(baseDir, folder);

        mkdirSync(targetDir, { recursive: true });
        copyFileSync(task.file, join(targetDir, basename(task.file)));
        unlinkSync(task.file);
        markDone(task.id);
    }
}
