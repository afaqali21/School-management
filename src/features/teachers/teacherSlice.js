import {createSlice} from "@reduxjs/toolkit";
import {loadState} from "../../utils/localStorage"
const initialState = {
    teachers:loadState("teachers",[]),
}
const teacherSlice = createSlice({
    name:"teachers",
    initialState,
    reducers:{
        addTeacher:(state,action)=>{
            state.teachers.push(action.payload);
        },
        removeTeacher:(state,action)=>{
            state.teachers=
            state.teachers.filter(
                (teacher)=>
                    teacher.id !== action.payload
                
            );
        },
        updateTeacher:(state,action)=>{
            const index = state.teachers.findIndex((teacher) => teacher.id === action.payload.id);
            if(index !== -1){
                state.teachers[index]= action.payload;
            }
        },
    },
});

export const {
    addTeacher,
    removeTeacher,
    updateTeacher
} = teacherSlice.actions;

export default teacherSlice.reducer;