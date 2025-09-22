import { configureStore } from "@reduxjs/toolkit";
import productSlice from './productSlice'
import cartSlice from './cartSlice'

export const store=configureStore({
    reducer:{
        cart:cartSlice,
        products:productSlice
    }
})