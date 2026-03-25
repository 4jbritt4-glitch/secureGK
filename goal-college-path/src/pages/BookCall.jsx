import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { CalendarDays } from "lucide-react";

// TODO: Replace this URL with your HoneyBook booking link
const HONEYBOOK_URL = "";

export default function BookCall() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-slate-950 pb-16">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-green-500" />
              <span className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase">Free Consultation</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Book Your Call</h1>
            <p className="mt-4 text-slate-400 text-lg max-w-2xl">
              Schedule a free 30-minute consultation. We'll discuss your goals, evaluate where you stand, and outline a clear path forward.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        {HONEYBOOK_URL ? (
          <iframe
            src={HONEYBOOK_URL}
            className="w-full rounded-2xl border border-slate-200 shadow-xl"
            style={{ minHeight: "700px" }}
            frameBorder="0"
            title="Book a Call"
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 bg-slate-50 rounded-2xl border border-slate-200 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
              <CalendarDays className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Calendar Coming Soon</h2>
            <p className="mt-3 text-slate-500 max-w-sm">
              Our booking calendar will be available here shortly. In the meantime, reach out via the Contact page.
            </p>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  );
}