import Layout from "@/components/layout/Layout";
import OverviewCards from "@/components/dashboard/OverviewCards";
import RecentActivity from "@/components/dashboard/RecentActivity";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";

const Dashboard = () => {
    return (
        <Layout>
            <div className="container mx-auto px-4 py-8 space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
                        <p className="text-slate-400">Welcome back, Alex. Here's your financial overview.</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
                            <Download className="w-4 h-4 mr-2" />
                            Export
                        </Button>
                        <Button className="bg-neon-cyan text-navy-900 hover:bg-neon-cyan/90 font-bold">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Transaction
                        </Button>
                    </div>
                </div>

                {/* Overview Cards */}
                <OverviewCards />

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Charts Area (Placeholder for now, or simple Recharts) */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="glass-card p-6 rounded-2xl">
                            <h3 className="text-xl font-bold text-white mb-6">Income vs Expense</h3>
                            <div className="h-[300px] flex items-center justify-center border border-dashed border-white/10 rounded-xl bg-navy-800/50">
                                <p className="text-slate-500">Chart Visualization Placeholder</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="lg:col-span-1">
                        <RecentActivity />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
