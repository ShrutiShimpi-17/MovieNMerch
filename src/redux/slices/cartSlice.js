import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: [],
};

export const productslice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addincart: (state, action) => {
      console.log(action);
    },
  },
});

// Action creators are generated for each case reducer function
export const { addincart } = productslice.actions;

export default productslice.reducer;
