import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const transactions = [
    { name: "Adobe After Effect", date: "Sat, 20 Apr 2020", amount: "$80.09", status: "Deposited", icon: "A", bg: "bg-[#5A4FCF]" },
    { name: "McDonald's", date: "Sat, 20 Apr 2020", amount: "$80.09", status: "Deposited", icon: "M", bg: "bg-[#F59E0B]" },
    { name: "Levi", date: "Sat, 20 Apr 2020", amount: "$80.09", status: "Deposited", icon: "L", bg: "bg-[#EF4444]" },
    { name: "Adobe After Effect", date: "Sat, 20 Apr 2020", amount: "$80.09", status: "Deposited", icon: "A", bg: "bg-[#5A4FCF]" },
    { name: "Levi", date: "Sat, 20 Apr 2020", amount: "$80.09", status: "Deposited", icon: "L", bg: "bg-[#EF4444]" },
];

export default function TransactionList() {
    return (
        <div className="bg-[#1D1D41] p-6 rounded-3xl border border-[#1D1D41]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Recent transactions</h3>
                <button className="text-[#8F8F9D] text-xs hover:text-white">See All</button>
            </div>

            <Table>
                <TableHeader>
                    <TableRow className="border-none hover:bg-transparent">
                        <TableHead className="text-[#8F8F9D] text-xs font-normal pl-0">Name</TableHead>
                        <TableHead className="text-[#8F8F9D] text-xs font-normal">Date</TableHead>
                        <TableHead className="text-[#8F8F9D] text-xs font-normal">Amount</TableHead>
                        <TableHead className="text-[#8F8F9D] text-xs font-normal text-right pr-0">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((tx, idx) => (
                        <TableRow key={idx} className="border-none hover:bg-[#1C1A2E] group cursor-pointer">
                            <TableCell className="font-medium text-white pl-0 py-3">
                                <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-full ${tx.bg} flex items-center justify-center text-white text-xs font-bold`}>
                                        {tx.icon}
                                    </div>
                                    <span className="text-xs font-semibold">{tx.name}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-[#8F8F9D] text-[10px] py-3">{tx.date}</TableCell>
                            <TableCell className="text-white text-xs font-medium py-3">{tx.amount}</TableCell>
                            <TableCell className="text-right pr-0 py-3">
                                <span className="text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded-md text-[10px] font-bold">
                                    {tx.status}
                                </span>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}