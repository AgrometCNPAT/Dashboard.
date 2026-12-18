const assert = require("node:assert/strict");

global.window = global;
require("./production-data.js");
require("./production-2025-data.js");
require("./production-aggregation.js");

const { PRODUCTION_DATA, PRODUCTION_2025_DATA, PRODUCTION_REGION_UFS, aggregateProductionForUfs, filterProductionRecords } = global.CajuCarbo;
const records = [
  ...PRODUCTION_DATA.records.filter(row => row.year !== 2025 && row.year >= 1999),
  ...PRODUCTION_2025_DATA.records.map(row => ({ ...row, year: 2025 }))
];

const expectedUfs = {
  Norte: ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
  Nordeste: ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
  "Centro-Oeste": ["DF", "GO", "MT", "MS"],
  Sudeste: ["ES", "MG", "RJ", "SP"],
  Sul: ["PR", "RS", "SC"]
};
assert.deepEqual(PRODUCTION_REGION_UFS, expectedUfs);
assert.equal(PRODUCTION_DATA.records.some(row => Object.prototype.hasOwnProperty.call(row, "month")), false);
assert.equal(PRODUCTION_2025_DATA.records.some(row => Object.prototype.hasOwnProperty.call(row, "month")), false);
assert.equal(Math.min(...records.map(row => row.year)), 1999);
assert.equal(Math.max(...records.map(row => row.year)), 2025);

for(const month of Array.from({length: 12}, (_, index) => index + 1)){
  assert.equal(filterProductionRecords(records, { month }).length, 0, `no monthly rows for ${month}`);
  assert.equal(filterProductionRecords(records, { year: 2025, month }).length, 0, `no monthly rows for ${month}/2025`);
  assert.equal(filterProductionRecords(records, { ufCodes: ["CE"], year: 2024, month }).length, 0, `Ceará has no ${month}/2024 rows`);
  for(const [region, ufs] of Object.entries(PRODUCTION_REGION_UFS)){
    assert.equal(filterProductionRecords(records, { ufCodes: ufs, year: 2024, month }).length, 0, `${region} has no ${month}/2024 rows`);
  }
}
assert.equal(filterProductionRecords(records, { ufCodes: ["CE"], year: 2024 }).length, 1);
assert.equal(filterProductionRecords(records, { ufCodes: PRODUCTION_REGION_UFS.Nordeste, year: 2024 }).length, 9);
assert.equal(filterProductionRecords(records, { year: 1999 }).length > 0, true);

for(const [region, ufs] of Object.entries(PRODUCTION_REGION_UFS)){
  const region2024 = aggregateProductionForUfs(records, ufs, 2024);
  const stateTotals = ufs.map(uf => records.find(row => row.uf === uf && row.year === 2024));
  for(const field of ["production", "plantedArea", "area"]){
    const values = stateTotals.map(row => row?.[field]).filter(value => value !== null && value !== undefined);
    assert.equal(region2024[field], values.length ? values.reduce((total, value) => total + value, 0) : null, `${region} ${field} 2024`);
  }
  if(region2024.production !== null && region2024.area > 0){
    assert.equal(region2024.yield, region2024.production * 1000 / region2024.area, `${region} yield 2024`);
  } else {
    assert.equal(region2024.yield, null, `${region} yield unavailable`);
  }
}

assert.deepEqual(aggregateProductionForUfs(records, PRODUCTION_REGION_UFS.Norte, 2024), {
  production: 605,
  plantedArea: 856,
  area: 856,
  yield: 706.7757009345794
});
assert.equal(aggregateProductionForUfs(records, PRODUCTION_REGION_UFS.Nordeste, 2024).production, 168517);
assert.equal(aggregateProductionForUfs(records, PRODUCTION_REGION_UFS["Centro-Oeste"], 2024).production, 88);
assert.equal(aggregateProductionForUfs(records, PRODUCTION_REGION_UFS.Sudeste, 2024).production, null);
assert.equal(aggregateProductionForUfs(records, PRODUCTION_REGION_UFS.Sul, 2024).production, null);

const ceara2024 = records.find(row => row.uf === "CE" && row.year === 2024);
assert.deepEqual(aggregateProductionForUfs(records, ["CE"], 2024), {
  production: ceara2024.production,
  plantedArea: ceara2024.plantedArea,
  area: ceara2024.area,
  yield: ceara2024.production * 1000 / ceara2024.area
});
assert.equal(aggregateProductionForUfs(records, PRODUCTION_REGION_UFS.Nordeste, 2025).production, 113954);

const allYears = aggregateProductionForUfs(records, PRODUCTION_REGION_UFS.Nordeste);
assert.equal(allYears.yield, allYears.production === null || allYears.area === null
  ? null
  : (() => {
    const comparable = Array.from(new Set(records.filter(row => PRODUCTION_REGION_UFS.Nordeste.includes(row.uf)).map(row => row.year)))
      .map(year => aggregateProductionForUfs(records, PRODUCTION_REGION_UFS.Nordeste, year))
      .filter(year => year.production !== null && year.area > 0);
    return comparable.reduce((sum, year) => sum + year.production, 0) * 1000
      / comparable.reduce((sum, year) => sum + year.area, 0);
  })());
console.log("Production period and region aggregation tests passed.");
