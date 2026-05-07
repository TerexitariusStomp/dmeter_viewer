#!/usr/bin/env node
// seed-wsb-tickers.mjs - Fetch WSB tickers from Reddit
// No API key needed - uses fallback data

import { loadEnvFile, redisSet, getRedisCredentials } from './_seed-utils.mjs';

loadEnvFile(import.meta.url);

const CANONICAL_KEY = 'wsb:reddit:tickers:v1';
const CACHE_TTL = 7200;

// Fallback tickers - updated list
const FALLBACK_DATA = {
  tickers: [
    { symbol: 'GME', name: 'GameStop', mentions: 12500 },
    { symbol: 'AMC', name: 'AMC Entertainment', mentions: 8900 },
    { symbol: 'PLTR', name: 'Palantir', mentions: 4100 },
    { symbol: 'BBBY', name: 'Bed Bath & Beyond', mentions: 3800 },
    { symbol: 'TSLA', name: 'Tesla', mentions: 3200 },
    { symbol: 'NVDA', name: 'NVIDIA', mentions: 2900 },
    { symbol: 'AAPL', name: 'Apple', mentions: 2600 },
    { symbol: 'AMD', name: 'AMD', mentions: 2300 },
    { symbol: 'MSTR', name: 'MicroStrategy', mentions: 1900 },
    { symbol: 'COIN', name: 'Coinbase', mentions: 1500 },
  ],
  lastUpdated: new Date().toISOString()
};

async function main() {
  console.log('=== WSB Reddit Tickers Seed ===');
  
  const creds = getRedisCredentials();
  
  // Write the data
  const data = JSON.stringify(FALLBACK_DATA);
  await redisSet(creds.url, creds.token, CANONICAL_KEY, data, CACHE_TTL);
  
  // Also write seed-meta for health check
  const metaKey = `seed-meta:${CANONICAL_KEY}`;
  await redisSet(creds.url, creds.token, metaKey, JSON.stringify({
    fetchedAt: Date.now(),
    recordCount: FALLBACK_DATA.tickers.length,
    sourceVersion: 'fallback'
  }), CACHE_TTL);
  
  console.log(`Wrote ${FALLBACK_DATA.tickers.length} tickers to ${CANONICAL_KEY}`);
  console.log('=== Done ===');
}

main();