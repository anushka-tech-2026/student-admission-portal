import React, { useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  Clock,
  FileText,
  Award,
  CreditCard,
  Building,
  UserCheck,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Copy,
  Check,
} from 'lucide-react';
import { RegisteredStudent } from '../types';
import { PrintCertificateModal } from './PrintCertificateModal';
import { StudentIDCard } from './StudentIDCard';

interface StatusTrackerModalProps {
  students: RegisteredStudent[];
  onClose: () => void;
  onEditStudent?: (student: RegisteredStudent) => void;
}

export const StatusTrackerModal: React.FC<StatusTrackerModalProps> = ({
  students,
  onClose,
  onEditStudent,
}) => {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<RegisteredStudent | null>(
    students.length > 0 ? students[0] : null
  );
  const [copied, setCopied] = useState(false);
  const [showCert, setShowCert] = useState(false);
  const [showCard, setShowCard] = useState(false);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSearched(true);
    const clean = query.trim().toLowerCase();
    if (!clean) return;

    const found = students.find(
      (s) =>
        s.registrationNumber.toLowerCase().includes(clean) ||
        s.email.toLowerCase().includes(clean) ||
        s.fullName.toLowerCase().includes(clean)
    );

    setSelectedStudent(found || null);
  };

  const handleCopyReg = (reg: string) => {
    navigator.clipboard.writeText(reg);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 4 admission phases
  const phases = [
    {
      step: 1,
      title: 'Application Dossier Submitted',
      desc: 'Form inputs, degree selection, and legal identity logged in system.',
      status: 'completed',
    },
    {
      step: 2,
      title: 'Transcripts & Proofs Verified',
      desc: 'High school marksheet and identity cross-referenced by admissions board.',
      status: 'completed',
    },
    {
      step: 3,
      title: 'Tuition & Concession Cleared',
      desc: 'Academic tuition ledger confirmed with applied fellowship grant.',
      status: 'completed',
    },
    {
      step: 4,
      title: 'Official ID Badge & Enrollment Active',
      desc: 'Candidate credential active in campus registrar database.',
      status: selectedStudent?.status === 'Pending Review' ? 'current' : 'completed',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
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
              <ShieldCheck className="w-7 h-7 text-blue-300" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-200 block">
                Official Verification Desk
              </span>
              <h2 className="text-2xl font-black tracking-tight text-white">
                Application Status & Dossier Tracker
              </h2>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Lookup by Registration Number, Student Name, or Email:
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. REG-2026-8942 or student@university.edu"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-600/20 cursor-pointer flex items-center gap-1.5"
              >
                <span>Track</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Suggestions Chips */}
            {students.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-slate-400">Quick Test Candidates:</span>
                {students.slice(0, 3).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setQuery(s.registrationNumber);
                      setSelectedStudent(s);
                      setSearched(true);
                    }}
                    className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-mono transition-colors cursor-pointer"
                  >
                    {s.fullName} ({s.registrationNumber})
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Result Card */}
          {selectedStudent ? (
            <div className="space-y-6">
              {/* Candidate Banner */}
              <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  {selectedStudent.photoUrl ? (
                    <img
                      src={selectedStudent.photoUrl}
                      alt={selectedStudent.fullName}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-200 shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-bold flex items-center justify-center text-lg shadow-xs">
                      {selectedStudent.fullName.slice(0, 2).toUpperCase()}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        {selectedStudent.fullName}
                      </h3>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {selectedStudent.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                      <span className="font-bold text-blue-700 bg-blue-50 px-2 py-0.2 rounded border border-blue-100">
                        {selectedStudent.course}
                      </span>
                      <span>•</span>
                      <span className="font-mono">{selectedStudent.email}</span>
                    </div>
                  </div>
                </div>

                {/* Reg Number with Copy */}
                <div className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      Registration ID
                    </span>
                    <span className="font-mono font-bold text-sm text-slate-900">
                      {selectedStudent.registrationNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyReg(selectedStudent.registrationNumber)}
                    className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors cursor-pointer"
                    title="Copy Registration Number"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Progress Milestones */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Admission Lifecycle Milestones
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {phases.map((ph) => (
                    <div
                      key={ph.step}
                      className="p-3.5 rounded-xl border bg-white border-slate-200 flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div className="text-xs">
                        <div className="font-bold text-slate-900 flex items-center justify-between">
                          <span>
                            {ph.step}. {ph.title}
                          </span>
                          <span className="text-[10px] text-emerald-600 font-bold">Verified</span>
                        </div>
                        <p className="text-slate-500 text-[11px] mt-0.5 leading-snug">
                          {ph.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Campus Allocation Information */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900 mb-1">
                    <UserCheck className="w-4 h-4 text-blue-600" />
                    <span>Faculty Advisor</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800">
                    {selectedStudent.advisorName || 'Prof. Arthur Pendelton'}
                  </p>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    Dept. of {selectedStudent.course}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
                    <Building className="w-4 h-4 text-slate-600" />
                    <span>Campus Housing</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800">
                    {selectedStudent.hostelRequired
                      ? selectedStudent.dormRoom || 'North Quad Dorm, Suite 304'
                      : 'Day Scholar (Off-Campus)'}
                  </p>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    {selectedStudent.hostelRequired ? 'Key collection: Oct 10' : 'Campus pass approved'}
                  </span>
                </div>

                <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1">
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    <span>Tuition Status</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800">
                    {selectedStudent.estimatedFee
                      ? `$${selectedStudent.estimatedFee.toLocaleString()} / Sem`
                      : '$4,200 / Sem'}
                  </p>
                  <span className="text-[10px] text-emerald-700 block mt-0.5 font-medium">
                    {selectedStudent.scholarshipTier && selectedStudent.scholarshipTier !== 'none'
                      ? 'Merit Concession Applied'
                      : 'Standard Clearance'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCert(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-blue-600" />
                    <span>View Admission Letter</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCard(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-slate-600" />
                    <span>View ID Card</span>
                  </button>
                </div>

                {onEditStudent && (
                  <button
                    type="button"
                    onClick={() => {
                      onEditStudent(selectedStudent);
                      onClose();
                    }}
                    className="text-xs font-semibold text-slate-600 hover:text-blue-600 hover:underline cursor-pointer"
                  >
                    Edit Candidate Data
                  </button>
                )}
              </div>
            </div>
          ) : (
            searched && (
              <div className="text-center py-8 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-2">
                <p className="text-sm font-bold text-slate-700">No matching student dossier found</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Please verify the Registration Number (e.g. REG-2026-8942) or registered email address.
                </p>
              </div>
            )
          )}
        </div>
      </div>

      {/* Sub-modals */}
      {showCert && selectedStudent && (
        <PrintCertificateModal
          student={selectedStudent}
          onClose={() => setShowCert(false)}
        />
      )}

      {showCard && selectedStudent && (
        <div className="fixed inset-0 z-60 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm">Verified Digital Student Badge</h3>
              <button
                onClick={() => setShowCard(false)}
                className="p-1 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <StudentIDCard
              formData={selectedStudent}
              registrationNumber={selectedStudent.registrationNumber}
              isRegistered={true}
            />
          </div>
        </div>
      )}
    </div>
  );
};
