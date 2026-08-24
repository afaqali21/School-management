import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Navbar from "../commponents/Navbar";

const Dashboard = () => {
  const students = useSelector((state) => state.students.students);
  const teachers = useSelector((state) => state.teachers.teachers);
  const attendance = useSelector((state) => state.attendance.attendance);

  const presentToday = attendance.filter((a) => a.status === "Present").length;
  const absentToday = attendance.filter((a) => a.status === "Absent").length;

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: "🎓",
      gradient: "from-blue-600 to-indigo-600",
      shadow: "shadow-blue-500/20",
    },
    {
      title: "Total Teachers",
      value: teachers.length,
      icon: "👨‍🏫",
      gradient: "from-purple-600 to-pink-600",
      shadow: "shadow-purple-500/20",
    },
    {
      title: "Present Today",
      value: presentToday,
      icon: "✅",
      gradient: "from-emerald-600 to-teal-600",
      shadow: "shadow-emerald-500/20",
    },
    {
      title: "Absent Today",
      value: absentToday,
      icon: "❌",
      gradient: "from-rose-600 to-red-600",
      shadow: "shadow-rose-500/20",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
   
      <div className="flex-1 flex flex-col">
        <Navbar title="Overview Dashboard" />
        <main className="p-8 flex-1 overflow-y-auto space-y-8">
          {/* Welcome Message */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-100">System Activity</h3>
              <p className="text-sm text-slate-400">
                Real-time data overview of your academic operations.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 relative overflow-hidden border border-slate-800/80 shadow-lg hover:scale-[1.03] transition-all duration-300 group"
              >
                {/* Decorative glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity`}></div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      {stat.title}
                    </p>
                    <h4 className="text-3xl font-extrabold text-slate-100 mt-2">
                      {stat.value}
                    </h4>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-xl shadow-md ${stat.shadow} transform group-hover:rotate-6 transition-transform duration-300`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions & Recent Updates */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Quick Actions */}
            <div className="glass rounded-2xl p-6 border border-slate-800/80">
              <h4 className="text-lg font-bold text-slate-100 mb-4">Quick Management Actions</h4>
              <div className="grid grid-cols-2 gap-4">
                <Link
                  to="/students"
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 text-center"
                >
                  <span className="text-2xl mb-2">🎓</span>
                  <span className="text-sm font-medium text-slate-200">Manage Students</span>
                </Link>
                <Link
                  to="/teacher"
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 text-center"
                >
                  <span className="text-2xl mb-2">👨‍🏫</span>
                  <span className="text-sm font-medium text-slate-200">Manage Teachers</span>
                </Link>
                <Link
                  to="/attendance"
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 text-center"
                >
                  <span className="text-2xl mb-2">📅</span>
                  <span className="text-sm font-medium text-slate-200">Mark Attendance</span>
                </Link>
                <div
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/20 border border-slate-800/40 text-slate-600 text-center select-none"
                >
                  <span className="text-2xl mb-2">⚙️</span>
                  <span className="text-sm font-medium">Settings (Soon)</span>
                </div>
              </div>
            </div>

            {/* Quick Summary list */}
            <div className="glass rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-slate-100 mb-2">Academic Summary</h4>
                <p className="text-xs text-slate-400 mb-4">Current distribution and record metrics</p>
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Total Registered Students</span>
                    <span className="font-semibold text-slate-200">{students.length}</span>
                  </div>
                    <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Total Registered Teachers</span>
                    <span className="font-semibold text-slate-200">{teachers.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Attendance Log Size</span>
                    <span className="font-semibold text-slate-200">{attendance.length} items</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Today's Attendance Rate</span>
                    <span className="font-semibold text-slate-200">
                      {students.length > 0
                        ? `${Math.round((presentToday / students.length) * 100)}%`
                        : "0%"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-indigo-400 text-xs text-center">
                📊 School status is currently active and healthy.
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;