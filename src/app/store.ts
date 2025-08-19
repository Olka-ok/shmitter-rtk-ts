import {configureStore} from "@reduxjs/toolkit";
import user from "../features/user/userSlice.ts"
import stats from "../features/stats/statsSlice.ts"


export const store = configureStore({
    reducer: {
        user, stats
    },
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


//   user: {
//         name:'Monster',
//         avatar: 'https://gravatar.com/avatar/000?d=monsterid'
//     },
//     stats:{
//         followers: 0,
//         following: 0
//     }

