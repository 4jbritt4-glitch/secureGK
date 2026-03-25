import React, { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, ShieldCheck } from "lucide-react";
import Navbar from "@/components/landing/Navbar";

const COACH_PASSWORD = "SGAR2026";

export default function CoachPortal() {
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState("");

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passwordInput === COACH_PASSWORD) {
      window.open("https://securegk.softr.app", "_blank");
    } else {
      setError("Incorrect password. Please contact Secure GK for access.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-10 w-full max-w-md text-center"
        >
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Coach Portal</h2>
          <p className="text-slate-400 text-sm mb-8">
            This area is restricted to college coaches. Enter your access password to browse goalkeeper profiles.
          </p>
          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                type="password"
                placeholder="Enter access password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="pl-9 h-12 rounded-xl bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-green-500"
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <Button type="submit" className="w-full bg-green-500 hover:bg-green-400 text-slate-950 font-bold h-12 rounded-xl">
              Access Portal
            </Button>
          </form>
          <p className="mt-6 text-xs text-slate-600">
            Need access? Contact us at <a href="mailto:coaches@securegk.com" className="text-green-500 hover:underline">coaches@securegk.com</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}