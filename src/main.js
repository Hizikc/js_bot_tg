import { Bot } from 'grammy';
import { SocksProxyAgent } from 'socks-proxy-agent';
import { token, proxyUrl } from './config.js';
import { setupHandlers } from './telegram.js';

const botConfig = proxyUrl
    ? { client: { baseFetchConfig: { agent: new SocksProxyAgent(proxyUrl) } } }
    : {};

const bot = new Bot(token, botConfig);

import './db.js';
setupHandlers(bot);
bot.start();
