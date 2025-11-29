import Layout from "@/components/layout/Layout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const data = [
    { name: "Jan", income: 4000, expense: 2400 },
    { name: "Feb", income: 3000, expense: 1398 },
    { name: "Mar", income: 2000, expense: 9800 },
    { name: "Apr", income: 2780, expense: 3908 },
    { name: "May", income: 1890, expense: 4800 },
    { name: "Jun", income: 2390, expense: 3800 },
    { name: "Jul", income: 3490, expense: 4300 },
];

const Analytics = () => {
    return (
        <Layout>
            <div className="container mx-auto px-4 py-8 space-y-8">
                <h1 className="text-3xl font-bold text-white">Financial Analytics</h1>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Income vs Expense Chart */}
                    <div className="glass-card p-6 rounded-2xl">
                        <h3 className="text-xl font-bold text-white mb-6">Income vs Expense</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="name" stroke="#8892b0" />
                                    <YAxis stroke="#8892b0" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#112240', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        itemStyle={{ color: '#e6f1ff' }}
                                    />
                                    <Bar dataKey="income" fill="#64ffda" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="expense" fill="#bd34fe" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Savings Trend Chart */}
                    <div className="glass-card p-6 rounded-2xl">
                        <h3 className="text-xl font-bold text-white mb-6">Savings Trend</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="name" stroke="#8892b0" />
                                    <YAxis stroke="#8892b0" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#112240', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        itemStyle={{ color: '#e6f1ff' }}
                                    />
                                    <Line type="monotone" dataKey="income" stroke="#64ffda" strokeWidth={2} dot={{ fill: '#64ffda' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Analytics;
