import React from "react";
import Sidebar from "../components/Sidebar";
import { FaBook, FaPen, FaEye, FaBell, FaUserCircle } from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", views: 200 },
  { name: "Feb", views: 400 },
  { name: "Mar", views: 650 },
  { name: "Apr", views: 900 },
  { name: "May", views: 1200 },
];

const Dashboard = () => {
  return (
    <div className="flex bg-gray-100 dark:bg-gray-900 min-h-screen dark:text-white">
      <Sidebar />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold">Dashboard 📊</h1>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center bg-white dark:bg-gray-800 px-3 py-2 rounded-lg shadow">
              <input
                placeholder="Search..."
                className="bg-transparent outline-none"
              />
            </div>

            <FaBell className="text-xl cursor-pointer" />
            <FaUserCircle className="text-2xl cursor-pointer" />
          </div>
        </div>

        {/* KPI CARDS */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Blogs</p>
              <h2 className="text-2xl font-bold">24</h2>
              <p className="text-green-500 text-sm">+12% this month</p>
            </div>
            <FaBook className="text-3xl text-blue-600" />
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Drafts</p>
              <h2 className="text-2xl font-bold">5</h2>
              <p className="text-yellow-500 text-sm">2 pending</p>
            </div>
            <FaPen className="text-3xl text-green-600" />
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Views</p>
              <h2 className="text-2xl font-bold">1.2K</h2>
              <p className="text-purple-500 text-sm">+320 this week</p>
            </div>
            <FaEye className="text-3xl text-purple-600" />
          </div>
        </div>

        {/* CHART + ACTIVITY */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* CHART */}
          <div className="md:col-span-2 bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
            <h2 className="font-bold mb-4">Traffic Analytics</h2>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="views"
                    stroke="#3b82f6"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ACTIVITY */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
            <h2 className="font-bold mb-4">Recent Activity</h2>

            <ul className="space-y-3 text-sm">
              <li>📝 Blog "AI Future" published</li>
              <li>📚 Book added</li>
              <li>🛠️ Project updated</li>
              <li>👤 New user joined</li>
            </ul>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
          <h2 className="font-bold mb-4">Recent Blogs</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Title</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {[1, 2, 3].map((i) => (
                  <tr
                    key={i}
                    className="border-b hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <td className="py-2">Sample Blog {i}</td>

                    <td
                      className={i === 2 ? "text-yellow-500" : "text-green-500"}
                    >
                      {i === 2 ? "Draft" : "Published"}
                    </td>

                    <td>Apr 2026</td>

                    <td className="space-x-2">
                      <button className="text-blue-500">Edit</button>
                      <button className="text-red-500">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
