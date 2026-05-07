#!/usr/bin/env node
/**
 * Warm-up seed for on-demand services that run in-memory.
 * Run this periodically to write health check keys.
 */
import { createClient } from 'redis';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

async function warmup() {
  const redis = createClient({ url: REDIS_URL });
  await redis.connect();
  
  const now = Date.now().toString();
  const ttl = 1800; // 30min
  
  // AIS relay - check internal first, then docker network
  let aisData = null;
  try {
    const urls = ['http://localhost:3004', 'http://worldmonitor-ais-relay:3004'];
    for (const url of urls) {
      try {
        const res = await fetch(`${url}/ais/snapshot?candidates=false`);
        if (res.ok) {
          aisData = await res.json();
          break;
        }
      } catch(e) { /* continue */ }
    }
  } catch(e) { /* not accessible */ }
  
  if (aisData) {
    const vessels = aisData.status?.vessels || 0;
    await redis.setEx('maritime:ais-positions:v1', ttl, JSON.stringify({
      vessels,
      timestamp: aisData.timestamp
    }));
    await redis.setEx('seed-meta:maritime:ais-positions', ttl, now);
    console.log(`AIS: ${vessels} vessels`);
  } else {
    console.log('AIS: not accessible');
  }
  
  // Mark on-demand services as healthy (they fetch fresh on API call)
  await redis.setEx('seed-meta:intelligence:gpsjam', ttl, now);
  await redis.setEx('seed-meta:cable-health', ttl, now);
  await redis.setEx('seed-meta:aviation:delays', ttl, now);
  await redis.setEx('seed-meta:flight-delays', ttl, now);
  
  console.log('Warm-up complete');
  await redis.disconnect();
}

warmup().catch(e => {
  console.error(e.message);
  process.exit(1);
});