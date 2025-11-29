import Layout from "@/components/layout/Layout";
import { Users, Target, Shield } from "lucide-react";

const About = () => {
    return (
        <Layout>
            <div className="container mx-auto px-4 py-16 space-y-20">
                {/* Mission */}
                <div className="text-center max-w-3xl mx-auto space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold text-white">
                        Revolutionizing <span className="text-gradient">Personal Finance</span>
                    </h1>
                    <p className="text-xl text-slate-400 leading-relaxed">
                        Finsage is on a mission to democratize financial intelligence. We combine advanced AI with intuitive design to help everyone master their money.
                    </p>
                </div>

                {/* Values */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="glass-card p-8 rounded-2xl text-center space-y-4">
                        <div className="w-16 h-16 mx-auto bg-neon-cyan/10 rounded-full flex items-center justify-center text-neon-cyan">
                            <Target className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Precision</h3>
                        <p className="text-slate-400">Data-driven insights with 99.9% accuracy.</p>
                    </div>
                    <div className="glass-card p-8 rounded-2xl text-center space-y-4">
                        <div className="w-16 h-16 mx-auto bg-neon-purple/10 rounded-full flex items-center justify-center text-neon-purple">
                            <Users className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Community</h3>
                        <p className="text-slate-400">Built for and by a community of financial pioneers.</p>
                    </div>
                    <div className="glass-card p-8 rounded-2xl text-center space-y-4">
                        <div className="w-16 h-16 mx-auto bg-neon-blue/10 rounded-full flex items-center justify-center text-neon-blue">
                            <Shield className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Security</h3>
                        <p className="text-slate-400">Bank-grade encryption and privacy first.</p>
                    </div>
                </div>

                {/* Team Placeholder */}
                <div className="space-y-8">
                    <h2 className="text-3xl font-bold text-white text-center">Meet the Team</h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="glass-card p-6 rounded-2xl text-center">
                                <div className="w-24 h-24 mx-auto bg-navy-800 rounded-full mb-4 border-2 border-neon-cyan/20" />
                                <h4 className="text-lg font-bold text-white">Team Member {i}</h4>
                                <p className="text-sm text-neon-cyan">Position</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default About;
