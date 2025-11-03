import { useState } from 'react';
import InputForm from './components/InputForm';
import IcebergChart from './components/IcebergChart';
import CostBreakdown from './components/CostBreakdown';
import axios from 'axios';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCalculate = async (origin, destination, parkingType) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('/api/calculate', {
        origin,
        destination,
        parkingType
      });

      setResult(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
      console.error('Calculation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The True Cost of Driving
          </h1>
          <p className="text-xl text-white opacity-90">
            Discover the hidden costs of your trip
          </p>
          <p className="text-sm text-white opacity-75 mt-2">
            Based on official Canadian government data
          </p>
        </header>

        {/* Input Section */}
        <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8 mb-8 fade-in">
          <InputForm onCalculate={handleCalculate} loading={loading} />
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-8 rounded fade-in">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12 fade-in">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            <p className="text-white mt-4">Calculating your trip's true cost...</p>
          </div>
        )}

        {/* Results Section */}
        {result && !loading && (
          <div className="space-y-8 fade-in">
            {/* Summary Card */}
            <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
              <div className="text-center mb-6">
                <p className="text-gray-600 mb-2">
                  {result.route.origin} → {result.route.destination}
                </p>
                <p className="text-gray-500 text-sm">
                  {result.route.distance_km} km • {result.route.duration_minutes} minutes
                </p>
              </div>

              <div className="text-center mb-8">
                <p className="text-4xl md:text-5xl font-bold text-accent mb-2">
                  ${result.totals.cost}
                </p>
                <p className="text-gray-600">Total Social Cost</p>
              </div>

              {/* Iceberg Visualization */}
              <IcebergChart result={result} />
            </div>

            {/* Detailed Breakdown */}
            <CostBreakdown result={result} />

            {/* Summary Stats */}
            <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">The Bottom Line</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-visible-bg p-6 rounded-lg">
                  <p className="text-3xl font-bold text-visible-text mb-2">
                    ${result.visible.total}
                  </p>
                  <p className="text-gray-700 font-semibold mb-1">You Pay ({result.totals.userPercent}%)</p>
                  <p className="text-sm text-gray-600">
                    What you see on your credit card statement
                  </p>
                </div>
                <div className="bg-hidden-bg p-6 rounded-lg">
                  <p className="text-3xl font-bold text-white mb-2">
                    ${result.hidden.total}
                  </p>
                  <p className="text-white font-semibold mb-1">Society Pays ({result.totals.societyPercent}%)</p>
                  <p className="text-sm text-gray-300">
                    What everyone else pays through taxes, health costs, and environmental damage
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Key Insight:</strong> For every dollar you spend on this trip,
                  society pays an additional ${((result.hidden.total / result.visible.total) - 1).toFixed(2)}
                  in hidden costs.
                </p>
              </div>
            </div>

            {/* Emissions Summary */}
            <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Environmental Impact</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{result.emissions.CO2_kg}</p>
                  <p className="text-sm text-gray-600">kg CO₂</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{result.emissions.PM2_5_g}</p>
                  <p className="text-sm text-gray-600">g PM2.5</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{result.emissions.NOx_g}</p>
                  <p className="text-sm text-gray-600">g NOₓ</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-white text-sm opacity-75">
          <div className="flex justify-center space-x-6 mb-4">
            <a href="#" className="hover:opacity-100 transition-opacity">Methodology</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Data Sources</a>
            <a href="https://github.com" className="hover:opacity-100 transition-opacity">GitHub</a>
          </div>
          <p>© 2025 True Cost of Driving • Built with Canadian Government Data</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
