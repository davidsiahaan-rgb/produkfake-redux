import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import {getCartByUserAPI, getUserCartNameAPI} from "../services/cart-service"


const initialState = {
    carts:[],
    header:{}
}

export const getCartByUserThunk = createAsyncThunk("cart/getCartByUserThunk", 
    async(id,{rejectWithValue}) => {
        return await getCartByUserAPI(id)
    }
) 

export const getUserCartNameThunk = createAsyncThunk("cart/getUserCartNameThunk",
    async (id, {rejectWithValue}) => {
        return await getUserCartNameAPI(id)
    }
)

const slice = createSlice({
    name: 'cart',
    initialState,
    reducers:{},
    extraReducers: builder => {
        builder.addCase(getCartByUserThunk.fulfilled, (state, action) => {
            state.carts = action.payload
        }).addCase(getUserCartNameThunk.fulfilled, (state, action) => {
            state.header = action.payload
        })
    }

})

export default slice.reducer