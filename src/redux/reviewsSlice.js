// src/redux/reviewsSlice.js
import { createSlice } from "@reduxjs/toolkit";

const reviewsSlice = createSlice({
  name: "reviews",
  initialState: {},
  reducers: {
    addReview: (state, action) => {
      const { productId, review } = action.payload;
      if (!state[productId]) {
        state[productId] = [];
      }
      state[productId].push(review);
    },
  },
});

export const { addReview } = reviewsSlice.actions;
export default reviewsSlice.reducer;
