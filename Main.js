// =====================================================================
// main.js
// Ponto de entrada da aplicação.
// Registra plugins do Chart.js e inicializa todos os gráficos.
// =====================================================================

import { applyChartDefaults } from './charts.config.js';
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

// 2. Aplica fonte e cor padrão ao Chart.js
applyChartDefaults();

// 3. Inicializa todos os gráficos do relatório
criarConsumoCompensacao('chartConsumoCompensacao');
criarEconomiaMensal('chartEconomiaMensal');
criarCreditoAcumulado('chartCreditoAcumulado');
criarDistribuicao('chartDistribuicao');
criarDesempenhoMensal('chartDesempenhoMensal');
criarDesempenhoAcumulado('chartDesempenhoAcumulado');
criarUnidades('chartUnidades');
criarEconomiaUnidades('chartEconomiaUnidades');
criarEconomiaAcumulada('chartEconomiaAcumulada');
criarProjecaoAnual('chartProjecaoAnual');
criarComparativo('chartComparativo');