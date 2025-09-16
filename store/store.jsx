import {configureStore} from '@reduxjs/toolkit'
import displayamountreducer from '../src/Slices/DisplayamountSlice'
import circularbarReducer from "../src/Slices/Circularbarslice"
import horizontalbarreducer from "../src/Slices/Horizontalbarslice"


export  const store = configureStore({
    reducer:{
       display: displayamountreducer,
       circularbar: circularbarReducer,
       horizontalbar:horizontalbarreducer
    }
})

