import { configureStore } from "@reduxjs/toolkit";
import Flight from "../flights/FlightsSlice";
export const Store = configureStore({
  reducer: {
    Flight: Flight,
  },
});
