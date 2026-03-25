import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const advisingPackages = [
{
  name: "Advising I",
  tagline: "One-time recruiting clarity session",
  includes: [
  "1:1 Recruiting Clarity Call (Phone or Zoom)",
  "Full Game Film Review (1 game) + 1 Training Film",
  "College Level Projection (D1 / D2 / D3 / NAIA / JUCO)",
  "Written Recruiting Evaluation Snapshot",
  "Graduation-Year Recruiting Timeline",
  "Clear Next-Step Guidance",
  "Final Advising Call with full presentation"],

  note: "Full fee credited toward any recruiting package if enrolled during or within 30 days.",
  highlighted: false
},
{
  name: "Advising II",
  tagline: "3-month recruiting strategy program",
  includes: [
  "3-Month Structured Advising Program",
  "Two 1:1 Recruiting Strategy Calls",
  "Two Full Game & Training Film Reviews (Month 1 & 3)",
  "Updated Level Projection with Range",
  "Personalized Recruiting Roadmap (6–12 months)",
  "Level and School Prototype Guidance",
  "Highlight Video Strategy Guidance",
  "Recruiting Readiness Verdict",
  "Written Progress & Final Summary Report"],

  note: "Full fee credited toward any recruiting package if enrolled during or within 30 days.",
  highlighted: false
}];


const recruitingPackages = [
{
  name: "Recruiting I",
  tagline: "Tools, guidance & professional materials",
  includes: [
  "Everything in Advising I (included as onboarding)",
  "Professional Athlete Profile on SecureGK website",
  "Done-For-You Highlight Video",
  "Email Outreach Templates (intro, follow-up, update, showcase)",
  "Complete College & Coach Database",
  "Custom Target College List",
  "12 Monthly Recruiting Strategy Calls (20–30 min each)",
  "Coach Email Review & Feedback",
  "Unlimited Email Support (24–48 hr response)",
  "One-Time Social Media Promotion"],

  highlighted: false
},
{
  name: "Recruiting II",
  tagline: "Assisted outreach & full-year support",
  includes: [
  "Expanded Advising II Cycle (6 months, 3 film reviews)",
  "Professional Athlete Profile (2 featured videos)",
  "Done-For-You Highlight Video + 1 update",
  "Email Templates for Athlete Use",
  "Complete College & Coach Database",
  "Custom Target College List (updated at 3 months)",
  "Monthly Strategy Calls + Coach Communication Support",
  "Priority Email Support (24–48 hr)",
  "Social Media Promotion (6 posts/year)",
  "SecureGK Initial Outreach Campaign — up to 50 coaches",
  "Marketing Email Campaigns (up to 50 schools, 3×/year)",
  "Showcase & ID Camp Strategy Guidance",
  "Eligibility & Admissions Guidance",
  "2 Mock Coach Calls + Visit Preparation",
  "Offer Comparison & Decision Support"],

  highlighted: true
}];


const multiYearPackages = [
{
  name: "2-Year Partnership",
  tagline: "24-month structured recruiting pathway",
  includes: [
  "5 Full Game & Training Evaluations over 24 months",
  "Multi-Stage Level Projection & Readiness Calibration",
  "Structured Recruiting Roadmap (24 months)",
  "Professional Athlete Profile on SecureGK (24 months)",
  "Done-For-You Highlight Video + Annual Update",
  "10 Strategy Calls (Quarterly Year 1, Bi-Monthly Year 2)",
  "College Coach Communication Support",
  "Priority Email Support",
  "Social Media Promotion (Bi-Monthly)",
  "Two Strategic Outreach Campaign Waves",
  "Showcase & ID Camp Strategy Guidance",
  "Eligibility & Academic Guidance",
  "4 Mock Coach Calls (2 per year) + Visit Preparation",
  "Offer Comparison & Commitment Support"],

  highlighted: false
},
{
  name: "4-Year Partnership",
  tagline: "Freshman-to-senior comprehensive program",
  includes: [
  "Year 1: Foundation & Identity (2 evaluations, quarterly calls, roadmap)",
  "Year 2: Positioning & Exposure Readiness (3 evaluations, highlight build)",
  "Year 3: Active Recruiting (outreach campaigns, mock calls, eligibility guidance)",
  "Year 4: Decision & Transition (offer support, NIL education, transfer portal)",
  "Full Match & Training Evaluations each year",
  "Annual Level Projection updates throughout",
  "Done-For-You Highlight Video + Yearly Update",
  "Complete Coach Database & Custom Target List",
  "Structured Outreach Campaigns (Year 3 & 4)",
  "Coach Communication Support throughout",
  "Scholarship & Offer Comparison Framework",
  "Priority Email & Ongoing Advisory until enrollment"],

  highlighted: false
}];


const transferPackages = [
{
  name: "Transfer Portal Profile Listing",
  tagline: "Professional visibility for transfer goalkeepers",
  includes: [
  "Professional Transfer Athlete Profile on SecureGK website",
  "SecureGK Transfer Goalkeeper Database listing (searchable by coaches)",
  "Coach filtering by height, eligibility, grad year, geography & availability",
  "Transfer Availability Tag (immediate, spring, or fall)",
  "Profile active for 6 months"],

  note: null,
  highlighted: false
},
{
  name: "Transfer Recruiting & Marketing Support",
  tagline: "Structured recruiting assistance for the transfer portal",
  includes: [
  "Everything in Transfer Portal Profile Listing",
  "Initial + monthly Transfer Recruiting Strategy Calls",
  "Highlight Video Optimization (clip sequencing & GK format)",
  "Custom Target College List aligned to level, academics & geography",
  "Targeted Coach Outreach Campaign (25–40 programs)",
  "1 Recruiting Marketing Update Campaign (25–40 coaches)",
  "Coach Communication & Response Guidance",
  "Offer & Decision Support (program comparison, scholarship clarity)",
  "Duration: 3–4 months"],

  note: null,
  highlighted: true
}];


const summerPackage = {
  name: "Summer League Goalkeeper Placement",
  tagline: "Secure competitive summer playing opportunities",
  includes: [
  "Summer League Strategy Call (goals, level, geography)",
  "Summer League Level Recommendation tailored to your development",
  "Summer Goalkeeper Profile on SecureGK website",
  "Introduction emails to 10–20 summer league teams",
  "Summer Placement Guidance (evaluating teams, roster roles, fit)",
  "Designed for college or elite-level goalkeepers in the collegiate offseason"],

  note: null,
  highlighted: false
};

const standalone = [
{ name: "Goalkeeper Highlight Video Package", desc: "GK-specific edit, professional format, recruiting-ready file." },
{ name: "Highlight Video Evaluation/Review", desc: "Breakdown of video and areas of weakness for recruiting." },
{ name: "Full Match Evaluation (Coach-Style Report)", desc: "Shot-stopping, distribution, box command, tactical awareness — PDF breakdown." },
{ name: "GK Developmental Plan Add-On", desc: "Goalkeeper skill breakdown + weekly/monthly 3-month training plan." },
{ name: "Email & DM Rewrite Package", desc: "Intro email, follow-up template, camp interest message." },
{ name: "Recruiting Calendar Build", desc: "Outreach timing, NCAA rules overview, camp & visit planning, key monthly tasks." },
{ name: "Mock Coach Call / Interview Prep", desc: "Live role-play, common coach questions, post-call follow-up guidance." },
{ name: "Scholarship & Financial Aid Review", desc: "Offer comparison, walk-on vs scholarship clarity, academic money breakdown." }];


function PackageCard({ pkg }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`rounded-2xl p-8 border flex flex-col ${
      pkg.highlighted ?
      "bg-green-500 border-green-400 text-white shadow-2xl shadow-green-500/20 scale-[1.02]" :
      "bg-white border-slate-200"}`
      }>

      {pkg.highlighted &&
      <span className="text-xs font-black bg-slate-950 text-green-400 px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-wider">
          Most Popular
        </span>
      }
      <div className="mb-6">
        <h3 className={`text-2xl font-black ${pkg.highlighted ? "text-white" : "text-slate-900"}`}>{pkg.name}</h3>
        <p className={`text-sm mt-1 ${pkg.highlighted ? "text-green-100" : "text-slate-500"}`}>{pkg.tagline}</p>
      </div>

      <div className="flex-1 space-y-3">
        {pkg.includes.map((item, i) =>
        <div key={i} className="flex items-start gap-2.5">
            <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${pkg.highlighted ? "text-green-100" : "text-green-500"}`} />
            <p className={`text-sm ${pkg.highlighted ? "text-green-50" : "text-slate-600"}`}>{item}</p>
          </div>
        )}
      </div>

      {pkg.note &&
      <p className={`mt-6 text-xs italic ${pkg.highlighted ? "text-green-100/80" : "text-slate-400"}`}>* {pkg.note}</p>
      }

      <div className="mt-8">
        <Link to={createPageUrl("Contact")}>
          <Button className={`w-full font-bold h-12 rounded-xl ${
          pkg.highlighted ?
          "bg-slate-950 hover:bg-slate-800 text-white" :
          "bg-slate-900 hover:bg-slate-800 text-white"}`
          }>
            Contact Us for Pricing
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </motion.div>);

}

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-slate-950 pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-green-500" />
              <span className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase">Services & Programs</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              Everything a Goalkeeper Needs
            </h1>
            <p className="mt-5 text-lg text-slate-400 max-w-2xl leading-relaxed">
              From your first evaluation to commitment day — and beyond. 
              Reach out to discuss which program is the right fit for you.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 space-y-20">
        {/* Advising */}
        <div>
          <div className="flex items-center gap-4 mb-3">
            <h2 className="text-3xl font-black text-slate-900">Advising</h2>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <p className="text-slate-500 mb-10">
            Our advising exists to replace guessing with a clear plan. We evaluate where the athlete fits, 
            explain the recruiting landscape, and give a roadmap so every decision is intentional.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {advisingPackages.map((pkg, i) => <PackageCard key={i} pkg={pkg} />)}
          </div>
        </div>

        {/* Recruiting */}
        <div>
          <div className="flex items-center gap-4 mb-3">
            <h2 className="text-3xl font-black text-slate-900">Recruiting</h2>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <p className="text-slate-500 mb-10">
            Full-service recruiting programs with materials, strategy, outreach, and year-long guidance. 
            Each tier builds on the previous for deeper support.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            {recruitingPackages.map((pkg, i) => <PackageCard key={i} pkg={pkg} />)}
          </div>
        </div>

        {/* Multi-Year */}
        <div>
          <div className="flex items-center gap-4 mb-3">
            <h2 className="text-3xl font-black text-slate-900">Multi-Year Partnerships</h2>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <p className="text-slate-500 mb-10">
            Built for athletes who want structured, long-term positioning rather than short-term exposure.
            Start early, build right, and arrive at commitment day with confidence.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            {multiYearPackages.map((pkg, i) => <PackageCard key={i} pkg={pkg} />)}
          </div>
        </div>

        {/* Transfer */}
        <div>
          <div className="flex items-center gap-4 mb-3">
            <h2 className="text-3xl font-black text-slate-900">Transfer Goalkeeper Services</h2>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <p className="text-slate-500 mb-10">
            Built for college goalkeepers entering the transfer portal. Whether you need professional visibility or full recruiting support, we have a pathway for you.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            {transferPackages.map((pkg, i) => <PackageCard key={i} pkg={pkg} />)}
          </div>
        </div>

        {/* Summer League */}
        <div>
          <div className="flex items-center gap-4 mb-3">
            <h2 className="text-3xl font-black text-slate-900">Summer League Placement</h2>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <p className="text-slate-500 mb-10">
            Secure competitive summer playing opportunities to keep developing, build film, and stay visible during the collegiate offseason.
          </p>
          <div className="max-w-xl">
            <PackageCard pkg={summerPackage} />
          </div>
        </div>

        {/* Discounts */}
        <div className="bg-slate-900 rounded-2xl p-8 grid md:grid-cols-2 gap-8">
          








          <div>
            <h3 className="text-white font-black text-xl mb-4">Club Partnerships</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              SecureGK becomes your club's dedicated goalkeeper recruiting advisory partner — including annual 
              seminars, recruiting camps, and financial incentives for both the club and enrolled athletes. 
              Contact us to learn more.
            </p>
          </div>
        </div>

        {/* Standalone */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl font-black text-slate-900">Stand-Alone Services</h2>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <p className="text-slate-500 mb-8">Individual services available à la carte. Contact us for pricing on any of these.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {standalone.map((s, i) =>
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col">

                <h4 className="font-bold text-slate-900 text-sm mb-2">{s.name}</h4>
                <p className="text-xs text-slate-500 leading-relaxed flex-1">{s.desc}</p>
                <Link to={createPageUrl("Contact")} className="mt-4">
                  <Button variant="outline" size="sm" className="w-full text-xs font-semibold rounded-lg">
                    Inquire
                  </Button>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>);

}