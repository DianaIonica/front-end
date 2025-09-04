import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchWeather = createAsyncThunk('weather/fetchWeather', async ({latitude, longitude}) => {
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
  return res.json();
});

const weatherSlice = createSlice({
  name:'weather',
  initialState: { status:'idle', data:null },
  reducers:{},
  extraReducers: builder => {
    builder
      .addCase(fetchWeather.pending, state => { state.status='loading'; })
      .addCase(fetchWeather.fulfilled, (state, action) => { state.status='succeeded'; state.data = action.payload; })
      .addCase(fetchWeather.rejected, state => { state.status='failed'; });
  }
});

export default weatherSlice.reducer;