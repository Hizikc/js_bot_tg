import { Bot } from 'grammy';
import { SocksProxyAgent } from 'socks-proxy-agent';
import { token } from './config.js';

const botConfig = token.proxyUrl
    ? { client: { baseFetchConfig: { agent: new SocksProxyAgent(proxyUrl) } } }
    : {};

const bot = new Bot(token, botConfig);

bot.start()