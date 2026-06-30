import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:"auth",        // every time you reload the page the states gets reinitialized to the initial state
    initialState:{      //contain all the initial value of all the states related to authentication
        user:null,
        loading:false,
        error:null,
    },
    reducers:{   // it is a function which will be used to update the state of the authentication slice
        setUser:(state, action) => {   //action here means the data that we are sending to the reducer to update the state of the authentication slice
            state.user = action.payload   //state here means the current state of the authentication slice 
        },
        setLoading:(state, action) => {
            state.loading = action.payload
        },
        setError:(state, action) => {
            state.error = action.payload
        }
    }
})   

export const { setUser, setLoading, setError } = authSlice.actions   // export the actions to be used in the components to update the state of the authentication slice

export default authSlice.reducer
