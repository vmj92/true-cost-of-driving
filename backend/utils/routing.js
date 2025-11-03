/**
 * Routing utilities using OpenRouteService API
 * Handles geocoding and route calculation
 */

import axios from 'axios';

const ORS_BASE_URL = 'https://api.openrouteservice.org';

/**
 * Get route information between two locations
 * @param {string} origin - Origin location (address or coordinates)
 * @param {string} destination - Destination location (address or coordinates)
 * @param {string} apiKey - OpenRouteService API key
 * @returns {object} Route information with distance and duration
 */
export async function getRoute(origin, destination, apiKey) {

  // First, geocode the origin and destination
  const originCoords = await geocode(origin, apiKey);
  const destCoords = await geocode(destination, apiKey);

  // Then get the route
  const route = await getDirections(originCoords, destCoords, apiKey);

  return {
    distance_km: route.distance / 1000, // Convert meters to km
    duration_minutes: route.duration / 60, // Convert seconds to minutes
    origin: {
      name: origin,
      coordinates: originCoords
    },
    destination: {
      name: destination,
      coordinates: destCoords
    },
    geometry: route.geometry
  };
}

/**
 * Geocode an address to coordinates
 * @param {string} address - Address or place name
 * @param {string} apiKey - OpenRouteService API key
 * @returns {array} [longitude, latitude]
 */
async function geocode(address, apiKey) {

  // Check if input is already coordinates (format: "lat,lon" or "[lon,lat]")
  if (isCoordinates(address)) {
    return parseCoordinates(address);
  }

  try {
    const response = await axios.get(`${ORS_BASE_URL}/geocode/search`, {
      params: {
        api_key: apiKey,
        text: address,
        boundary_country: 'CA', // Restrict to Canada
        size: 1 // Only return top result
      }
    });

    if (!response.data.features || response.data.features.length === 0) {
      throw new Error(`Location not found: ${address}`);
    }

    const coords = response.data.features[0].geometry.coordinates;
    return coords; // Returns [longitude, latitude]

  } catch (error) {
    if (error.response) {
      throw new Error(`Geocoding error: ${error.response.data.error || error.message}`);
    }
    throw new Error(`Geocoding failed: ${error.message}`);
  }
}

/**
 * Get driving directions between two coordinate points
 * @param {array} originCoords - [longitude, latitude]
 * @param {array} destCoords - [longitude, latitude]
 * @param {string} apiKey - OpenRouteService API key
 * @returns {object} Route with distance (meters) and duration (seconds)
 */
async function getDirections(originCoords, destCoords, apiKey) {

  try {
    const response = await axios.post(
      `${ORS_BASE_URL}/v2/directions/driving-car`,
      {
        coordinates: [originCoords, destCoords]
      },
      {
        headers: {
          'Authorization': apiKey,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.data.routes || response.data.routes.length === 0) {
      throw new Error('No route found between locations');
    }

    const route = response.data.routes[0];
    const summary = route.summary;

    return {
      distance: summary.distance, // meters
      duration: summary.duration, // seconds
      geometry: route.geometry
    };

  } catch (error) {
    if (error.response) {
      throw new Error(`Routing error: ${error.response.data.error?.message || error.message}`);
    }
    throw new Error(`Routing failed: ${error.message}`);
  }
}

/**
 * Check if string is coordinates
 */
function isCoordinates(str) {
  // Match formats: "45.5,-73.6" or "[45.5,-73.6]" or "45.5, -73.6"
  const coordPattern = /^\[?-?\d+\.?\d*\s*,\s*-?\d+\.?\d*\]?$/;
  return coordPattern.test(str.trim());
}

/**
 * Parse coordinate string to [lon, lat] array
 */
function parseCoordinates(str) {
  const cleaned = str.replace(/[\[\]]/g, '').trim();
  const parts = cleaned.split(',').map(s => parseFloat(s.trim()));

  if (parts.length !== 2 || parts.some(isNaN)) {
    throw new Error('Invalid coordinate format');
  }

  // Assuming input is "lat,lon" - convert to [lon,lat] for ORS
  return [parts[1], parts[0]];
}

/**
 * Validate API key by making a test request
 */
export async function validateApiKey(apiKey) {
  try {
    const response = await axios.get(`${ORS_BASE_URL}/v2/directions/driving-car`, {
      headers: {
        'Authorization': apiKey
      }
    });
    return true;
  } catch (error) {
    if (error.response?.status === 401 || error.response?.status === 403) {
      return false;
    }
    // Other errors might be due to missing parameters, which is OK for validation
    return true;
  }
}
