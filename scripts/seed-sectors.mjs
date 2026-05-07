#!/usr/bin/env node

/**
 * seed-sectors.mjs — Sector Summary Panel
 *
 * Populates `market:sectors:v2` using SPDR sector ETF prices (XLK, XLV, XLF, …).
 * Data shape: { sectors: [{ name, symbol, price, changePct, volume, approxMarketCap, description }] }
 *
 * Dual-write contract envelope + writes `seed-meta:market:sectors` for health checks.
 */

import { fetchYahooJson } from './_yahoo-fetch.mjs';
import { loadEnvFile, runSeed } from './_seed-utils.mjs';

loadEnvFile(import.meta.url);

const SECTOR_ETFS = [
  { symbol: 'XLK',  name: 'Technology',              description: 'Software, hardware, and IT services.' },
  { symbol: 'XLV',  name: 'Health Care',             description: 'Pharma, biotech, and healthcare equipment.' },
  { symbol: 'XLF',  name: 'Financials',              description: 'Banks, insurers, and asset managers.' },
  { symbol: 'XLI',  name: 'Industrials',             description: 'Aerospace, machinery, and transportation.' },
  { symbol: 'XLY',  name: 'Consumer Discretionary',  description: 'Retail, media, autos, and leisure.' },
  { symbol: 'XLP',  name: 'Consumer Staples',        description: 'Food, beverages, and household products.' },
  { symbol: 'XLE',  name: 'Energy',                  description: 'Oil, gas, and energy equipment.' },
  { symbol: 'XLB',  name: 'Materials',               description: 'Chemicals, metals, and mining.' },
  { symbol: 'XLRE', name: 'Real Estate',             description: 'REITs and property developers.' },
  { symbol: 'XLC',  name: 'Communication Services',  description: 'Telecom, media, and entertainment.' },
  { symbol: 'XLU',  name: 'Utilities',               description: 'Electricity, gas, and regulated utilities.' },
];

const YAHOO_BASE = 'https://query2.finance.yahoo.com/v8/finance/chart';

async function fetchSectorData(sym) {
  const url = `${YAHOO_BASE}/${sym}?range=3mo&interval=1d&includePrePost=false`;
  try {
    const raw = await fetchYahooJson(url, { label: `sectors-${sym}` });
    const result = raw?.chart?.result?.[0];
    if (!result) return null;

    const meta  = result.meta;
    const closes = result.indicators?.quote?.[0]?.close;
    const volumes = result.indicators?.quote?.[0]?.volume;
    if (!closes || closes.length === 0) return null;

    const i      = closes.length - 1;
    const iPrev  = i - 1;

    const price       = meta?.regularMarketPrice    ?? closes[i];
    const prevClose   = meta?.chartPreviousClose    ?? meta?.previousClose ?? (iPrev >= 0 ? closes[iPrev] : price);
    const changePct   = prevClose ? ((price - prevClose) / prevClose) * 100 : 0;
    const latestVol   = volumes?.[i] ?? 0;

    // Rough market-cap proxy
    const avgPrice    = closes.reduce((s, v) => s + v, 0) / closes.length;
    const avgVol      = (volumes?.filter(v => v != null).reduce((s, v) => s + v, 0) || 0) / closes.length;
    const approxMc    = Math.round(avgPrice * avgVol * 5);

    return { price, changePct, volume: latestVol, approxMarketCap: approxMc };
  } catch (e) {
    console.warn(`  [SECTORS] ${sym} error:`, e?.message ?? e);
    return null;
  }
}

async function fetchAndStash() {
  const sectors = [];

  for (const etf of SECTOR_ETFS) {
    const data = await fetchSectorData(etf.symbol);
    if (data) {
      sectors.push({
        name:            etf.name,
        symbol:          etf.symbol,
        price:           data.price,
        changePct:       Math.round(data.changePct * 100) / 100,
        volume:          data.volume,
        approxMarketCap: data.approxMarketCap,
        description:     etf.description,
      });
    }
    await new Promise(r => setTimeout(r, 300));
  }

  if (sectors.length === 0) {
    throw new Error('No sector ETF data fetched — aborting');
  }

  sectors.sort((a, b) => a.name.localeCompare(b.name));

  return {
    sectors,
    generatedAt: new Date().toISOString(),
    generatedBy: 'Hermes seed-sectors.mjs',
    sectorCount: sectors.length,
  };
}

function declareRecords(payload) {
  return Array.isArray(payload?.sectors) ? payload.sectors.length : 0;
}

const CANONICAL_KEY = 'market:sectors:v2';
const CACHE_TTL     = 3600;   // sectors move slowly — 1 h TTL

runSeed('market', 'sectors', CANONICAL_KEY, fetchAndStash, {
  validateFn:      data => Array.isArray(data?.sectors) && data.sectors.length >= 1,
  ttlSeconds:      CACHE_TTL,
  sourceVersion:   'yahoo-sector-etfs-v1',
  declareRecords,
  schemaVersion:   1,
  maxStaleMin:     120,
}).catch((err) => {
  const _cause = err.cause ? ` (cause: ${err.cause.message || err.cause.code || err.cause})` : '';
  console.error('FATAL:', (err.message || err) + _cause);
  process.exit(1);
});
