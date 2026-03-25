import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, GraduationCap, MapPin, Ruler, Weight, BookOpen, Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const divisionColors = {
  D1: "bg-purple-100 text-purple-800",
  D2: "bg-blue-100 text-blue-800",
  D3: "bg-green-100 text-green-800",
  NAIA: "bg-amber-100 text-amber-800",
  JUCO: "bg-orange-100 text-orange-800",
  undecided: "bg-slate-100 text-slate-700",
};

export default function AthleteProfileModal({ athlete, onClose }) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header photo */}
          <div className="relative h-52 bg-slate-900">
            {athlete.profile_image_url ? (
              <img src={athlete.profile_image_url} alt="" className="w-full h-full object-cover opacity-60" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl font-black text-green-400/30">
                  {athlete.first_name?.[0]}{athlete.last_name?.[0]}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />

            {/* Name overlay */}
            <div className="absolute bottom-5 left-6 right-14">
              <h2 className="text-2xl font-black text-white">{athlete.first_name} {athlete.last_name}</h2>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                {athlete.target_division && (
                  <Badge className={`${divisionColors[athlete.target_division]} border-0 text-xs font-bold`}>
                    {athlete.target_division} Target
                  </Badge>
                )}
                {athlete.graduation_year && (
                  <Badge className="bg-green-500/20 text-green-300 border-0 text-xs">Class of {athlete.graduation_year}</Badge>
                )}
              </div>
            </div>

            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800/80 flex items-center justify-center text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Height", value: athlete.height || "—", icon: Ruler },
                { label: "Weight", value: athlete.weight || "—", icon: Weight },
                { label: "GPA", value: athlete.gpa || "—", icon: BookOpen },
                { label: "Location", value: [athlete.city, athlete.state].filter(Boolean).join(", ") || "—", icon: MapPin },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-slate-50 rounded-xl p-3 text-center">
                  <Icon className="w-4 h-4 text-green-500 mx-auto mb-1" />
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{value}</p>
                </div>
              ))}
            </div>

            {/* Club / School */}
            {(athlete.club_team || athlete.high_school) && (
              <div className="grid sm:grid-cols-2 gap-3">
                {athlete.club_team && (
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-500 mb-1">Club Team</p>
                    <p className="font-bold text-slate-900">{athlete.club_team}</p>
                  </div>
                )}
                {athlete.high_school && (
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-500 mb-1">High School</p>
                    <p className="font-bold text-slate-900">{athlete.high_school}</p>
                  </div>
                )}
              </div>
            )}

            {/* Highlight Video */}
            {athlete.highlight_video_url && (
              <div>
                <h3 className="font-black text-slate-900 mb-3">Highlight Video</h3>
                <a
                  href={athlete.highlight_video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-green-500 hover:bg-green-400 text-slate-950 font-bold rounded-xl w-full h-12">
                    <Play className="w-4 h-4 mr-2 fill-slate-950" />
                    Watch Highlight Reel
                  </Button>
                </a>
              </div>
            )}

            {/* Contact */}
            <div className="bg-slate-900 rounded-xl p-5">
              <h3 className="font-black text-white mb-3 text-sm">Contact This Athlete</h3>
              <div className="space-y-2">
                {athlete.email && (
                  <a href={`mailto:${athlete.email}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-green-400 transition-colors">
                    <Mail className="w-4 h-4" /> {athlete.email}
                  </a>
                )}
                {athlete.phone && (
                  <a href={`tel:${athlete.phone}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-green-400 transition-colors">
                    <Phone className="w-4 h-4" /> {athlete.phone}
                  </a>
                )}
                {athlete.parent_name && (
                  <p className="text-xs text-slate-500 pt-1">Parent/Guardian: {athlete.parent_name} {athlete.parent_email && `· ${athlete.parent_email}`}</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}