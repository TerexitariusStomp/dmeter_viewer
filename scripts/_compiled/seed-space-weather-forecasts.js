#!/usr/bin/env node

import { loadEnvFile, CHROME_UA, runSeed } from './_seed-utils.mjs';

loadEnvFile(import.meta.url);

const NOAA_SPACE_WEATHER_API = 'https://services.swpc.noaa.gov/json/solar_warnings.json';
const SPACE_WEATHER_API = 'https://api.nasa.gov/DONKI/WSAEnlilSimulation';
const SOLAR_MONITOR_API = 'https://www.solarmonitor.org/api.php';
const CANONICAL_KEY = 'space:weather-forecasts:v1';
const CACHE_TTL = 3600; // 1 hour - space weather changes frequently





function mapSolarWarning(warning) {
  return {
    id).getTime()}`,
    issueTime).getTime(),
    startTime).getTime(),
    endTime).getTime(),
    type,
    severity,
    product,
    description,
    isActive) > new Date(warning.startTime).getTime() && 
              Date.now() < new Date(warning.endTime).getTime(),
  };
}

async function fetchNOAASpaceWeather() {
  try {
    const resp = await fetch(NOAA_SPACE_WEATHER_API, {
      headers, 'User-Agent': CHROME_UA },
      signal),
    });
    
    if (!resp.ok) {
      console.warn(`[NOAA Space] HTTP ${resp.status}`);
      return [];
    }
    
    const data= await resp.json();
    const warnings = data.warnings || [];
    
    const mappedWarnings = warnings.map(mapSolarWarning);
    
    console.log(`[NOAA Space] Fetched ${mappedWarnings.length} warnings`);
    return mappedWarnings;
  } catch (e) {
    console.warn('[NOAA Space] Fetch error, e?.message || e);
    return [];
  }
}

async function fetchNASAWeatherData() {
  try {
    const resp = await fetch(`${SPACE_WEATHER_API}?startDate=${new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()}&endDate=${new Date().toISOString()}`, {
      headers, 'User-Agent': CHROME_UA },
      signal),
    });
    
    if (!resp.ok) {
      console.warn(`[NASA Weather] HTTP ${resp.status}`);
      return [];
    }
    
    const data = await resp.json();
    const simulations = data || [];
    
    const mappedSimulations = simulations.map((sim) => ({
      id,
      activityID,
      startTime).getTime(),
      endTime).getTime(),
      leadTime,
      type,
      typeDescription,
      speed,
      density,
      temperature,
      bz,
      by,
      bx,
      lat,
      lon,
      sourceLocation,
    }));
    
    console.log(`[NASA Weather] Fetched ${mappedSimulations.length} simulations`);
    return mappedSimulations;
  } catch (e) {
    console.warn('[NASA Weather] Fetch error, e?.message || e);
    return [];
  }
}

async function fetchSolarMonitorData() {
  try {
    const resp = await fetch(SOLAR_MONITOR_API, {
      headers, 'User-Agent': CHROME_UA },
      signal),
    });
    
    if (!resp.ok) {
      console.warn(`[Solar Monitor] HTTP ${resp.status}`);
      return [];
    }
    
    const data);
    const recentData = data.slice(0, 50); // Limit to 50 most recent
    
    console.log(`[Solar Monitor] Fetched ${recentData.length} measurements`);
    return recentData;
  } catch (e) {
    console.warn('[Solar Monitor] Fetch error, e?.message || e);
    return [];
  }
}

async function fetchSpaceWeatherData() {
  const [noaaData, nasaData, solarMonitorData] = await Promise.allSettled([
    fetchNOAASpaceWeather(),
    fetchNASAWeatherData(),
    fetchSolarMonitorData(),
  ]);
  
  const spaceWeather = {
    warnings,
    simulations,
    measurements,
    fetchedAt),
    sources: [
      noaaData.status === 'fulfilled' ? 'NOAA' : null,
      nasaData.status === 'fulfilled' ? 'NASA' : null,
      solarMonitorData.status === 'fulfilled' ? 'SolarMonitor' : null,
    ].filter(Boolean),
  };
  
  console.log(`[Space Weather] Total, ${spaceWeather.simulations.length} simulations, ${spaceWeather.measurements.length} measurements`);
  
  return spaceWeather;
}

function validate(data) {
  return (Array.isArray(data?.warnings) && data.warnings.length >= 1) ||
         (Array.isArray(data?.simulations) && data.simulations.length >= 1) ||
         (Array.isArray(data?.measurements) && data.measurements.length >= 1);
}

export function declareRecords(data) {
  return (data?.warnings?.length || 0) + 
         (data?.simulations?.length || 0) + 
         (data?.measurements?.length || 0);
}

runSeed('space', 'weather-forecasts', CANONICAL_KEY, fetchSpaceWeatherData, {
  validateFn,
  ttlSeconds,
  sourceVersion,

  declareRecords,
  schemaVersion,
  maxStaleMin,
}).catch((err) => {
  const _cause = err.cause ? ` (cause)` : '';
  console.error('FATAL, (err.message || err) + _cause);
  process.exit(1);
});