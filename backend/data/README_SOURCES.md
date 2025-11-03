# Data Sources Documentation

This document lists all official data sources used in the True Cost of Driving calculator.

## 1. Vehicle Emission Factors

**Source:** National Inventory Report (NIR) - Environment and Climate Change Canada
**URL:** https://data-donnees.az.ec.gc.ca/data/substances/monitor/canada-s-official-greenhouse-gas-inventory/
**Document:** NIR Part 2/Part 3, Folder "D - Emission Factors"
**Data Used:**
- CO₂: 250 g/km
- CH₄: 0.02 g/km
- N₂O: 0.002 g/km
- PM2.5: 0.012 g/km
- NOₓ: 0.34 g/km
- CO: 2.8 g/km

**Notes:** Average values for Canadian light-duty gasoline vehicles

## 2. Social Cost of Carbon

**Source:** Environment and Climate Change Canada - Social Cost of GHG
**URL:** https://www.canada.ca/en/environment-climate-change/services/climate-change/science-research-data/social-cost-ghg.html
**Data Used (2025, 2% discount rate, CAD 2021):**
- SC-CO₂: $271 per tonne
- SC-CH₄: $2,396 per tonne
- SC-N₂O: $73,932 per tonne

## 3. Health Costs from Air Pollution

**Source:** Health Canada - Health Impacts of Air Pollution in Canada 2021
**URL:** https://www.canada.ca/en/health-canada/services/publications/healthy-living/health-impacts-air-pollution-2021.html
**Key Statistics:**
- 15,300 premature deaths per year attributable to air pollution
- Total economic burden: $120 billion per year
- Major pollutants: PM2.5, NO₂, O₃

**Derived Parameters:**
- PM2.5 cost: $150 per gram
- NOₓ cost: $5 per gram

## 4. Traffic Collision Costs

**Source:** Transport Canada - Social Costs of Collisions 2020
**URL:** https://tc.canada.ca/en/road-transportation/statistics-data/statistics-data-road-safety/2020-statistics-social-costs-collisions-canada
**Data Used:**
- Social cost: $0.12 per vehicle-kilometer traveled

## 5. Value of Time (Congestion)

**Source:** Statistics Canada - Census Journey to Work
**URL:** https://www12.statcan.gc.ca/census-recensement/2021/rt-td/jtw-ddt-eng.cfm
**Additional:** Infrastructure and Resource Productivity (IRPP) studies
**Data Used:**
- Median hourly wage: $27.36
- Commute time value: 50% of wage = $13.68/hour
- Free-flow speed: 50 km/h
- Congested speed: 35 km/h

## 6. Fuel and Parking Costs

**Source:** Industry averages and provincial data
**Data Used:**
- Fuel + vehicle wear: $0.20 per km
- Urban parking average: $3.00
- Downtown parking average: $5.00

## 7. Other External Costs

**Sources:** Provincial infrastructure budgets and academic noise pollution studies
**Data Used:**
- Noise pollution: $0.03 per km
- Infrastructure wear: $0.02 per km

## Routing and Geocoding

**Recommended API:** OpenRouteService
**URL:** https://openrouteservice.org/dev/#/api-docs
**Free Tier:** 2,000 requests/day
**Signup:** https://openrouteservice.org/dev/#/signup

**Alternatives:**
- Mapbox Directions API (100,000 requests/month free)
- Google Maps Directions API ($200/month credit)

## Update Schedule

- Emission factors: Updated annually with NIR release (typically April)
- Social cost of carbon: Updated annually by ECCC
- Health costs: Updated every 2-3 years by Health Canada
- Accident costs: Updated annually by Transport Canada
- Other parameters: Reviewed and updated as needed

## Methodology References

For detailed calculation methodology, see:
- `/backend/utils/calculations.js` - Implementation of all cost calculations
- Main README.md - High-level project documentation

## Contact for Data Questions

For questions about data sources or methodology:
- Environment: ec.enviroinfo.ec@canada.ca
- Health: info@hc-sc.gc.ca
- Transport: tc.roadsafety-securiteroutiere.tc@tc.gc.ca
