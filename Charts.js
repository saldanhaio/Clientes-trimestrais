// =====================================================================
// charts.js
// Funções de criação de cada gráfico do relatório Voltxs
// Cada função recebe o ID do canvas e retorna a instância Chart.
// =====================================================================

import { COLORS, MESES, baseOptions } from './charts.config.js';

// ------------------------------------------------------------------
// 1. Consumo vs Compensação (barras agrupadas)
// ------------------------------------------------------------------
export function criarConsumoCompensacao(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: MESES,
      datasets: [
        {
          label:           'Consumo (kWh)',
          data:            [52400, 50100, 53800],
          backgroundColor: COLORS.dark2,
          borderRadius:    6,
        },
        {
          label:           'Compensação (kWh)',
          data:            [46881, 44936, 46383],
          backgroundColor: COLORS.orange,
          borderRadius:    6,
        },
      ],
    },
    options: baseOptions(),
  });
}

// ------------------------------------------------------------------
// 2. Economia Mensal (barras com datalabels)
// ------------------------------------------------------------------
export function criarEconomiaMensal(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: MESES,
      datasets: [{
        label:           'Economia (R$)',
        data:            [41850, 40130, 46510],
        backgroundColor: [COLORS.green, COLORS.green, COLORS.green],
        borderRadius:    8,
      }],
    },
    options: baseOptions({
      plugins: {
        legend:     { display: false },
        datalabels: {
          display:   true,
          anchor:    'end',
          align:     'top',
          formatter: v => 'R$ ' + v.toLocaleString('pt-BR'),
          font:      { weight: 'bold', size: 11 },
          color:     '#065f46',
        },
      },
    }),
  });
}

// ------------------------------------------------------------------
// 3. Crédito Acumulado (linha com área)
// ------------------------------------------------------------------
export function criarCreditoAcumulado(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'line',
    data: {
      labels: MESES,
      datasets: [{
        label:              'Crédito Acumulado (kWh)',
        data:               [0, 0, 5351],
        borderColor:        COLORS.orange,
        backgroundColor:    COLORS.orangeLight,
        fill:               true,
        tension:            0.4,
        pointRadius:        6,
        pointBackgroundColor: COLORS.orange,
      }],
    },
    options: baseOptions(),
  });
}

// ------------------------------------------------------------------
// 4. Distribuição da Energia (donut)
// ------------------------------------------------------------------
export function criarDistribuicao(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'doughnut',
    data: {
      labels: ['Compensada', 'Crédito Gerado'],
      datasets: [{
        data:            [138200, 5351],
        backgroundColor: [COLORS.green, COLORS.orange],
        borderWidth:     0,
        hoverOffset:     8,
      }],
    },
    options: {
      responsive:          true,
      maintainAspectRatio: false,
      plugins: {
        legend:     { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
        datalabels: {
          display:   true,
          formatter: (v, ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            return (v / total * 100).toFixed(1) + '%';
          },
          color: '#fff',
          font:  { weight: 'bold', size: 13 },
        },
      },
    },
  });
}

// ------------------------------------------------------------------
// 5. Desempenho Mensal – gerado vs esperado (barras)
// ------------------------------------------------------------------
export function criarDesempenhoMensal(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: MESES,
      datasets: [
        {
          label:           'Energia Gerada (kWh)',
          data:            [46881, 44936, 51734],
          backgroundColor: COLORS.orange,
          borderRadius:    6,
        },
        {
          label:           'Energia Esperada (kWh)',
          data:            [47768, 41206, 47941],
          backgroundColor: '#374151',
          borderRadius:    6,
        },
      ],
    },
    options: baseOptions(),
  });
}

// ------------------------------------------------------------------
// 6. Desempenho Acumulado (barras)
// ------------------------------------------------------------------
export function criarDesempenhoAcumulado(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: MESES,
      datasets: [
        {
          label:           'Gerado Acumulado (kWh)',
          data:            [46881, 91817, 143551],
          backgroundColor: COLORS.orange,
          borderRadius:    6,
        },
        {
          label:           'Esperado Acumulado (kWh)',
          data:            [47768, 88974, 136915],
          backgroundColor: '#374151',
          borderRadius:    6,
        },
      ],
    },
    options: baseOptions(),
  });
}

// ------------------------------------------------------------------
// 7. Consumo vs Compensação por Unidade (barras agrupadas)
// ------------------------------------------------------------------
export function criarUnidades(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: ['Hospital\nPrincipal', 'Pronto-\nSocorro', 'Adminis-\ntração', 'Almoxari-\nfado'],
      datasets: [
        {
          label:           'Consumo (kWh)',
          data:            [78200, 42600, 22400, 13100],
          backgroundColor: COLORS.dark2,
          borderRadius:    5,
        },
        {
          label:           'Compensação (kWh)',
          data:            [69100, 40100, 20811, 7289],
          backgroundColor: COLORS.orange,
          borderRadius:    5,
        },
      ],
    },
    options: baseOptions(),
  });
}

// ------------------------------------------------------------------
// 8. Economia por Unidade (barras horizontais)
// ------------------------------------------------------------------
export function criarEconomiaUnidades(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: ['Hospital Principal', 'Pronto-Socorro', 'Administração', 'Almoxarifado'],
      datasets: [{
        label:           'Economia (R$)',
        data:            [61740, 35810, 18580, 12360],
        backgroundColor: [COLORS.green, '#10b981', '#34d399', '#6ee7b7'],
        borderRadius:    8,
      }],
    },
    options: baseOptions({
      indexAxis: 'y',
      plugins: {
        legend:     { display: false },
        datalabels: {
          display:   true,
          anchor:    'end',
          align:     'right',
          formatter: v => 'R$ ' + v.toLocaleString('pt-BR'),
          font:      { weight: 'bold', size: 11 },
          color:     '#065f46',
        },
      },
      scales: {
        x: {
          grid:  { color: '#f0f2f5' },
          ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' },
        },
        y: { grid: { display: false } },
      },
    }),
  });
}

// ------------------------------------------------------------------
// 9. Economia Acumulada (linha com área + datalabels)
// ------------------------------------------------------------------
export function criarEconomiaAcumulada(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'line',
    data: {
      labels: MESES,
      datasets: [{
        label:              'Economia Acumulada (R$)',
        data:               [41850, 81980, 128490],
        borderColor:        COLORS.green,
        backgroundColor:    COLORS.greenLight,
        fill:               true,
        tension:            0.4,
        pointRadius:        7,
        pointBackgroundColor: COLORS.green,
        borderWidth:        3,
      }],
    },
    options: baseOptions({
      plugins: {
        legend:     { display: false },
        datalabels: {
          display:   true,
          anchor:    'top',
          align:     'top',
          formatter: v => 'R$ ' + v.toLocaleString('pt-BR'),
          font:      { weight: 'bold', size: 11 },
          color:     '#065f46',
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          grid:  { color: '#f0f2f5' },
          ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' },
        },
      },
    }),
  });
}

// ------------------------------------------------------------------
// 10. Projeção Anual (realizado + projetado)
// ------------------------------------------------------------------
export function criarProjecaoAnual(canvasId) {
  const mesesAnuais = ['Jan', 'Fev', 'Mar', 'Abr*', 'Mai*', 'Jun*', 'Jul*', 'Ago*', 'Set*', 'Out*', 'Nov*', 'Dez*'];

  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: mesesAnuais,
      datasets: [
        {
          label:           'Realizado (R$)',
          data:            [41850, 40130, 46510, null, null, null, null, null, null, null, null, null],
          backgroundColor: COLORS.green,
          borderRadius:    5,
        },
        {
          label:           'Projetado (R$)',
          data:            [null, null, null, 42000, 41000, 40500, 43000, 44000, 45000, 46000, 43500, 42000],
          backgroundColor: 'rgba(5,150,105,0.3)',
          borderRadius:    5,
        },
      ],
    },
    options: baseOptions({
      plugins: {
        legend:     { position: 'top' },
        datalabels: { display: false },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          grid:  { color: '#f0f2f5' },
          ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' },
        },
      },
    }),
  });
}

// ------------------------------------------------------------------
// 11. Comparativo com/sem solar (barras agrupadas)
// ------------------------------------------------------------------
export function criarComparativo(canvasId) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: MESES,
      datasets: [
        {
          label:           'Sem Solar (R$)',
          data:            [46540, 44770, 48300],
          backgroundColor: COLORS.red,
          borderRadius:    5,
        },
        {
          label:           'Com Solar (R$)',
          data:            [3700, 3740, 3680],
          backgroundColor: COLORS.green,
          borderRadius:    5,
        },
      ],
    },
    options: baseOptions({
      plugins: {
        legend:     { position: 'top' },
        datalabels: { display: false },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          grid:  { color: '#f0f2f5' },
          ticks: { callback: v => 'R$ ' + v.toLocaleString('pt-BR') },
        },
      },
    }),
  });
}