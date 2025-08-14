 import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
 
 export const fetchTicket = createAsyncThunk(
  "Tickets/fetchTickets",
  async () => {
    try {
      const response = await fetch(
        "https://days-test-project-default-rtdb.firebaseio.com/BookedTicket.json"
      );
      const data = await response.json();
      const products = [];

      for (const key in data) {
        products.push({ id: key, ...data[key] });
      }
      return products;
    } catch (error) {
      console.log(error,"failed to fetch")
      alert('Failed to fetch products. Please try again later.');
    }
  }
);

const TicketSlice = createSlice({
  name: "tickets",
  initialState: {
    loading: false,
    items: [],
  },
  reducers: {}, 
  extraReducers: (builder) => {
    builder
      .addCase(fetchTicket.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTicket.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTicket.rejected, (state) => {
        state.loading = false;
      });
  },
});
export const TicketAction = TicketSlice.actions;
export default TicketSlice.reducer;