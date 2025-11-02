import { createSlice } from '@reduxjs/toolkit';

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    temperatureUnit: localStorage.getItem('temperatureUnit') || 'celsius',
  },
  reducers: {
    toggleTemperatureUnit: (state) => {
      state.temperatureUnit = state.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius';
      localStorage.setItem('temperatureUnit', state.temperatureUnit);
    },
  },
});

export const { toggleTemperatureUnit } = settingsSlice.actions;
export default settingsSlice.reducer;