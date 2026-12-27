import React from 'react';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  FileCheck,
  Award,
  BookOpen,
  Bell,
  Printer,
} from 'lucide-react';
import { ACADEMIC_CALENDAR_EVENTS } from '../data/coursesAndSkills';

interface AcademicCalendarModalProps {
  onClose: () => void;
}

export const AcademicCalendarModal: React.FC<AcademicCalendarModalProps> = ({
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
              <Calendar className="w-7 h-7 text-blue-200" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-200 block">
                Official Academic Timetable
              </span>
              <h2 className="text-2xl font-black tracking-tight text-white">
                Key Dates & Admission Calendar (2026–27)
              </h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            All registered candidates are advised to keep note of mandatory verification dates, hostel move-in schedules, and campus orientation milestones.
          </p>

          <div className="space-y-3 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200">
            {ACADEMIC_CALENDAR_EVENTS.map((event, idx) => (
              <div key={idx} className="relative flex items-start gap-4 pl-1">
                {/* Node Dot */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10 ${
                    event.status === 'In Progress'
                      ? 'bg-blue-600 text-white ring-4 ring-blue-100 shadow-xs'
                      : event.status === 'Upcoming'
                      ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                      : 'bg-slate-300 text-slate-700'
                  }`}
                >
                  {idx + 1}
                </div>

                {/* Event Card */}
                <div className="flex-1 bg-slate-50 hover:bg-blue-50/40 p-3.5 rounded-2xl border border-slate-200 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <span className="text-xs font-mono font-bold text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded">
                      {event.date}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        event.status === 'In Progress'
                          ? 'bg-blue-600 text-white animate-pulse'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mt-1">{event.title}</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <span className="text-[11px] text-slate-500">
              Times in Pacific Time (PT). Subject to Registrar notification.
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer border border-slate-300"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Schedule</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
