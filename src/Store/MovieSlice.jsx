import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchMovies = createAsyncThunk(
  "products/fetchMovies",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://days-test-project-default-rtdb.firebaseio.com/movies.json"
      );

      const data = response.data;
      const products = [];

      for (const key in data) {
        products.push({ id: key, ...data[key] });
      }

      return products;
    } catch (error) {
      return rejectWithValue("Failed to fetch products");
    }
  }
);

const MovieSlice = createSlice({
  name: "products",
  initialState: {
    loading: false,
    items: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // get error message
      });
  },
});

export const MovieAction = MovieSlice.actions;
export default MovieSlice.reducer;
