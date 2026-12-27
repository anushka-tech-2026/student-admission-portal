import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  Calendar,
  Layers,
  Code2,
  MapPin,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Plus,
  X,
  BookOpen,
  Send,
  Camera,
  Heart,
  Palette,
  FileCheck,
  Award,
  ListOrdered,
  LayoutGrid,
  FileText,
} from 'lucide-react';
import {
  StudentFormData,
  ValidationErrors,
  RegisteredStudent,
  IDCardTheme,
  UploadedDoc,
  PortalBackgroundTheme,
} from './types';
import {
  COURSES,
  PRESET_SKILLS,
  BLOOD_GROUPS,
  SAMPLE_STUDENTS,
  ID_CARD_THEMES,
  PORTAL_BACKGROUND_THEMES,
  CURRENCY_RATES,
  PAYMENT_PLANS,
  DORM_TIERS,
} from './data/coursesAndSkills';
import { Header } from './components/Header';
import { StudentIDCard } from './components/StudentIDCard';
import { PasswordStrengthIndicator } from './components/PasswordStrengthIndicator';
import { SuccessModal } from './components/SuccessModal';
import { RegisteredStudentsModal } from './components/RegisteredStudentsModal';
import { PhotoUploadModal } from './components/PhotoUploadModal';
import { DocumentUploadSection } from './components/DocumentUploadSection';
import { PrintCertificateModal } from './components/PrintCertificateModal';
import { TuitionCalculator } from './components/TuitionCalculator';
import { FeeInvoiceModal } from './components/FeeInvoiceModal';
import { StatusTrackerModal } from './components/StatusTrackerModal';
import { AcademicCalendarModal } from './components/AcademicCalendarModal';
import { AdmissionsFAQModal } from './components/AdmissionsFAQModal';

const INITIAL_FORM_DATA: StudentFormData = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  dateOfBirth: '',
  gender: '',
  skills: ['HTML', 'CSS'],
  course: 'B.Tech',
  specializationTrack: 'AI & Data Intelligence',
  address: '',
  guardianName: '',
  guardianPhone: '',
  guardianRelation: 'Guardian',
  bloodGroup: 'O+',
  medicalNotes: '',
  photoUrl: '',
  idCardTheme: 'navy',
  documents: [],
  scholarshipTier: 'none',
  currency: 'USD',
  paymentPlan: 'full',
  dormTier: 'none',
  mealPlan: 'none',
  hostelRequired: false,
  transportRequired: false,
  labAccessRequired: false,
  healthInsurance: false,
  libraryAccessPass: false,
  alumniLegacyWaiver: false,
  estimatedFee: 4500,
};

export default function App() {
  const [formData, setFormData] = useState<StudentFormData>(INITIAL_FORM_DATA);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Mode: 'all' (Single Page) vs 'wizard' (Step-by-Step)
  const [formMode, setFormMode] = useState<'all' | 'wizard'>('all');
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Draft Auto-Save State
  const [draftSavedAt, setDraftSavedAt] = useState<string | null>(null);
  const [hasPendingDraftPrompt, setHasPendingDraftPrompt] = useState<boolean>(false);
  const [pendingDraftData, setPendingDraftData] = useState<StudentFormData | null>(null);

  // Persistence for Registered Students
  const [registeredStudents, setRegisteredStudents] = useState<RegisteredStudent[]>(() => {
    try {
      const saved = localStorage.getItem('app_registered_students_v2');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return SAMPLE_STUDENTS;
  });

  // Modals state
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastRegisteredStudent, setLastRegisteredStudent] = useState<RegisteredStudent | null>(null);
  const [showRecordsModal, setShowRecordsModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [previewCertStudent, setPreviewCertStudent] = useState<RegisteredStudent | null>(null);
  const [showTrackerModal, setShowTrackerModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showFAQModal, setShowFAQModal] = useState(false);
  const [showFeeInvoiceModal, setShowFeeInvoiceModal] = useState(false);

  // Background Theme State
  const [portalTheme, setPortalTheme] = useState<PortalBackgroundTheme>(() => {
    try {
      const saved = localStorage.getItem('portal_bg_theme');
      if (
        saved &&
        ['slate-pearl', 'warm-ivory', 'royal-navy', 'emerald-campus', 'nordic-ice', 'sunset-amber'].includes(saved)
      ) {
        return saved as PortalBackgroundTheme;
      }
    } catch {
      // ignore
    }
    return 'slate-pearl'; // Refined changed default background!
  });

  const handleThemeChange = (newTheme: PortalBackgroundTheme) => {
    setPortalTheme(newTheme);
    try {
      localStorage.setItem('portal_bg_theme', newTheme);
    } catch {
      // ignore
    }
  };

  // Check for existing draft on initial load
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem('student_portal_form_draft');
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed.data && parsed.data.fullName && !editingStudentId) {
          setPendingDraftData(parsed.data);
          setHasPendingDraftPrompt(true);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Auto-save draft on changes (debounced)
  useEffect(() => {
    if (editingStudentId) return; // don't overwrite draft if editing existing student
    const timer = setTimeout(() => {
      if (formData.fullName || formData.email || formData.phone || formData.address) {
        const payload = {
          data: formData,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        try {
          localStorage.setItem('student_portal_form_draft', JSON.stringify(payload));
          setDraftSavedAt(payload.timestamp);
        } catch {
          // ignore storage quota errors
        }
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [formData, editingStudentId]);

  const handleRestoreDraft = () => {
    if (pendingDraftData) {
      setFormData(pendingDraftData);
      setHasPendingDraftPrompt(false);
    }
  };

  const handleDiscardDraft = () => {
    localStorage.removeItem('student_portal_form_draft');
    setHasPendingDraftPrompt(false);
    setDraftSavedAt(null);
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('app_registered_students_v2', JSON.stringify(registeredStudents));
    } catch {
      // ignore
    }
  }, [registeredStudents]);

  // Validation function
  const validateField = (name: keyof StudentFormData, value: any): string => {
    switch (name) {
      case 'fullName':
        if (!value || !value.trim()) return 'Full Legal Name is required';
        if (value.trim().length < 3) return 'Full Name must be at least 3 characters';
        return '';

      case 'email':
        if (!value || !value.trim()) return 'Email address is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address (e.g. name@domain.com)';
        return '';

      case 'password':
        if (!editingStudentId) {
          if (!value) return 'Portal Password is required';
          if (value.length < 6) return 'Password must be at least 6 characters';
        }
        return '';

      case 'confirmPassword':
        if (!editingStudentId && formData.password && value !== formData.password) {
          return 'Passwords do not match';
        }
        return '';

      case 'phone':
        if (!value || !value.trim()) return 'Phone number is required';
        const phoneDigits = value.replace(/\D/g, '');
        if (phoneDigits.length < 8) return 'Please enter a valid phone number (at least 8 digits)';
        return '';

      case 'dateOfBirth':
        if (!value) return 'Date of Birth is required';
        const dob = new Date(value);
        const today = new Date();
        if (dob >= today) return 'Date of birth must be in the past';
        return '';

      case 'gender':
        if (!value) return 'Please select your gender';
        return '';

      case 'course':
        if (!value) return 'Please select a degree course';
        return '';

      case 'skills':
        if (!value || value.length === 0) return 'Please select at least one skill';
        return '';

      case 'address':
        if (!value || !value.trim()) return 'Permanent residential address is required';
        if (value.trim().length < 5) return 'Address must be at least 5 characters long';
        return '';

      default:
        return '';
    }
  };

  const validateStep = (stepNumber: number): boolean => {
    const stepErrors: ValidationErrors = {};
    let isStepValid = true;

    if (stepNumber === 1) {
      const step1Fields: Array<keyof StudentFormData> = [
        'fullName',
        'email',
        'phone',
        'dateOfBirth',
        'gender',
      ];
      if (!editingStudentId) {
        step1Fields.push('password', 'confirmPassword');
      }

      step1Fields.forEach((field) => {
        const err = validateField(field, formData[field]);
        if (err) {
          stepErrors[field] = err;
          isStepValid = false;
        }
      });
    } else if (stepNumber === 2) {
      const step2Fields: Array<keyof StudentFormData> = ['course', 'skills'];
      step2Fields.forEach((field) => {
        const err = validateField(field, formData[field]);
        if (err) {
          stepErrors[field] = err;
          isStepValid = false;
        }
      });
    } else if (stepNumber === 3) {
      const step3Fields: Array<keyof StudentFormData> = ['address'];
      step3Fields.forEach((field) => {
        const err = validateField(field, formData[field]);
        if (err) {
          stepErrors[field] = err;
          isStepValid = false;
        }
      });
    }

    setErrors((prev) => ({ ...prev, ...stepErrors }));
    return isStepValid;
  };

  const validateAll = (): boolean => {
    const newErrors: ValidationErrors = {};
    let isValid = true;

    (Object.keys(formData) as Array<keyof StudentFormData>).forEach((field) => {
      const err = validateField(field, formData[field]);
      if (err) {
        newErrors[field] = err;
        isValid = false;
      }
    });

    setErrors(newErrors);
    const allTouched: Record<string, boolean> = {};
    (Object.keys(formData) as Array<keyof StudentFormData>).forEach((f) => {
      allTouched[f] = true;
    });
    setTouched(allTouched);

    return isValid;
  };

  const handleChange = (field: keyof StudentFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (touched[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({
        ...prev,
        [field]: err,
      }));
    }
  };

  const handleBlur = (field: keyof StudentFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field]);
    setErrors((prev) => ({
      ...prev,
      [field]: err,
    }));
  };

  const toggleSkill = (skill: string) => {
    const currentSkills = formData.skills || [];
    let updatedSkills: string[];
    if (currentSkills.includes(skill)) {
      updatedSkills = currentSkills.filter((s) => s !== skill);
    } else {
      updatedSkills = [...currentSkills, skill];
    }
    handleChange('skills', updatedSkills);
  };

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customSkillInput.trim();
    if (clean && !formData.skills.includes(clean)) {
      handleChange('skills', [...formData.skills, clean]);
      setCustomSkillInput('');
    }
  };

  const handleAddDocument = (doc: UploadedDoc) => {
    const existing = formData.documents || [];
    handleChange('documents', [...existing, doc]);
  };

  const handleRemoveDocument = (docId: string) => {
    const existing = formData.documents || [];
    handleChange('documents', existing.filter((d) => d.id !== docId));
  };

  const handleFillSample = () => {
    const randomSeed = Math.floor(1000 + Math.random() * 9000);
    const sample: StudentFormData = {
      fullName: 'Ananya Sharma',
      email: `ananya.sharma${randomSeed}@institute.edu`,
      password: 'SecurePassword123!',
      confirmPassword: 'SecurePassword123!',
      phone: '+1 (555) 349-8812',
      dateOfBirth: '2004-09-18',
      gender: 'Female',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Docker'],
      course: 'B.Tech',
      address: '742 University Ave, Innovation Hostel, Block C-204, Tech Park, CA 94025',
      guardianName: 'Vikram Sharma',
      guardianPhone: '+1 (555) 349-0099',
      guardianRelation: 'Father',
      bloodGroup: 'B+',
      medicalNotes: 'Mild peanut allergy (strictly guarded)',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      idCardTheme: 'navy',
      documents: [],
      scholarshipTier: 'merit',
      hostelRequired: true,
      transportRequired: false,
      labAccessRequired: true,
      estimatedFee: 4100,
    };
    setFormData(sample);
    setEditingStudentId(null);
    setErrors({});
    setTouched({});
  };

  const handleResetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setEditingStudentId(null);
    setErrors({});
    setTouched({});
    setCurrentStep(1);
    setResetConfirmOpen(false);
    localStorage.removeItem('student_portal_form_draft');
    setDraftSavedAt(null);
    setHasPendingDraftPrompt(false);
  };

  const handleEditStudent = (student: RegisteredStudent) => {
    setFormData({
      fullName: student.fullName,
      email: student.email,
      password: student.password || 'ExistingPassword123!',
      confirmPassword: student.password || 'ExistingPassword123!',
      phone: student.phone,
      dateOfBirth: student.dateOfBirth,
      gender: student.gender,
      skills: student.skills || [],
      course: student.course,
      address: student.address,
      guardianName: student.guardianName || '',
      guardianPhone: student.guardianPhone || '',
      guardianRelation: student.guardianRelation || 'Guardian',
      bloodGroup: student.bloodGroup || 'O+',
      medicalNotes: student.medicalNotes || '',
      photoUrl: student.photoUrl || '',
      idCardTheme: student.idCardTheme || 'navy',
      documents: student.documents || [],
      scholarshipTier: student.scholarshipTier || 'none',
      hostelRequired: student.hostelRequired || false,
      transportRequired: student.transportRequired || false,
      labAccessRequired: student.labAccessRequired || false,
      estimatedFee: student.estimatedFee || 4500,
    });
    setEditingStudentId(student.id);
    setErrors({});
    setTouched({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateAll()) {
      const firstErrorEl = document.querySelector('.has-error-input');
      if (firstErrorEl) {
        firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Clear draft on successful submit
      localStorage.removeItem('student_portal_form_draft');
      setDraftSavedAt(null);
      setHasPendingDraftPrompt(false);

      if (editingStudentId) {
        // Update existing record
        const updatedList = registeredStudents.map((s) => {
          if (s.id === editingStudentId) {
            const updated: RegisteredStudent = {
              ...s,
              ...formData,
            };
            setLastRegisteredStudent(updated);
            return updated;
          }
          return s;
        });
        setRegisteredStudents(updatedList);
      } else {
        // Create new record
        const regNumber = `REG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const newStudent: RegisteredStudent = {
          ...formData,
          id: `std_${Date.now()}`,
          registrationNumber: regNumber,
          registrationDate: new Date().toISOString().slice(0, 10),
          status: 'Verified',
          statusMilestone: 4,
          advisorName: 'Dr. Evelyn Reed (Dept Academic Advisor)',
          dormRoom: formData.hostelRequired ? 'East Hall - Suite 308' : 'Day Scholar (Off-campus)',
        };

        setRegisteredStudents((prev) => [newStudent, ...prev]);
        setLastRegisteredStudent(newStudent);
      }

      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 600);
  };

  const handleDeleteStudent = (id: string) => {
    setRegisteredStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearAllStudents = () => {
    if (window.confirm('Are you sure you want to clear all registered student records?')) {
      setRegisteredStudents([]);
    }
  };

  // Calculate completion percentage
  const completedFieldsCount = [
    formData.fullName.trim(),
    formData.email.trim(),
    editingStudentId ? 'valid' : formData.password,
    formData.phone.trim(),
    formData.dateOfBirth,
    formData.gender,
    formData.course,
    formData.skills.length > 0,
    formData.address.trim(),
  ].filter(Boolean).length;
  const progressPercent = Math.round((completedFieldsCount / 9) * 100);

  const selectedCourseDetails = COURSES.find(
    (c) => c.shortName === formData.course || c.id === formData.course
  );

  const activeThemeConfig =
    PORTAL_BACKGROUND_THEMES.find((t) => t.id === portalTheme) ||
    PORTAL_BACKGROUND_THEMES[0];

  return (
    <div
      className={`min-h-screen ${activeThemeConfig.gradientClass} flex flex-col font-sans transition-colors duration-300 relative`}
    >
      {/* Header */}
      <Header
        registeredCount={registeredStudents.length}
        onOpenRecords={() => setShowRecordsModal(true)}
        onFillSample={handleFillSample}
        onOpenTracker={() => setShowTrackerModal(true)}
        onOpenCalendar={() => setShowCalendarModal(true)}
        onOpenFAQ={() => setShowFAQModal(true)}
        currentTheme={portalTheme}
        onThemeChange={handleThemeChange}
        headerClass={activeThemeConfig.headerBgClass}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Unfinished draft restore prompt */}
        {hasPendingDraftPrompt && !editingStudentId && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-blue-900 shadow-xs animate-in fade-in">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm">Unfinished Registration Draft Found</span>
                <p className="text-xs text-blue-700">
                  You have an auto-saved draft for <strong>{pendingDraftData?.fullName || 'Prospective Student'}</strong>. Would you like to resume where you left off?
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleRestoreDraft}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
              >
                Resume Draft
              </button>
              <button
                type="button"
                onClick={handleDiscardDraft}
                className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-300 rounded-xl cursor-pointer"
              >
                Discard
              </button>
            </div>
          </div>
        )}

        {/* Editing Banner notification if in edit mode */}
        {editingStudentId && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-amber-900 shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <div>
                <span className="font-bold text-sm">Editing Existing Student Record</span>
                <p className="text-xs text-amber-700">
                  Making modifications to <strong>{formData.fullName}</strong>. Changes will update their record in the database.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetForm}
              className="text-xs font-bold bg-white text-amber-800 border border-amber-300 px-3 py-1.5 rounded-lg hover:bg-amber-100 cursor-pointer"
            >
              Cancel Edit
            </button>
          </div>
        )}

        {/* Top Banner / Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold text-blue-700 bg-blue-100/70 border border-blue-200 shadow-xs">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span>Official University Admission Portal (2026–27)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {editingStudentId ? 'Update Student Registration' : 'Student Registration Portal'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Complete the official admission dossier to generate your verified student credentials, digital identification badge, and admission certificate.
          </p>

          {/* Form Mode Selector & Progress Meter */}
          <div className="pt-4 max-w-lg mx-auto space-y-3">
            <div className="flex items-center justify-between">
              {/* Mode Toggle Button */}
              <div className="bg-slate-200/80 p-1 rounded-xl flex items-center gap-1 text-xs">
                <button
                  type="button"
                  onClick={() => setFormMode('all')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    formMode === 'all'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Single View</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormMode('wizard')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    formMode === 'wizard'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>Step-by-Step Wizard</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {draftSavedAt && !editingStudentId && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>Saved {draftSavedAt}</span>
                  </span>
                )}
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                  {progressPercent}% Completed
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Quick Canvas Background Color Switcher */}
            <div className="pt-2 flex items-center justify-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                <Palette className="w-3.5 h-3.5 text-indigo-600" />
                <span>Background:</span>
              </span>
              <div className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-xs p-1 rounded-xl border border-slate-200/90 shadow-2xs">
                {PORTAL_BACKGROUND_THEMES.map((theme) => {
                  const isSelected = theme.id === portalTheme;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleThemeChange(theme.id)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                      title={`Change background color to ${theme.name}`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${theme.dotColor} shrink-0`}
                      />
                      <span>{theme.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Wizard Steps Navigation (Only shown in Wizard mode) */}
        {formMode === 'wizard' && (
          <div className="max-w-2xl mx-auto mb-6 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
              {[
                { step: 1, label: 'Personal & Photo' },
                { step: 2, label: 'Academic & Skills' },
                { step: 3, label: 'Address & Docs' },
                { step: 4, label: 'Review & Submit' },
              ].map((item) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    if (item.step < currentStep || validateStep(currentStep)) {
                      setCurrentStep(item.step);
                    }
                  }}
                  className={`py-2 px-1 rounded-xl transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 ${
                    currentStep === item.step
                      ? 'bg-blue-600 text-white shadow-xs'
                      : currentStep > item.step
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      currentStep === item.step
                        ? 'bg-white text-blue-700'
                        : currentStep > item.step
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {currentStep > item.step ? '✓' : item.step}
                  </span>
                  <span className="truncate text-[11px]">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2-Column Layout: Form on Left, Live ID Badge on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ================= LEFT COLUMN: REGISTRATION FORM ================= */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl shadow-slate-200/50">
            <form id="student-registration-form" onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* SECTION 1: PERSONAL INFORMATION & PHOTO */}
              {(formMode === 'all' || currentStep === 1) && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                        1
                      </div>
                      <h3 className="text-base font-bold text-slate-900 tracking-tight">
                        Personal Information & Photo
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowPhotoModal(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200 transition-colors cursor-pointer"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>{formData.photoUrl ? 'Change Photo' : 'Upload ID Photo'}</span>
                    </button>
                  </div>

                  {/* Photo Thumbnail Banner if present */}
                  {formData.photoUrl && (
                    <div className="flex items-center gap-3 p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                      <img
                        src={formData.photoUrl}
                        alt="Uploaded student photo"
                        className="w-12 h-12 rounded-xl object-cover border border-blue-300 shadow-xs"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-xs flex-1">
                        <span className="font-bold text-slate-900 block">ID Photo Attached</span>
                        <span className="text-slate-500">Live preview rendered on digital ID badge.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleChange('photoUrl', '')}
                        className="text-xs font-semibold text-rose-600 hover:text-rose-700 p-1 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {/* Full Name */}
                  <div className={errors.fullName && touched.fullName ? 'has-error-input' : ''}>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Full Legal Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="e.g. Alexander Wright"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        onBlur={() => handleBlur('fullName')}
                        className={`w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.fullName && touched.fullName
                            ? 'border-rose-300 ring-rose-400/30 text-rose-900'
                            : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                        }`}
                      />
                    </div>
                    {errors.fullName && touched.fullName && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className={errors.email && touched.email ? 'has-error-input' : ''}>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="e.g. student@university.edu"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        className={`w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.email && touched.email
                            ? 'border-rose-300 ring-rose-400/30 text-rose-900'
                            : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                        }`}
                      />
                    </div>
                    {errors.email && touched.email && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Password & Confirm Password Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Password */}
                    <div className={errors.password && touched.password ? 'has-error-input' : ''}>
                      <label
                        htmlFor="password"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Portal Password <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Create secure password"
                          value={formData.password}
                          onChange={(e) => handleChange('password', e.target.value)}
                          onBlur={() => handleBlur('password')}
                          className={`w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.password && touched.password
                              ? 'border-rose-300 ring-rose-400/30 text-rose-900'
                              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {errors.password && touched.password && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.password}</span>
                        </p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div className={errors.confirmPassword && touched.confirmPassword ? 'has-error-input' : ''}>
                      <label
                        htmlFor="confirmPassword"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Re-enter password"
                          value={formData.confirmPassword || ''}
                          onChange={(e) => handleChange('confirmPassword', e.target.value)}
                          onBlur={() => handleBlur('confirmPassword')}
                          className={`w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.confirmPassword && touched.confirmPassword
                              ? 'border-rose-300 ring-rose-400/30 text-rose-900'
                              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
                          aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {errors.confirmPassword && touched.confirmPassword && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.confirmPassword}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Password Strength Widget */}
                  {formData.password && (
                    <PasswordStrengthIndicator
                      password={formData.password}
                      confirmPassword={formData.confirmPassword}
                    />
                  )}

                  {/* Phone & Date of Birth Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone Number */}
                    <div className={errors.phone && touched.phone ? 'has-error-input' : ''}>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          onBlur={() => handleBlur('phone')}
                          className={`w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.phone && touched.phone
                              ? 'border-rose-300 ring-rose-400/30 text-rose-900'
                              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                          }`}
                        />
                      </div>
                      {errors.phone && touched.phone && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Date of Birth */}
                    <div className={errors.dateOfBirth && touched.dateOfBirth ? 'has-error-input' : ''}>
                      <label
                        htmlFor="dateOfBirth"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Date of Birth <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="dateOfBirth"
                          name="dateOfBirth"
                          type="date"
                          max={new Date().toISOString().split('T')[0]}
                          value={formData.dateOfBirth}
                          onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                          onBlur={() => handleBlur('dateOfBirth')}
                          className={`w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.dateOfBirth && touched.dateOfBirth
                              ? 'border-rose-300 ring-rose-400/30 text-rose-900'
                              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                          }`}
                        />
                      </div>
                      {errors.dateOfBirth && touched.dateOfBirth && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.dateOfBirth}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Gender Options */}
                  <div className={errors.gender && touched.gender ? 'has-error-input' : ''}>
                    <label className="block text-sm font-semibold text-slate-800 mb-2">
                      Gender <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(['Male', 'Female', 'Other', 'Prefer not to say'] as const).map((genderOption) => {
                        const isSelected = formData.gender === genderOption;
                        return (
                          <label
                            key={genderOption}
                            className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-blue-50/80 border-blue-500 text-blue-900 font-bold shadow-xs ring-1 ring-blue-500'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <input
                              type="radio"
                              name="gender"
                              value={genderOption}
                              checked={isSelected}
                              onChange={() => handleChange('gender', genderOption)}
                              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-xs">{genderOption}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.gender && touched.gender && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.gender}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* SECTION 2: ACADEMIC COURSE & SKILLS */}
              {(formMode === 'all' || currentStep === 2) && (
                <div className={`space-y-4 ${formMode === 'all' ? 'pt-4 border-t border-slate-200' : ''}`}>
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                      2
                    </div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      Academic Course & Technical Competencies
                    </h3>
                  </div>

                  {/* Course Selection Dropdown + Details */}
                  <div className={errors.course && touched.course ? 'has-error-input' : ''}>
                    <label
                      htmlFor="course-select"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Select Degree Course <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="course-select"
                        name="course"
                        value={formData.course}
                        onChange={(e) => handleChange('course', e.target.value)}
                        onBlur={() => handleBlur('course')}
                        className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-semibold text-slate-800 cursor-pointer"
                      >
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.shortName}>
                            {c.shortName} — {c.name} ({c.duration})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Course Details Info Card */}
                    {selectedCourseDetails && (
                      <div className="mt-2.5 p-3.5 bg-blue-50/50 border border-blue-100 rounded-xl flex items-start gap-3">
                        <div className="p-2 bg-blue-600 text-white rounded-lg shrink-0 mt-0.5">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div className="text-xs flex-1">
                          <div className="font-bold text-slate-900 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span>{selectedCourseDetails.name}</span>
                              <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded">
                                {selectedCourseDetails.duration}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-blue-700 font-bold">
                              {selectedCourseDetails.creditsPerSemester || 20} Credit Hours / Sem
                            </span>
                          </div>
                          <p className="text-slate-600 mt-1 leading-relaxed">
                            {selectedCourseDetails.description}
                          </p>

                          {/* Specialization Concentration Track Selector */}
                          {selectedCourseDetails.specializationTracks &&
                            selectedCourseDetails.specializationTracks.length > 0 && (
                              <div className="mt-3 pt-3 border-t border-blue-100">
                                <span className="text-[11px] font-bold text-slate-700 block mb-1.5">
                                  Concentration & Elective Track:
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                  {selectedCourseDetails.specializationTracks.map((track) => {
                                    const isTrackActive =
                                      formData.specializationTrack === track.name;
                                    return (
                                      <button
                                        key={track.id}
                                        type="button"
                                        onClick={() =>
                                          handleChange('specializationTrack', track.name)
                                        }
                                        className={`p-2 rounded-lg border text-left transition-all cursor-pointer ${
                                          isTrackActive
                                            ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                                            : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
                                        }`}
                                      >
                                        <div className="flex items-center justify-between">
                                          <span className="font-bold text-[11px]">
                                            {track.name}
                                          </span>
                                          <span
                                            className={`text-[9px] px-1 rounded font-mono font-bold ${
                                              isTrackActive
                                                ? 'bg-white/20 text-white'
                                                : 'bg-blue-50 text-blue-700'
                                            }`}
                                          >
                                            {track.badge}
                                          </span>
                                        </div>
                                        <span
                                          className={`text-[9px] block mt-0.5 leading-tight ${
                                            isTrackActive
                                              ? 'text-blue-100'
                                              : 'text-slate-500'
                                          }`}
                                        >
                                          {track.focus}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Skills Multi-Checkbox / Tag Selector */}
                  <div className={errors.skills && touched.skills ? 'has-error-input' : ''}>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-sm font-semibold text-slate-800">
                        Technical Skills & Competencies <span className="text-rose-500">*</span>
                      </label>
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {formData.skills.length} Selected
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mb-2.5">
                      Click to toggle key technologies and subjects you have studied:
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {PRESET_SKILLS.map((skill) => {
                        const isChecked = formData.skills.includes(skill);
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                              isChecked
                                ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                                : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                            }`}
                          >
                            <span>{skill}</span>
                            {isChecked ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3 h-3 text-slate-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Add Custom Skill Tag Field */}
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        placeholder="Add custom skill (e.g. Flutter, Kubernetes, Rust)..."
                        value={customSkillInput}
                        onChange={(e) => setCustomSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomSkill(e);
                          }
                        }}
                        className="flex-1 px-3.5 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                      <button
                        type="button"
                        onClick={handleAddCustomSkill}
                        className="px-3.5 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-900 text-white rounded-lg transition-colors cursor-pointer"
                      >
                        Add Tag
                      </button>
                    </div>

                    {errors.skills && touched.skills && (
                      <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.skills}</span>
                      </p>
                    )}
                  </div>

                  {/* Tuition & Scholarship Estimator */}
                  <div className="pt-2">
                    <TuitionCalculator
                      formData={formData}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              )}

              {/* SECTION 3: ADDRESS, GUARDIAN & SUPPORTING DOCUMENTS */}
              {(formMode === 'all' || currentStep === 3) && (
                <div className={`space-y-5 ${formMode === 'all' ? 'pt-4 border-t border-slate-200' : ''}`}>
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                      3
                    </div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      Residential Address, Emergency & Documents
                    </h3>
                  </div>

                  {/* Address Textarea */}
                  <div className={errors.address && touched.address ? 'has-error-input' : ''}>
                    <label
                      htmlFor="address"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Permanent Residential Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        id="address"
                        name="address"
                        rows={3}
                        placeholder="Enter complete residential street address, dorm / apartment number, city, state, postal code..."
                        value={formData.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                        onBlur={() => handleBlur('address')}
                        className={`w-full p-3.5 text-sm bg-slate-50 border rounded-xl transition-all focus:bg-white focus:outline-none focus:ring-2 resize-none ${
                          errors.address && touched.address
                            ? 'border-rose-300 ring-rose-400/30 text-rose-900'
                            : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                        }`}
                      />
                    </div>
                    {errors.address && touched.address && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  {/* Guardian & Blood Group fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label
                        htmlFor="guardianName"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Parent / Guardian Name
                      </label>
                      <input
                        id="guardianName"
                        type="text"
                        placeholder="e.g. Robert Wright"
                        value={formData.guardianName || ''}
                        onChange={(e) => handleChange('guardianName', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guardianRelation"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Relationship
                      </label>
                      <select
                        id="guardianRelation"
                        value={formData.guardianRelation || 'Guardian'}
                        onChange={(e) => handleChange('guardianRelation', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                      >
                        <option value="Father">Father</option>
                        <option value="Mother">Mother</option>
                        <option value="Guardian">Legal Guardian</option>
                        <option value="Sibling">Sibling / Family</option>
                        <option value="Spouse">Spouse</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="guardianPhone"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Emergency Phone
                      </label>
                      <input
                        id="guardianPhone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.guardianPhone || ''}
                        onChange={(e) => handleChange('guardianPhone', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="bloodGroup"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Blood Group (Emergency)
                      </label>
                      <select
                        id="bloodGroup"
                        value={formData.bloodGroup || 'O+'}
                        onChange={(e) => handleChange('bloodGroup', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                      >
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>
                            {bg}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Medical / Dietary / Accommodations Notes */}
                  <div>
                    <label
                      htmlFor="medicalNotes"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Medical, Dietary, or Accessibility Accommodations (Optional)
                    </label>
                    <input
                      id="medicalNotes"
                      type="text"
                      placeholder="e.g. Asthma inhaler carried, Peanut allergy, Wheelchair ramp access needed, or None"
                      value={formData.medicalNotes || ''}
                      onChange={(e) => handleChange('medicalNotes', e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>

                  {/* Supporting Documents Section */}
                  <div className="pt-2">
                    <DocumentUploadSection
                      documents={formData.documents || []}
                      onAddDocument={handleAddDocument}
                      onRemoveDocument={handleRemoveDocument}
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: REVIEW & CONFIRMATION (Wizard mode only) */}
              {formMode === 'wizard' && currentStep === 4 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                      4
                    </div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      Review & Confirm Dossier
                    </h3>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-500">Applicant:</span>
                      <span className="font-bold text-slate-900">{formData.fullName || 'Not provided'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-500">Course & Track:</span>
                      <div className="text-right">
                        <span className="font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                          {formData.course}
                        </span>
                        {formData.specializationTrack && (
                          <span className="text-slate-700 block text-[11px] font-medium mt-0.5">
                            Track: {formData.specializationTrack}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-200 bg-blue-50/50 px-2.5 rounded-xl">
                      <div>
                        <span className="text-slate-700 font-bold block">Estimated Semester Fee:</span>
                        <span className="text-[10px] text-slate-500">
                          {formData.paymentPlan === 'full'
                            ? 'One-Time Full Advance (5% Rebate Included)'
                            : formData.paymentPlan === 'installments_2'
                            ? '2-Split (50% / 50%)'
                            : '4-Month Flexible Plan'} • Currency: {formData.currency || 'USD'}
                        </span>
                      </div>
                      <div className="text-right flex items-center gap-2">
                        <span className="font-black text-blue-700 font-mono text-base">
                          {formData.currency || 'USD'} {(formData.estimatedFee || 4500).toLocaleString()}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowFeeInvoiceModal(true)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-lg shadow-2xs transition-colors cursor-pointer"
                        >
                          Invoice Slip
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-500">Email & Contact:</span>
                      <span className="font-mono text-slate-800">
                        {formData.email} | {formData.phone}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-500">DOB / Gender / Blood:</span>
                      <span className="text-slate-800">
                        {formData.dateOfBirth} • {formData.gender} • {formData.bloodGroup}
                      </span>
                    </div>
                    {formData.guardianName && (
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span className="text-slate-500">Emergency Contact:</span>
                        <span className="text-slate-800">
                          {formData.guardianName} ({formData.guardianRelation || 'Guardian'}) • {formData.guardianPhone}
                        </span>
                      </div>
                    )}
                    {formData.medicalNotes && (
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span className="text-slate-500">Medical Notes:</span>
                        <span className="text-slate-800 italic">
                          {formData.medicalNotes}
                        </span>
                      </div>
                    )}
                    <div>
                      <span className="text-slate-500 block mb-1">Residential Address:</span>
                      <span className="text-slate-700 bg-white p-2 rounded block border border-slate-200">
                        {formData.address}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Attached Documents:</span>
                      <span className="font-semibold text-slate-800">
                        {formData.documents?.length || 0} document(s) uploaded
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTION BUTTONS */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3.5">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    id="reset-form-btn"
                    type="button"
                    onClick={() => setResetConfirmOpen(true)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer border border-slate-300"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                    <span>Reset</span>
                  </button>

                  {formMode === 'wizard' && currentStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors inline-flex items-center gap-1 cursor-pointer border border-slate-300"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous Step</span>
                    </button>
                  )}
                </div>

                {formMode === 'wizard' && currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep(currentStep)) {
                        setCurrentStep((prev) => prev + 1);
                      }
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-extrabold text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-600/20"
                  >
                    <span>Continue to Step {currentStep + 1}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    id="submit-registration-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 active:scale-[0.99] transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Processing Registration...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {editingStudentId ? 'Save & Update Student' : 'Complete Registration'}
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* ================= RIGHT COLUMN: LIVE STUDENT ID CARD PREVIEW & CONTROLS ================= */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl shadow-slate-200/50 sticky top-24">
              <StudentIDCard
                formData={formData}
                onThemeChange={(theme) => handleChange('idCardTheme', theme)}
                onUploadPhotoClick={() => setShowPhotoModal(true)}
              />

              {/* Portal Guide & Security Notice */}
              <div className="mt-6 pt-5 border-t border-slate-200 space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-2.5 bg-blue-50/70 p-3 rounded-xl border border-blue-100 text-blue-900">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Accredited University Registry</span>
                    <p className="text-[11px] text-blue-800 mt-0.5 leading-relaxed">
                      All registered candidates receive an official permanent registration code and downloadable digital student credentials.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-slate-500 pt-1">
                  <span>Need assistance?</span>
                  <button
                    type="button"
                    onClick={() => setShowRecordsModal(true)}
                    className="font-semibold text-blue-600 hover:underline cursor-pointer"
                  >
                    Open Student Directory ({registeredStudents.length})
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer
        className={`${
          activeThemeConfig.footerBgClass || 'bg-white border-t border-slate-200 text-slate-500'
        } mt-12 py-6 text-center text-xs transition-colors duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            © {new Date().getFullYear()} University Admissions & Student Registry Portal. All rights reserved.
          </div>
          <div className="flex items-center gap-4 opacity-75">
            <span>Official Policy</span>
            <span>•</span>
            <span>Accredited 2026-27</span>
            <span>•</span>
            <span>Registrar Office</span>
          </div>
        </div>
      </footer>

      {/* Confirmation Modal for Resetting Form */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-slate-200 shadow-2xl space-y-4">
            <h4 className="font-bold text-slate-900 text-base">Clear Form Data?</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to clear all entered fields in this registration form?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer"
              >
                Yes, Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photo Upload Modal */}
      {showPhotoModal && (
        <PhotoUploadModal
          currentPhotoUrl={formData.photoUrl}
          onSavePhoto={(url) => handleChange('photoUrl', url)}
          onClose={() => setShowPhotoModal(false)}
        />
      )}

      {/* Success Modal upon Registration */}
      {showSuccessModal && lastRegisteredStudent && (
        <SuccessModal
          student={lastRegisteredStudent}
          onClose={() => setShowSuccessModal(false)}
          onNewRegistration={() => {
            setShowSuccessModal(false);
            handleResetForm();
          }}
        />
      )}

      {/* Registered Students Directory & Analytics Modal */}
      {showRecordsModal && (
        <RegisteredStudentsModal
          students={registeredStudents}
          onClose={() => setShowRecordsModal(false)}
          onDeleteStudent={handleDeleteStudent}
          onClearAll={handleClearAllStudents}
          onEditStudent={handleEditStudent}
        />
      )}

      {/* Print Certificate Modal Preview if triggered */}
      {previewCertStudent && (
        <PrintCertificateModal
          student={previewCertStudent}
          onClose={() => setPreviewCertStudent(null)}
        />
      )}

      {/* Application Status Tracker Modal */}
      {showTrackerModal && (
        <StatusTrackerModal
          students={registeredStudents}
          onClose={() => setShowTrackerModal(false)}
          onEditStudent={(student) => {
            setShowTrackerModal(false);
            handleEditStudent(student);
          }}
        />
      )}

      {/* Academic Calendar Modal */}
      {showCalendarModal && (
        <AcademicCalendarModal
          onClose={() => setShowCalendarModal(false)}
        />
      )}

      {/* Admissions FAQ & Helpdesk Modal */}
      {showFAQModal && (
        <AdmissionsFAQModal
          onClose={() => setShowFAQModal(false)}
        />
      )}

      {/* Official Tuition Fee Estimate & Invoice Slip Modal */}
      {showFeeInvoiceModal && (
        <FeeInvoiceModal
          formData={formData}
          onClose={() => setShowFeeInvoiceModal(false)}
        />
      )}
    </div>
  );
}
