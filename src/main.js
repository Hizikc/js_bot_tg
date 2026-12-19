import { Bot } from 'grammy';
import { SocksProxyAgent } from 'socks-proxy-agent';
import { token } from './config.js';
import { setupHandlers } from './telegram.js';

const botConfig = token.proxyUrl
    ? { client: { baseFetchConfig: { agent: new SocksProxyAgent(token.proxyUrl) } } }
    : {};

const bot = new Bot(token.token, botConfig);

import './db.js';
setupHandlers(bot);
bot.start();
