import { createSlice } from "@reduxjs/toolkit";

const initialState = {
        res: null,
    }
    
export const calculSlice = createSlice({
    name: 'calcul',
    initialState,
    reducers: {
        sum : (state, action) => {
            state.res = Number(action.payload.firstNum) + Number(action.payload.secondNum)
        },

        sub : (state, action) => {
            state.res = Number(action.payload.firstNum) - Number(action.payload.secondNum)
        }
    }
})

export const {sum, sub} = calculSlice.actions;
export default calculSlice.reducer
