import React, { useState } from 'react';
import {
  X,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { ADMISSION_FAQS } from '../data/coursesAndSkills';

interface AdmissionsFAQModalProps {
  onClose: () => void;
}

export const AdmissionsFAQModal: React.FC<AdmissionsFAQModalProps> = ({
  onClose,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
              <HelpCircle className="w-7 h-7 text-blue-200" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-200 block">
                Admissions Help & Inquiries
              </span>
              <h2 className="text-2xl font-black tracking-tight text-white">
                Frequently Asked Questions
              </h2>
            </div>
          </div>
        </div>

        {/* FAQ List */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="space-y-2.5">
            {ADMISSION_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 overflow-hidden transition-all bg-slate-50/50"
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-slate-100/70 transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-blue-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Registrar Support Helpline */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 text-xs space-y-3">
            <div className="flex items-center gap-2 text-blue-900 font-bold">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Admissions & Registrar Support Desk</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-mono">+1 (800) 555-ADMIT</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-mono">admissions@university.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                <span>Mon–Fri: 8:30 AM – 5:00 PM PT</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>Registrar Hall, Building 4-B</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
