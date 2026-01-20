"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon } from "lucide-react";

interface MenuItem {
    name: string;
    icon: LucideIcon;
    href: string;
}

interface MainNavigationProps {
    items: MenuItem[];
}

export default function MainNavigation({ items }: MainNavigationProps) {
    const pathname = usePathname();

    return (
        <div className="space-y-1">
            {items.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-[10px] transition-all duration-200 group ${isActive
                            ? "bg-[#C6C4F7] text-[#1C1A43] font-semibold"
                            : "text-gray-300 hover:bg-white/5 hover:text-white"
                            }`}
                    >
                        <item.icon
                            size={18}
                            className={isActive ? "text-[#1C1A43]" : "text-gray-300 group-hover:text-white"}
                        />
                        <span className="text-sm">{item.name}</span>
                    </Link>
                );
            })}
        </div>
    );
}
