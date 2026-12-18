/* =========================================================
   datasets.js
   Registro das bases originais publicadas com a plataforma.

   IMPORTANTE: cada entrada com status "available" precisa apontar
   para um arquivo real de dados. Nenhuma entrada aqui representa
   dados inventados — datasets ainda não publicados aparecem como
   "coming-soon" e não podem ser selecionados.
   ========================================================= */

const CC_DATASETS = [
  {
    id: "pacajus",
    label: "Pacajus — CE",
    subtitle: "ERA5-Land · Série diária completa (2000–2026)",
    path: "../era5_land_pacajus_extraido.csv",
    preferDailySummaries: true,
    status: "available",
  },
  {
    id: "pacajus-recent",
    label: "Pacajus — CE · Recente",
    subtitle: "ERA5-Land · Dados diários (2025–2026)",
    path: "../era5_land_Pacajus_DIARIO.csv",
    preferDailySummaries: true,
    status: "available",
  },
  {
    id: "berberibe",
    label: "Berberibe — CE",
    subtitle: "ERA5-Land · Torre de campo",
    path: "../era5_land_Tijuca_DIARIO.csv",
    preferDailySummaries: true,
    status: "available",
  },
  {
    id: "belococo",
    label: "Belococo — CE",
    subtitle: "ERA5-Land · Torre de campo",
    path: "../era5_land_Belococo_DIARIO.csv",
    preferDailySummaries: true,
    status: "available",
  },
];

window.CajuCarbo = window.CajuCarbo || {};
Object.assign(window.CajuCarbo, {
  CC_DATASETS
});
