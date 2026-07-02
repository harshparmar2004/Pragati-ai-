import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles, Map, BarChart3, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string | React.ReactNode;
}

export default function Copilot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: (
        <div className="space-y-4">
          <p>Good morning. I've analyzed the latest constituency data.</p>
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Suggested Queries</h4>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg border border-slate-100 hover:border-orange-200 hover:bg-orange-50 transition-colors flex justify-between items-center group">
                <span className="text-sm font-medium text-slate-700">Which project should I approve today?</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-orange-500" />
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-slate-100 hover:border-orange-200 hover:bg-orange-50 transition-colors flex justify-between items-center group">
                <span className="text-sm font-medium text-slate-700">Where is development lagging the most?</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-orange-500" />
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-slate-100 hover:border-orange-200 hover:bg-orange-50 transition-colors flex justify-between items-center group">
                <span className="text-sm font-medium text-slate-700">Generate today's executive briefing.</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-orange-500" />
              </button>
            </div>
          </div>
        </div>
      ),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      let aiResponse: React.ReactNode = "";
      
      if (userMessage.toLowerCase().includes("approve")) {
        aiResponse = (
          <div className="space-y-4">
            <p>Based on the Priority Engine, I strongly recommend approving the <strong>Mankapur Bridge Repair</strong>.</p>
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-slate-800">Mankapur Bridge Repair</h4>
                  <p className="text-xs text-slate-500 mt-1">Infrastructure • Safety Risk</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-orange-600 leading-none">94.2</span>
                  <p className="text-[9px] uppercase font-bold text-slate-400 mt-1">Priority Score</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Impact</span>
                  <span className="font-medium">18,400 citizens</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Budget required</span>
                  <span className="font-medium text-green-600">₹3.2 Crore</span>
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-600 mb-4">
                <span className="font-bold block mb-1">Why I recommend this:</span>
                • Highest citizen demand in the last 30 days (7.4k requests).<br/>
                • No repairs logged in PWD records since 2015.<br/>
                • School bus routes are currently disrupted.
              </div>
              <div className="flex gap-2">
                <Button className="flex-1 bg-orange-600 hover:bg-orange-700">Approve Project</Button>
                <Button variant="outline" className="flex-1">Simulate Impact</Button>
              </div>
            </div>
          </div>
        );
      } else {
        aiResponse = <p>I'm analyzing the data related to "{userMessage}". As an AI Operating System for governing your constituency, I am integrating the latest public feedback with infrastructure plans to provide a recommendation shortly.</p>;
      }

      setMessages((prev) => [...prev, { role: "assistant", content: aiResponse }]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-120px)] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="h-16 border-b border-slate-100 flex items-center px-6 gap-3 shrink-0">
        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
          <Bot className="w-5 h-5 text-orange-600" />
        </div>
        <div>
          <h2 className="font-bold text-slate-800">AI Copilot</h2>
          <p className="text-xs text-slate-500">Gemini 1.5 Pro Engine</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-4 max-w-[85%]", msg.role === "user" ? "ml-auto flex-row-reverse" : "")}>
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
              msg.role === "assistant" ? "bg-orange-100" : "bg-slate-200"
            )}>
              {msg.role === "assistant" ? <Bot className="w-4 h-4 text-orange-600" /> : <User className="w-4 h-4 text-slate-600" />}
            </div>
            <div className={cn(
              "text-sm leading-relaxed",
              msg.role === "user" ? "bg-slate-800 text-white px-4 py-3 rounded-2xl rounded-tr-none" : "text-slate-700"
            )}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-4 max-w-[85%]">
             <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
               <Bot className="w-4 h-4 text-orange-600" />
             </div>
             <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
               <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" />
               <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: "150ms"}} />
               <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: "300ms"}} />
             </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="relative flex items-center">
          <Input 
            className="w-full bg-slate-50 border-slate-200 rounded-full pl-6 pr-14 h-12 focus-visible:ring-orange-500 shadow-inner"
            placeholder="Ask Gemini to analyze projects, predict issues, or optimize budget..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <Button 
            size="icon" 
            className="absolute right-1.5 h-9 w-9 rounded-full bg-orange-500 hover:bg-orange-600"
            onClick={handleSend}
            disabled={!input.trim() || loading}
          >
            <Send className="h-4 w-4 text-white ml-0.5" />
          </Button>
        </div>
        <div className="flex gap-4 mt-3 px-2 justify-center text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1 hover:text-slate-600 cursor-pointer"><Map className="w-3 h-3"/> Map Context</span>
          <span className="flex items-center gap-1 hover:text-slate-600 cursor-pointer"><BarChart3 className="w-3 h-3"/> Data Sources</span>
          <span className="flex items-center gap-1 hover:text-slate-600 cursor-pointer"><Sparkles className="w-3 h-3"/> Web Search</span>
        </div>
      </div>
    </div>
  );
}
