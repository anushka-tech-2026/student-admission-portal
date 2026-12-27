import React, { useRef } from 'react';
import { X, Printer, GraduationCap, CheckCircle2, Shield, Download, Calendar, Mail, Phone, MapPin } from 'lucide-react';
import { RegisteredStudent } from '../types';

interface PrintCertificateModalProps {
  student: RegisteredStudent;
  onClose: () => void;
}

export const PrintCertificateModal: React.FC<PrintCertificateModalProps> = ({
  student,
  onClose,
}) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="bg-slate-900 p-4 text-white flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-sm text-white">Official Certificate of Admission</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Canvas */}
        <div ref={printRef} className="p-8 bg-white text-slate-800 space-y-6">
          {/* Institution Header */}
          <div className="text-center border-b-2 border-slate-900 pb-5">
            <div className="flex justify-center mb-2">
              <div className="w-12 h-12 rounded-2xl bg-blue-900 text-white flex items-center justify-center shadow-md">
                <GraduationCap className="w-7 h-7" />
              </div>
            </div>
            <h1 className="text-xl font-extrabold uppercase tracking-wide text-slate-900 font-serif">
              Metropolitan Institute of Technology
            </h1>
            <p className="text-xs uppercase font-medium tracking-widest text-slate-500 mt-0.5">
              Office of Admissions & Academic Records • Accredited Class-A Institution
            </p>
            <p className="text-[11px] text-slate-400">
              Campus Boulevard, Silicon Valley, CA 94025 | portal.institute.edu
            </p>
          </div>

          {/* Certificate Title */}
          <div className="text-center space-y-1">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-widest">
              Provisional Admission Confirmation
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              Certificate of Academic Enrollment (2026-27)
            </h2>
            <div className="text-xs font-mono text-slate-500">
              Registration No: <span className="font-bold text-slate-900">{student.registrationNumber}</span>
            </div>
          </div>

          {/* Formal Body Text */}
          <div className="text-xs leading-relaxed text-slate-700 space-y-3 bg-slate-50/50 p-4 rounded-xl border border-slate-200">
            <p>
              This is to officially certify that <strong className="text-slate-950 font-bold">{student.fullName}</strong>, 
              bearing registration number <strong className="text-slate-950 font-mono">{student.registrationNumber}</strong>, 
              has successfully completed all required provisional admission formalities for the{' '}
              <strong className="text-blue-900 font-bold">{student.course}</strong> program for the academic year 2026–2027.
            </p>
          </div>

          {/* Student Dossier Table */}
          <div className="grid grid-cols-2 gap-4 text-xs border border-slate-200 rounded-xl p-4 bg-white">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                Full Legal Name
              </span>
              <span className="font-bold text-slate-900">{student.fullName}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                Course Enrolled
              </span>
              <span className="font-bold text-blue-700">{student.course}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                Email Address
              </span>
              <span className="font-mono text-slate-800">{student.email}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                Contact Number
              </span>
              <span className="font-mono text-slate-800">{student.phone}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                Date of Birth / Gender
              </span>
              <span className="text-slate-800">
                {student.dateOfBirth} ({student.gender || 'Not specified'})
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                Blood Group / Emergency
              </span>
              <span className="text-slate-800">{student.bloodGroup || 'O+'}</span>
            </div>

            <div className="col-span-2">
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                Registered Residential Address
              </span>
              <span className="text-slate-800">{student.address}</span>
            </div>

            {student.skills && student.skills.length > 0 && (
              <div className="col-span-2">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                  Verified Skills Profile
                </span>
                <span className="text-slate-800">{student.skills.join(', ')}</span>
              </div>
            )}
          </div>

          {/* Verification Stamps & Signatures */}
          <div className="pt-6 border-t border-slate-200 flex items-end justify-between">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-blue-700/50 flex items-center justify-center p-1 mx-auto mb-1">
                <div className="w-full h-full rounded-full bg-blue-50 flex flex-col items-center justify-center text-blue-900">
                  <Shield className="w-5 h-5 text-blue-700" />
                  <span className="text-[7px] font-bold uppercase tracking-tight mt-0.5">SEAL VERIFIED</span>
                </div>
              </div>
              <div className="text-[10px] font-mono text-slate-500">DIGITAL SEAL #MIT-2026</div>
            </div>

            <div className="text-center space-y-1">
              <div className="font-serif italic text-base text-slate-800 font-semibold border-b border-slate-400 pb-1 px-4">
                Dr. Eleanor Vance
              </div>
              <div className="text-[11px] font-bold text-slate-900">Dean of Academic Registrations</div>
              <div className="text-[10px] text-slate-500">
                Issued on {student.registrationDate || new Date().toISOString().split('T')[0]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
