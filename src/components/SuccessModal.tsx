import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle,
  Download,
  Printer,
  FileCheck,
  Calendar,
  Sparkles,
  ArrowRight,
  X,
  User,
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Award,
  FileText,
} from 'lucide-react';
import { RegisteredStudent } from '../types';
import { StudentIDCard } from './StudentIDCard';
import { PrintCertificateModal } from './PrintCertificateModal';
import { FeeInvoiceModal } from './FeeInvoiceModal';

interface SuccessModalProps {
  student: RegisteredStudent;
  onClose: () => void;
  onNewRegistration: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  student,
  onClose,
  onNewRegistration,
}) => {
  const [showCertificate, setShowCertificate] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);

  useEffect(() => {
    // Launch fireworks confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });
      }, 250);
    } catch {
      // ignore
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(student, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `Student_Registration_${student.registrationNumber}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full border border-slate-200 overflow-hidden relative">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-md">
              <CheckCircle className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
                Official Enrollment Confirmed
              </span>
              <h2 className="text-2xl font-black tracking-tight text-white">
                Registration Successful!
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Official Registration Number Badge */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block">
                Assigned Registration Number
              </span>
              <span className="text-xl sm:text-2xl font-mono font-black text-slate-900 tracking-wider">
                {student.registrationNumber}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-100 border border-emerald-300 px-3 py-1.5 rounded-full">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Status: Enrolled & Verified</span>
            </div>
          </div>

          {/* Student Overview Grid + Digital Badge */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Summary Details */}
            <div className="lg:col-span-6 space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200 text-sm">
              <h4 className="font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-2">
                <FileCheck className="w-4 h-4 text-blue-600" />
                <span>Student Enrollment Record</span>
              </h4>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Student Name:</span>
                  <span className="font-bold text-slate-900">{student.fullName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Enrolled Course:</span>
                  <div className="text-right">
                    <span className="font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                      {student.course}
                    </span>
                    {student.specializationTrack && (
                      <span className="block text-[10px] text-slate-600 mt-0.5">
                        Track: {student.specializationTrack}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-100 bg-emerald-50/60 px-2 rounded-lg">
                  <span className="text-emerald-900 font-semibold">Semester Tuition:</span>
                  <span className="font-bold text-emerald-800 font-mono text-xs">
                    {student.currency || 'USD'} {(student.estimatedFee || 4500).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Email Address:</span>
                  <span className="font-mono text-slate-800">{student.email}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Contact Number:</span>
                  <span className="font-mono text-slate-800">{student.phone}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Date of Birth / Gender:</span>
                  <span className="font-medium text-slate-800">
                    {student.dateOfBirth} ({student.gender || 'Not specified'})
                  </span>
                </div>
                {student.bloodGroup && (
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Blood Group:</span>
                    <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                      {student.bloodGroup}
                    </span>
                  </div>
                )}
                <div className="py-1">
                  <span className="text-slate-500 block mb-1">Registered Address:</span>
                  <span className="text-slate-700 block bg-white p-2 rounded border border-slate-200 leading-snug">
                    {student.address}
                  </span>
                </div>
                {student.skills && student.skills.length > 0 && (
                  <div className="pt-1">
                    <span className="text-slate-500 block mb-1.5">Acquired Skillsets:</span>
                    <div className="flex flex-wrap gap-1">
                      {student.skills.map((s) => (
                        <span
                          key={s}
                          className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded text-[11px] font-semibold"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Generated ID Card Preview */}
            <div className="lg:col-span-6 flex justify-center">
              <StudentIDCard
                formData={student}
                registrationNumber={student.registrationNumber}
                isRegistered={true}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCertificate(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-blue-800 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer border border-blue-200"
              >
                <Award className="w-4 h-4 text-blue-600" />
                <span>Admission Certificate</span>
              </button>

              <button
                type="button"
                onClick={() => setShowInvoice(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer border border-emerald-200"
              >
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>Fee Invoice</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-bold text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer border border-slate-300"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>Print Slip</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadJSON}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-bold text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer border border-slate-300"
              >
                <Download className="w-4 h-4 text-slate-600" />
                <span>JSON</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onNewRegistration}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-all shadow-md shadow-blue-600/30 cursor-pointer"
            >
              <span>Register Another Student</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {showCertificate && (
        <PrintCertificateModal
          student={student}
          onClose={() => setShowCertificate(false)}
        />
      )}

      {showInvoice && (
        <FeeInvoiceModal
          formData={student}
          onClose={() => setShowInvoice(false)}
        />
      )}
    </div>
  );
};
