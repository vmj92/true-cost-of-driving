import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function IcebergChart({ result }) {
  const { visible, hidden, totals } = result;

  const data = {
    labels: ['Trip Cost'],
    datasets: [
      {
        label: 'You Pay (Visible)',
        data: [visible.total],
        backgroundColor: '#4A90E2',
        borderColor: '#2C5F7C',
        borderWidth: 2,
      },
      {
        label: 'Society Pays (Hidden)',
        data: [hidden.total],
        backgroundColor: '#1E3A5F',
        borderColor: '#0F1F3F',
        borderWidth: 2,
      }
    ]
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
        beginAtZero: true,
        grid: {
          display: false
        },
        ticks: {
          callback: function(value) {
            return '$' + value.toFixed(2);
          }
        }
      },
      y: {
        stacked: true,
        display: false
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          boxWidth: 20,
          padding: 15,
          font: {
            size: 13,
            weight: 'bold'
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            label += '$' + context.parsed.x.toFixed(2);
            const percentage = ((context.parsed.x / totals.cost) * 100).toFixed(0);
            label += ' (' + percentage + '%)';
            return label;
          }
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Iceberg Metaphor Visual */}
      <div className="relative">
        <div className="text-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">The Iceberg</h3>
          <p className="text-sm text-gray-600">What you see vs. what society pays</p>
        </div>

        {/* Chart */}
        <div className="h-32 mb-4">
          <Bar data={data} options={options} />
        </div>

        {/* Water Line Effect */}
        <div className="relative my-6">
          <div className="absolute left-0 right-0 h-1 bg-water opacity-50"></div>
          <div className="absolute left-0 right-0 h-2 bg-gradient-to-b from-water to-transparent opacity-30 wave-animation"></div>
          <div className="text-center">
            <span className="relative bg-white px-4 py-1 text-xs font-semibold text-water">
              WATER LINE
            </span>
          </div>
        </div>

        {/* Percentage Breakdown */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="text-center p-4 bg-visible-bg rounded-lg border-2 border-water">
            <div className="text-3xl font-bold text-visible-text mb-1">
              {totals.userPercent}%
            </div>
            <div className="text-sm font-semibold text-gray-700">Above Water</div>
            <div className="text-xs text-gray-600 mt-1">
              Fuel + Parking
            </div>
          </div>
          <div className="text-center p-4 bg-hidden-bg rounded-lg border-2 border-gray-700">
            <div className="text-3xl font-bold text-white mb-1">
              {totals.societyPercent}%
            </div>
            <div className="text-sm font-semibold text-gray-300">Below Water</div>
            <div className="text-xs text-gray-400 mt-1">
              Hidden Social Costs
            </div>
          </div>
        </div>
      </div>

      {/* Quick Cost Overview */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-sm text-gray-600 mb-1">Visible Costs</div>
            <div className="space-y-1">
              <div className="text-sm">
                <span className="text-gray-600">Fuel:</span>
                <span className="font-semibold ml-2">${visible.fuel.toFixed(2)}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-600">Parking:</span>
                <span className="font-semibold ml-2">${visible.parking.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Hidden Costs</div>
            <div className="space-y-1">
              <div className="text-sm">
                <span className="text-gray-600">Top 3:</span>
              </div>
              <div className="text-xs text-gray-500">
                Hover cost breakdown below for details
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IcebergChart;
