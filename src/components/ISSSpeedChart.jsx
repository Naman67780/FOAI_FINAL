import {
  Chart as ChartJS,
  CategoryScale, LinearScale,
  PointElement, LineElement,
  Tooltip, Filler, Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler, Legend);

export default function ISSSpeedChart({ speedHistory, theme }) {
  const labels = speedHistory.map(d => d.time);
  const speeds = speedHistory.map(d => d.speed);

  const chartData = {
    labels,
    datasets: [{
      label: 'ISS Speed (km/h)',
      data: speeds,
      borderColor: '#e05252',
      backgroundColor: '#e05252',
      borderWidth: 2,
      pointRadius: 3,
      pointHoverRadius: 5,
      pointBackgroundColor: theme === 'light' ? '#fff' : '#1a1a2e',
      pointBorderColor: '#e05252',
      pointBorderWidth: 2,
      fill: false,
      tension: 0.1, // slightly angular
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'center',
        labels: {
          useBorderRadius: true,
          borderRadius: 2,
          boxWidth: 20,
          boxHeight: 8,
          color: theme === 'light' ? '#1a1a2e' : '#e6d7bd',
          font: { size: 11, weight: '500', family: 'Inter' }
        }
      },
      tooltip: {
        backgroundColor: theme === 'light' ? '#fff' : '#0f172a',
        titleColor: theme === 'light' ? '#1a1a2e' : '#f8fafc',
        bodyColor: '#e05252',
        borderColor: theme === 'light' ? '#e6d7bd' : '#1e293b',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `${context.parsed.y.toLocaleString()} km/h`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: theme === 'light' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: theme === 'light' ? '#64748b' : '#94a3b8',
          font: { size: 9 },
          maxRotation: 45,
          minRotation: 45,
        }
      },
      y: {
        grid: {
          color: theme === 'light' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: theme === 'light' ? '#64748b' : '#94a3b8',
          font: { size: 10 },
          callback: function(value) {
            return value.toLocaleString();
          }
        }
      }
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
  };

  if (speedHistory.length < 2) {
    return (
      <div className="flex-1 min-h-[250px] flex items-center justify-center text-sm font-medium text-slate-400 italic">
        Waiting for speed data...
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-[250px] relative w-full">
      <Line data={chartData} options={options} />
    </div>
  );
}
