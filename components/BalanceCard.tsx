import React from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const wallets = [
    { name: "NGN Wallet", balance: "245,800.89", flag: "🇳🇬" },
    { name: "GBP Wallet", balance: "245,800.89", flag: "🇬🇧" },
    { name: "USD Wallet", balance: "245,800.89", flag: "🇺🇸" },
];

export default function BalanceCard() {
    return (
        <div className="bg-[#1D1D41] p-8 rounded-3xl border border-[#1D1D41] w-full">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <p className="text-[#8F8F9D] text-sm mb-1">Your consolidated balance</p>
                    <h2 className="text-white text-3xl font-bold">$34,780,267.08</h2>
                </div>
                <div className="flex items-center gap-3">
                    <Button className="bg-[#DEDDFF] text-[#0D0B21] hover:bg-white font-semibold rounded-md px-20 cursor-pointer">
                        <Plus size={16} className="mr-2" /> Add New Wallet
                    </Button>
                    <button className="w-10 h-10 rounded-full border border-[#8F8F9D] flex items-center justify-center text-[#8F8F9D] hover:text-white hover:border-white transition-colors">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {wallets.map((wallet, index) => (
                    <Card key={index} className="bg-transparent border border-[#545268] text-white rounded-xl hover:bg-[#26243C] transition-colors cursor-pointer">
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl shadow-sm">
                                {wallet.flag}
                            </div>
                            <div>
                                <p className="text-sm font-medium mb-0.5">{wallet.name}</p>
                                <p className="text-xs text-[#8F8F9D]">Balance: <span className="text-white">{wallet.balance}</span></p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}