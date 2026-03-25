import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";

export default function BookCallBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-950 border border-slate-800 rounded-2xl px-10 py-10"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-green-500/15 flex items-center justify-center flex-shrink-0">
              <CalendarDays className="w-7 h-7 text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Book Your Free Consultation Call</h3>
              <p className="mt-1 text-slate-400 text-sm max-w-md">
                Sit down with us (virtually) and get an honest evaluation of where your goalkeeper stands — and a clear roadmap to the right college fit.
              </p>
            </div>
          </div>
          <Link to={`${createPageUrl("Contact")}?tab=book`} className="flex-shrink-0">
            <Button size="lg" className="bg-green-500 hover:bg-green-400 text-slate-950 font-bold px-8 h-12 rounded-xl whitespace-nowrap">
              Book a Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}