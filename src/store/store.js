import { configureStore } from "@reduxjs/toolkit"
import userReducer from "./user-slice"
import productReducer from "./product-slice"
import cartReducer from "./cart-slice"

const store = configureStore({
    reducer:{
        user: userReducer,
        product: productReducer,
        cart: cartReducer
    }
})

export default store