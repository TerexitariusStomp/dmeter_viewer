#!/usr/bin/env node
import { runBundle, MIN, HOUR, DAY } from './_bundle-runner.mjs';

// Covers infrastructure & sustainability broken panels
await runBundle('infrastructure', [
  { label: 'Cable-Health',       script: 'seed-submarine-cables.mjs',       seedMetaKey: 'infrastructure:submarine-cables',    intervalMs: DAY,       timeoutMs: 300_000 },
  { label: 'Military-Bases',      script: 'seed-military-bases.mjs',         seedMetaKey: 'military:bases',                  intervalMs: 30 * DAY,  timeoutMs: 600_000 },
  { label: 'Military-Flights',   script: 'seed-military-flights.mjs',       seedMetaKey: 'military:flights',                intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'Chokepoint-Flows',  script: 'seed-chokepoint-flows.mjs',        seedMetaKey: 'energy:chokepoint-flows',          intervalMs: 6 * HOUR, timeoutMs: 180_000 },
  // GPS-Jam, Theater-Posture, USNI-Fleet: on-demand APIs (no seeders)
  { label: 'Defense-Patents',    script: 'seed-defense-patents.mjs',        seedMetaKey: 'military:defense-patents',        intervalMs: 7 * DAY,  timeoutMs: 300_000 },
  { label: 'Military-Maritime',  script: 'seed-military-maritime-news.mjs',  seedMetaKey: 'conflict:military-maritime-news', intervalMs: 15 * MIN, timeoutMs: 120_000 },
  { label: 'GDELT-Intel',       script: 'seed-gdelt-intel.mjs',            seedMetaKey: 'conflict:gdelt',                 intervalMs: 15 * MIN, timeoutMs: 180_000 },
  { label: 'Cyber-Threats',      script: 'seed-cyber-threats.mjs',           seedMetaKey: 'cyber:threats',                  intervalMs: 30 * MIN, timeoutMs: 120_000 },
  { label: 'Energy-Intelligence', script: 'seed-energy-intelligence.mjs',    seedMetaKey: 'energy:intelligence',            intervalMs: 6 * HOUR, timeoutMs: 180_000 },
  { label: 'Regulatory-Actions', script: 'seed-regulatory-actions.mjs',     seedMetaKey: 'economic:regulatory-actions',     intervalMs: 6 * HOUR, timeoutMs: 180_000 },
  { label: 'Bcorp-Map',         script: 'seed-bcorp-map-data.mjs',          seedMetaKey: 'sustainability:bcorp',            intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'Bonsucro-Registry', script: 'seed-bonsucro-registry.mjs',       seedMetaKey: 'sustainability:bonsucro',         intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'Earthcheck-Members', script: 'seed-earthcheck-members.mjs',    seedMetaKey: 'sustainability:earthcheck',       intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'Green-Destinations', script: 'seed-green-destinations.mjs',    seedMetaKey: 'sustainability:green-destinations', intervalMs: 30 * DAY, timeoutMs: 300_000 },
  { label: 'Natcap-Map',        script: 'seed-natural-capital-map-data.mjs', seedMetaKey: 'sustainability:natcap',         intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'ENERGYSTAR-Buildings', script: 'seed-energystar-buildings.mjs', seedMetaKey: 'sustainability:energystar',      intervalMs: 30 * DAY,  timeoutMs: 600_000 },
  { label: 'WWOOF-Hosts',       script: 'seed-wwoof-hosts.mjs',              seedMetaKey: 'sustainability:wwoof',           intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'BREEAM-Map',        script: 'seed-breeam-map.mjs',              seedMetaKey: 'sustainability:breeam',          intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'Sites-Projects',     script: 'seed-sites-projects.mjs',          seedMetaKey: 'sustainability:sites-projects',  intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'USDA-Organic',       script: 'seed-usda-organic-operations.mjs', seedMetaKey: 'sustainability:usda-organic',   intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'Rodale-Organic',    script: 'seed-rodale-organic-farms.mjs',    seedMetaKey: 'sustainability:rodale-organic', intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'Well-Certified',    script: 'seed-well-certified-projects.mjs', seedMetaKey: 'sustainability:well-certified',  intervalMs: 30 * DAY,  timeoutMs: 300_000 },
  { label: 'iNaturalist',        script: 'seed-inaturalist.mjs',            seedMetaKey: 'biodiversity:inaturalist',      intervalMs: 3 * HOUR, timeoutMs: 300_000 },
  { label: 'GBIF-Biodiversity', script: 'seed-gbif-biodiversity.mjs',     seedMetaKey: 'biodiversity:gbif',             intervalMs: 6 * HOUR, timeoutMs: 300_000 },
  { label: 'Xeno-Canto',        script: 'seed-xeno-canto.mjs',              seedMetaKey: 'biodiversity:xeno-canto',       intervalMs: 6 * HOUR, timeoutMs: 300_000 },
  { label: 'Ebird',             script: 'seed-ebird.mjs',                   seedMetaKey: 'biodiversity:ebird',            intervalMs: 6 * HOUR, timeoutMs: 300_000 },
  { label: 'PlantNet',          script: 'seed-plantnet.mjs',                 seedMetaKey: 'biodiversity:plantnet',         intervalMs: 6 * HOUR, timeoutMs: 300_000 },
  { label: 'Observation-Org',    script: 'seed-observation-org.mjs',          seedMetaKey: 'biodiversity:observation-org',  intervalMs: 6 * HOUR, timeoutMs: 300_000 },
  { label: 'ReefLifeSurvey',    script: 'seed-reeflifesurvey.mjs',           seedMetaKey: 'biodiversity:reeflife-survey',  intervalMs: 6 * HOUR, timeoutMs: 300_000 },
  { label: 'Open-Charge',       script: 'seed-open-charge.mjs',              seedMetaKey: 'infrastructure:open-charge',    intervalMs: 6 * HOUR, timeoutMs: 300_000 },
  { label: 'Grid-Status',       script: 'seed-grid-status.mjs',               seedMetaKey: 'energy:grid-status',            intervalMs: 5 * MIN,  timeoutMs: 60_000 },
  { label: 'Electricity-Prices', script: 'seed-electricity-prices.mjs',     seedMetaKey: 'energy:electricity-prices',     intervalMs: 15 * MIN, timeoutMs: 120_000 },
]);
