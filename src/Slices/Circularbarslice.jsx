import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
   id:nanoid(),
   value:56
}

const circularbarslice = createSlice({
    name:"circularbar",
    initialState,
    reducers: {
       updatebar:(state,action)=>{
        state.value = action.payload
       }
    }
}) 

export const {updatebar} = circularbarslice.actions
export default circularbarslice.reducer