#!/usr/bin/env node
import { runBundle, MIN, HOUR } from './_bundle-runner.mjs';

// Covers broken panels not addressed by domain-specific bundles:
// fearGreed, insights, sanctionsPressure, tradeFlows, customsRevenue,
// iranEvents, censorship, internetOutages, radiationWatch, spacecraft
await runBundle('intelligence', [
  { label: 'Fear-Greed',    script: 'seed-fear-greed.mjs',              seedMetaKey: 'sentiment:fear-greed',       canonicalKey: 'sentiment:fear-greed:v1',    intervalMs: 15 * MIN, timeoutMs: 60_000 },
  { label: 'Insights',      script: 'seed-insights.mjs',                seedMetaKey: 'intelligence:insights',      canonicalKey: 'intelligence:insights:v1', intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'Iran-Events',   script: 'seed-iran-events.mjs',             seedMetaKey: 'conflict:iran-events',       intervalMs: 30 * MIN, timeoutMs: 120_000 },
  { label: 'Sanctions',     script: 'seed-sanctions-pressure.mjs',       seedMetaKey: 'conflict:sanctions-pressure', intervalMs: 6 * HOUR, timeoutMs: 180_000 },
  { label: 'Trade-Flows',   script: 'seed-trade-flows.mjs',             seedMetaKey: 'trade:flows',                intervalMs: 6 * HOUR, timeoutMs: 180_000 },
  { label: 'Comtrade-Flows', script: 'seed-comtrade-bilateral-hs4.mjs', seedMetaKey: 'trade:comtrade-bilateral',   intervalMs: 6 * HOUR, timeoutMs: 600_000 },
  { label: 'Censorship',    script: 'seed-censorship-domain-categories.mjs', seedMetaKey: 'net:censorship-categories', intervalMs: 6 * HOUR, timeoutMs: 60_000 },
  { label: 'Internet-Outages', script: 'seed-internet-outages.mjs',       seedMetaKey: 'net:outages',                intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'Radiation-Watch', script: 'seed-radiation-watch.mjs',       seedMetaKey: 'nuclear:radiation-watch',    intervalMs: HOUR,      timeoutMs: 120_000 },
  { label: 'Space-Orbital-Objects', script: 'seed-tle-satellites.mjs',  seedMetaKey: 'space:tle-satellites',     canonicalKey: 'space:tle-satellites:v1',  intervalMs: 2 * HOUR, timeoutMs: 120_000 },
  { label: 'Space-Weather',  script: 'seed-nasa-open.mjs',              seedMetaKey: 'space:nasa-open',            intervalMs: HOUR,      timeoutMs: 120_000 },
]);
