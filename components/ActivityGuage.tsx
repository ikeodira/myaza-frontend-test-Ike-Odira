"use client";

import { ChevronDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Daily payment', value: 55, color: '#6E62E5' },
    { name: 'Hobby', value: 20, color: '#4BCBEB' },
    { name: 'Remaining', value: 25, color: 'transparent' },
];

const trackData = [{ name: 'Track', value: 100 }];

export default function ActivityGauge() {
    return (
        <div className="bg-[#1D1D41] p-6 rounded-3xl border border-[#1D1D41] flex flex-col h-[340px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Activity</h3>
                <button className="flex items-center gap-2 bg-[#1C1A2E] text-xs px-2 py-1 rounded-lg border border-[#26243C] text-[#8F8F9D]">
                    Month <ChevronDown size={14} />
                </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center relative">
                <div className="w-full h-25 relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            {/* Background Track */}
                            <Pie
                                data={trackData}
                                cx="50%"
                                cy="100%"
                                startAngle={180}
                                endAngle={0}
                                innerRadius={60}
                                outerRadius={80}
                                dataKey="value"
                                stroke="none"
                                cornerRadius={10}
                            >
                                <Cell fill="#2D2B45" />
                            </Pie>
                            {/* Data Segments */}
                            <Pie
                                data={data}
                                cx="50%"
                                cy="100%"
                                startAngle={180}
                                endAngle={0}
                                innerRadius={60}
                                outerRadius={80}
                                dataKey="value"
                                stroke="none"
                                cornerRadius={10}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-2xl font-bold text-white mb-2">
                        75%
                    </div>
                </div>

                <div className="flex w-full justify-between px-2 mt-8">
                    <div className="text-center flex flex-col items-center">
                        <div className="flex items-center gap-1.5 mb-1">
                            <div className="w-2 h-2 rounded-full bg-[#6E62E5]"></div>
                            <span className="text-[10px] text-[#8F8F9D]">Daily payment</span>
                        </div>
                        <p className="font-bold text-sm text-white">55%</p>
                    </div>
                    <div className="text-center flex flex-col items-center">
                        <div className="flex items-center gap-1.5 mb-1">
                            <div className="w-2 h-2 rounded-full bg-[#4BCBEB]"></div>
                            <span className="text-[10px] text-[#8F8F9D]">Hobby</span>
                        </div>
                        <p className="font-bold text-sm text-white">20%</p>
                    </div>
                </div>
            </div>
            <button className="w-full mt-auto border border-[#8F8F9D] text-white font-medium py-3 rounded-xl text-xs hover:bg-white/5">
                See All Activity
            </button>
        </div>
    );
}