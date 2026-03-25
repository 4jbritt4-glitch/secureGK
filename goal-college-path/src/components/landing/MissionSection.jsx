import React from "react";
import { motion } from "framer-motion";

export default function MissionSection() {
  return (
    <section className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-green-500" />
              <span className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Who We Are</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              The Service Built{" "}
              <span className="text-green-500">Exclusively</span> for Goalkeepers
            </h2>
            <p className="mt-6 text-slate-600 leading-relaxed">
              General recruiting services treat goalkeepers like field players. We don't. 
              Secure GK was built around the unique way goalkeepers are evaluated, recruited, and 
              developed — because the position demands a different approach.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We provide honest evaluations, individualized roadmaps, and expert positioning 
              so every goalkeeper we work with knows exactly where they stand and how to move forward.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-2">Mission</p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  To secure the best possible pathway for goalkeepers 
                  through expert guidance, transparency, and elite positioning.
                </p>
              </div>
              <div className="bg-slate-900 rounded-2xl p-6">
                <p className="text-xs font-bold text-green-400 uppercase tracking-wider mb-2">Vision</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  To become the most trusted goalkeeper-specific recruiting and representation brand in North America.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=800&q=80"
              alt="Goalkeeper"
              className="rounded-2xl object-cover w-full h-[480px]"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 backdrop-blur-sm rounded-xl p-5 border border-slate-800">
              <p className="text-white font-bold text-sm">"We will position you correctly, tell you the truth, and give you a clear plan."</p>
              <p className="text-green-400 text-xs mt-1 font-medium">— Secure GK Promise</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}