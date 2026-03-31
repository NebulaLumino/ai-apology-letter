"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function ApologyLetterPage() {
  const [form, setForm] = useState({
    whoHarmed: "",
    yourRelationship: "",
    whatHappened: "",
    yourIntent: "",
    howTheyWereAffected: "",
    isFirstApology: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent< HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Who Were You Speaking To:** ${form.whoHarmed || "Not specified"}
**Your Relationship:** ${form.yourRelationship || "Not specified"}
**What Happened:** ${form.whatHappened || "Not specified"}
**Your Original Intent:** ${form.yourIntent || "Not specified"}
**How They Were Affected:** ${form.howTheyWereAffected || "Not specified"}
**Is This Your First Apology:** ${form.isFirstApology || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(120, 70%, 45%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(120, 70%, 45%)" }}>✉️ Apology Letter Generator</h1>
          <p className="text-gray-400 text-sm mt-1">Craft genuine, heartfelt apologies that take accountability and heal relationships</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(120, 70%, 45%)" }}>Who Were You Speaking To *</label>
                <input type="text" name="whoHarmed" value={form.whoHarmed} onChange={handleChange} required placeholder="e.g., My sister, My business partner" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(120, 70%, 45%)" }}>Your Relationship *</label>
                <input type="text" name="yourRelationship" value={form.yourRelationship} onChange={handleChange} required placeholder="e.g., Close friend for 10 years" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(120, 70%, 45%)" }}>What Happened *</label>
                <textarea name="whatHappened" value={form.whatHappened} onChange={handleChange} required rows={3} placeholder="Describe what you did and why it was harmful. Be specific..." className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(120, 70%, 45%)" }}>Your Original Intent</label>
                <textarea name="yourIntent" value={form.yourIntent} onChange={handleChange} rows={2} placeholder="What was your intent at the time? (This does not excuse the harm)" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(120, 70%, 45%)" }}>How Were They Affected</label>
                <textarea name="howTheyWereAffected" value={form.howTheyWereAffected} onChange={handleChange} rows={2} placeholder="What was the impact on them? Emotionally, practically, etc." className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(120, 70%, 45%)" }}>Is This Your First Attempt to Apologize?</label>
                <select name="isFirstApology" value={form.isFirstApology} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-green-500/60">
                  <option value="">Select</option>
                  <option value="first">Yes, this is my first attempt</option>
                  <option value="tried-deflected">I tried but they deflected</option>
                  <option value="tried-rushed">I apologized poorly / too quickly</option>
                  <option value="multiple">Multiple previous attempts</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(120, 70%, 35%)" : "hsl(120, 70%, 45%)" }}>
                {loading ? "Generating Apology..." : "Generate Genuine Apology"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(120, 70%, 45%)" }}>Your Apology Package</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">✉️</div><p className="text-sm">Your apology letter will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
