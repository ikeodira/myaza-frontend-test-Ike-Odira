import Sidebar from "@/components/Sidebar";
import type { Metadata } from "next";


export const metadata: Metadata = {
    title: "Dashboard | UIFry",
    description: "Welcome to your dashboard",
};


export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (

        <section>
            <div className="flex h-screen w-full">

                <div className="w-64">
                    <Sidebar />
                </div>

                <main className="flex-1 h-full overflow-y-auto p-8 text-white relative bg-[#1C1A43]">
                    {children}
                </main>

            </div>
        </section >
    );
}