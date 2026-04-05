import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: null,
};

const selectedProductSlice = createSlice({
  name: "selectedProduct",
  initialState,
  reducers: {
    selectProduct: (state, action) => {
      state.product = action.payload;
    },
  },
});

export const { selectProduct } = selectedProductSlice.actions;
export default selectedProductSlice.reducer;
