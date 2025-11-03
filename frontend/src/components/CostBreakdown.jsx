import Tooltip from './Tooltip';

function CostBreakdown({ result }) {
  const { visible, hidden, explanations } = result;

  const hiddenCosts = [
    { name: 'Health', value: hidden.health, key: 'health', icon: '🏥', color: 'bg-red-100 text-red-800 border-red-300' },
    { name: 'Climate', value: hidden.climate, key: 'climate', icon: '🌍', color: 'bg-green-100 text-green-800 border-green-300' },
    { name: 'Accidents', value: hidden.accidents, key: 'accidents', icon: '🚑', color: 'bg-orange-100 text-orange-800 border-orange-300' },
    { name: 'Congestion', value: hidden.congestion, key: 'congestion', icon: '🚦', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    { name: 'Other', value: hidden.other, key: 'other', icon: '🔧', color: 'bg-gray-100 text-gray-800 border-gray-300' }
  ];

  // Sort by value descending
  hiddenCosts.sort((a, b) => b.value - a.value);

  return (
    <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Cost Breakdown</h2>

      {/* Visible Costs Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 text-visible-text flex items-center">
          <span className="mr-2">💰</span>
          Visible Costs (What You Pay)
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-4 bg-visible-bg rounded-lg border-2 border-water">
            <div>
              <span className="font-semibold text-gray-800">Fuel & Vehicle Wear</span>
              <p className="text-xs text-gray-600 mt-1">
                Based on ${0.20}/km average
              </p>
            </div>
            <span className="text-xl font-bold text-visible-text">
              ${visible.fuel.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between items-center p-4 bg-visible-bg rounded-lg border-2 border-water">
            <div>
              <span className="font-semibold text-gray-800">Parking</span>
              <p className="text-xs text-gray-600 mt-1">
                Average destination parking fee
              </p>
            </div>
            <span className="text-xl font-bold text-visible-text">
              ${visible.parking.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between items-center p-4 bg-blue-600 text-white rounded-lg font-bold">
            <span>Visible Total</span>
            <span className="text-2xl">${visible.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Hidden Costs Section */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-hidden-bg flex items-center">
          <span className="mr-2">🔍</span>
          Hidden Costs (What Society Pays)
        </h3>
        <div className="space-y-3">
          {hiddenCosts.map((cost) => (
            <Tooltip
              key={cost.key}
              content={explanations[cost.key]}
            >
              <div className={`flex justify-between items-center p-4 rounded-lg border-2 ${cost.color} cursor-help hover:shadow-md transition-shadow`}>
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{cost.icon}</span>
                  <div>
                    <span className="font-semibold">{cost.name}</span>
                    <p className="text-xs opacity-75 mt-1">
                      Hover for details
                    </p>
                  </div>
                </div>
                <span className="text-xl font-bold">
                  ${cost.value.toFixed(2)}
                </span>
              </div>
            </Tooltip>
          ))}

          <div className="flex justify-between items-center p-4 bg-hidden-bg text-white rounded-lg font-bold">
            <span>Hidden Total</span>
            <span className="text-2xl">${hidden.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Grand Total */}
      <div className="mt-8 p-6 bg-gradient-to-r from-accent to-orange-500 text-white rounded-xl">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm opacity-90 mb-1">TOTAL SOCIAL COST</p>
            <p className="text-xs opacity-75">Visible + Hidden</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold">
              ${(visible.total + hidden.total).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CostBreakdown;
