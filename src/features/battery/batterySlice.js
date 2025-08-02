import { createSlice } from '@reduxjs/toolkit';

const batterySlice = createSlice({
  name: 'battery',
  initialState: {
    voltage: 0.0,
    voltageHistory: [],
  },
  reducers: {
    setVoltage(state, action) {
      const voltage = action.payload;
      const time = new Date().toLocaleTimeString();

      state.voltage = voltage;
      state.voltageHistory.push({ time, voltage });

      // 최대 100개까지만 유지
      if (state.voltageHistory.length > 100) {
        state.voltageHistory.shift();
      }
    },
  },
});

export const { setVoltage } = batterySlice.actions;
export default batterySlice.reducer;
