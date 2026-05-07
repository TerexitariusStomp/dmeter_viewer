#!/usr/bin/env node
/**
 * Seed AIS positions from relay to Redis for health monitoring.
 */

const AIS_RELAY_URL = process.env.AIS_RELAY_URL || 'http://localhost:3004';
const REDIS_KEY = 'maritime:ais-positions:v1';
const META_KEY = 'seed-meta:maritime:ais-positions';
const CACHE_TTL = 1800; // 30min

async function seed() {
  const res = await fetch(`${AIS_RELAY_URL}/ais/snapshot?candidates=false`);
  if (!res.ok) throw new Error(`AIS fetch failed: ${res.status}`);
  
  const data = await res.json();
  const vessels = data.status?.vessels || 0;
  
  console.log(`AIS: ${vessels} vessels, ${data.status?.messages?.toLocaleString()} messages`);
  
  // Write to redis
  const { createClient } = await import('redis');
  const redis = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
  await redis.connect();
  
  await redis.setEx(REDIS_KEY, CACHE_TTL, JSON.stringify({ vessels, timestamp: data.timestamp }));
  await redis.setEx(META_KEY, CACHE_TTL, Date.now().toString());
  
  console.log(`Written: ${REDIS_KEY}, ${META_KEY}`);
  
  await redis.disconnect();
}

seed().catch(e => {
  console.error(e);
  process.exit(1);
});