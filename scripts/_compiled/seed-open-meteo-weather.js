#!/usr/bin/env node

import { loadEnvFile, CHROME_UA, runSeed } from './_seed-utils.mjs';

loadEnvFile(import.meta.url);

const OPEN_METEO_API = 'https://api.open-meteo.com/v1/forecast';
const HISTORICAL_API = 'https://archive-api.open-meteo.com/v1/archive';
const CANONICAL_KEY = 'weather:open-meteo:v1';
const CACHE_TTL = 3600; // 1 hour

  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    precipitation_probability_max: number[];
    wind_speed_10m_max: number[];
    uv_index_max: number[];
  };
}



const MAJOR_CITIES: WeatherLocation[] = [
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
  { id, name, country, latitude, longitude, timezone,
];

const WEATHER_CODES, string> = {
  0,
  1,
  2,
  3,
  45,
  48,
  51,
  53,
  55,
  56,
  57,
  61,
  63,
  65,
  66,
  67,
  71,
  73,
  75,
  77,
  80,
  81,
  82,
  85,
  86,
  95,
  96,
  99,
};

function mapWeatherData(city, data) {
  const current = data.current;
  const daily = data.daily;
  
  return {
    id,
    name,
    country,
    latitude,
    longitude,
    timezone,
    current: {
      temperature,
      windSpeed,
      windDirection,
      weatherCode,
      weather,
      visibility,
      timestamp).getTime(),
    },
    forecast, index) => ({
      date,
      maxTemp,
      minTemp,
      precipitation,
      precipitationProbability,
      maxWindSpeed,
      uvIndex,
    })),
  };
}

async function fetchWeatherData(city) {
  try {
    const now = new Date();
    const startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const endDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    const params = new URLSearchParams({
      latitude),
      longitude),
      current_weather,
      daily,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max',
      timezone,
      start_date).split('T')[0],
      end_date).split('T')[0],
    });
    
    const resp = await fetch(`${OPEN_METEO_API}?${params}`, {
      headers, 'User-Agent': CHROME_UA },
      signal),
    });
    
    if (!resp.ok) {
      console.warn(`[OpenMeteo] ${city.name} HTTP ${resp.status}`);
      return null;
    }
    
    const data= await resp.json();
    return mapWeatherData(city, data);
  } catch (e) {
    console.warn(`[OpenMeteo] ${city.name} fetch error, e?.message || e);
    return null;
  }
}

async function fetchOpenMeteoWeather() {
  const weatherData = [];
  
  for (const city of MAJOR_CITIES) {
    const data = await fetchWeatherData(city);
    if (data) {
      weatherData.push(data);
    }
  }
  
  console.log(`[OpenMeteo] Fetched weather for ${weatherData.length}/${MAJOR_CITIES.length} cities`);
  return { weather, fetchedAt) };
}

function validate(data) {
  return Array.isArray(data?.weather) && data.weather.length >= 1;
}

export function declareRecords(data) {
  return Array.isArray(data?.weather) ? data.weather.length : 0;
}

runSeed('weather', 'open-meteo', CANONICAL_KEY, fetchOpenMeteoWeather, {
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