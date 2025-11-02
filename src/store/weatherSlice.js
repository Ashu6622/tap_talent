import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { weatherAPI } from '../services/weatherAPI';

export const fetchWeatherData = createAsyncThunk(
  'weather/fetchWeatherData',
  async (city) => {
    const response = await weatherAPI.getCurrentWeather(city);
    return response;
  }
);

export const fetchForecastData = createAsyncThunk(
  'weather/fetchForecastData',
  async (city) => {
    const response = await weatherAPI.getForecast(city);
    return response;
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    cities: [],
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    selectedCity: null,
    forecast: null,
    loading: false,
    error: null,
  },
  reducers: {
    addFavorite: (state, action) => {
      const city = action.payload;
      if (!state.favorites.find(fav => fav.id === city.id)) {
        state.favorites.push(city);
        localStorage.setItem('favorites', JSON.stringify(state.favorites));
      }
    },
    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(fav => fav.id !== action.payload);
      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    },
    setSelectedCity: (state, action) => {
      state.selectedCity = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.loading = false;
        const existingIndex = state.cities.findIndex(city => city.id === action.payload.id);
        if (existingIndex >= 0) {
          state.cities[existingIndex] = action.payload;
        } else {
          state.cities.push(action.payload);
        }
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchForecastData.fulfilled, (state, action) => {
        state.forecast = action.payload;
      });
  },
});

export const { addFavorite, removeFavorite, setSelectedCity, clearError } = weatherSlice.actions;
export default weatherSlice.reducer;