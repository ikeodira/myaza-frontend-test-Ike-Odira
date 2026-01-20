import BalanceCard from '@/components/BalanceCard'
import DashboardHeader from '@/components/DashboardHeader'
import RecentTransactionTable from '@/components/RecentTransactionTable'
import React from 'react'

function page() {
    return (
        <section>
            <DashboardHeader title='My wallets' subtitle='Manage all your wallets from here' placeholder='Search for anything...' />
            <BalanceCard />
            <RecentTransactionTable />
        </section>
    )
}

export default page