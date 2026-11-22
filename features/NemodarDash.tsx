
"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", commits: 4 },
  { day: "Tue", commits: 7 },
  { day: "Wed", commits: 5 },
  { day: "Thu", commits: 9 },
  { day: "Fri", commits: 6 },
  { day: "Sat", commits: 10 },
  { day: "Sun", commits: 8 },
];

function NemodarDash() {
  return (
    <div className="rounded-2xl border border-[#e2e8f0] dark:border-[#17294a] bg-white dark:bg-[#091426] p-6">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#0f172a] dark:text-white">
          Coding Activity
        </h2>

        <button className="rounded-xl bg-[#f1f5f9] dark:bg-[#101e35] px-4 py-2 text-sm text-gray-600 dark:text-gray-300">
          Last 7 days
          <span className="ml-2">⌄</span>
        </button>
      </div>

      {/* Chart */}
      <div className="h-[280px] w-full text-slate-500 dark:text-slate-400">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid
              vertical={false}
              stroke="currentColor"
              opacity={0.15}
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "currentColor", fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "currentColor", fontSize: 12 }}
            />

            <Bar
              dataKey="commits"
              fill="#4f6fff"
              radius={[10, 10, 0, 0]}
              barSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default NemodarDash;
