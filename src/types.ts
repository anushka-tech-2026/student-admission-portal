export interface UploadedDoc {
  id: string;
  name: string;
  size: number;
  type: string;
  dataUrl: string;
  category: 'id_proof' | 'marksheet' | 'certificate' | 'other';
}

export type IDCardTheme = 'navy' | 'emerald' | 'gold' | 'crimson' | 'cyber';

export type PortalBackgroundTheme =
  | 'slate-pearl'
  | 'warm-ivory'
  | 'royal-navy'
  | 'emerald-campus'
  | 'nordic-ice'
  | 'sunset-amber';

export interface BackgroundThemeOption {
  id: PortalBackgroundTheme;
  name: string;
  dotColor: string;
  gradientClass: string;
  cardBgClass?: string;
  headerBgClass?: string;
  footerBgClass?: string;
  badgeLabel: string;
}

export interface StudentFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword?: string;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say' | '';
  skills: string[];
  course: string;
  address: string;
  guardianName?: string;
  guardianPhone?: string;
  guardianRelation?: 'Father' | 'Mother' | 'Guardian' | 'Sibling' | 'Other';
  bloodGroup?: string;
  medicalNotes?: string;
  photoUrl?: string;
  avatarSeed?: string;
  idCardTheme?: IDCardTheme;
  documents?: UploadedDoc[];
  academicYear?: string;
  semester?: string;
  emergencyContact?: string;
  scholarshipTier?: string;
  hostelRequired?: boolean;
  transportRequired?: boolean;
  labAccessRequired?: boolean;
  estimatedFee?: number;
  currency?: 'USD' | 'EUR' | 'GBP' | 'INR' | 'CAD';
  paymentPlan?: 'full' | 'installments_2' | 'installments_4';
  dormTier?: 'none' | 'shared_4' | 'deluxe_2' | 'single_studio';
  mealPlan?: 'none' | 'flex_10' | 'unlimited';
  healthInsurance?: boolean;
  libraryAccessPass?: boolean;
  alumniLegacyWaiver?: boolean;
  specializationTrack?: string;
}

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  skills?: string;
  course?: string;
  address?: string;
  guardianPhone?: string;
}

export interface SpecializationTrack {
  id: string;
  name: string;
  badge: string;
  focus: string;
}

export interface CourseOption {
  id: string;
  name: string;
  shortName: string;
  duration: string;
  department: string;
  description: string;
  badgeColor: string;
  iconName: string;
  baseTuition: number;
  creditsPerSemester?: number;
  specializationTracks?: SpecializationTrack[];
}

export interface RegisteredStudent extends StudentFormData {
  id: string;
  registrationNumber: string;
  registrationDate: string;
  status: 'Active' | 'Pending Review' | 'Verified';
  statusMilestone?: number; // 1 to 4
  advisorName?: string;
  dormRoom?: string;
}

