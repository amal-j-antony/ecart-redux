import { configureStore } from "@reduxjs/toolkit";
import  apiSlice  from "./apiSlice";

export const store = configureStore({
    reducer: {
        apiStore: apiSlice
    }
})
