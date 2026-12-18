window.CajuCarbo = window.CajuCarbo || {};

const PRODUCTION_REGION_UFS = {
  Norte: ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
  Nordeste: ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
  "Centro-Oeste": ["DF", "GO", "MT", "MS"],
  Sudeste: ["ES", "MG", "RJ", "SP"],
  Sul: ["PR", "RS", "SC"]
};

function aggregateProductionForUfs(records, ufCodes, year=null){
  const rows = (records || []).filter(row =>
    ufCodes.includes(row.uf) && (year === null || row.year === year)
  );
  const sumField = (field, sourceRows=rows) => {
    const values = sourceRows.map(row => {
      if(row[field] === null || row[field] === undefined || row[field] === "") return null;
      const value = Number(row[field]);
      return Number.isFinite(value) ? value : null;
    }).filter(value => value !== null);
    return values.length ? values.reduce((total, value) => total + value, 0) : null;
  };
  const production = sumField("production");
  const plantedArea = sumField("plantedArea");
  const area = sumField("area");

  let yieldProduction = production;
  let yieldArea = area;
  if(year === null){
    const years = Array.from(new Set(rows.map(row => row.year)));
    const comparableYears = years.map(annualYear => {
      const annualRows = rows.filter(row => row.year === annualYear);
      return {
        production: sumField("production", annualRows),
        area: sumField("area", annualRows)
      };
    }).filter(annual => annual.production !== null && annual.area !== null && annual.area > 0);
    yieldProduction = comparableYears.length
      ? comparableYears.reduce((total, annual) => total + annual.production, 0)
      : null;
    yieldArea = comparableYears.length
      ? comparableYears.reduce((total, annual) => total + annual.area, 0)
      : null;
  }

  return {
    production,
    plantedArea,
    area,
    yield: yieldProduction !== null && yieldArea > 0 ? yieldProduction * 1000 / yieldArea : null
  };
}

function filterProductionRecords(records, { ufCodes=null, year=null, month=null }={}){
  return (records || []).filter(row =>
    (!ufCodes || ufCodes.includes(row.uf))
    && (year === null || Number(row.year) === Number(year))
    && (month === null || Number(row.month) === Number(month))
  );
}

Object.assign(window.CajuCarbo, {
  PRODUCTION_REGION_UFS,
  aggregateProductionForUfs,
  filterProductionRecords
});
