import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'PUT_YOUR_API_KEY_HERE';
const BASE_URL = import.meta.env.VITE_WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric',
  },
});

export const weatherAPI = {
  getCurrentWeather: async (city) => {
    try {
      const response = await api.get('/weather', {
        params: { q: city }
      });
      return {
        id: response.data.id,
        name: response.data.name,
        country: response.data.sys.country,
        temperature: Math.round(response.data.main.temp),
        condition: response.data.weather[0].main,
        description: response.data.weather[0].description,
        icon: response.data.weather[0].icon,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
        pressure: response.data.main.pressure,
        feelsLike: Math.round(response.data.main.feels_like),
        visibility: response.data.visibility / 1000,
      };
    } catch (error) {
      throw new Error('Failed to fetch weather data');
    }
  },

  getForecast: async (city) => {
    try {
      const response = await api.get('/forecast', {
        params: { q: city }
      });
      return {
        city: response.data.city,
        list: response.data.list.map(item => ({
          dt: item.dt,
          temperature: Math.round(item.main.temp),
          condition: item.weather[0].main,
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          humidity: item.main.humidity,
          windSpeed: item.wind.speed,
          date: new Date(item.dt * 1000),
        }))
      };
    } catch (error) {
      throw new Error('Failed to fetch forecast data');
    }
  },

  searchCities: async (query) => {
    try {
      const response = await api.get('/find', {
        params: { q: query, type: 'like', sort: 'population', cnt: 10 }
      });
      return response.data.list.map(city => ({
        id: city.id,
        name: city.name,
        country: city.sys.country,
      }));
    } catch (error) {
      throw new Error('Failed to search cities');
    }
  },
};