import crypto from 'node:crypto';
import fs from 'node:fs';

try {
  process.loadEnvFile('.env');
} catch {
  // .env is optional if variables are already set in the environment
}

const APP_KEY = process.env.ALIEXPRESS_APP_KEY;
const APP_SECRET = process.env.ALIEXPRESS_APP_SECRET;
const AUTH_CODE = process.env.ALIEXPRESS_AUTH_CODE;

if (!APP_KEY || !APP_SECRET || !AUTH_CODE) {
  console.error('Missing ALIEXPRESS_APP_KEY, ALIEXPRESS_APP_SECRET, or ALIEXPRESS_AUTH_CODE in .env');
  process.exit(1);
}

const params = {
  app_key: APP_KEY,
  code: AUTH_CODE,
  sign_method: 'sha256',
  timestamp: Date.now().toString(),
};

const apiPath = '/auth/token/create';
const sorted = Object.keys(params)
  .sort()
  .map((k) => `${k}${params[k]}`)
  .join('');

params.sign = crypto
  .createHmac('sha256', APP_SECRET)
  .update(apiPath + sorted)
  .digest('hex')
  .toUpperCase();

const res = await fetch(
  `https://api-sg.aliexpress.com/rest${apiPath}?` +
    new URLSearchParams(params).toString()
);

const data = await res.json();

if (!data.access_token) {
  console.error('Failed to get token:', data);
  process.exit(1);
}

let envContent = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : '';

const upsertEnv = (content, key, value) => {
  const regex = new RegExp(`^${key}=.*$`, 'm');
  if (regex.test(content)) {
    return content.replace(regex, `${key}=${value}`);
  }
  return `${content.trimEnd()}\n${key}=${value}\n`;
};

envContent = upsertEnv(envContent, 'ALIEXPRESS_ACCESS_TOKEN', data.access_token);
if (data.refresh_token) {
  envContent = upsertEnv(envContent, 'ALIEXPRESS_REFRESH_TOKEN', data.refresh_token);
}

fs.writeFileSync('.env', envContent);
console.log('Success! Saved ALIEXPRESS_ACCESS_TOKEN and ALIEXPRESS_REFRESH_TOKEN to .env');
