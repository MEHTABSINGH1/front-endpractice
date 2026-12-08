"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", packs: 120, tents: 64, stoves: 90 },
  { month: "Feb", packs: 135, tents: 71, stoves: 82 },
  { month: "Mar", packs: 168, tents: 96, stoves: 117 },
  { month: "Apr", packs: 214, tents: 128, stoves: 140 },
  { month: "May", packs: 260, tents: 171, stoves: 158 },
  { month: "Jun", packs: 198, tents: 110, stoves: 121 },
];

export default function SalesChart() {
  return (
    <div className="chart">
      <h2>Units sold per month</h2>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="packs" fill="#17324d" />
          <Bar dataKey="tents" fill="#c8643b" />
          <Bar dataKey="stoves" fill="#6a8f5a" />
        </BarChart>
      </ResponsiveContainer>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="packs" stroke="#17324d" fill="#17324d33" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
