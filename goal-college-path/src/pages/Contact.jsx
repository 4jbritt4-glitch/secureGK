import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, CheckCircle2, Mail, MapPin, CalendarDays, MessageSquare } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const TEAM_MEMBERS = [
  {
    name: "Jonathan Britt",
    calendar: "https://calendar.app.google/yzohLDGbdCnDZ4YB6",
  },
  {
    name: "Second Advisor (Coming Soon)",
    calendar: null, // Replace with their calendar link when ready
  },
];

export default function Contact() {
  const urlParams = new URLSearchParams(window.location.search);
  const [activeTab, setActiveTab] = useState(urlParams.get("tab") === "book" ? "book" : "message");
  const [selectedAdvisor, setSelectedAdvisor] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    athlete_name: "",
    graduation_year: "",
    inquiry_type: "general",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.Inquiry.create({
      ...form,
      graduation_year: form.graduation_year ? parseInt(form.graduation_year) : undefined
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-slate-950 pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-emerald-400 text-sm font-semibold tracking-[0.2em] uppercase">
              Get In Touch
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
              Start Your Recruiting Journey
            </h1>
            <p className="mt-5 text-lg text-slate-400 max-w-2xl leading-relaxed">
              Send us a message or book a free call directly on our calendar.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 -mt-8">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Form / Book tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-100 overflow-hidden"
          >
            {/* Tab switcher */}
            <div className="flex border-b border-slate-200">
              <button
                onClick={() => setActiveTab("message")}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-colors ${activeTab === "message" ? "bg-white text-slate-900 border-b-2 border-green-500" : "bg-slate-50 text-slate-500 hover:text-slate-700"}`}
              >
                <MessageSquare className="w-4 h-4" /> Send a Message
              </button>
              <button
                onClick={() => setActiveTab("book")}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-colors ${activeTab === "book" ? "bg-white text-slate-900 border-b-2 border-green-500" : "bg-slate-50 text-slate-500 hover:text-slate-700"}`}
              >
                <CalendarDays className="w-4 h-4" /> Book a Call
              </button>
            </div>

            {/* Book a Call tab */}
            {activeTab === "book" && (
              <div className="flex flex-col items-center justify-center py-16 text-center px-8">
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                  <CalendarDays className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-2xl font-black text-slate-900">Schedule a Free Consultation</h2>
                <p className="mt-3 text-slate-500 max-w-sm leading-relaxed">
                  Choose who you'd like to meet with, then pick a time that works for you.
                </p>

                {/* Advisor selector */}
                <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                  {TEAM_MEMBERS.map((member, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedAdvisor(i)}
                      className={`flex-1 rounded-xl border-2 py-3 px-4 text-sm font-semibold transition-all ${
                        selectedAdvisor === i
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {member.name}
                    </button>
                  ))}
                </div>

                {TEAM_MEMBERS[selectedAdvisor].calendar ? (
                  <a href={TEAM_MEMBERS[selectedAdvisor].calendar} target="_blank" rel="noopener noreferrer" className="mt-6">
                    <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-12 px-10 rounded-xl text-base">
                      <CalendarDays className="w-5 h-5 mr-2" />
                      Open Booking Calendar
                    </Button>
                  </a>
                ) : (
                  <p className="mt-6 text-sm text-slate-400 italic">Calendar coming soon for this advisor.</p>
                )}
                <p className="mt-4 text-xs text-slate-400">Powered by Google Calendar</p>
              </div>
            )}

            {/* Message form tab */}
            {activeTab === "message" && (
              <div className="p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Thank You!</h3>
                    <p className="mt-3 text-slate-500 max-w-sm">
                      We've received your inquiry and will be in touch within 24 hours to schedule your consultation.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Name *</Label>
                        <Input id="name" required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" required placeholder="email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-12 rounded-xl" />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" placeholder="(555) 123-4567" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="athlete_name">Athlete Name (if different)</Label>
                        <Input id="athlete_name" placeholder="Athlete's name" value={form.athlete_name} onChange={(e) => setForm({ ...form, athlete_name: e.target.value })} className="h-12 rounded-xl" />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="grad_year">Graduation Year</Label>
                        <Input id="grad_year" type="number" placeholder="2027" value={form.graduation_year} onChange={(e) => setForm({ ...form, graduation_year: e.target.value })} className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Interest</Label>
                        <Select value={form.inquiry_type} onValueChange={(value) => setForm({ ...form, inquiry_type: value })}>
                          <SelectTrigger className="h-12 rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="recruiting">Recruiting</SelectItem>
                            <SelectItem value="advising">College Advising</SelectItem>
                            <SelectItem value="both">Both</SelectItem>
                            <SelectItem value="general">General Inquiry</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea id="message" required placeholder="Tell us about the athlete, their goals, and how we can help..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="h-32 rounded-xl resize-none" />
                    </div>

                    <Button type="submit" disabled={loading} className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold h-12 px-8 rounded-xl w-full sm:w-auto">
                      {loading ? "Sending..." : "Send Inquiry"}
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                )}
              </div>
            )}
          </motion.div>

          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <h3 className="font-semibold text-slate-900 text-lg">Contact Info</h3>
              <div className="mt-6 space-y-5">
                <a href="mailto:info@securegk.com" className="flex items-start gap-3 text-sm text-slate-600 hover:text-emerald-600 transition-colors">
                  <Mail className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  info@securegk.com
                </a>
                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <MapPin className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  Based nationwide — we work with goalkeepers across the country
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-8">
              <h3 className="font-semibold text-white text-lg">What to Expect</h3>
              <div className="mt-5 space-y-4">
                {[
                  { step: "1", text: "We'll reach out within 24 hours" },
                  { step: "2", text: "Free 30-minute consultation call" },
                  { step: "3", text: "Start your personalized goalkeeper recruiting plan" }
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-emerald-400">{item.step}</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}