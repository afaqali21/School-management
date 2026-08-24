import { createSlice } from "@reduxjs/toolkit";
import { loadState} from "../../utils/localStorage";

const storedUser = loadState("user", null);

const initialState={
    user:storedUser,
    isAuthenticated: !!storedUser,
};

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        login:(state,action)=>{
            state.user= action.payload;
            state.isAuthenticated = true;
        },
        logout:(state)=>{
            state.user = null,
          state.isAuthenticated=false;
        },
    },
});
export const {login,logout} = authSlice.actions;

export default authSlice.reducer;