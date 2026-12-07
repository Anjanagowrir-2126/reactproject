import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
    name: 'weight',
    initialState:{
     user: null
    },
    reducers:{
        adduser: (state,action)=>{
            state.user = action.payload.user;
        },
        removeUser: (state)=>{
            state.user = null;
        }
       
    }
});

export const {adduser, removeUser} = authSlice.actions

export default authSlice.reducer;