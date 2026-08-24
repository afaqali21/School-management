import {createSlice} from "@reduxjs/toolkit";
import { loadState } from "../../utils/localStorage";

const initialState = {
    attendance:loadState("attendance",[]),
};
const attendanceSlice = createSlice({
    name:"attendance",
    initialState,
    reducers:{
        markAttendance:(state,action)=>{
            const exists= state.attendance.some(
                (item)=>item.studentID === action.payload.studentID 
                && item.date === action.payload.date
            );

            if (!exists){
                state.attendance.push(action.payload);
            }
        },
        deleteAttendance:(state,action)=>{
            state.attendance = state.attendance.filter(
                (item)=> item.id !== action.payload
            );
        },
    },
});
export const{
    markAttendance,
    deleteAttendance,
}= attendanceSlice.actions;
export default attendanceSlice.reducer;