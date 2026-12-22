import { execFile } from 'node:child_process';
import { addTask } from './db.js';
import { sortFiles } from './downloader.js';

export function setupHandlers(bot) {
    bot.command('start', (ctx) => {
        ctx.reply('online bot');
    });

    bot.on('message:text', (ctx) => {
        const url = ctx.message.text.trim();
        const domain = new URL(url).hostname;
        addTask(url, domain);

        const child = execFile('.venv\\Scripts\\python.exe', ['src/download.py'], { windowsHide: true }, () => {
            sortFiles();
        });

        child.stdout.pipe(process.stdout);
        child.stderr.pipe(process.stderr);
    });
}
