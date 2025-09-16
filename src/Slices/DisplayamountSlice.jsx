import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  amounts: [
    { id: nanoid(), uppername: "Uppnatt", value: "3,500,000 kr" },
    { id: nanoid(), uppername: "Kavarvarande", value: "8,500,000 kr" },
    { id: nanoid(), uppername: "Arsbudget", value: "12,000,000 kr" },
    { id: nanoid(), uppername: "Manadsmal", value: "1,000,000 kr" },
  ],
}

const displayAmountSlice = createSlice({
  name: "display",
  initialState,
  reducers: {
    updateAmount: (state, action) => {
      const {id,newvalue}  = action.payload
      const item = state.amounts.find((a) => a.id === id)
      item.value = newvalue
    },
  }
})

export const { updateAmount } = displayAmountSlice.actions
export default displayAmountSlice.reducer
