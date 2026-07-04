import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'

//asynchronous action - should be dispatched by product component
export const getAllProducts = createAsyncThunk("Products/getAllProducts", async () => {
    const result = await axios.get("https://dummyjson.com/products")
    // console.log("data:",result.data.products);
    sessionStorage.setItem("addProducts",JSON.stringify(result.data.products))
    return result.data.products
    
})

const productSlice = createSlice({
    name: "Products",
    initialState: {
        allProducts: [],
        loading: true,
        error: ""

    },

    reducers: {
        // resolves only synchronous actions
        searchProduct: (state,action) => {
            state.allProducts = state.allProducts.filter(item=> item.title.toLowerCase().includes(action.payload.toLowerCase()))
        }
    },

    extraReducers: (builder) => {
        //it resolves asynchronous actions add reducers for action type here, and handle loading state as needed.
        builder.addCase(getAllProducts.fulfilled, (state, action) => {
            state.allProducts = action.payload
            state.loading = false
            state.error = ''
        }),

        builder.addCase(getAllProducts.pending, (state, action) => {
            state.allProducts = []
            state.loading = true
            state.error = ''
        }),

        builder.addCase(getAllProducts.rejected, (state, action) => {
            state.allProducts = []
            state.loading = false
            state.error = 'API Call Failed'
        })
    }
})

export const { searchProduct } = productSlice.actions
export default productSlice.reducer