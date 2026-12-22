import { exec } from 'node:child_process';
import { addTask } from './db.js';

export function setupHandlers(bot) {
    bot.command('start', (ctx) => {
        ctx.reply('online bot');
    });

    bot.on('message:text', (ctx) => {
        const url = ctx.message.text.trim();
        const domain = new URL(url).hostname;
        addTask(url, domain);

        exec('.venv\\Scripts\\python.exe src/downloand.py');
            sortFiles();
    });
}
