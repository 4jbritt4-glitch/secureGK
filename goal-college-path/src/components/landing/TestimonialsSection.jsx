import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";

const fallback = [
  { athlete_name: "Sarah M.", college: "University of Virginia", quote: "SGAR gave me an honest evaluation when everyone else was just telling me what I wanted to hear. That clarity changed everything.", graduation_year: 2025 },
  { athlete_name: "Jake T.", college: "Wake Forest University", quote: "They built a real plan around my actual level. I committed to my dream school because we targeted the right programs from day one.", graduation_year: 2024 },
  { athlete_name: "Emma R.", college: "UCLA", quote: "I never thought D1 was possible. SGAR showed me exactly what I needed to improve and connected me with the right coaches.", graduation_year: 2025 },
];

export default function TestimonialsSection() {
  const { data: testimonials = [] } = useQuery({
    queryKey: ["testimonials-featured"],
    queryFn: () => base44.entities.Testimonial.filter({ featured: true }),
  });

  const display = testimonials.length > 0 ? testimonials : fallback;

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Success Stories</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Goalkeepers We've Placed
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-7">
          {display.slice(0, 3).map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-8"
            >
              <Quote className="w-7 h-7 text-green-500/40 mb-4" />
              <p className="text-slate-700 leading-relaxed text-sm italic">"{t.quote}"</p>
              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="font-black text-slate-900">{t.athlete_name}</p>
                <p className="text-green-600 text-sm font-semibold mt-0.5">{t.college}</p>
                {t.graduation_year && <p className="text-slate-400 text-xs mt-1">Class of {t.graduation_year}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}