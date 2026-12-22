import { mkdirSync, renameSync } from 'node:fs';
import { join, basename } from 'node:path';
import { folders } from './config.js';

export function sortFile(filePath, domain) {
    const clearDomain = domain.replace(/^www\./, '');
    const folder = folders[clearDomain] || 'other';
    const trageDir = join('downloads', folder);

    mkdirSync(trageDir, { recursive: true});
    renameSync(filePath, join(trageDir, basename(filePath)));
}