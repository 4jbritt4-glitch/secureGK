import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const tiers = [
  {
    category: "Advising",
    items: [
      { name: "Advising I", description: "One-time recruiting clarity session with game film review, college level projection, and written evaluation." },
      { name: "Advising II", description: "3-month program with two strategy calls, two film reviews, recruiting roadmap, and readiness verdict." },
    ],
  },
  {
    category: "Recruiting",
    footnote: "* We also offer 2-Year and 4-Year Partnership programs for athletes seeking long-term structured guidance. See full services for details.",
    items: [
      { name: "Recruiting I", description: "Professional materials, athlete profile, highlight video, coach database, and 12 monthly strategy calls." },
      { name: "Recruiting II", description: "Assisted outreach to 50+ coaches, active coach communication support, social media promotion, and offer guidance." },
    ],
  },
  {
    category: "Transfer Goalkeeper Services",
    items: [
      { name: "Transfer Portal Profile Listing", description: "Professional recruiting profile listed on the SecureGK platform, searchable by college coaches. Active for 6 months." },
      { name: "Transfer Recruiting & Marketing Support", description: "Full transfer recruiting assistance — outreach to 25–40 programs, highlight optimization, strategy calls, and decision support." },
    ],
  },
  {
    category: "Summer League Placement",
    items: [
      { name: "Summer League Goalkeeper Placement", description: "Secure a competitive summer playing opportunity. Includes strategy call, level recommendation, profile listing, and introductions to 10–20 teams." },
    ],
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Services & Programs</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Built for Every Stage of Recruiting
          </h2>
          <p className="mt-5 text-lg text-slate-500 max-w-2xl mx-auto">
            Whether you're starting with an evaluation, navigating active recruiting, entering the transfer portal, or securing a summer league opportunity — we have a program built for exactly where you are right now.
          </p>
        </motion.div>

        <div className="space-y-12">
          {tiers.map((tier, ti) => (
            <div key={ti}>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-2xl font-black text-slate-900">{tier.category}</h3>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {tier.items.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-lg hover:shadow-slate-100 hover:border-green-200 transition-all duration-300 group"
                  >
                    <div className="mb-4">
                      <h4 className="text-lg font-bold text-slate-900">{item.name}</h4>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
              {tier.footnote && (
                <p className="mt-4 text-xs text-slate-400 italic">{tier.footnote}</p>
              )}
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            to={createPageUrl("Services")}
            className="inline-flex items-center gap-2 text-green-600 font-bold hover:text-green-700 transition-colors text-sm"
          >
            See Full Service Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}