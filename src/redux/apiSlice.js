import { createSlice } from '@reduxjs/toolkit'

export const apiSlice = createSlice({
    name: "productAPI",
    initialState: {
        value: null
    },

    reducers: {
        add: (state,action) => {
            state.value = action.payload
        }
    }
})

export const { add } = apiSlice.actions

export default apiSlice.reducer