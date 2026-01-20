import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

export interface Transaction {
    name: string;
    date: string;
    description: string;
    amount: string;
    status: 'Deposited' | 'Pending';
    icon: string;
    bg: string;
}

const transactions: Transaction[] = [
    { name: "Adobe After Effect", date: "Sat, 20 Apr 2020", description: "Adobe after Virtual Card top-up", amount: "$80.09", status: "Deposited", icon: "A", bg: "bg-[#5A4FCF]" },
    { name: "Adobe After Effect", date: "Sat, 20 Apr 2020", description: "Adobe after Virtual Card top-up", amount: "$80.09", status: "Deposited", icon: "A", bg: "bg-[#5A4FCF]" },
    { name: "Adobe After Effect", date: "Sat, 20 Apr 2020", description: "Adobe after Virtual Card top-up", amount: "$80.09", status: "Deposited", icon: "A", bg: "bg-[#5A4FCF]" },
    { name: "Adobe After Effect", date: "Sat, 20 Apr 2020", description: "Adobe after Virtual Card top-up", amount: "$80.09", status: "Deposited", icon: "A", bg: "bg-[#5A4FCF]" },
    { name: "Adobe After Effect", date: "Sat, 20 Apr 2020", description: "Adobe after Virtual Card top-up", amount: "$80.09", status: "Deposited", icon: "A", bg: "bg-[#5A4FCF]" },
];

export default function RecentTransactionTable() {
    return (
        <div className="bg-[#1D1D41] p-8 rounded-3xl border border-[#1D1D41] w-full mt-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Recent transactions</h3>
                <button className="text-[#8F8F9D] text-xs hover:text-white">See All</button>
            </div>

            <Table>
                <TableHeader>
                    <TableRow className="border-none hover:bg-transparent">
                        <TableHead className="text-[#8F8F9D] text-xs font-normal pl-0">Name</TableHead>
                        <TableHead className="text-[#8F8F9D] text-xs font-normal">Date</TableHead>
                        <TableHead className="text-[#8F8F9D] text-xs font-normal">Description</TableHead>
                        <TableHead className="text-[#8F8F9D] text-xs font-normal">Amount</TableHead>
                        <TableHead className="text-[#8F8F9D] text-xs font-normal text-right pr-0">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((tx, idx) => (
                        <TableRow key={idx} className="border-none hover:bg-[#1C1A2E] group cursor-pointer">
                            <TableCell className="font-medium text-white pl-0 py-4">
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#5A4FCF] text-xs font-bold`}>
                                        <div className="w-5 h-5 bg-[#5A4FCF] rounded text-white flex items-center justify-center text-[10px]">
                                            {tx.icon}
                                        </div>
                                    </div>
                                    <span className="text-sm font-medium">{tx.name}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-white text-xs py-4">{tx.date}</TableCell>
                            <TableCell className="text-white text-xs py-4">{tx.description}</TableCell>
                            <TableCell className="text-white text-xs font-medium py-4">{tx.amount}</TableCell>
                            <TableCell className="text-right pr-0 py-4">
                                <span className="text-[#10B981] bg-[#10B981]/10 px-3 py-1.5 rounded-md text-[10px] font-bold">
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