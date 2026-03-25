import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

const advantages = [
  "Goalkeeper-only specialization — not a generalist service",
  "Deep positional evaluation knowledge (shot-stopping, distribution, box command)",
  "Honest college level projections — performance-based, not hype-based",
  "Individualized roadmaps, not cookie-cutter plans",
  "Quality over quantity athlete model",
  "Long-term athlete lifecycle approach (college → NIL → Pro) *Long-term coming soon",
];

const competitors = [
  "Generic recruiting advice not built for GKs",
  "Goalkeepers evaluated like field players",
  "No clarity on realistic college levels",
  "Highlight videos miss goalkeeper-specific metrics",
  "NIL education is fragmented or nonexistent",
];

export default function WhySGAR() {
  return (
    <section className="py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase">Why Secure GK</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black text-white tracking-tight">
            The Problem We Solve
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* SGAR */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-slate-900 rounded-2xl p-8 border border-slate-800"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-slate-950 text-xs font-black">GK</span>
              </div>
              <h3 className="text-xl font-black text-white">Secure GK Advantage</h3>
            </div>
            <div className="space-y-4">
              {advantages.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-300 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Competitors */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-slate-900/40 rounded-2xl p-8 border border-slate-800/50"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                <span className="text-slate-400 text-xs font-black">?</span>
              </div>
              <h3 className="text-xl font-black text-slate-400">Generic Platforms </h3>
            </div>
            <div className="space-y-4">
              {competitors.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-500 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Phases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-center text-white font-black text-xl mb-8">The Secure GK Long-Term Roadmap</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { phase: "Phase 1", label: "Now", title: "College Recruiting", desc: "Advising, film review, recruiting strategy, highlight videos, coach outreach." },
              { phase: "Phase 2", label: "2027–2028", title: "NIL & Brand", desc: "NIL education, personal brand development, social media optimization, brand matchmaking." },
              { phase: "Phase 3", label: "2028–2029", title: "Professional Path", desc: "FIFA agent licensing, trial placement, combine recommendations, contract advisory." },
            ].map((p, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{p.phase}</span>
                  <span className="text-slate-600 text-xs">{p.label}</span>
                </div>
                <h4 className="font-black text-white">{p.title}</h4>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}