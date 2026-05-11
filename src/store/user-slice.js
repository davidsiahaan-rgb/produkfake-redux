import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllUsersAPI, getUserContactAPI } from "../services/user-service";

const initialState = {
    users:[],
    contact:{}
}

export const getAllUserThunk = createAsyncThunk("user/getAllUsersAPI",
    async(_, {rejectWithValue})=> {
        return await getAllUsersAPI()
    }    
)

export const getUserContactThunk = createAsyncThunk("user/getUserContactAPI",
    async(id, {rejectWithValue}) => {
        return await getUserContactAPI(id)
    }
)

const slice = createSlice({
    name: 'user',
    initialState,
    reducers:{},
    extraReducers: builder => {
        builder.addCase(getAllUserThunk.fulfilled, (state, action) => {
            state.users = action.payload
        }).addCase(getUserContactThunk.fulfilled, (state, action) => {
            state.contact = action.payload
        })
    }
})

export default slice.reducer
