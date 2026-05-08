import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useTheme } from '../context/ThemeContext';
import { TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

export default function SpeedChart({ speedHistory }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const labels = speedHistory.map(d => d.time);
  const speeds = speedHistory.map(d => d.speedKmh);
  const latest = speeds[speeds.length - 1] ?? null;
  const prev   = speeds[speeds.length - 2] ?? null;
  const delta  = latest != null && prev != null ? latest - prev : 0;

  const gridColor  = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const labelColor = isDark ? '#9ca3af' : '#6b7280';

  const data = {
    labels,
    datasets: [
      {
        label: 'Speed (km/h)',
        data: speeds,
        borderColor: '#e05252',
        backgroundColor: isDark
          ? 'rgba(224,82,82,0.12)'
          : 'rgba(224,82,82,0.08)',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: '#e05252',
        pointBorderColor: isDark ? '#1a1d27' : '#f5f0e8',
        pointBorderWidth: 2,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 400 },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: isDark ? '#1a1d27' : '#fff',
        titleColor: isDark ? '#f0f0ff' : '#1a1a2e',
        bodyColor:  isDark ? '#b0b3cc' : '#4a4a6a',
        borderColor: isDark ? '#2d3148' : '#d9cfc0',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: ctx => ` ${ctx.parsed.y.toLocaleString()} km/h`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: labelColor,
          font: { size: 10 },
          maxTicksLimit: 6,
          maxRotation: 0,
        },
        grid: { color: gridColor },
        border: { display: false },
      },
      y: {
        ticks: {
          color: labelColor,
          font: { size: 10 },
          callback: v => `${(v / 1000).toFixed(1)}k`,
        },
        grid: { color: gridColor },
        border: { display: false },
      },
    },
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="label-tag">Telemetry</p>
          <h2 className="text-base font-bold text-navy-900 dark:text-gray-100">ISS Speed Trend</h2>
        </div>
        {latest && (
          <div className="text-right">
            <p className="text-xl font-extrabold text-coral-500">
              {latest.toLocaleString()}
            </p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">km/h current</p>
          </div>
        )}
      </div>

      {/* Delta badge */}
      {delta !== 0 && (
        <div className={`flex items-center gap-1 text-xs font-semibold mb-2 w-fit px-2 py-0.5 rounded-full ${
          delta > 0
            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          <TrendingUp className={`w-3 h-3 ${delta < 0 ? 'rotate-180' : ''}`} />
          {delta > 0 ? '+' : ''}{delta.toFixed(0)} km/h from last reading
        </div>
      )}

      {/* Chart */}
      <div className="flex-1 min-h-[160px]">
        {speedHistory.length < 2 ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-2 text-gray-400 dark:text-gray-500">
            <div className="w-6 h-6 border-3 border-coral-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">Collecting speed data…</span>
          </div>
        ) : (
          <Line data={data} options={options} />
        )}
      </div>

      <p className="mt-2 text-[10px] text-gray-400 dark:text-gray-500 text-right">
        Last {speedHistory.length} readings · 5 s interval
      </p>
    </div>
  );
}
