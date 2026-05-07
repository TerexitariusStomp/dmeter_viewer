#!/usr/bin/env node
import { runBundle, MIN, HOUR } from './_bundle-runner.mjs';

await runBundle('market', [
  // Equity & commodity quotes — core market data
  { label: 'Market-Quotes',      script: 'seed-market-quotes.mjs',      seedMetaKey: 'market:quotes',      canonicalKey: 'market:quotes:v1',          intervalMs: 5 * MIN,  timeoutMs: 180_000 },
  { label: 'Commodity-Quotes',  script: 'seed-commodity-quotes.mjs',  seedMetaKey: 'market:commodity',  canonicalKey: 'market:commodity:v1',       intervalMs: 5 * MIN,  timeoutMs: 120_000 },
  { label: 'FX-Rates',          script: 'seed-fx-rates.mjs',          seedMetaKey: 'market:fx',         canonicalKey: 'market:fx:v1',             intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'FX-YoY',            script: 'seed-fx-yoy.mjs',            seedMetaKey: 'market:fx-yoy',     canonicalKey: 'market:fx-yoy:v1',         intervalMs: 6 * HOUR, timeoutMs: 60_000 },
  { label: 'Market-Breadth',    script: 'seed-market-breadth.mjs',   seedMetaKey: 'market:breadth',    canonicalKey: 'market:breadth:v1',        intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'Sectors',           script: 'seed-sectors.mjs',           seedMetaKey: 'market:sectors',    canonicalKey: 'market:sectors:v1',         intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'COT',               script: 'seed-cot.mjs',               seedMetaKey: 'market:cot',        canonicalKey: 'market:cot:v1',             intervalMs: 12 * HOUR, timeoutMs: 300_000 },
  { label: 'Earnings-Calendar', script: 'seed-earnings-calendar.mjs', seedMetaKey: 'market:earnings',   canonicalKey: 'market:earnings:v1',       intervalMs: 6 * HOUR, timeoutMs: 120_000 },
  // Crypto & DeFi
  { label: 'Crypto-Quotes',     script: 'seed-crypto-quotes.mjs',     seedMetaKey: 'market:crypto',      canonicalKey: 'market:crypto:v1',         intervalMs: 5 * MIN,  timeoutMs: 120_000 },
  { label: 'Stablecoin-Markets', script: 'seed-stablecoin-markets.mjs', seedMetaKey: 'market:stablecoins', canonicalKey: 'market:stablecoins:v1',   intervalMs: 10 * MIN, timeoutMs: 120_000 },
  { label: 'Token-Panels',      script: 'seed-token-panels.mjs',      seedMetaKey: 'market:token-panels', canonicalKey: 'market:defi-tokens:v1',  intervalMs: 30 * MIN, timeoutMs: 120_000 },
  { label: 'Crypto-Sectors',    script: 'seed-crypto-sectors.mjs',   seedMetaKey: 'market:crypto-sectors', intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'Hyperliquid-Flow', script: 'seed-hyperliquid-flow.mjs',  seedMetaKey: 'market:hyperliquid-flow', canonicalKey: 'market:hyperliquid:flow:v1', intervalMs: 5 * MIN, timeoutMs: 60_000 },
  // ETFs & alternative flows
  { label: 'ETF-Flows',         script: 'seed-etf-flows.mjs',        seedMetaKey: 'market:etf-flows',  canonicalKey: 'market:etf-flows:v1',      intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'Gold-ETF-Flows',    script: 'seed-gold-etf-flows.mjs',   seedMetaKey: 'market:gold-etf-flows', canonicalKey: 'market:gold-etf-flows:v1', intervalMs: 2 * HOUR, timeoutMs: 60_000 },
  { label: 'Gold-CB-Reserves',  script: 'seed-gold-cb-reserves.mjs', seedMetaKey: 'market:gold-cb-reserves', canonicalKey: 'market:gold-cb-reserves:v1', intervalMs: 24 * HOUR, timeoutMs: 180_000 },
  // Alternative markets
  { label: 'Gulf-Quotes',       script: 'seed-gulf-quotes.mjs',       seedMetaKey: 'market:gulf-quotes', canonicalKey: 'market:gulf-quotes:v1', intervalMs: 10 * MIN, timeoutMs: 120_000 },
  { label: 'Prediction-Markets', script: 'seed-prediction-markets.mjs', seedMetaKey: 'market:prediction-markets', canonicalKey: 'market:prediction-markets:v1', intervalMs: 5 * MIN, timeoutMs: 120_000 },
  { label: 'WSB-Tickers',       script: 'seed-wsb-tickers.mjs',       seedMetaKey: 'market:wsb-tickers', canonicalKey: 'market:wsb-tickers:v1', intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'UV-Index',         script: 'seed-uv-index.mjs',          seedMetaKey: 'market:uv-index',   canonicalKey: 'market:uv-index:v1',       intervalMs: 6 * HOUR, timeoutMs: 60_000 },
]);
