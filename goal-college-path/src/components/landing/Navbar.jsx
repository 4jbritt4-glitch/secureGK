import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", page: "Home" },
  { name: "About", page: "About" },
  { name: "Services", page: "Services" },
  { name: "GK Portal", page: "CoachPortal" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link to={createPageUrl("Home")} className="flex items-center gap-3">
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69950f0a441b90fab219ab7d/57aa15d17_Logo.png"
            alt="SGAR Logo"
            className="h-12 w-auto"
            style={{ filter: "invert(1) brightness(2)", mixBlendMode: "screen" }}
          />
          <div className="leading-tight">
            <span className="text-lg font-black text-white tracking-tight block">SECURE</span>
            <span className="text-lg font-black text-green-400 tracking-tight block -mt-1">GK</span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.page}
              to={createPageUrl(link.page)}
              className="text-sm text-slate-300 hover:text-white transition-colors font-medium"
            >
              {link.name}
            </Link>
          ))}
          <Link to={createPageUrl("Contact")}>
            <Button size="sm" className="bg-green-500 hover:bg-green-400 text-slate-950 font-bold rounded-lg px-6">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.page}
              to={createPageUrl(link.page)}
              className="block text-slate-300 hover:text-white font-medium py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link to={createPageUrl("Contact")} onClick={() => setMobileOpen(false)}>
            <Button className="w-full bg-green-500 hover:bg-green-400 text-slate-950 font-bold rounded-lg mt-2">
              Get Started
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}