import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Mic, MapPin, Loader2, Send, Wand2, AlertCircle } from "lucide-react";
import { CitizenSubmission } from "@/src/types";
import { db } from "@/src/db/firebase";
import { collection, addDoc } from "firebase/firestore";
import { cn } from "@/lib/utils";

export default function CitizenPortal() {
  const [text, setText] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CitizenSubmission | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text) return;
    
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/analyze-submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, location }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze submission");
      }
      
      const newSubmission: CitizenSubmission = {
        ...data,
        id: crypto.randomUUID(),
        originalText: text,
        timestamp: new Date().toISOString(),
        status: "Pending",
      };

      setResult(newSubmission);
      
      await addDoc(collection(db, "submissions"), newSubmission);

    } catch (error: any) {
      console.error("Error submitting:", error);
      setErrorMsg(error.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row items-center gap-6">
        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
          <Mic className="w-8 h-8 text-blue-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Citizen Feedback Portal</h2>
          <p className="text-sm text-slate-500 mt-1">
            Submit issues in any language. The AI agent will automatically translate, categorize, and prioritize your request for the MP's dashboard.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <span className="text-blue-500">✎</span> New Submission
            </h3>
          </div>
          <div className="p-6 flex-1">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="issue" className="text-xs font-semibold text-slate-600">Describe your problem (Any language)</Label>
                <div className="relative">
                  <Textarea
                    id="issue"
                    placeholder="e.g. हमारे गाँव की मुख्य सड़क पिछले 2 साल से खराब है।"
                    className="min-h-[140px] resize-none bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                  <Button type="button" variant="ghost" size="icon" className="absolute bottom-2 right-2 text-slate-400 hover:text-blue-600 bg-white shadow-sm border border-slate-200 h-8 w-8 rounded-full">
                    <Mic className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location" className="text-xs font-semibold text-slate-600">Location Details</Label>
                <div className="relative">
                  <Input
                    id="location"
                    placeholder="Village, District, or Landmark"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-slate-50 border-slate-200 focus-visible:ring-blue-500 pr-10"
                  />
                  <MapPin className="h-4 w-4 absolute right-3 top-3 text-slate-400" />
                </div>
              </div>

              {errorMsg && (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-medium flex gap-2 items-start border border-red-100">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p>{errorMsg}</p>
                </div>
              )}

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-sm h-11" disabled={loading || !text}>
                {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Send className="h-4 w-4 mr-2" />}
                Submit to AI Engine
              </Button>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <span className="text-green-500">⚡</span> AI Analysis
            </h3>
            {result && (
              <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded font-bold">
                {result.confidence}% Confidence
              </span>
            )}
          </div>
          <div className="p-6 flex-1 flex flex-col">
            {result ? (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-1">Category</span>
                    <span className="text-sm font-bold text-slate-800">{result.category}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-1">Urgency</span>
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded font-bold inline-block",
                      result.urgency === "Critical" ? "bg-red-100 text-red-700" :
                      result.urgency === "High" ? "bg-orange-100 text-orange-700" :
                      "bg-slate-200 text-slate-700"
                    )}>
                      {result.urgency}
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-1">Language</span>
                    <span className="text-sm font-medium text-slate-700">{result.language}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-1">Location</span>
                    <span className="text-sm font-medium text-slate-700">{result.location}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-2">English Translation</span>
                  <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 text-sm text-slate-700">
                    {result.translatedText}
                  </div>
                </div>
                
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-2">Executive Summary</span>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {result.summary}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-60">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Wand2 className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="text-sm font-bold text-slate-700 mb-1">Awaiting Input</h4>
                <p className="text-xs text-slate-500 max-w-[200px]">
                  Submit an issue to see the Citizen Understanding Agent process data in real-time.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
