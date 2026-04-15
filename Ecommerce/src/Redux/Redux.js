import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

let initialState = {
  brands: [],
  is_loading: false,
  error: null
}

export let getbrands = createAsyncThunk(
  'brandsslicer/getbrands',
  async (_, thunkAPI) => {
    try {
      let response = await axios.get('https://dummyjson.com/products')

      return [
        ...new Set(response.data.products.map(p => p.brand))
      ]

    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)


let brandsslicer = createSlice({
  name: 'brands',
  initialState,
  extraReducers: (builder) => {

    builder.addCase(getbrands.pending, (state) => {
      state.is_loading = true
    })

    builder.addCase(getbrands.fulfilled, (state, action) => {
      state.is_loading = false
      state.brands = action.payload
    })

    builder.addCase(getbrands.rejected, (state, action) => {
      state.is_loading = false
      state.error = action.payload
    })

  }
})

export let r_store = brandsslicer.reducer   