import { createSlice } from "@reduxjs/toolkit";
import { loadState } from "../../utils/localStorage";
const initialState = {
    students: loadState("students", []),
};

const studentSlice = createSlice({
    name: "students",
    initialState,
    reducers: {
        addStudents: (state, action) => {
            state.students.push(action.payload);
        },
        removeStudents: (state, action) => {    
            state.students = state.students.filter(
                (students) => students.id != action.payload
            );
        },
    updateStudents: (state, action) => {
        const index = state.students.findIndex(student => student.id === action.payload.id);
        if (index !== -1) {
            state.students[index] = action.payload;
        }
    },
 },

});
export const {
    addStudents,
    removeStudents,
    updateStudents,
} = studentSlice.actions;

export default studentSlice.reducer;