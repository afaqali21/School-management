import {useEffect} from "react";
import {useSelector} from "react-redux";
import {Route, Routes}from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Students from "./pages/Students"
import Teacher from "./pages/Teacher"
import Attendance from "./pages/Attendance"
import { saveState } from "./utils/localStorage";

const App=()=>{
const user = useSelector((state)=>state.auth.user);

const students = useSelector(
  state=>state.students.students
);
 const teachers = useSelector(
    (state) => state.teachers.teachers
  );

  const attendance = useSelector(
    (state) => state.attendance.attendance
  );

  useEffect(()=>{
    if(user){
      saveState("user", user);
    }else{
      localStorage.removeItem("user")
    }
  },[user]);

  useEffect(()=>{
    saveState("students",students);
  },[students]);

  useEffect(()=>{
    saveState("teachers",teachers);
  },[teachers]);

  useEffect(()=>{
    saveState("attendance",attendance);
  },[attendance]);

  return(
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
      <Route path="/students" element={<Students/>} />
      <Route path="/teacher" element={<Teacher/>} />
      <Route path="/attendance" element={<Attendance/>} />
    </Routes>
  )
}
export default App;