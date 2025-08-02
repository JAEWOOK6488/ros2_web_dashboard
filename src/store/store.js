import { configureStore } from '@reduxjs/toolkit';
import batteryReducer from '../features/battery/batterySlice';

export const store = configureStore({
  reducer: {
    battery: batteryReducer,
  },
});
