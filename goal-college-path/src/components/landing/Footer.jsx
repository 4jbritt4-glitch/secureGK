import React from "react";
import { Mail, Instagram, Twitter, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-black text-white tracking-tight">SECURE</span>
              <span className="text-2xl font-black text-green-400 tracking-tight">GK</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Secure Goalkeeping Advising & Recruiting (Secure GK) — the goalkeeper-only recruiting 
              and advising service. College. NIL. Professional.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="https://instagram.com/securegkar" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-green-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://twitter.com/securegkar" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-green-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-green-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-5">Navigate</h4>
            <div className="flex flex-col gap-3">
              {[
                { name: "Home", page: "Home" },
                { name: "Services", page: "Services" },
                { name: "Contact Us", page: "Contact" },
              ].map((link) => (
                <Link key={link.page} to={createPageUrl(link.page)} className="text-sm text-slate-400 hover:text-green-400 transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-5">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:info@securegk.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-green-400 transition-colors">
                <Mail className="w-4 h-4" />
                info@securegk.com
              </a>
              <p className="text-xs text-slate-500 mt-2">www.securegk.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">© {new Date().getFullYear()} Secure Goalkeeping Advising & Recruiting. All rights reserved.</p>
          <p className="text-xs text-slate-700">SGAR does not guarantee scholarships, division placement, or offers.</p>
        </div>
      </div>
    </footer>
  );
}