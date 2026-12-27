import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import {
  GraduationCap,
  Sparkles,
  QrCode,
  RotateCw,
  Phone,
  Mail,
  Calendar,
  User,
  MapPin,
  Award,
  CheckCircle2,
  Download,
  Palette,
  Shield,
  Heart,
  Camera,
  Printer,
} from 'lucide-react';
import { StudentFormData, IDCardTheme } from '../types';
import { ID_CARD_THEMES, SCHOLARSHIP_TIERS } from '../data/coursesAndSkills';

interface StudentIDCardProps {
  formData: StudentFormData;
  registrationNumber?: string;
  isRegistered?: boolean;
  onThemeChange?: (theme: IDCardTheme) => void;
  onUploadPhotoClick?: () => void;
}

export const StudentIDCard: React.FC<StudentIDCardProps> = ({
  formData,
  registrationNumber = 'REG-2026-XXXX',
  isRegistered = false,
  onThemeChange,
  onUploadPhotoClick,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const currentThemeId = formData.idCardTheme || 'navy';
  const currentTheme =
    ID_CARD_THEMES.find((t) => t.id === currentThemeId) || ID_CARD_THEMES[0];

  // Derive initials
  const initials = formData.fullName
    ? formData.fullName
        .trim()
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0].toUpperCase())
        .join('')
    : 'ST';

  // Calculate age if DOB exists
  const getAge = (dob: string) => {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age > 0 && age < 120 ? age : null;
  };

  const calculatedAge = getAge(formData.dateOfBirth);

  const handleDownloadCardImage = async () => {
    if (!cardRef.current) return;
    try {
      setIsDownloading(true);
      // capture front or back
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });

      const image = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = image;
      downloadLink.download = `Student_ID_${formData.fullName.replace(/\s+/g, '_') || 'Badge'}_${isFlipped ? 'Back' : 'Front'}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
    } catch (err) {
      console.error('Error generating card image:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrintCard = () => {
    window.print();
  };

  const currentScholarship = SCHOLARSHIP_TIERS.find(
    (s) => s.id === formData.scholarshipTier
  );

  return (
    <div className="flex flex-col items-center w-full">
      {/* Live Badge Preview Header Controls */}
      <div className="w-full flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Digital Student ID
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Theme Palette Toggle */}
          <button
            type="button"
            onClick={() => setShowThemeSelector(!showThemeSelector)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md transition-colors cursor-pointer border border-slate-200"
            title="Choose ID card theme color"
          >
            <Palette className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Theme</span>
          </button>

          {/* Flip Card */}
          <button
            type="button"
            onClick={() => setIsFlipped(!isFlipped)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md transition-colors cursor-pointer border border-blue-200"
            title="Flip ID card to view reverse side"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{isFlipped ? 'Front' : 'Back'}</span>
          </button>

          {/* Download PNG */}
          <button
            type="button"
            onClick={handleDownloadCardImage}
            disabled={isDownloading}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md transition-colors cursor-pointer border border-slate-200 disabled:opacity-50"
            title="Download ID Card as PNG Image"
          >
            <Download className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">{isDownloading ? 'Saving...' : 'PNG'}</span>
          </button>

          {/* Print Card */}
          <button
            type="button"
            onClick={handlePrintCard}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md transition-colors cursor-pointer border border-slate-200"
            title="Print ID Card"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>

      {/* Theme selection bar when opened */}
      {showThemeSelector && (
        <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 mb-3 animate-in fade-in slide-in-from-top-1 duration-150">
          <span className="text-[11px] font-bold text-slate-600 block mb-1.5 uppercase tracking-wider">
            Select ID Card Colorway
          </span>
          <div className="grid grid-cols-5 gap-1.5">
            {ID_CARD_THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => {
                  if (onThemeChange) onThemeChange(theme.id);
                  setShowThemeSelector(false);
                }}
                className={`flex flex-col items-center p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                  currentThemeId === theme.id
                    ? 'border-blue-500 bg-white shadow-xs font-bold text-blue-800 ring-2 ring-blue-400/20'
                    : 'border-slate-200 bg-white/60 hover:bg-white text-slate-600'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-md bg-gradient-to-br ${theme.gradient} mb-1 border border-white/20 shadow-xs`}
                />
                <span className="text-[10px] truncate max-w-full leading-tight">
                  {theme.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Card Container with 3D Flip perspective */}
      <div className="w-full max-w-sm relative min-h-[390px] perspective-1000">
        <div
          ref={cardRef}
          className={`w-full h-full rounded-2xl transition-transform duration-500 transform-style-3d shadow-2xl relative ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* ================= FRONT OF CARD ================= */}
          <div
            className={`w-full bg-gradient-to-br ${currentTheme.gradient} text-white rounded-2xl p-5 border ${currentTheme.accentBorder} shadow-2xl relative overflow-hidden flex flex-col justify-between ${
              isFlipped ? 'hidden' : 'block'
            }`}
          >
            {/* Hologram sheen & soft ambient light */}
            <div
              className={`absolute top-0 right-0 w-48 h-48 ${currentTheme.glowColor} rounded-full blur-2xl pointer-events-none`}
            />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-xl pointer-events-none" />

            {/* Institution Brand */}
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-lg ${currentTheme.badgeBg} flex items-center justify-center text-white shadow-md border border-white/20`}
                  >
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div
                      className={`text-[10px] uppercase font-bold tracking-widest ${currentTheme.badgeText}`}
                    >
                      Institute of Technology
                    </div>
                    <div className="text-xs font-bold tracking-tight text-white">
                      STUDENT IDENTIFICATION
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block text-[9px] font-mono font-bold bg-white/10 text-white border border-white/20 px-2 py-0.5 rounded">
                    2026-27
                  </span>
                </div>
              </div>

              {/* Student Main Info Block */}
              <div className="flex items-start gap-3.5 mt-4">
                {/* Photo or Initials Avatar */}
                <div className="relative shrink-0 group">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-tr from-white/30 via-white/10 to-transparent p-0.5 shadow-lg">
                    {formData.photoUrl ? (
                      <img
                        src={formData.photoUrl}
                        alt={formData.fullName || 'Student'}
                        className="w-full h-full rounded-[10px] object-cover border border-white/20"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-900/90 rounded-[10px] flex items-center justify-center font-bold text-xl text-white tracking-wider border border-white/10">
                        {initials}
                      </div>
                    )}
                  </div>

                  {onUploadPhotoClick && (
                    <button
                      type="button"
                      onClick={onUploadPhotoClick}
                      className="absolute inset-0 bg-black/60 rounded-xl flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-[10px] font-semibold"
                      title="Change student photo"
                    >
                      <Camera className="w-4 h-4 mb-0.5" />
                      <span>Photo</span>
                    </button>
                  )}

                  {isRegistered && (
                    <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full ring-2 ring-slate-900 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                {/* Name & Academic details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-white truncate tracking-tight">
                    {formData.fullName || 'Student Name'}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-bold ${currentTheme.badgeBg} text-white tracking-wide shadow-xs border border-white/20`}
                    >
                      {formData.course || 'Select Course'}
                    </span>
                    {formData.gender && (
                      <span className="text-[10px] font-medium text-slate-300 bg-white/10 px-1.5 py-0.5 rounded">
                        {formData.gender}
                      </span>
                    )}
                    {currentScholarship && currentScholarship.id !== 'none' && (
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-950/70 border border-amber-500/40 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                        <span>{currentScholarship.label.split(' ')[0]}</span>
                      </span>
                    )}
                  </div>
                  <div
                    className={`mt-1.5 font-mono text-[11px] ${currentTheme.badgeText} tracking-wider font-semibold`}
                  >
                    {registrationNumber}
                  </div>
                </div>
              </div>

              {/* Metadata rows */}
              <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Mail className="w-3 h-3 text-slate-300" />
                    Email
                  </span>
                  <span className="font-mono text-white max-w-[180px] truncate text-right">
                    {formData.email || 'student@domain.edu'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-slate-300" />
                    Phone
                  </span>
                  <span className="font-mono text-white text-right">
                    {formData.phone || '+1 (---) --- ----'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-slate-300" />
                    DOB / Age
                  </span>
                  <span className="text-white text-right">
                    {formData.dateOfBirth || 'YYYY-MM-DD'}{' '}
                    {calculatedAge !== null ? `(${calculatedAge} yrs)` : ''}
                  </span>
                </div>

                {formData.bloodGroup && (
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Heart className="w-3 h-3 text-rose-400" />
                      Blood Group
                    </span>
                    <span className="font-bold text-rose-300 text-right">
                      {formData.bloodGroup}
                    </span>
                  </div>
                )}
              </div>

              {/* Skills Tags on Card */}
              {formData.skills && formData.skills.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-white/10">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Competencies & Skills
                  </div>
                  <div className="flex flex-wrap gap-1 max-h-12 overflow-hidden">
                    {formData.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] bg-white/10 border border-white/15 text-slate-100 px-1.5 py-0.5 rounded font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Barcode simulation */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex gap-[2px] items-center h-5">
                  {[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4].map(
                    (w, idx) => (
                      <div
                        key={idx}
                        className="bg-white/80 h-full rounded-[1px]"
                        style={{ width: `${(w % 3) + 1.5}px` }}
                      />
                    )
                  )}
                </div>
                <div className="text-[8px] font-mono text-slate-400 tracking-widest">
                  VALID CAMPUS PASS
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="p-1 bg-white rounded">
                  <QrCode className="w-7 h-7 text-slate-900" />
                </div>
              </div>
            </div>
          </div>

          {/* ================= BACK OF CARD ================= */}
          <div
            className={`w-full bg-gradient-to-br ${currentTheme.gradient} text-white rounded-2xl p-5 border ${currentTheme.accentBorder} shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[390px] ${
              isFlipped ? 'block' : 'hidden'
            }`}
          >
            {/* Magnetic Stripe */}
            <div>
              <div className="-mx-5 -mt-2 bg-black/80 h-10 border-y border-white/10 flex items-center px-4">
                <div className="w-full h-2 bg-white/10 rounded-sm"></div>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Residential Address
                  </span>
                  <p className="text-xs text-slate-200 mt-1 bg-black/30 p-2.5 rounded-lg border border-white/5 leading-relaxed break-words">
                    {formData.address || 'No address provided yet.'}
                  </p>
                </div>

                {formData.guardianName && (
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Emergency / Guardian Contact
                    </span>
                    <p className="text-xs text-slate-200 font-semibold mt-0.5">
                      {formData.guardianName}
                      {formData.guardianRelation && (
                        <span className="text-[10px] text-blue-300 ml-1 bg-blue-950/60 px-1.5 py-0.2 rounded border border-blue-800">
                          {formData.guardianRelation}
                        </span>
                      )}
                      {formData.guardianPhone && (
                        <span className="font-mono text-slate-400 ml-1.5 font-normal">
                          ({formData.guardianPhone})
                        </span>
                      )}
                    </p>
                  </div>
                )}

                {formData.bloodGroup && (
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Blood Group
                      </span>
                      <span className="inline-block mt-1 text-xs font-bold bg-rose-900/60 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded">
                        {formData.bloodGroup}
                      </span>
                    </div>

                    {formData.medicalNotes && (
                      <div className="flex-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                          Medical Note
                        </span>
                        <span className="inline-block mt-1 text-[11px] text-amber-200 bg-amber-950/50 border border-amber-500/30 px-2 py-0.5 rounded truncate max-w-[160px]">
                          {formData.medicalNotes}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Campus Clearances: Housing, Transit, Lab */}
                <div className="pt-2 border-t border-white/10 flex flex-wrap gap-1.5 text-[10px]">
                  {formData.specializationTrack && (
                    <span className="bg-blue-900/70 border border-blue-500/40 text-blue-200 px-2 py-0.5 rounded">
                      Track: {formData.specializationTrack}
                    </span>
                  )}
                  {formData.dormTier && formData.dormTier !== 'none' && (
                    <span className="bg-amber-900/70 border border-amber-500/40 text-amber-200 px-2 py-0.5 rounded">
                      Dormitory Cleared
                    </span>
                  )}
                  {formData.transportRequired && (
                    <span className="bg-emerald-900/70 border border-emerald-500/40 text-emerald-200 px-2 py-0.5 rounded">
                      Transit Pass
                    </span>
                  )}
                  {formData.labAccessRequired && (
                    <span className="bg-indigo-900/70 border border-indigo-500/40 text-indigo-200 px-2 py-0.5 rounded">
                      24/7 AI Lab Access
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Terms / Disclaimer */}
            <div className="pt-4 border-t border-white/10 text-[10px] text-slate-400 leading-relaxed">
              <p>
                This card is non-transferable and property of the University. If found, please
                return to the Office of Academic Registrar.
              </p>
              <div className="flex justify-between items-center mt-2 text-[9px] text-blue-300 font-mono">
                <span>HELPLINE: +1-800-555-UNIV</span>
                <span>STATUS: VERIFIED</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 text-center text-xs text-slate-500">
        Live card syncs instantaneously as you fill out the application
      </div>
    </div>
  );
};
