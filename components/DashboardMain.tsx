import StatsRow from './StatsRow';
import AnalyticsChart from './AnalyticsCharts';
import TransactionList from './TransactionList';
import WalletCard from './WalletCard';
import ActivityGauge from './ActivityGuage';


function DashboardMain() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

           
            <div className="lg:col-span-2 space-y-8">
                <StatsRow />
                <AnalyticsChart />
                <TransactionList />
            </div>

            
            <div className="lg:col-span-1 space-y-8">
                <WalletCard />
                <ActivityGauge />
            </div>

        </div>
    );
}

export default DashboardMain