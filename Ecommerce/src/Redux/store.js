import { configureStore } from "@reduxjs/toolkit";
import { r_store } from "./Redux";




export let store=configureStore({

    reducer:{
       brand:r_store
    }
})