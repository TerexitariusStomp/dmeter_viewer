#!/bin/bash
cd /root/workspace/dMeter

echo "=== Climate Seed Run: $(date) ===" 
echo ""

# 1. Bundle seeds (run sequentially to avoid conflicts)
echo "--- Starting bundle seeds ---"

node scripts/seed-bundle-weather.mjs      > logs/weather-$(date +%s).log 2>&1 &
echo "weather: PID $!"

node scripts/seed-bundle-dmrv.mjs         > logs/dmrv-$(date +%s).log 2>&1 &
echo "dmrv: PID $!"

node scripts/seed-bundle-portwatch.mjs    > logs/portwatch-$(date +%s).log 2>&1 &
echo "portwatch: PID $!"

node scripts/seed-bundle-climate.mjs      > logs/climate-$(date +%s).log 2>&1 &
echo "climate: PID $!"

node scripts/seed-bundle-health.mjs       > logs/health-$(date +%s).log 2>&1 &
echo "health: PID $!"

echo ""
echo "All bundles started, waiting 60s..."
sleep 60

# Check status
echo ""
echo "=== Bundle Status After 60s ==="
ps aux | grep -E 'seed-bundle-weather|seed-bundle-dmrv|seed-bundle-portwatch|seed-bundle-climate|seed-bundle-health' | grep -v grep

# Wait for bundles to finish (up to 10 min)
echo ""
echo "Waiting for bundles to complete (max 10min)..."
for i in $(seq 1 60); do
    still=$(ps aux | grep -E 'seed-bundle-' | grep -v grep | wc -l)
    if [ "$still" -eq "0" ]; then
        echo "All bundles completed!"
        break
    fi
    echo "  [$i/60] $still bundles still running..."
    sleep 10
done

# 2. Individual refreshers (sequential)
echo ""
echo "--- Starting individual refreshers ---"

echo "Running: seed-change-climate-brands"
node scripts/seed-change-climate-brands.mjs 2>&1 | tee logs/change-climate.log

echo "Running: seed-chokepoint-flows"  
node scripts/seed-chokepoint-flows.mjs 2>&1 | tee logs/chokepoint-flows.log

echo "Running: seed-displacement-summary"
node scripts/seed-displacement-summary.mjs 2>&1 | tee logs/displacement-summary.log

echo ""
echo "=== All seeds complete: $(date) ==="
