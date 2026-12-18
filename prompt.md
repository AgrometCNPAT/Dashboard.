# PROMPT CORINGA — ATUALIZAÇÃO E MANUTENÇÃO DO ALTERNADOR DE DADOS DO DASHBOARD CAJUCARBO

Atue como um desenvolvedor sênior especializado em React, JavaScript, visualização de dados, integração de bases meteorológicas e manutenção de dashboards.

Quero realizar uma atualização, correção ou melhoria no **Alternador de Dados do dashboard Cajucarbo**, respeitando integralmente a estrutura atual do projeto, a lógica de funcionamento e, principalmente, a identidade visual dos gráficos existentes.

## 1. REGRA PRINCIPAL: PRESERVAR O PROJETO

Antes de realizar qualquer alteração:

- Analise a estrutura atual do projeto e identifique como funciona o Alternador de Dados.
- Identifique os componentes responsáveis pela seleção e alternância das localidades e bases de dados.
- Entenda como os dados são carregados, tratados, normalizados e enviados aos gráficos.
- Verifique como os filtros de período interagem com os dados selecionados.
- Identifique os componentes, funções e arquivos envolvidos na atualização.

**Não recrie o sistema do zero.** Trabalhe sobre a implementação existente, aproveitando os componentes, funções e estruturas já desenvolvidos.

## 2. PRESERVAÇÃO DA IDENTIDADE VISUAL DOS GRÁFICOS

Esta é uma das exigências mais importantes.

Qualquer atualização no Alternador de Dados deve preservar o padrão visual dos gráficos já existentes no Cajucarbo.

Mantenha:

- O mesmo modelo de gráficos.
- As mesmas cores e tonalidades utilizadas nas séries.
- O mesmo padrão de linhas, curvas, pontos e preenchimentos.
- A mesma espessura das linhas.
- O mesmo estilo de legendas.
- A mesma tipografia e formatação dos textos.
- O mesmo padrão de títulos e subtítulos.
- O mesmo formato de apresentação dos valores e unidades.
- O mesmo posicionamento dos gráficos dentro dos painéis.
- O mesmo comportamento de responsividade.
- O mesmo padrão de espaçamento, bordas e organização visual.

**IMPORTANTE:** Não substitua os gráficos atuais por gráficos genéricos, não altere suas configurações visuais e não aplique um novo estilo por conta própria.

O objetivo é atualizar a lógica e os dados, não modificar a aparência do dashboard.

## 3. FUNCIONAMENTO DO ALTERNADOR DE DADOS

Garanta que o alternador continue funcionando corretamente para todas as localidades e bases de dados disponíveis.

Ao selecionar outra localidade:

- Os gráficos devem carregar os dados correspondentes à localidade selecionada.
- Os indicadores e médias devem ser recalculados.
- As informações anteriores devem ser substituídas corretamente.
- Nenhum dado de uma localidade deve aparecer misturado com outra.
- Os títulos, legendas e unidades devem permanecer coerentes.
- Todos os gráficos devem continuar sendo exibidos no mesmo padrão visual.

A alternância deve acontecer sem recarregar desnecessariamente a página e sem comprometer a experiência de navegação.

## 4. INTEGRAÇÃO COM OS FILTROS DE PERÍODO

Preserve a integração entre o Alternador de Dados e os filtros temporais existentes.

Os filtros devem continuar funcionando conforme sua implementação atual:

- Anual;
- Mensal;
- Semanal;
- Geral (todo o período).

A seleção de um período deve atualizar os dados apresentados nos gráficos e os valores utilizados nos cálculos estatísticos.

Não altere o estilo dos gráficos ao aplicar os filtros.

Verifique também se a troca de localidade mantém o período selecionado, quando esse for o comportamento esperado pelo sistema.

## 5. INTEGRIDADE E TRATAMENTO DOS DADOS

Ao adicionar, substituir ou corrigir uma base de dados:

- Respeite o formato e a estrutura dos arquivos existentes.
- Verifique os nomes e a correspondência das colunas.
- Preserve a associação correta entre variáveis e gráficos.
- Trate valores ausentes sem comprometer a visualização.
- Evite apresentar valores incorretos ou duplicados.
- Garanta que datas estejam corretamente interpretadas.
- Verifique se os cálculos de médias utilizam os dados do período selecionado.
- Evite misturar registros de diferentes localidades.
- Não invente ou preencha dados meteorológicos inexistentes.

Caso uma base apresente uma estrutura diferente, adapte o tratamento dos dados sem comprometer a arquitetura existente.

## 6. COMPATIBILIDADE COM AS FUNCIONALIDADES EXISTENTES

Toda atualização deve preservar o funcionamento das demais funcionalidades do Cajucarbo, incluindo:

- Visão geral;
- Meteorologia;
- Gráficos de temperatura;
- Ponto de orvalho;
- Umidade relativa;
- Precipitação;
- Radiação;
- Velocidade do vento;
- Pressão atmosférica;
- Temperatura do solo;
- Indicadores e médias;
- Filtros temporais;
- Relatórios e exportações;
- Demais localidades e bases cadastradas.

Não remova funcionalidades, filtros, indicadores ou componentes que não estejam diretamente relacionados à alteração solicitada.

## 7. TESTES OBRIGATÓRIOS

Depois de implementar as alterações, realize uma verificação geral:

1. Teste a alternância entre todas as localidades disponíveis.
2. Confira se cada localidade apresenta seus próprios dados.
3. Teste os filtros anual, mensal, semanal e geral.
4. Verifique se os gráficos são atualizados corretamente.
5. Confira se os indicadores e médias acompanham a seleção.
6. Identifique gráficos vazios ou com informações incorretas.
7. Verifique possíveis erros no console.
8. Confirme que o layout e a identidade visual original foram preservados.
9. Verifique se a atualização não prejudicou outras páginas do dashboard.

Não considere a tarefa concluída apenas porque o código foi alterado. É necessário verificar o funcionamento real.

## 8. REGRAS INEGOCIÁVEIS

- Não modificar a identidade visual dos gráficos.
- Não recriar componentes que já funcionam corretamente.
- Não alterar a estrutura geral do dashboard.
- Não remover funcionalidades existentes.
- Não modificar páginas que não estejam relacionadas à solicitação.
- Não substituir dados reais por dados fictícios.
- Não alterar cores, tipografia, legendas ou dimensões dos gráficos sem autorização.
- Não realizar refatorações desnecessárias.
- Não modificar arquivos originais das localidades sem necessidade e sem autorização.

## 9. OBJETIVO FINAL

O resultado deve ser um Alternador de Dados funcional, confiável e integrado ao dashboard Cajucarbo.

Quero poder adicionar, atualizar, substituir ou corrigir bases de dados sem perder a organização, a identidade visual e o funcionamento dos gráficos já existentes.

**Prioridade absoluta: preservar o estilo original dos gráficos e garantir que os dados apresentados correspondam corretamente à localidade e ao período selecionados.**

Antes de finalizar, apresente um resumo dos arquivos modificados, das alterações realizadas e dos testes executados, informando também se alguma limitação foi encontrada.