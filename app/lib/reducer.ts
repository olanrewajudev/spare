import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { cartProps, profileProps } from 'global'

export interface CounterState {
  profile: profileProps
  business: {
    cac_documennt?: string 
    remaining_requests?: string
  }
  carts: cartProps[]
}

const initialState: CounterState = {
    profile: {},
    business: {},
    carts: []
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    dispatchProfile: (state, action: PayloadAction<CounterState['profile']>) => {
      state.profile = action.payload
    },
    dispatchBusiness: (state, action: PayloadAction<CounterState['business']>) => {
      state.business = action.payload
    },
    dispatchCarts: (state, action: PayloadAction<CounterState['carts']>) => {
      state.carts = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { dispatchProfile, dispatchBusiness, dispatchCarts } = counterSlice.actions

export default counterSlice.reducer