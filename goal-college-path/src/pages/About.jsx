import React from "react";
import { motion } from "framer-motion";
import { Shield, Target, Users, Star, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const values = [
  {
    icon: Shield,
    title: "Goalkeeper-Only Focus",
    description: "We don't recruit field players. Every service, every connection, and every evaluation is built specifically for goalkeepers — because the position deserves specialized attention.",
  },
  {
    icon: Target,
    title: "Honest Evaluation",
    description: "We give you the real picture — strengths, areas to develop, and a realistic target range of programs. No false promises, no inflated expectations.",
  },
  {
    icon: Users,
    title: "The Right Fit",
    description: "We work to connect goalkeepers with programs that match them academically, athletically, and personally — not just the biggest name, but the best fit.",
  },
  {
    icon: Star,
    title: "Coach's Perspective",
    description: "Our founders have been on the other side of the recruiting table. We know exactly what college coaches look for — and we help goalkeepers present themselves accordingly.",
  },
];

const credentials = [
  "20+ years of combined experience in college coaching and goalkeeper training",
  "Coached and evaluated goalkeepers at multiple college levels (D1, D2, D3, NAIA) and semi-professional environments",
  "Deep, firsthand understanding of the college recruiting landscape from the coach's perspective",
  "Established relationships with college programs and coaches across the country",
  "Expertise in goalkeeper development, film analysis, and recruiting communication",
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-950 pb-24">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-emerald-400 text-sm font-semibold tracking-[0.2em] uppercase">
              Who We Are
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight max-w-3xl">
              Built by Coaches. <br />Built for Goalkeepers.
            </h1>
            <p className="mt-6 text-lg text-slate-400 max-w-2xl leading-relaxed">
              Secure GK is an all-in-one advising, recruiting and development platform built exclusively for goalkeepers. We exist to simplify the path to college soccer — with honesty, expertise, and genuine advocacy.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Our Story */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-emerald-500 text-sm font-semibold tracking-[0.2em] uppercase">Our Story</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              We've Seen It From Both Sides
            </h2>
            <div className="mt-6 space-y-5 text-slate-600 leading-relaxed">
              <p>
                Secure GK was founded by experienced goalkeeper coaches who spent years evaluating talent, fielding recruiting calls, and watching talented goalkeepers either fall through the cracks or never get the chance to showcase their abilities — not because they weren't good enough, but because they didn't have the right guidance, exposure, or connections.
              </p>
              <p>
                With over 20 years of combined experience coaching at the collegiate and semi-professional level, our founders have seen firsthand what separates goalkeepers who earn opportunities from those who don't. It rarely comes down to talent alone.
              </p>
              <p>
                That's why we built Secure GK — a platform rooted in honesty, built on relationships, and focused entirely on one position: goalkeeper.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-950 rounded-2xl p-10"
          >
            <h3 className="text-lg font-bold text-white mb-6">Founder Credentials</h3>
            <div className="space-y-4">
              {credentials.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-400 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mission */}
      <div className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-emerald-500 text-sm font-semibold tracking-[0.2em] uppercase">Our Mission</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Simplify the Process. Maximize the Opportunity.
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              The college recruiting landscape is complex, competitive, and often opaque — especially for goalkeepers, who are frequently an afterthought on general recruiting platforms. Our mission is to change that by giving goalkeepers a dedicated advocate, a proven roadmap, and direct access to the right coaches and programs.
            </p>
          </motion.div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-emerald-500" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* What We Offer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-emerald-500 text-sm font-semibold tracking-[0.2em] uppercase">What We Do</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            An All-In-One Platform for Goalkeepers
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Recruiting Advising",
              desc: "Personalized guidance through every stage of the recruiting process — from building your profile to communicating with coaches and evaluating offers."
            },
            {
              title: "Exposure Opportunities",
              desc: "We connect goalkeepers directly with college programs through curated film distribution, ID event guidance, and targeted marketing outreach to coaches who are actively recruiting."
            },
            {
              title: "Goalkeeper Development",
              desc: "Technical and tactical development advising designed for goalkeepers at every level of their journey — because becoming a better player is always the best recruiting tool."
            },
            {
              title: "Direct Coach Communication",
              desc: "We facilitate real conversations between goalkeepers and college programs, ensuring your name and story reach the right people at the right time."
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-5 p-7 rounded-2xl border border-slate-200 hover:border-emerald-200 hover:shadow-md transition-all"
            >
              <div className="w-2 rounded-full bg-emerald-400 flex-shrink-0 self-stretch" />
              <div>
                <h3 className="font-bold text-slate-900 text-base mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Closing Advocacy Statement */}
      <div className="bg-slate-950 py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-8">
              Our Commitment
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
              We Are Built to Advocate for Goalkeepers
            </h2>
            <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
              At every step, Secure GK exists to give goalkeepers the tools, the voice, and the connections they need to reach the next level. Whether you're a freshman just starting to think about college or a senior ready to make your decision — we're in your corner, from the first evaluation to the final commitment.
            </p>
            <p className="mt-4 text-slate-500 max-w-xl mx-auto">
              Our goal is to become the most trusted resource in the goalkeeper community — a network that athletes, families, and college programs rely on for honest, knowledgeable, and results-driven support.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={`${createPageUrl("Contact")}?tab=book`}>
                <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 h-12 rounded-xl">
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to={createPageUrl("Services")}>
                <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 h-12 px-8 rounded-xl">
                  View Our Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}