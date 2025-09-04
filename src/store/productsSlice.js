import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const res = await fetch('https://fakestoreapi.com/products'); 
  return res.json();
});

export const fetchProductById = createAsyncThunk('products/fetchProductById', async (id) => {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], byId: {}, status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, state => { state.status='loading'; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status='succeeded';
        state.items = action.payload;
        action.payload.forEach(p => state.byId[p.id] = p);
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.byId[action.payload.id] = action.payload;
      });
  }
});

export default productsSlice.reducer;