import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {
  renderCategoryPieChart,
  type CategoryPieOptions,
  type CategorySlice,
} from './charts/categoryPieChart.ts';
import {
  renderMarginLineChart,
  type MarginLineOptions,
  type MarginSeries,
} from './charts/MarginLineRechart.tsx';
import {
  renderPurchasePriceChart,
  type PurchasePriceChartOptions,
  type PurchasePriceSeries,
} from './charts/PurchasePriceRechart.tsx';
import {
  renderBudgetStackedChart,
  type BudgetStackedChartOptions,
  type BudgetStackedRow,
} from './charts/BudgetStackedBarRechart.tsx';
import {
  renderDailyRevenueAreaChart,
  type DailyRevenueAreaOptions,
  type DailyRevenuePoint,
} from './charts/DailyRevenueAreaRechart.tsx';

declare global {
  interface Window {
    renderCategoryPieChart?: (
      container: HTMLElement | null,
      data: CategorySlice[],
      options?: CategoryPieOptions,
    ) => void;
    renderMarginLineChart?: (
      container: HTMLElement | null,
      series: MarginSeries[],
      options?: MarginLineOptions,
    ) => void;
    renderPurchasePriceChart?: (
      container: HTMLElement | null,
      series: PurchasePriceSeries[],
      options?: PurchasePriceChartOptions,
    ) => void;
    renderBudgetStackedChart?: (
      container: HTMLElement | null,
      rows: BudgetStackedRow[],
      options?: BudgetStackedChartOptions,
    ) => void;
    renderDailyRevenueAreaChart?: (
      container: HTMLElement | null,
      points: DailyRevenuePoint[],
      options?: DailyRevenueAreaOptions,
    ) => void;
    __onD3PieReady?: () => void;
    __onD3MarginReady?: () => void;
    __onD3ProdPriceReady?: () => void;
    __onBudgetChartReady?: () => void;
    __onDailyRevAreaReady?: () => void;
  }
}

window.renderCategoryPieChart = renderCategoryPieChart;
window.renderMarginLineChart = renderMarginLineChart;
window.renderPurchasePriceChart = renderPurchasePriceChart;
window.renderBudgetStackedChart = renderBudgetStackedChart;
window.renderDailyRevenueAreaChart = renderDailyRevenueAreaChart;
if (typeof window.__onD3PieReady === 'function') {
  window.__onD3PieReady();
}
if (typeof window.__onD3MarginReady === 'function') {
  window.__onD3MarginReady();
}
if (typeof window.__onD3ProdPriceReady === 'function') {
  window.__onD3ProdPriceReady();
}
if (typeof window.__onBudgetChartReady === 'function') {
  window.__onBudgetChartReady();
}
if (typeof window.__onDailyRevAreaReady === 'function') {
  window.__onDailyRevAreaReady();
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
