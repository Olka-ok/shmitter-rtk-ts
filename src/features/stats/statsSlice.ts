import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {StateProps} from "../../utils/type";


const statsSlice = createSlice({
    name: 'stats',
    initialState: {
        followers: 0,
        following: 0
    },
    reducers: {
        changeStats: {
            reducer: (state, action : PayloadAction<StateProps>) => {
                const res = state[action.payload.statsType] + action.payload.sum;
                state[action.payload.statsType] = res >= 0 ? res : 0;
            },
            prepare: (statsType, sum) => ({payload: {statsType, sum}}),
        }
    },

})
// объект с методом reducer and prepare (функция, кот готовит action)
export const {changeStats} = statsSlice.actions;
export default statsSlice.reducer;