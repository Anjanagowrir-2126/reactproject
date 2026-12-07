import { configureStore } from "@reduxjs/toolkit";
import  authSlice  from "./createslice";


let storeuser =configureStore({
    reducer:{weight:authSlice}
})

export default storeuser;