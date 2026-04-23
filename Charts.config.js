// =====================================================================
// charts.config.js
// Constantes de cor, fonte padrão e fábrica de opções base dos gráficos
// =====================================================================

export const COLORS = {
  orange:      '#F97316',
  orangeLight: 'rgba(249,115,22,0.15)',
  dark:        '#0D0D0D',
  dark2:       '#1a1a2e',
  green:       '#059669',
  greenLight:  'rgba(5,150,105,0.15)',
  blue:        '#3b82f6',
  blueLight:   'rgba(59,130,246,0.15)',
  gray:        '#9ca3af',
  red:         '#ef4444',
};

export const MESES = ['Janeiro', 'Fevereiro', 'Março'];

// Aplica a fonte padrão globalmente ao Chart.js
export function applyChartDefaults() {
  const defaultFont = { family: 'Segoe UI, Arial, sans-serif', size: 12 };
  Chart.defaults.font  = defaultFont;
  Chart.defaults.color = '#374151';
}

/**
 * Retorna um objeto de opções base para gráficos de barra/linha.
 * @param {object} extra - Overrides/extensões parciais (plugins, scales, etc.)
 */
export function baseOptions(extra = {}) {
  const { plugins: extraPlugins = {}, scales: extraScales = {}, ...rest } = extra;

  return {
    responsive:          true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels:   { boxWidth: 12, padding: 16, font: { size: 11 } },
      },
      datalabels: { display: false },
      ...extraPlugins,
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
      y: { grid: { color: '#f0f2f5' }, ticks: { font: { size: 11 } } },
      ...extraScales,
    },
    ...rest,
  };
}