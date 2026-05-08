import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function NewsDistributionChart({ rawArticles, onFilter, currentFilter, onClear, theme }) {
  const techCount = rawArticles.filter(a => a.category === 'Technology').length;
  const scienceCount = rawArticles.filter(a => a.category === 'Science').length;

  const data = {
    labels: ['Technology', 'Science'],
    datasets: [
      {
        data: [techCount, scienceCount],
        backgroundColor: [
          '#3b82f6', // blue-500
          '#10b981', // emerald-500
        ],
        hoverBackgroundColor: [
          '#2563eb', // blue-600
          '#059669', // emerald-600
        ],
        borderWidth: 0,
        cutout: '70%',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 11,
            weight: 'bold',
          },
          color: theme === 'light' ? '#1e293b' : '#e6d7bd',
        },
      },
      tooltip: {
        backgroundColor: theme === 'light' ? '#fff' : '#0f172a',
        titleColor: theme === 'light' ? '#1a1a2e' : '#f8fafc',
        bodyColor: '#e05252',
        borderColor: theme === 'light' ? '#e6d7bd' : '#1e293b',
        borderWidth: 1,
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = context.raw || 0;
            return ` ${label}: ${value} articles`;
          },
        },
      },
    },
    onClick: (evt, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        const category = data.labels[index];
        onFilter(category);
      }
    },
  };

  return (
    <div className={`rounded-2xl p-6 shadow-card-md border h-full flex flex-col transition-all ${
      theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-900 border-slate-800'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className={`text-lg font-bold ${theme === 'light' ? 'text-navy-900' : 'text-blue-400'}`}>News Distribution</h2>
        {currentFilter && (
          <button 
            onClick={onClear}
            className="text-[10px] font-bold text-coral-500 uppercase tracking-widest hover:underline"
          >
            Clear Filter
          </button>
        )}
      </div>

      <div className="flex-1 relative min-h-[200px]">
        {rawArticles.length > 0 ? (
          <>
            <Doughnut data={data} options={options} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-10">
              <span className={`text-2xl font-black ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>{rawArticles.length}</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Total</span>
            </div>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 italic text-sm">
            No data to display
          </div>
        )}
      </div>
    </div>
  );
}
