import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAllProductsAPI, getAllProductDetailsAPI } from "../services/product-service";

const initialState = {
    products:[],
    detail:{}
}

export const getAllProductThunk = createAsyncThunk("product/getAllProductThunk",
    async(_, {rejectWithValue}) => {
        return await getAllProductsAPI()
    }
)

export const getAllProductDetailsThunk = createAsyncThunk("product/getAllProductDetailsThunk", 
    async (id, {rejectWithValue})=> {
        return await getAllProductDetailsAPI(id)
    }
)

const slice = createSlice({
    name: 'product',
    initialState,
    reducers:{},
    extraReducers: builder => {
        builder.addCase(getAllProductThunk.fulfilled, (state, action) => {
            state.products = action.payload
        }).addCase(getAllProductDetailsThunk.fulfilled, (state, action) => {
            state.detail = action.payload
        })
    }
})

export default slice.reducer