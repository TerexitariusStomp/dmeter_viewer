#!/usr/bin/env node
import { runBundle, MIN, HOUR } from './_bundle-runner.mjs';

// Covers weather, disasters, fires, aviation — broken climate panels
await runBundle('weather', [
  { label: 'Open-Meteo-Weather',   script: 'seed-open-meteo-weather.mjs',     seedMetaKey: 'climate:open-meteo-weather',   intervalMs: 30 * MIN, timeoutMs: 300_000 },
  { label: 'Open-Meteo-AirQuality', script: 'seed-open-meteo-air-quality.mjs', seedMetaKey: 'climate:open-meteo-aq',        intervalMs: 30 * MIN, timeoutMs: 300_000 },
  { label: 'Aviation-Weather',     script: 'seed-aviationweather.mjs',         seedMetaKey: 'aviation:weather',            intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'Aviation-Delays',      script: 'seed-aviation.mjs',                seedMetaKey: 'aviation:delays',             intervalMs: 15 * MIN, timeoutMs: 180_000 },
  { label: 'NASA-Fire-Detections', script: 'seed-fire-detections.mjs',         seedMetaKey: 'climate:fire-detections',     intervalMs: 30 * MIN, timeoutMs: 300_000 },
  { label: 'Forecasts',            script: 'seed-forecasts.mjs',              seedMetaKey: 'climate:forecasts',           intervalMs: 3 * HOUR, timeoutMs: 300_000 },
  { label: 'Weather-Alerts',       script: 'seed-weather-alerts.mjs',         seedMetaKey: 'climate:weather-alerts',      intervalMs: 30 * MIN, timeoutMs: 180_000 },
  { label: 'NOAA-NWS-Alerts',     script: 'seed-noaa-nws-alerts.mjs',        seedMetaKey: 'climate:noaa-nws-alerts',     intervalMs: 10 * MIN, timeoutMs: 180_000 },
  { label: 'NOAA-NWS-Forecast',   script: 'seed-noaa-nws-forecast.mjs',      seedMetaKey: 'climate:noaa-nws-forecast',   intervalMs: 3 * HOUR, timeoutMs: 180_000 },
  { label: 'DWD-Weather',         script: 'seed-dwd-weather.mjs',             seedMetaKey: 'climate:dwd-weather',          intervalMs: 30 * MIN, timeoutMs: 180_000 },
  { label: 'HKO-Weather',         script: 'seed-hko-weather.mjs',             seedMetaKey: 'climate:hko-weather',          intervalMs: 30 * MIN, timeoutMs: 120_000 },
  { label: 'SG-Weather',          script: 'seed-sg-weather.mjs',              seedMetaKey: 'climate:sg-weather',           intervalMs: 30 * MIN, timeoutMs: 120_000 },
  { label: 'Aare-River',          script: 'seed-aare-river.mjs',              seedMetaKey: 'climate:aare-river',           intervalMs: 30 * MIN, timeoutMs: 60_000 },
  { label: 'MetNo-Forecast',      script: 'seed-metno-forecast.mjs',          seedMetaKey: 'climate:metno-forecast',       intervalMs: 3 * HOUR, timeoutMs: 300_000 },
  { label: 'Flood-Monitoring',   script: 'seed-flood-monitoring.mjs',        seedMetaKey: 'climate:flood-monitoring',     intervalMs: 15 * MIN, timeoutMs: 180_000 },
  { label: 'Global-Flood-API',    script: 'seed-global-flood-api.mjs',        seedMetaKey: 'climate:global-flood-api',    intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: '7Timer-Forecast',     script: 'seed-7timer-forecast.mjs',         seedMetaKey: 'climate:7timer-forecast',     intervalMs: 3 * HOUR, timeoutMs: 120_000 },
  { label: 'NASA-POWER',          script: 'seed-nasa-power.mjs',               seedMetaKey: 'climate:nasa-power',          intervalMs: 6 * HOUR, timeoutMs: 180_000 },
]);
