"use client";

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', income: 36000, outcome: 26000 },
    { name: 'Feb', income: 27000, outcome: 34000 },
    { name: 'Mar', income: 30000, outcome: 22000 },
    { name: 'Apr', income: 37000, outcome: 27000 },
    { name: 'May', income: 41000, outcome: 34000 },
    { name: 'Jun', income: 22000, outcome: 28000 },
    { name: 'Jul', income: 22000, outcome: 28000 },
    { name: 'Aug', income: 22000, outcome: 28000 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-[#2D2B45] p-3 rounded-xl border border-[#2D2B45] text-white text-xs shadow-lg">
                <p className="mb-1">{`${label} 2020`}</p>
                <p className="font-bold">{`$${payload[1].value.toLocaleString()}`}</p>
            </div>
        );
    }
    return null;
};

export default function AnalyticsChart() {
    return (
        <div className="bg-[#1D1D41] p-6 rounded-3xl border border-[#1D1D41] w-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-white">Analytics</h3>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#6E62E5]"></span>
                        <span className="text-xs text-[#8F8F9D]">Income</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#4BCBEB]"></span>
                        <span className="text-xs text-[#8F8F9D]">Outcome</span>
                    </div>
                    <button className="flex items-center gap-2 bg-[#1C1A2E] text-xs px-3 py-1.5 rounded-lg border border-[#26243C] text-[#8F8F9D]">
                        2020 <ChevronDown size={14} />
                    </button>
                </div>
            </div>

            {/* Chart */}
            <div className="h-55 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 0,
                            left: -20,
                            bottom: 0,
                        }}
                        barGap={8}
                    >
                        <CartesianGrid vertical={false} stroke="#2D2B45" strokeDasharray="3 3" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#8F8F9D', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#8F8F9D', fontSize: 12 }}
                            tickFormatter={(value) => `${value / 1000}k`}
                            domain={[0, 50000]}
                            ticks={[10000, 20000, 30000, 40000, 50000]}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                        <Bar
                            dataKey="outcome"
                            fill="#4BCBEB"
                            radius={[4, 4, 0, 0]}
                            barSize={8}
                        />
                        <Bar
                            dataKey="income"
                            fill="#6E62E5"
                            radius={[4, 4, 0, 0]}
                            barSize={8}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}