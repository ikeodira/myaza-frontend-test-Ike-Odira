import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function StatsRow() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard
                label="Total Income"
                amount="$632.000"
                percent="+1.29%"
                icon={ArrowDownRight}
                color="bg-[#4BCBEB]"
                isPositive
            />
            <StatCard
                label="Total Outcome"
                amount="$632.000"
                percent="+1.29%"
                icon={ArrowUpRight}
                color="bg-[#6E62E5]"
                isPositive={false}
            />
        </div>
    );
}


function StatCard({ label, amount, percent, icon: Icon, color, isPositive }: any) {
    return (
        <div className="bg-[#1D1D41] p-5 rounded-3xl flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg`}>
                    <Icon size={24} />
                </div>
                <div>
                    <p className="text-[#8F8F9D] text-xs mb-1">{label}</p>
                    <h3 className="text-2xl font-bold text-white">{amount}</h3>
                </div>
            </div>
            <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${isPositive ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#EF4444]/10 text-[#EF4444]"}`}>
                {percent}
            </span>
        </div>
    );
}