import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function CTASection() {
  return (
    <section className="py-28 bg-green-500 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=1800&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />
      <div className="absolute inset-0 bg-green-500/90" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
            READY TO SECURE
            <br />
            YOUR FUTURE?
          </h2>
          <p className="mt-6 text-green-100 text-lg max-w-xl mx-auto">
            Free initial consultation. Honest evaluation. A plan built for you.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl("Contact")}>
              <Button size="lg" className="bg-slate-950 hover:bg-slate-800 text-white font-bold px-10 h-14 text-base rounded-xl">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to={createPageUrl("Services")}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-950 h-14 px-8 text-base rounded-xl font-bold">
                View All Services
              </Button>
            </Link>
          </div>
          <p className="mt-8 text-green-100/70 text-sm">
            Follow us: <span className="font-semibold">@SecureGKAR</span> on Instagram, Twitter & Facebook
          </p>
        </motion.div>
      </div>
    </section>
  );
}