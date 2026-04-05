import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./redux/ProductsSlice.js";
import selectedProductReducer from "./redux/SelectedProductSlice.js";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    selectedProduct: selectedProductReducer,
  },
});
