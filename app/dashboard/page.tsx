import DashboardHeader from '@/components/DashboardHeader'
import DashboardMain from '@/components/DashboardMain'



function DasboardPage() {
    return (
        <section>
            <DashboardHeader title="Welcome Back, Ali 👋 " subtitle="Here’s what’s happening with your store today." placeholder="Search for anything..." />
            <DashboardMain />            
        </section>
    )
}

export default DasboardPage