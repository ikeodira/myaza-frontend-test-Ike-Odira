import React from 'react';
import { Search } from 'lucide-react';

interface DashboardHeaderProps {
    title?: string;
    subtitle?: string;
    placeholder?: string;
}

function DashboardHeader({
    title,
    subtitle,
    placeholder,
}: DashboardHeaderProps) {
    return (
        <div className='flex justify-between items-center w-full mb-6'>

            <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    {title}
                </h2>
                <p className="text-[#8F8F9D] text-sm mt-1">
                    {subtitle}
                </p>
            </div>

            <div className='relative'>
                <input
                    type="text"
                    placeholder={placeholder}
                    className="bg-[#1D1D41] text-white placeholder-[#8F8F9D] text-sm rounded-xl pl-5 pr-10 py-3 w-[260px] focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white w-4 h-4 cursor-pointer" />
            </div>
        </div>
    )
}

export default DashboardHeader;