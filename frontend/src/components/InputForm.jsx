import { useState } from 'react';

function InputForm({ onCalculate, loading }) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [parkingType, setParkingType] = useState('urban');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (origin.trim() && destination.trim()) {
      onCalculate(origin, destination, parkingType);
    }
  };

  // Example locations for placeholders
  const examples = [
    { origin: 'Montreal, QC', destination: 'Quebec City, QC' },
    { origin: 'Toronto, ON', destination: 'Ottawa, ON' },
    { origin: 'Vancouver, BC', destination: 'Surrey, BC' },
    { origin: 'Calgary, AB', destination: 'Edmonton, AB' }
  ];

  const randomExample = examples[Math.floor(Math.random() * examples.length)];

  const loadExample = () => {
    setOrigin(randomExample.origin);
    setDestination(randomExample.destination);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="origin" className="block text-sm font-semibold text-gray-700 mb-2">
          From
        </label>
        <input
          type="text"
          id="origin"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          placeholder="e.g., Montreal, QC or 123 Main St, Toronto"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          required
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="destination" className="block text-sm font-semibold text-gray-700 mb-2">
          To
        </label>
        <input
          type="text"
          id="destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="e.g., Quebec City, QC"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          required
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="parking" className="block text-sm font-semibold text-gray-700 mb-2">
          Parking Type
        </label>
        <select
          id="parking"
          value={parkingType}
          onChange={(e) => setParkingType(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          disabled={loading}
        >
          <option value="urban">Urban ($3.00 avg)</option>
          <option value="downtown">Downtown ($5.00 avg)</option>
        </select>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading || !origin.trim() || !destination.trim()}
          className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95"
        >
          {loading ? 'Calculating...' : 'Calculate True Cost'}
        </button>

        <button
          type="button"
          onClick={loadExample}
          disabled={loading}
          className="px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          title="Load example route"
        >
          Example
        </button>
      </div>

      <div className="text-center">
        <p className="text-xs text-gray-500">
          Enter Canadian addresses, cities, or coordinates (e.g., "45.5,-73.6")
        </p>
      </div>
    </form>
  );
}

export default InputForm;
