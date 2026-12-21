import { readFileSync, existsSync } from 'node:fs';

export const token = {
    token: process.env.BOT_TOKEN
};

export const proxyUrl = {
    proxyUrl: process.env.PROXY_URL
};

export const folders = existsSync('folders.json')
    ? JSON.parse(readFileSync('folders.json', 'utf8'))
    : {};