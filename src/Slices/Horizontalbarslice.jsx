import { createSlice,nanoid } from "@reduxjs/toolkit";

const initialState = {
    id:nanoid(),
    value:58
}

const horizonalbarslice = createSlice({
    name:"horizontalbar",
    initialState,
    reducers:{
        updatebar:(state,action)=>{
            state.value = action.payload
        }
    }
})

export const updatebar = horizonalbarslice.actions
export default horizonalbarslice.reducer