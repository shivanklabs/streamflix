import { createSlice } from "@reduxjs/toolkit";

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState: {
    items: [],
  },

  reducers: {
    addToWatchlist: (state, action) => {
      state.items.push(action.payload);
    },

    removeFromWatchlist: (state, action) => {
      state.items = state.items.filter(
        (movie) => movie.id !== action.payload
      );
    },
  },
});

export const {
  addToWatchlist,
  removeFromWatchlist,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;