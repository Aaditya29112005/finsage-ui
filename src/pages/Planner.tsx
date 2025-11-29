import Layout from "@/components/layout/Layout";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Planner = () => {
    const [housing, setHousing] = useState([30]);
    const [food, setFood] = useState([20]);
    const [transport, setTransport] = useState([10]);
    const [savings, setSavings] = useState([20]);

    return (
        <Layout>
            <div className="container mx-auto px-4 py-8 space-y-8">
                <div className="max-w-2xl mx-auto">
                    <h1 className="text-3xl font-bold text-white mb-2">Budget Planner</h1>
                    <p className="text-slate-400 mb-8">Adjust your monthly budget allocations to meet your financial goals.</p>

                    <div className="glass-card p-8 rounded-2xl space-y-8">
                        {/* Housing */}
                        <div className="space-y-4">
                            <div className="flex justify-between text-white">
                                <span className="font-medium">Housing</span>
                                <span className="text-neon-cyan">{housing}%</span>
                            </div>
                            <Slider
                                value={housing}
                                onValueChange={setHousing}
                                max={100}
                                step={1}
                                className="[&>.relative>.absolute]:bg-neon-cyan"
                            />
                        </div>

                        {/* Food */}
                        <div className="space-y-4">
                            <div className="flex justify-between text-white">
                                <span className="font-medium">Food & Dining</span>
                                <span className="text-neon-purple">{food}%</span>
                            </div>
                            <Slider
                                value={food}
                                onValueChange={setFood}
                                max={100}
                                step={1}
                                className="[&>.relative>.absolute]:bg-neon-purple"
                            />
                        </div>

                        {/* Transport */}
                        <div className="space-y-4">
                            <div className="flex justify-between text-white">
                                <span className="font-medium">Transportation</span>
                                <span className="text-neon-blue">{transport}%</span>
                            </div>
                            <Slider
                                value={transport}
                                onValueChange={setTransport}
                                max={100}
                                step={1}
                                className="[&>.relative>.absolute]:bg-neon-blue"
                            />
                        </div>

                        {/* Savings */}
                        <div className="space-y-4">
                            <div className="flex justify-between text-white">
                                <span className="font-medium">Savings & Investments</span>
                                <span className="text-green-400">{savings}%</span>
                            </div>
                            <Slider
                                value={savings}
                                onValueChange={setSavings}
                                max={100}
                                step={1}
                                className="[&>.relative>.absolute]:bg-green-400"
                            />
                        </div>

                        <div className="pt-6 border-t border-white/10">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-slate-400">Total Allocation</span>
                                <span className={`text-xl font-bold ${housing[0] + food[0] + transport[0] + savings[0] > 100 ? "text-red-500" : "text-white"
                                    }`}>
                                    {housing[0] + food[0] + transport[0] + savings[0]}%
                                </span>
                            </div>
                            <Button className="w-full bg-neon-cyan text-navy-900 font-bold hover:bg-neon-cyan/90">
                                Save Budget Plan
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Planner;
