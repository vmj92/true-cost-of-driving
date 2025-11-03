/**
 * API routes for cost calculations
 */

import express from 'express';
import { getRoute } from '../utils/routing.js';
import { calculateTrueCost, getCostExplanations } from '../utils/calculations.js';

const router = express.Router();

/**
 * POST /api/calculate
 * Calculate true cost of driving for a given route
 *
 * Body:
 * {
 *   "origin": "Montreal, QC",
 *   "destination": "Quebec City, QC",
 *   "parkingType": "urban" // or "downtown"
 * }
 */
router.post('/calculate', async (req, res) => {
  try {
    const { origin, destination, parkingType = 'urban' } = req.body;

    // Validate input
    if (!origin || !destination) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Both origin and destination are required'
      });
    }

    // Get API key from environment
    const apiKey = process.env.OPENROUTE_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'Configuration error',
        message: 'OpenRouteService API key not configured'
      });
    }

    // Get route information
    let routeInfo;
    try {
      routeInfo = await getRoute(origin, destination, apiKey);
    } catch (error) {
      return res.status(400).json({
        error: 'Routing error',
        message: error.message
      });
    }

    // Calculate costs
    const result = calculateTrueCost(
      routeInfo.distance_km,
      routeInfo.duration_minutes,
      origin,
      destination,
      parkingType
    );

    // Get detailed explanations for tooltips
    const explanations = getCostExplanations(result);

    // Return complete result
    res.json({
      success: true,
      data: {
        ...result,
        explanations
      }
    });

  } catch (error) {
    console.error('Calculation error:', error);
    res.status(500).json({
      error: 'Calculation failed',
      message: error.message
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'true-cost-driving-api'
  });
});

/**
 * GET /api/parameters
 * Get current cost parameters (for transparency)
 */
router.get('/parameters', async (req, res) => {
  try {
    const emissionFactors = await import('../data/emission_factors.json', { assert: { type: 'json' } });
    const costParams = await import('../data/cost_parameters.json', { assert: { type: 'json' } });

    res.json({
      success: true,
      data: {
        emissions: emissionFactors.default,
        costs: costParams.default
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to load parameters',
      message: error.message
    });
  }
});

export default router;
