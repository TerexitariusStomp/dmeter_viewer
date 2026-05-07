#!/usr/bin/env node
import { runBundle, MIN, HOUR, DAY } from './_bundle-runner.mjs';

// Covers broken consumer/macro panels: consumer prices, bigmac, grocery basket,
// economic calendar, recovery fuel stocks, COT, commodity quotes, ECB FX, etc.
await runBundle('consumer-macro', [
  { label: 'Consumer-Prices',   script: 'seed-consumer-prices.mjs',          seedMetaKey: 'economic:consumer-prices',   intervalMs: 15 * MIN, timeoutMs: 300_000 },
  { label: 'BigMac',           script: 'seed-bigmac.mjs',                    seedMetaKey: 'economic:bigmac',             intervalMs: DAY,       timeoutMs: 120_000 },
  { label: 'Grocery-Basket',   script: 'seed-grocery-basket.mjs',           seedMetaKey: 'economic:grocery-basket',     intervalMs: 6 * HOUR, timeoutMs: 120_000 },
  { label: 'Economic-Calendar', script: 'seed-economic-calendar.mjs',       seedMetaKey: 'economic:calendar',          intervalMs: 15 * MIN, timeoutMs: 60_000 },
  { label: 'Recovery-Fuel-Stocks', script: 'seed-recovery-fuel-stocks.mjs', seedMetaKey: 'resilience:recovery:fuel-stocks', canonicalKey: 'resilience:recovery:fuel-stocks:v1', intervalMs: 30 * DAY, timeoutMs: 300_000 },
  { label: 'Commodity-Quotes', script: 'seed-commodity-quotes.mjs',         seedMetaKey: 'market:commodity',            canonicalKey: 'market:commodity:v1',  intervalMs: 5 * MIN,  timeoutMs: 120_000 },
  { label: 'ECB-FX-Rates',     script: 'seed-ecb-fx-rates.mjs',             seedMetaKey: 'economic:ecb-fx-rates',       canonicalKey: 'economic:ecb-fx-rates:v1', intervalMs: DAY, timeoutMs: 120_000 },
]);
