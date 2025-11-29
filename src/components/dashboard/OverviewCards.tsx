import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";

const cards = [
    {
        label: "Total Balance",
        value: "₹24,562.00",
        change: "+12.5%",
        trend: "up",
        icon: Wallet,
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10",
    },
    {
        label: "Monthly Income",
        value: "₹8,250.00",
        change: "+4.2%",
        trend: "up",
        icon: TrendingUp,
        color: "text-neon-purple",
        bg: "bg-neon-purple/10",
    },
    {
        label: "Monthly Expenses",
        value: "₹3,400.00",
        change: "-2.1%",
        trend: "down", // Good thing
        icon: TrendingDown,
        color: "text-neon-blue",
        bg: "bg-neon-blue/10",
    },
    {
        label: "Total Savings",
        value: "₹12,450.00",
        change: "+8.4%",
        trend: "up",
        icon: DollarSign,
        color: "text-white",
        bg: "bg-white/10",
    },
];

const OverviewCards = () => {
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => (
                <div key={index} className="glass-card p-6 rounded-2xl group hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-xl ${card.bg}`}>
                            <card.icon className={`w-6 h-6 ${card.color}`} />
                        </div>
                        <span className={`text-sm font-medium px-2 py-1 rounded-full ${card.trend === "up" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                            }`}>
                            {card.change}
                        </span>
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm mb-1">{card.label}</p>
                        <h3 className="text-2xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                            {card.value}
                        </h3>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default OverviewCards;
