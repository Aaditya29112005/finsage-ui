import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
    return (
        <Layout>
            <div className="container mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Info */}
                    <div className="space-y-8">
                        <h1 className="text-4xl font-bold text-white">Get in Touch</h1>
                        <p className="text-xl text-slate-400">
                            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center text-neon-cyan">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Email us at</p>
                                    <p className="font-bold text-white">support@finsage.ai</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center text-neon-purple">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Call us at</p>
                                    <p className="font-bold text-white">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center text-neon-blue">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Visit us</p>
                                    <p className="font-bold text-white">123 Innovation Dr, Tech City</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="glass-card p-8 rounded-3xl space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">First Name</label>
                                <Input className="bg-navy-900/50 border-white/10 text-white focus:border-neon-cyan" placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Last Name</label>
                                <Input className="bg-navy-900/50 border-white/10 text-white focus:border-neon-cyan" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Email</label>
                            <Input className="bg-navy-900/50 border-white/10 text-white focus:border-neon-cyan" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Message</label>
                            <Textarea className="bg-navy-900/50 border-white/10 text-white focus:border-neon-cyan min-h-[150px]" placeholder="How can we help?" />
                        </div>
                        <Button className="w-full bg-neon-cyan text-navy-900 font-bold hover:bg-neon-cyan/90 h-12 text-lg">
                            Send Message
                        </Button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Contact;
