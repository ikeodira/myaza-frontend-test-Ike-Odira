"use client";

import Link from "next/link";
import Image from "next/image";
import {
    LayoutDashboard,
    PieChart,
    Wallet,
    Users,
    Settings,
    HelpCircle,
    Moon,
    ChevronDown
} from "lucide-react";

import MainNavigation from "./MainNavigation";

const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { name: "Analytics", icon: PieChart, href: "/dashboard/analytics" },
    { name: "My Wallet", icon: Wallet, href: "/dashboard/wallet" },
    { name: "Accounts", icon: Users, href: "/dashboard/accounts" },
    { name: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export default function Sidebar() {
    return (
        <aside className="h-screen w-64  text-white flex flex-col fixed left-0 top-0 bg-[#1D1D41] border-white/5 font-sans z-50">

            <div className="p-6 pb-6">
                <div className="flex items-center gap-2">
                    <Image src="/maindashboardlogo.svg" alt="uifry" width={100} height={40} className="h-8 w-auto" />
                </div>
            </div>


            <div className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
                <MainNavigation items={menuItems} />


                <div className="pt-4 space-y-1">
                    <div className="h-px bg-white/10 mx-2 mb-4" />
                    <Link
                        href="/help"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white transition-all"
                    >
                        <HelpCircle size={18} />
                        <span className="text-sm">Help centre</span>
                    </Link>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white transition-all text-left">
                        <Moon size={18} />
                        <span className="text-sm">Dark theme</span>
                    </button>
                </div>
            </div>


            <div className="p-4">
                <div className="flex items-center gap-3 px-2 py-2 cursor-pointer hover:bg-white/5 rounded-xl transition-colors">
                    <div className="w-9 h-9 rounded-full bg-[#C6C4F7] flex items-center justify-center overflow-hidden shrink-0">
                        <Image
                            src="/avatar-placeholder.svg"
                            alt="Ali Riaz"
                            width={36}
                            height={36}
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">Ali Riaz</p>
                        <p className="text-xs text-gray-400 truncate">Web Developer</p>
                    </div>
                    <ChevronDown size={14} className="text-gray-400" />
                </div>
            </div>
        </aside>
    );
}
