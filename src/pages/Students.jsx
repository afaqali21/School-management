import React, { useState } from "react";
import { addStudents, removeStudents, updateStudents } from "../features/students/studentSlice";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../commponents/Navbar";

const Students = () => {
  const [name, setName] = useState("");
  const [className, setClassName] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  
  const dispatch = useDispatch();
  const students = useSelector((state) => state.students.students);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !className.trim()) {
      setError("Please fill in both the Name and Class fields.");
      return;
    }

    if (editingId) {
      dispatch(
        updateStudents({
          id: editingId,
          name: name.trim(),
          class: className.trim(),
        })
      );
      setEditingId(null);
    } else {
      dispatch(
        addStudents({
          id: Date.now(),
          name: name.trim(),
          class: className.trim(),
        })
      );
    }

    setName("");
    setClassName("");
    setError("");
  };

  const handleEditClick = (student) => {
    setEditingId(student.id);
    setName(student.name);
    setClassName(student.class);
    setError("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName("");
    setClassName("");
    setError("");
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <div className="flex-1 flex flex-col">
        <Navbar title="Students Management" />
        <main className="p-8 flex-1 overflow-y-auto space-y-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Add/Edit Student Card Form */}
            <div className="xl:col-span-1 glass rounded-2xl p-6 border border-slate-800/80 h-fit">
              <h3 className="text-lg font-bold text-slate-100 mb-2">
                {editingId ? "Edit Student Profile" : "Register New Student"}
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                {editingId
                  ? "Update the selected student's profile details."
                  : "Create a new student profile in the system."}
              </p>

              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Student Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alice Smith"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Class / Grade
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10th Grade"
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      if (error) setError("");
                    }}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-300 text-sm"
                  />
                </div>

                {error && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    ⚠️ {error}
                  </p>
                )}

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium py-2.5 px-4 rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 text-sm cursor-pointer"
                  >
                    {editingId ? "Update Student" : "Add Student"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-850 hover:bg-slate-800 text-slate-300 text-sm font-semibold transition-all duration-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Students List Card */}
            <div className="xl:col-span-2 glass rounded-2xl p-6 border border-slate-800/80">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-100">Registered Students</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Currently showing {students.length} student profiles
                  </p>
                </div>
              </div>

              {students.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                  <span className="text-4xl mb-3">🎓</span>
                  <p className="text-sm">No students registered yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800/60 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                        <th className="py-3 px-4">Student ID</th>
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Class</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40 text-sm">
                      {students.map((student) => (
                        <tr key={student.id} className="hover:bg-slate-900/30 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-slate-500 text-xs">
                            #{String(student.id).slice(-6)}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-200">
                            {student.name}
                          </td>
                          <td className="py-3.5 px-4 text-slate-300">
                            <span className="bg-slate-800/60 text-indigo-400 text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-700/50">
                              {student.class}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right flex justify-end gap-2">
                            <button
                              onClick={() => handleEditClick(student)}
                              className="px-3 py-1.5 rounded-lg border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-all duration-300 cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => dispatch(removeStudents(student.id))}
                              className="px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-400 hover:text-red-300 text-xs font-medium transition-all duration-300 cursor-pointer"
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

export default Students;