/**
 * Calculation utilities for True Cost of Driving
 * Implements all cost calculations based on Canadian government data sources
 */

import emissionFactors from '../data/emission_factors.json' assert { type: 'json' };
import costParams from '../data/cost_parameters.json' assert { type: 'json' };

/**
 * Calculate total true cost of a driving trip
 * @param {number} distance_km - Distance in kilometers
 * @param {number} duration_minutes - Trip duration in minutes
 * @param {string} origin - Origin location name
 * @param {string} destination - Destination location name
 * @param {string} parkingType - 'urban' or 'downtown'
 * @returns {object} Complete cost breakdown
 */
export function calculateTrueCost(distance_km, duration_minutes, origin, destination, parkingType = 'urban') {

  // 1. CALCULATE EMISSIONS
  const emissions = calculateEmissions(distance_km);

  // 2. CALCULATE VISIBLE COSTS (what driver pays)
  const visibleCosts = calculateVisibleCosts(distance_km, parkingType);

  // 3. CALCULATE HIDDEN COSTS (what society pays)
  const hiddenCosts = calculateHiddenCosts(distance_km, duration_minutes, emissions);

  // 4. CALCULATE TOTALS
  const visibleTotal = visibleCosts.total;
  const hiddenTotal = hiddenCosts.total;
  const totalCost = visibleTotal + hiddenTotal;

  return {
    route: {
      distance_km: roundTo(distance_km, 2),
      duration_minutes: Math.round(duration_minutes),
      origin,
      destination
    },
    visible: {
      fuel: roundTo(visibleCosts.fuel, 2),
      parking: roundTo(visibleCosts.parking, 2),
      total: roundTo(visibleTotal, 2)
    },
    hidden: {
      climate: roundTo(hiddenCosts.climate, 2),
      health: roundTo(hiddenCosts.health, 2),
      accidents: roundTo(hiddenCosts.accidents, 2),
      congestion: roundTo(hiddenCosts.congestion, 2),
      other: roundTo(hiddenCosts.other, 2),
      total: roundTo(hiddenTotal, 2)
    },
    totals: {
      cost: roundTo(totalCost, 2),
      userPays: roundTo(visibleTotal, 2),
      societyPays: roundTo(hiddenTotal, 2),
      userPercent: Math.round((visibleTotal / totalCost) * 100),
      societyPercent: Math.round((hiddenTotal / totalCost) * 100)
    },
    emissions: {
      CO2_kg: roundTo(emissions.CO2_kg, 3),
      CH4_g: roundTo(emissions.CH4_g, 3),
      N2O_g: roundTo(emissions.N2O_g, 3),
      PM2_5_g: roundTo(emissions.PM2_5_g, 3),
      NOx_g: roundTo(emissions.NOx_g, 3)
    }
  };
}

/**
 * Calculate vehicle emissions for the trip
 */
function calculateEmissions(distance_km) {
  const factors = emissionFactors.emissions_per_km;

  return {
    CO2_kg: distance_km * factors.CO2_g / 1000,  // Convert g to kg
    CH4_g: distance_km * factors.CH4_g,
    N2O_g: distance_km * factors.N2O_g,
    PM2_5_g: distance_km * factors.PM2_5_g,
    NOx_g: distance_km * factors.NOx_g,
    CO_g: distance_km * factors.CO_g
  };
}

/**
 * Calculate visible costs (paid by driver)
 */
function calculateVisibleCosts(distance_km, parkingType) {
  const params = costParams.visible_costs;

  const fuelCost = distance_km * params.fuel_and_wear_per_km;
  const parkingCost = parkingType === 'downtown'
    ? params.parking_downtown_average
    : params.parking_urban_average;

  return {
    fuel: fuelCost,
    parking: parkingCost,
    total: fuelCost + parkingCost
  };
}

/**
 * Calculate hidden costs (paid by society)
 */
function calculateHiddenCosts(distance_km, duration_minutes, emissions) {

  // Climate cost (greenhouse gas social cost)
  const climateCost = calculateClimateCost(emissions);

  // Health cost (air pollution)
  const healthCost = calculateHealthCost(emissions);

  // Accident cost
  const accidentCost = distance_km * costParams.accident_costs.cost_per_vkt;

  // Congestion cost (time lost in traffic)
  const congestionCost = calculateCongestionCost(distance_km);

  // Other costs (noise, infrastructure)
  const noiseCost = distance_km * costParams.other_costs.noise_per_km;
  const infraCost = distance_km * costParams.other_costs.infrastructure_per_km;
  const otherCosts = noiseCost + infraCost;

  return {
    climate: climateCost,
    health: healthCost,
    accidents: accidentCost,
    congestion: congestionCost,
    other: otherCosts,
    total: climateCost + healthCost + accidentCost + congestionCost + otherCosts
  };
}

/**
 * Calculate climate change cost using social cost of carbon
 */
function calculateClimateCost(emissions) {
  const sc = costParams.social_cost_carbon;

  const co2Cost = (emissions.CO2_kg / 1000) * sc.SC_CO2_per_tonne;
  const ch4Cost = (emissions.CH4_g / 1000000) * sc.SC_CH4_per_tonne;
  const n2oCost = (emissions.N2O_g / 1000000) * sc.SC_N2O_per_tonne;

  return co2Cost + ch4Cost + n2oCost;
}

/**
 * Calculate health cost from air pollution
 */
function calculateHealthCost(emissions) {
  const health = costParams.health_costs;

  const pm25Cost = emissions.PM2_5_g * health.PM2_5_cost_per_gram;
  const noxCost = emissions.NOx_g * health.NOx_cost_per_gram;

  return pm25Cost + noxCost;
}

/**
 * Calculate congestion cost (value of time lost in traffic)
 */
function calculateCongestionCost(distance_km) {
  const speeds = costParams.traffic_speeds;
  const timeValue = costParams.value_of_time;

  // Time at free-flow speed (hours)
  const freeFlowTime = distance_km / speeds.free_flow_kmh;

  // Time at congested speed (hours)
  const congestedTime = distance_km / speeds.congested_average_kmh;

  // Delay time (hours)
  const delayHours = congestedTime - freeFlowTime;

  // Cost = delay × value of time
  const cost = delayHours * timeValue.effective_rate;

  return Math.max(0, cost); // Ensure non-negative
}

/**
 * Round number to specified decimal places
 */
function roundTo(num, decimals) {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

/**
 * Get detailed breakdown for tooltips
 */
export function getCostExplanations(calculationResult) {
  const { emissions, route } = calculationResult;

  return {
    health: {
      title: "Health Costs (Air Pollution)",
      icon: "🏥",
      details: [
        `PM2.5 emitted: ${emissions.PM2_5_g.toFixed(2)} g`,
        `NOx emitted: ${emissions.NOx_g.toFixed(2)} g`,
        "",
        "These pollutants contribute to:",
        "• Respiratory illnesses",
        "• Cardiovascular diseases",
        "• 15,300 premature deaths/year across Canada",
        "",
        `Cost to society: $${calculationResult.hidden.health.toFixed(2)}`
      ],
      source: "Health Canada 2021"
    },
    climate: {
      title: "Climate Change Costs",
      icon: "🌍",
      details: [
        `CO₂ emitted: ${emissions.CO2_kg.toFixed(2)} kg`,
        `CH₄ emitted: ${emissions.CH4_g.toFixed(3)} g`,
        `N₂O emitted: ${emissions.N2O_g.toFixed(3)} g`,
        "",
        "Climate damages include:",
        "• Extreme weather events",
        "• Sea level rise",
        "• Agricultural impacts",
        "• Ecosystem disruption",
        "",
        `Social cost: $${calculationResult.hidden.climate.toFixed(2)}`
      ],
      source: "Environment Canada 2025"
    },
    accidents: {
      title: "Traffic Accident Costs",
      icon: "🚑",
      details: [
        `Distance traveled: ${route.distance_km.toFixed(1)} km`,
        `Risk factor: $0.12 per km`,
        "",
        "Societal costs include:",
        "• Medical treatment",
        "• Emergency services",
        "• Property damage",
        "• Lost productivity",
        "• Pain and suffering",
        "",
        `Expected cost: $${calculationResult.hidden.accidents.toFixed(2)}`
      ],
      source: "Transport Canada 2020"
    },
    congestion: {
      title: "Congestion & Time Costs",
      icon: "🚦",
      details: [
        `Distance: ${route.distance_km.toFixed(1)} km`,
        `Time value: $13.68/hour`,
        "",
        "Congestion creates:",
        "• Lost productive time",
        "• Increased fuel consumption",
        "• Higher emissions",
        "• Economic inefficiency",
        "",
        `Time cost: $${calculationResult.hidden.congestion.toFixed(2)}`
      ],
      source: "Statistics Canada 2021"
    },
    other: {
      title: "Other External Costs",
      icon: "🔧",
      details: [
        "Noise pollution:",
        "• Sleep disruption",
        "• Health impacts",
        "• Property value reduction",
        "",
        "Infrastructure wear:",
        "• Road maintenance",
        "• Bridge repairs",
        "• Urban services",
        "",
        `Total: $${calculationResult.hidden.other.toFixed(2)}`
      ],
      source: "Provincial data & studies"
    }
  };
}
