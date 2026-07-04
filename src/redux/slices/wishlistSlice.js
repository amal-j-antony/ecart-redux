import { createSlice } from "@reduxjs/toolkit";



const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: [],
    reducers: {
        //add to wishlist
        addToWishlist: (state,action) => {

            // state.some(item => item == action.payload) 
            // ?
            // alert("Item already in wishlist")
            // :
            state.push(action.payload)
        },

        //remove from wishlist
        removeFromWIshlist: (state,action) => {
            return state.filter(item => item.id != action.payload)
        },

       
    }

})

export const { addToWishlist, removeFromWIshlist } = wishlistSlice.actions

export default wishlistSlice.reducer