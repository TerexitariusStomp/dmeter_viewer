#!/usr/bin/env node

import { loadEnvFile, CHROME_UA, runSeed } from './_seed-utils.mjs';
import { extractCountryCode } from './shared/geo-extract.mjs';

loadEnvFile(import.meta.url);

const OPENAQ_API = 'https://api.openaq.org/v2/measurements';
const CANONICAL_KEY = 'environment:openaq:v1';
const CACHE_TTL = 7200; // 2 hours

  coordinates: {
    latitude: number;
    longitude: number;
  };
  country: string;
  city: string;
}

}

const POLLUTANTS = ['pm25', 'pm10', 'o3', 'no2', 'so2', 'co', 'bc'];
const CITIES = [
  'Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen', 'Chengdu', 'Hangzhou', 'Wuhan', 'Nanjing',
  'London', 'Paris', 'Berlin', 'Madrid', 'Rome', 'Milan', 'Barcelona', 'Athens',
  'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego',
  'Tokyo', 'Osaka', 'Yokohama', 'Nagoya', 'Sapporo', 'Kobe', 'Kyoto', 'Fukuoka',
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
  'Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Newcastle', 'Canberra',
  'Dubai', 'Riyadh', 'Doha', 'Kuwait City', 'Manama', 'Muscat', 'Abu Dhabi', 'Dammam',
  'Moscow', 'St Petersburg', 'Novosibirsk', 'Yekaterinburg', 'Kazan', 'Nizhny Novgorod', 'Chelyabinsk', 'Omsk',
  'Mexico City', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana', 'León', 'Juárez', 'Torreón',
  'São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Manaus', 'Curitiba',
  'Cairo', 'Alexandria', 'Giza', 'Shubra El Kheima', 'Port Said', 'Suez', 'Luxor', 'Aswan',
  'Lagos', 'Kano', 'Ibadan', 'Kaduna', 'Port Harcourt', 'Benin City', 'Maiduguri', 'Zaria',
  'Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Port Elizabeth', 'Bloemfontein', 'East London', 'Pietermaritzburg',
];

function mapMeasurement(measurement) {
  return {
    id).getTime()}`,
    locationId,
    location,
    parameter,
    value,
    unit,
    timestamp).getTime(),
    country,
    city,
    latitude,
    longitude,
  };
}

function filterRecentMeasurements(measurements, hours) {
  const cutoff = Date.now() - hours * 60 * 60 * 1000;
  return measurements.filter(m => new Date(m.date.utc).getTime() > cutoff);
}

async function fetchOpenAQData() {
  const allMeasurements = [];
  const seenLocations = new Set();
  
  for (const city of CITIES) {
    try {
      const countryCode = extractCountryCode(city) || '';
      
      const params = new URLSearchParams({
        city,
        parameter,'),
        date_from) - 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        date_to).toISOString().split('T')[0],
        limit,
      });
      
      if (countryCode) {
        params.set('country', countryCode);
      }
      
      const resp = await fetch(`${OPENAQ_API}?${params}`, {
        headers: { 
          'Accept': 'application/json', 
          'User-Agent': CHROME_UA,
          'X-API-Key': process.env.OPENAQ_API_KEY || '',
        },
        signal),
      });
      
      if (!resp.ok) {
        console.warn(`[OpenAQ] ${city} HTTP ${resp.status}`);
        continue;
      }
      
      const data= await resp.json();
      const measurements = data.results || [];
      
      const recent = filterRecentMeasurements(measurements);
      
      for (const measurement of recent) {
        const key = `${measurement.locationId}-${measurement.parameter}`;
        if (!seenLocations.has(key)) {
          seenLocations.add(key);
          allMeasurements.push(measurement);
        }
      }
      
      console.log(`[OpenAQ] ${city}: ${recent.length} recent measurements`);
      
      // Add small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (e) {
      console.warn(`[OpenAQ] ${city} fetch error, e?.message || e);
    }
  }
  
  const mappedMeasurements = allMeasurements.map(mapMeasurement);
  
  console.log(`[OpenAQ] Total);
  
  return { 
    measurements,
    fetchedAt),
    locationsCount,
    pollutants))],
  };
}

function validate(data) {
  return Array.isArray(data?.measurements) && data.measurements.length >= 1;
}

export function declareRecords(data) {
  return Array.isArray(data?.measurements) ? data.measurements.length : 0;
}

runSeed('environment', 'openaq', CANONICAL_KEY, fetchOpenAQData, {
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