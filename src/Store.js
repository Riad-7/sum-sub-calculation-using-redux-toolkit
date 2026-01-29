import { configureStore } from "@reduxjs/toolkit";
import calculReducer from "./calculSlice";

export const store = configureStore({
    reducer: {
        calcul: calculReducer
    }
})