export function setupHandlers(bot) {
    bot.command('start', (ctx) => {
        ctx.reply('bot starting.');
    });
}