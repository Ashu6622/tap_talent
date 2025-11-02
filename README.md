# Weather Analytics Dashboard

A modern, responsive weather dashboard built with React, Redux, and Recharts that provides real-time weather data, forecasts, and interactive visualizations.

## Features

- 🌦️ **Real-time Weather Data**: Current weather conditions for multiple cities
- 📊 **Interactive Charts**: Temperature and humidity trends with Recharts
- 🔍 **City Search**: Search and add cities to your dashboard
- ⭐ **Favorites**: Save favorite cities with persistent storage
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🌡️ **Temperature Units**: Toggle between Celsius and Fahrenheit
- 📈 **5-Day Forecast**: Extended weather predictions
- 🕐 **24-Hour Trends**: Hourly temperature and humidity charts

## Setup Instructions

### 1. Get API Key
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Replace `your_openweather_api_key` in `src/services/weatherAPI.js` with your actual API key

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Dashboard/          # Main dashboard component
│   ├── CityCard/          # Individual city weather cards
│   ├── DetailedView/      # Modal with detailed weather info
│   ├── Search/            # City search functionality
│   ├── Charts/            # Weather data visualizations
│   └── Settings/          # Temperature unit toggle
├── store/                 # Redux store and slices
├── services/              # API integration
├── utils/                 # Helper functions
└── styles/                # CSS styling

```

## Technologies Used

- **React 18** with Hooks
- **Redux Toolkit** for state management
- **Recharts** for data visualization
- **Axios** for API calls
- **Vite** for build tooling
- **Pure CSS** for styling (no frameworks)

## API Integration

The app uses OpenWeatherMap API for:
- Current weather data
- 5-day forecasts
- City search functionality

## Features in Detail

### Dashboard
- Grid layout showing weather cards for multiple cities
- Real-time updates
- Responsive design

### City Cards
- Current temperature and conditions
- Weather icons
- Humidity, wind speed, and pressure
- Favorite toggle functionality

### Detailed View
- Comprehensive weather information
- 24-hour temperature/humidity chart
- 5-day forecast
- Additional metrics (visibility, feels like, etc.)

### Data Persistence
- Favorite cities stored in localStorage
- Temperature unit preference saved
- Automatic loading of favorites on app start
