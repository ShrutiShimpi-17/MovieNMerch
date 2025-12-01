import { configureStore } from "@reduxjs/toolkit";
// import { dataTransferSlice } from "./slices/dataTransferSlice";
// import { searchslice } from "./slices/searchSlice";
// import cartReduce    from "./slices/cartSlice";
import datatransferReducer from "./slices/dataTransferSlice";
import cartReducer from "./slices/cartSlice";
import searchReducer from "./slices/searchSlice";

const mystore = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer,
    datatransfer: datatransferReducer,
  },
});
export default mystore;
