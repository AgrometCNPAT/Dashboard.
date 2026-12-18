# Alternador de fonte de dados

O seletor **Fonte de dados** alterna entre as bases publicadas em `js/lib/datasets.js`:

- **Pacajus — CE**: série ERA5-Land completa (`era5_land_pacajus_extraido.csv`), com ponto de orvalho e as quatro camadas do solo.
- **Pacajus — CE · Recente**: dados diários de `era5_land_Pacajus_DIARIO.csv`.
- **Berberibe — CE**: dados diários da torre de campo em `era5_land_Tijuca_DIARIO.csv`.
- **Belococo — CE**: dados diários da torre de campo em `era5_land_Belococo_DIARIO.csv`.

As três bases diárias recentes cobrem 13/12/2025 a 07/12/2026. Elas não contêm ponto de orvalho nem as camadas 2–4 do solo; esses campos permanecem sem valor. Na série completa de Pacajus, `wind10_mean` alimenta a velocidade média do vento, `wind2_mean` o vento médio a 2 m, e as pressões com separador de milhar são interpretadas em hPa. Nenhum dado é inferido para preencher lacunas.

Pacajus completo e recente permanecem como opções distintas: seus valores divergem durante o período sobreposto e não são mesclados nem sobrescritos. A localidade Berberibe mantém esse nome no dashboard embora sua fonte seja identificada como Tijuca. As bases são normalizadas para os gráficos existentes sem alterar os arquivos CSV originais; filtros, estatísticas e indicadores são recalculados para a fonte e o período selecionados.
