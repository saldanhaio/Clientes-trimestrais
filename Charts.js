// =====================================================================
// charts.js
// Funções de criação de cada gráfico do relatório Voltxs (AGORA DINÂMICAS)
// =====================================================================

import { COLORS, baseOptions } from './charts.config.js';

// 1. Consumo vs Compensação
export function criarConsumoCompensacao(canvasId, labels, dadosConsumo, dadosCompensacao) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        { label: 'Consumo (kWh)', data: dadosConsumo, backgroundColor: COLORS.dark2, borderRadius: 6 },
        { label: 'Compensação (kWh)', data: dadosCompensacao, backgroundColor: COLORS.orange, borderRadius: 6 },
      ],
    },
    options: baseOptions(),
  });
}

// 2. Economia Mensal
export function criarEconomiaMensal(canvasId, labels, dadosEconomia) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Economia (R$)',
        data: dadosEconomia,
        backgroundColor: [COLORS.green, COLORS.green, COLORS.green],
        borderRadius: 8,
      }],
    },
    options: baseOptions({
      plugins: {
        legend: { display: false },
        datalabels: {
          display: true, anchor: 'end', align: 'top',
          formatter: v => 'R$ ' + v.toLocaleString('pt-BR'),
          font: { weight: 'bold', size: 11 }, color: '#065f46',
        },
      },
    }),
  });
}

// 3. Crédito Acumulado
export function criarCreditoAcumulado(canvasId, labels, dadosCredito) {
  return new Chart(document.getElementById(canvasId), {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Crédito Acumulado (kWh)',
        data: dadosCredito,
        borderColor: COLORS.orange, backgroundColor: COLORS.orangeLight, fill: true, tension: 0.4,
        pointRadius: 6, pointBackgroundColor: COLORS.orange,
      }],
    },
    options: baseOptions(),
  });
}

// 4. Distribuição da Energia
export function criarDistribuicao(canvasId, labels, dadosDistribuicao) {
  return new Chart(document.getElementById(canvasId), {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: dadosDistribuicao,
        backgroundColor: [COLORS.green, COLORS.orange], borderWidth: 0, hoverOffset: 8,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
        datalabels: {
          display: true,
          formatter: (v, ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            return (v / total * 100).toFixed(1) + '%';
          },
          color: '#fff', font: { weight: 'bold', size: 13 },
        },
      },
    },
  });
}

// 5. Desempenho Mensal
export function criarDesempenhoMensal(canvasId, labels, dadosGerado, dadosEsperado) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        { label: 'Energia Gerada (kWh)', data: dadosGerado, backgroundColor: COLORS.orange, borderRadius: 6 },
        { label: 'Energia Esperada (kWh)', data: dadosEsperado, backgroundColor: '#374151', borderRadius: 6 },
      ],
    },
    options: baseOptions(),
  });
}

// 6. Desempenho Acumulado
export function criarDesempenhoAcumulado(canvasId, labels, dadosGeradoAcumulado, dadosEsperadoAcumulado) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        { label: 'Gerado Acumulado (kWh)', data: dadosGeradoAcumulado, backgroundColor: COLORS.orange, borderRadius: 6 },
        { label: 'Esperado Acumulado (kWh)', data: dadosEsperadoAcumulado, backgroundColor: '#374151', borderRadius: 6 },
      ],
    },
    options: baseOptions(),
  });
}

// 7. Consumo vs Compensação por Unidade
export function criarUnidades(canvasId, labelsUnidades, dadosConsumo, dadosCompensacao) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labelsUnidades,
      datasets: [
        { label: 'Consumo (kWh)', data: dadosConsumo, backgroundColor: COLORS.dark2, borderRadius: 5 },
        { label: 'Compensação (kWh)', data: dadosCompensacao, backgroundColor: COLORS.orange, borderRadius: 5 },
      ],
    },
    options: baseOptions(),
  });
}

// 8. Economia por Unidade
export function criarEconomiaUnidades(canvasId, labelsUnidades, dadosEconomia) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labelsUnidades,
      datasets: [{
        label: 'Economia (R$)',
        data: dadosEconomia,
        backgroundColor: [COLORS.green, '#10b981', '#34d399', '#6ee7b7'],
        borderRadius: 8,
      }],
    },
    options: baseOptions({
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        datalabels: {
          display: true, anchor: 'end', align: 'right',
          formatter: v => 'R$ ' + v.toLocaleString('pt-BR'),
          font: { weight: 'bold', size: 11 }, color: '#065f46',
        },
      },
      scales: {
        x: { grid: { color: '#f0f2f5' }, ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' } },
        y: { grid: { display: false } },
      },
    }),
  });
}

// 9. Economia Acumulada
export function criarEconomiaAcumulada(canvasId, labels, dadosEconomiaAcumulada) {
  return new Chart(document.getElementById(canvasId), {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Economia Acumulada (R$)',
        data: dadosEconomiaAcumulada,
        borderColor: COLORS.green, backgroundColor: COLORS.greenLight, fill: true, tension: 0.4,
        pointRadius: 7, pointBackgroundColor: COLORS.green, borderWidth: 3,
      }],
    },
    options: baseOptions({
      plugins: {
        legend: { display: false },
        datalabels: {
          display: true, anchor: 'top', align: 'top',
          formatter: v => 'R$ ' + v.toLocaleString('pt-BR'),
          font: { weight: 'bold', size: 11 }, color: '#065f46',
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#f0f2f5' }, ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' } },
      },
    }),
  });
}

// 10. Projeção Anual
export function criarProjecaoAnual(canvasId, labelsAnual, dadosRealizado, dadosProjetado) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labelsAnual,
      datasets: [
        { label: 'Realizado (R$)', data: dadosRealizado, backgroundColor: COLORS.green, borderRadius: 5 },
        { label: 'Projetado (R$)', data: dadosProjetado, backgroundColor: 'rgba(5,150,105,0.3)', borderRadius: 5 },
      ],
    },
    options: baseOptions({
      plugins: { legend: { position: 'top' }, datalabels: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#f0f2f5' }, ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' } },
      },
    }),
  });
}

// 11. Comparativo com/sem solar
export function criarComparativo(canvasId, labels, dadosSemSolar, dadosComSolar) {
  return new Chart(document.getElementById(canvasId), {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        { label: 'Sem Solar (R$)', data: dadosSemSolar, backgroundColor: COLORS.red, borderRadius: 5 },
        { label: 'Com Solar (R$)', data: dadosComSolar, backgroundColor: COLORS.green, borderRadius: 5 },
      ],
    },
    options: baseOptions({
      plugins: { legend: { position: 'top' }, datalabels: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#f0f2f5' }, ticks: { callback: v => 'R$ ' + v.toLocaleString('pt-BR') } },
      },
    }),
  });
}