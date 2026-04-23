// =====================================================================
// main.js
// Ponto de entrada da aplicação.
// =====================================================================

import { applyChartDefaults, MESES } from './charts.config.js';
import {
  criarConsumoCompensacao,
  criarEconomiaMensal,
  criarCreditoAcumulado,
  criarDistribuicao,
  criarDesempenhoMensal,
  criarDesempenhoAcumulado,
  criarUnidades,
  criarEconomiaUnidades,
  criarEconomiaAcumulada,
  criarProjecaoAnual,
  criarComparativo,
} from './charts.js';

// 1. Registra o plugin de datalabels globalmente
Chart.register(ChartDataLabels);

// 2. Aplica fonte e cor padrão
applyChartDefaults();

// 3. OBJETO DE DADOS DINÂMICOS (Simulando o retorno de um Backend / Inputs)
const dadosDaAPI = {
  // Dados Gerais Temporais
  meses: MESES,
  consumo: [52400, 50100, 53800],
  compensacao: [46881, 44936, 46383],
  economiaMensal: [41850, 40130, 46510],
  creditoAcumulado: [0, 0, 5351],
  economiaAcumulada: [41850, 81980, 128490],
  comparativoSemSolar: [46540, 44770, 48300],
  comparativoComSolar: [3700, 3740, 3680],

  // Dados da Usina
  distribuicaoLabels: ['Compensada', 'Crédito Gerado'],
  distribuicaoDados: [138200, 5351],
  desempenhoGerado: [46881, 44936, 51734],
  desempenhoEsperado: [47768, 41206, 47941],
  desempenhoGeradoAcumulado: [46881, 91817, 143551],
  desempenhoEsperadoAcumulado: [47768, 88974, 136915],

  // Dados por Unidade
  unidadesNomesFormatados: ['Hospital\nPrincipal', 'Pronto-\nSocorro', 'Adminis-\ntração', 'Almoxari-\nfado'],
  unidadesNomesSimples: ['Hospital Principal', 'Pronto-Socorro', 'Administração', 'Almoxarifado'],
  unidadesConsumo: [78200, 42600, 22400, 13100],
  unidadesCompensacao: [69100, 40100, 20811, 7289],
  unidadesEconomia: [61740, 35810, 18580, 12360],

  // Dados de Projeção Anual
  mesesAnuais: ['Jan', 'Fev', 'Mar', 'Abr*', 'Mai*', 'Jun*', 'Jul*', 'Ago*', 'Set*', 'Out*', 'Nov*', 'Dez*'],
  projecaoRealizada: [41850, 40130, 46510, null, null, null, null, null, null, null, null, null],
  projecaoEstimada: [null, null, null, 42000, 41000, 40500, 43000, 44000, 45000, 46000, 43500, 42000]
};

// 4. Inicializa todos os gráficos INJETANDO OS DADOS
criarConsumoCompensacao('chartConsumoCompensacao', dadosDaAPI.meses, dadosDaAPI.consumo, dadosDaAPI.compensacao);

criarEconomiaMensal('chartEconomiaMensal', dadosDaAPI.meses, dadosDaAPI.economiaMensal);

criarCreditoAcumulado('chartCreditoAcumulado', dadosDaAPI.meses, dadosDaAPI.creditoAcumulado);

criarDistribuicao('chartDistribuicao', dadosDaAPI.distribuicaoLabels, dadosDaAPI.distribuicaoDados);

criarDesempenhoMensal('chartDesempenhoMensal', dadosDaAPI.meses, dadosDaAPI.desempenhoGerado, dadosDaAPI.desempenhoEsperado);

criarDesempenhoAcumulado('chartDesempenhoAcumulado', dadosDaAPI.meses, dadosDaAPI.desempenhoGeradoAcumulado, dadosDaAPI.desempenhoEsperadoAcumulado);

criarUnidades('chartUnidades', dadosDaAPI.unidadesNomesFormatados, dadosDaAPI.unidadesConsumo, dadosDaAPI.unidadesCompensacao);

criarEconomiaUnidades('chartEconomiaUnidades', dadosDaAPI.unidadesNomesSimples, dadosDaAPI.unidadesEconomia);

criarEconomiaAcumulada('chartEconomiaAcumulada', dadosDaAPI.meses, dadosDaAPI.economiaAcumulada);

criarProjecaoAnual('chartProjecaoAnual', dadosDaAPI.mesesAnuais, dadosDaAPI.projecaoRealizada, dadosDaAPI.projecaoEstimada);

criarComparativo('chartComparativo', dadosDaAPI.meses, dadosDaAPI.comparativoSemSolar, dadosDaAPI.comparativoComSolar);