import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { markAttendance, deleteAttendance } from "../features/attendance/attendanceSlice";
import Navbar from "../commponents/Navbar";

const Attendance = () => {
  const dispatch = useDispatch();
  const students = useSelector((state) => state.students.students);
  const attendance = useSelector((state) => state.attendance.attendance);

  const handleAttendance = (student, status) => {
    dispatch(
      markAttendance({
        id: Date.now(),
        studentID: student.id,
        studentsName: student.name,
        status,
        date: new Date().toLocaleDateString(),
      })
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
   
      <div className="flex-1 flex flex-col">
        <Navbar title="Attendance Management" />
        <main className="p-8 flex-1 overflow-y-auto space-y-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Student Roster Card */}
            <div className="glass rounded-2xl p-6 border border-slate-800/80">
              <div>
                <h3 className="text-lg font-bold text-slate-100">Student Roster</h3>
                <p className="text-xs text-slate-400 mt-0.5 mb-6">
                  Mark attendance for today: {new Date().toLocaleDateString()}
                </p>
              </div>

              {students.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                  <span className="text-4xl mb-3">🎓</span>
                  <p className="text-sm">No students registered yet. Add them in Students tab.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {students.map((student) => {
                    // Check if student already marked today
                    const todayStr = new Date().toLocaleDateString();
                    const markedToday = attendance.find(
                      (item) => item.studentID === student.id && item.date === todayStr
                    );

                    return (
                      <div
                        key={student.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-slate-900/40 border border-slate-850 hover:border-slate-800 transition-all duration-300"
                      >
                        <div>
                          <h4 className="font-semibold text-slate-200">{student.name}</h4>
                          <p className="text-xs text-slate-400">Class: {student.class}</p>
                        </div>

                        {markedToday ? (
                          <span
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                              markedToday.status === "Present"
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            }`}
                          >
                            Marked: {markedToday.status}
                          </span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleAttendance(student, "Present")}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/25 transition-all duration-300"
                            >
                              Present
                            </button>
                            <button
                              onClick={() => handleAttendance(student, "Absent")}
                              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md shadow-rose-600/10 hover:shadow-rose-600/25 transition-all duration-300"
                            >
                              Absent
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Attendance Record Log */}
            <div className="glass rounded-2xl p-6 border border-slate-800/80">
              <div>
                <h3 className="text-lg font-bold text-slate-100">Attendance Log</h3>
                <p className="text-xs text-slate-400 mt-0.5 mb-6">
                  History of registered attendance records
                </p>
              </div>

              {attendance.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                  <span className="text-4xl mb-3">📅</span>
                  <p className="text-sm">No attendance records logged yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800/60 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40 text-sm">
                      {attendance.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-900/30 transition-colors">
                          <td className="py-3.5 px-4 font-semibold text-slate-200">
                            {item.studentsName}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400 text-xs font-mono">
                            {item.date}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                item.status === "Present"
                                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                  : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => dispatch(deleteAttendance(item.id))}
                              className="px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-400 hover:text-red-300 text-xs font-medium transition-all duration-300"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Attendance;