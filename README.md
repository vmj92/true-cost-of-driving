# The True Cost of Driving 🚗

A web application that calculates the **complete social cost** of driving trips in Canada, revealing the hidden costs society pays that drivers never see on their credit card statements.

## 🎯 Project Overview

When you drive, you only see part of the cost—fuel and parking. But society pays much more through:
- 🏥 **Health costs** from air pollution
- 🌍 **Climate change** damages
- 🚑 **Traffic accidents**
- 🚦 **Congestion** and lost productivity
- 🔧 **Infrastructure** wear and noise pollution

This app uses the **iceberg metaphor**: visible costs above water, hidden costs below.

## 📊 Data Sources

All calculations use official Canadian government data:

1. **Vehicle Emissions** - Environment and Climate Change Canada (NIR)
2. **Social Cost of Carbon** - ECCC ($271/tonne CO₂, 2% discount rate, 2025)
3. **Health Costs** - Health Canada ($120B/year total burden)
4. **Accident Costs** - Transport Canada ($0.12/km average)
5. **Value of Time** - Statistics Canada ($13.68/hour for commutes)

See [backend/data/README_SOURCES.md](backend/data/README_SOURCES.md) for complete documentation.

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Visualization**: Chart.js
- **Styling**: Tailwind CSS
- **Routing API**: OpenRouteService (free tier)

### Project Structure
```
true-cost-driving/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── App.jsx          # Main app
│   │   └── index.css        # Styles
│   ├── package.json
│   └── vite.config.js
├── backend/                  # Express backend
│   ├── data/                # Cost parameters (JSON)
│   ├── routes/              # API routes
│   ├── utils/               # Calculation logic
│   ├── server.js            # Express server
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- OpenRouteService API key (free): https://openrouteservice.org/dev/#/signup

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd true-cost-of-driving
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env and add your OPENROUTE_API_KEY
   npm start
   ```
   Backend runs on http://localhost:3001

3. **Frontend Setup** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on http://localhost:3000

4. **Open in Browser**
   Navigate to http://localhost:3000

## 🔧 Configuration

### Backend Environment Variables

Create `backend/.env`:
```env
PORT=3001
OPENROUTE_API_KEY=your_api_key_here
NODE_ENV=development
```

### Getting an OpenRouteService API Key

1. Go to https://openrouteservice.org/dev/#/signup
2. Sign up for free account
3. Generate an API key
4. Free tier: 2,000 requests/day (sufficient for testing)

## 📖 Usage

1. Enter origin and destination (Canadian addresses or cities)
2. Select parking type (urban or downtown)
3. Click "Calculate True Cost"
4. View results:
   - **Iceberg chart** showing visible vs hidden costs
   - **Detailed breakdown** with tooltips explaining each cost
   - **Environmental impact** emissions summary

### Example Routes
- Montreal, QC → Quebec City, QC (~250km)
- Toronto, ON → Ottawa, ON (~450km)
- Vancouver, BC → Surrey, BC (~30km)
- Calgary, AB → Edmonton, AB (~300km)

## 🧮 Calculation Methodology

### Cost Components

**Visible Costs (Paid by Driver):**
- Fuel & wear: $0.20/km
- Parking: $3.00 urban, $5.00 downtown

**Hidden Costs (Paid by Society):**

1. **Climate Change**
   - CO₂: $271/tonne
   - CH₄: $2,396/tonne
   - N₂O: $73,932/tonne

2. **Health (Air Pollution)**
   - PM2.5: $150/gram
   - NOₓ: $5/gram

3. **Accidents**
   - $0.12/km average social cost

4. **Congestion**
   - Time value: $13.68/hour
   - Speed reduction: 50 km/h → 35 km/h

5. **Other**
   - Noise: $0.03/km
   - Infrastructure: $0.02/km

See [backend/utils/calculations.js](backend/utils/calculations.js) for implementation details.

## 🧪 API Documentation

### Endpoints

#### POST /api/calculate
Calculate true cost for a route.

**Request:**
```json
{
  "origin": "Montreal, QC",
  "destination": "Quebec City, QC",
  "parkingType": "urban"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "route": {
      "distance_km": 253.4,
      "duration_minutes": 180,
      "origin": "Montreal, QC",
      "destination": "Quebec City, QC"
    },
    "visible": {
      "fuel": 50.68,
      "parking": 3.00,
      "total": 53.68
    },
    "hidden": {
      "climate": 9.76,
      "health": 19.01,
      "accidents": 30.41,
      "congestion": 6.85,
      "other": 4.56,
      "total": 70.59
    },
    "totals": {
      "cost": 124.27,
      "userPays": 53.68,
      "societyPays": 70.59,
      "userPercent": 43,
      "societyPercent": 57
    },
    "emissions": { ... },
    "explanations": { ... }
  }
}
```

#### GET /api/health
Health check endpoint.

#### GET /api/parameters
Get current cost parameters (for transparency).

## 🎨 Features

### MVP (v1.0) - Implemented ✅
- [x] Route input with origin/destination
- [x] 7-category cost calculation
- [x] Iceberg visualization
- [x] Educational tooltips on hover
- [x] Responsive design (mobile + desktop)
- [x] Real routing with OpenRouteService
- [x] Canadian government data sources

### Future Enhancements
- [ ] Comparison with public transit alternatives
- [ ] Vehicle type selection (gas/diesel/electric)
- [ ] Social sharing buttons
- [ ] Multiple routes comparison
- [ ] Historical cost trends
- [ ] Provincial variations

## 🧑‍💻 Development

### Running Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

### Building for Production
```bash
# Frontend
cd frontend
npm run build
# Output in frontend/dist/

# Backend
cd backend
# No build needed (Node.js)
```

### Deployment

**Recommended Stack:**
- **Frontend**: Vercel (auto-deploy from Git)
- **Backend**: Railway.app or Render (free tier)

**Environment Variables** (Production):
- Set `OPENROUTE_API_KEY` in backend hosting service
- Set `NODE_ENV=production`
- Configure CORS for your frontend domain

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

Data sources:
- Environment and Climate Change Canada
- Health Canada
- Transport Canada
- Statistics Canada
- OpenRouteService

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Contact

For questions about data sources or methodology, see contact information in [backend/data/README_SOURCES.md](backend/data/README_SOURCES.md).

## 🔗 Links

- [OpenRouteService API](https://openrouteservice.org)
- [ECCC Social Cost of Carbon](https://www.canada.ca/en/environment-climate-change/services/climate-change/science-research-data/social-cost-ghg.html)
- [Health Canada Air Pollution Report](https://www.canada.ca/en/health-canada/services/publications/healthy-living/health-impacts-air-pollution-2021.html)
- [Transport Canada Collision Costs](https://tc.canada.ca/en/road-transportation/statistics-data/statistics-data-road-safety/2020-statistics-social-costs-collisions-canada)

---

**Built with Canadian data, for Canadian roads** 🇨🇦
