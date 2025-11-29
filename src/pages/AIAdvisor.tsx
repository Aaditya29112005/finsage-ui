import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User } from "lucide-react";
import { useState } from "react";

const AIAdvisor = () => {
    const [messages, setMessages] = useState([
        { role: "ai", content: "Hello! I'm your personal AI financial advisor. How can I help you optimize your finances today?" }
    ]);
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { role: "user", content: input }]);
        setInput("");
        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: "ai", content: "I'm analyzing your request. Based on your current spending patterns, I recommend allocating more to your savings bucket." }]);
        }, 1000);
    };

    return (
        <Layout>
            <div className="container mx-auto px-4 py-8 h-[calc(100vh-80px)] flex flex-col">
                <h1 className="text-3xl font-bold text-white mb-6">AI Financial Advisor</h1>

                <div className="flex-grow glass-card rounded-2xl flex flex-col overflow-hidden">
                    {/* Chat Area */}
                    <div className="flex-grow p-6 overflow-y-auto space-y-6">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "ai" ? "bg-neon-cyan/20 text-neon-cyan" : "bg-neon-purple/20 text-neon-purple"
                                    }`}>
                                    {msg.role === "ai" ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                                </div>
                                <div className={`p-4 rounded-2xl max-w-[80%] ${msg.role === "ai" ? "bg-navy-800 text-slate-300" : "bg-neon-purple/10 text-white border border-neon-purple/20"
                                    }`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-white/10 bg-navy-900/50">
                        <div className="flex gap-4">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask about your budget, investments, or savings..."
                                className="bg-navy-800 border-white/10 text-white focus:border-neon-cyan"
                            />
                            <Button onClick={handleSend} className="bg-neon-cyan text-navy-900 hover:bg-neon-cyan/90">
                                <Send className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default AIAdvisor;
