import { ShoppingBag, Coffee, Car, Home } from "lucide-react";

const activities = [
    {
        id: 1,
        title: "Grocery Shopping",
        category: "Food",
        amount: "-₹120.50",
        date: "Today, 10:30 AM",
        icon: ShoppingBag,
        color: "bg-orange-500/10 text-orange-500",
    },
    {
        id: 2,
        title: "Starbucks",
        category: "Coffee",
        amount: "-₹5.40",
        date: "Today, 08:15 AM",
        icon: Coffee,
        color: "bg-brown-500/10 text-amber-600",
    },
    {
        id: 3,
        title: "Uber Ride",
        category: "Transport",
        amount: "-₹24.00",
        date: "Yesterday, 6:00 PM",
        icon: Car,
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        id: 4,
        title: "Rent Payment",
        category: "Housing",
        amount: "-₹1,200.00",
        date: "Nov 01, 2024",
        icon: Home,
        color: "bg-purple-500/10 text-purple-500",
    },
];

const RecentActivity = () => {
    return (
        <div className="glass-card p-6 rounded-2xl h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Recent Activity</h3>
                <button className="text-sm text-neon-cyan hover:underline">View All</button>
            </div>

            <div className="space-y-6">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl ${activity.color} group-hover:scale-110 transition-transform`}>
                                <activity.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-white font-medium">{activity.title}</p>
                                <p className="text-xs text-slate-500">{activity.date}</p>
                            </div>
                        </div>
                        <span className="text-white font-bold">{activity.amount}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentActivity;
