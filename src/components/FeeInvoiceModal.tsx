import React, { useRef } from 'react';
import {
  X,
  Printer,
  FileCheck,
  ShieldCheck,
  Building2,
  Calendar,
  CreditCard,
  Percent,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { StudentFormData } from '../types';
import {
  COURSES,
  SCHOLARSHIP_TIERS,
  CURRENCY_RATES,
  DORM_TIERS,
  MEAL_PLANS,
  PAYMENT_PLANS,
} from '../data/coursesAndSkills';

interface FeeInvoiceModalProps {
  formData: StudentFormData;
  onClose: () => void;
}

export const FeeInvoiceModal: React.FC<FeeInvoiceModalProps> = ({
  formData,
  onClose,
}) => {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const selectedCourse =
    COURSES.find(
      (c) => c.shortName === formData.course || c.id === formData.course
    ) || COURSES[0];

  const currencyCode = formData.currency || 'USD';
  const currencyObj =
    CURRENCY_RATES.find((c) => c.code === currencyCode) || CURRENCY_RATES[0];
  const rate = currencyObj.rate;
  const symbol = currencyObj.symbol;

  const baseTuitionUsd = selectedCourse.baseTuition || 4000;
  const selectedTier =
    SCHOLARSHIP_TIERS.find((t) => t.id === (formData.scholarshipTier || 'none')) ||
    SCHOLARSHIP_TIERS[0];
  const scholarshipDiscountUsd = Math.round(
    (baseTuitionUsd * selectedTier.discountPercent) / 100
  );

  const alumniDiscountUsd = formData.alumniLegacyWaiver
    ? Math.round(baseTuitionUsd * 0.1)
    : 0;

  const dormObj =
    DORM_TIERS.find((d) => d.id === (formData.dormTier || (formData.hostelRequired ? 'shared_4' : 'none'))) ||
    DORM_TIERS[0];
  const dormCostUsd = dormObj.costUsd;

  const mealObj =
    MEAL_PLANS.find((m) => m.id === (formData.mealPlan || 'none')) ||
    MEAL_PLANS[0];
  const mealCostUsd = mealObj.costUsd;

  const transportCostUsd = formData.transportRequired ? 250 : 0;
  const labCostUsd = formData.labAccessRequired ? 180 : 0;
  const healthCostUsd = formData.healthInsurance ? 160 : 0;
  const libraryCostUsd = formData.libraryAccessPass ? 90 : 0;

  const grossTuitionUsd =
    baseTuitionUsd - scholarshipDiscountUsd - alumniDiscountUsd;

  const amenitiesTotalUsd =
    dormCostUsd +
    mealCostUsd +
    transportCostUsd +
    labCostUsd +
    healthCostUsd +
    libraryCostUsd;

  const paymentPlanId = formData.paymentPlan || 'full';
  const planObj =
    PAYMENT_PLANS.find((p) => p.id === paymentPlanId) || PAYMENT_PLANS[0];

  const planRebateUsd =
    planObj.id === 'full' ? Math.round(grossTuitionUsd * planObj.discountRate) : 0;

  const finalTotalUsd = grossTuitionUsd - planRebateUsd + amenitiesTotalUsd;

  // Convert to selected currency
  const formatCur = (valUsd: number) => {
    const converted = Math.round(valUsd * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(
    10000 + Math.random() * 90000
  )}`;

  const handlePrint = () => {
    window.print();
  };

  // Generate Installment Milestones
  const installmentAmountUsd = Math.round(
    finalTotalUsd / (planObj.installmentsCount || 1)
  );

  const installmentDates = [
    { name: 'Installment 1 (Enrollment)', date: 'Sep 25, 2026', note: 'Upon Document Verification' },
    { name: 'Installment 2 (Midterm)', date: 'Nov 15, 2026', note: 'Before Mid-Semester Examinations' },
    { name: 'Installment 3 (Quarter 3)', date: 'Jan 10, 2027', note: 'Spring Semester Onboarding' },
    { name: 'Installment 4 (Final Clearance)', date: 'Mar 05, 2027', note: 'Final Examination Hall Ticket' },
  ].slice(0, planObj.installmentsCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={invoiceRef}
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-inner">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold tracking-tight">
                Official Semester Tuition Estimate & Invoice
              </h3>
              <p className="text-xs text-slate-400">
                Office of the Bursar & Academic Financial Affairs • Reference {invoiceNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Invoice Body */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-800 text-xs">
          {/* Metadata Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                Student Applicant Details
              </span>
              <div className="text-sm font-bold text-slate-900">
                {formData.fullName || 'Candidate (Pending Final Submission)'}
              </div>
              <div className="text-slate-500">{formData.email || 'applicant@university.edu'}</div>
              <div className="text-slate-500">Phone: {formData.phone || 'Not Specified'}</div>
              {formData.specializationTrack && (
                <div className="inline-block mt-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200">
                  Track: {formData.specializationTrack}
                </div>
              )}
            </div>

            <div className="sm:text-right space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                Academic Program & Term
              </span>
              <div className="text-sm font-bold text-blue-700">
                {selectedCourse.name}
              </div>
              <div className="text-slate-600">
                Academic Session 2026 – 2027 • Fall Term (Semester 1)
              </div>
              <div className="text-slate-500">
                Credits: {selectedCourse.creditsPerSemester || 20} Credit Hours
              </div>
              <div className="text-slate-400 font-mono text-[11px]">
                Currency: <span className="font-bold text-slate-800">{currencyObj.label}</span>
              </div>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="overflow-hidden border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold text-[11px]">
                  <th className="py-2.5 px-4">Fee Item & Description</th>
                  <th className="py-2.5 px-4 text-center">Category</th>
                  <th className="py-2.5 px-4 text-right">Standard Fee</th>
                  <th className="py-2.5 px-4 text-right">Net Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {/* Base Tuition */}
                <tr>
                  <td className="py-2.5 px-4">
                    <span className="font-bold text-slate-900 block">
                      Core Academic Tuition & Laboratory Instruction
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Covers lecture series, faculty mentorship, computing infrastructure
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">
                      Academic
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono">
                    {formatCur(baseTuitionUsd)}
                  </td>
                  <td className="py-2.5 px-4 text-right font-bold font-mono text-slate-900">
                    {formatCur(baseTuitionUsd)}
                  </td>
                </tr>

                {/* Scholarship Waiver */}
                {scholarshipDiscountUsd > 0 && (
                  <tr className="bg-emerald-50/40">
                    <td className="py-2 px-4">
                      <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{selectedTier.label}</span>
                      </span>
                      <span className="text-[10px] text-emerald-600">
                        Merit concession ({selectedTier.discountPercent}% off base tuition)
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        Concession
                      </span>
                    </td>
                    <td className="py-2 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2 px-4 text-right font-bold font-mono text-emerald-700">
                      -{formatCur(scholarshipDiscountUsd)}
                    </td>
                  </tr>
                )}

                {/* Alumni / Sibling Grant */}
                {alumniDiscountUsd > 0 && (
                  <tr className="bg-emerald-50/40">
                    <td className="py-2 px-4">
                      <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Alumni & Sibling Legacy Grant (10%)</span>
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        Grant
                      </span>
                    </td>
                    <td className="py-2 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2 px-4 text-right font-bold font-mono text-emerald-700">
                      -{formatCur(alumniDiscountUsd)}
                    </td>
                  </tr>
                )}

                {/* Early Pay Rebate */}
                {planRebateUsd > 0 && (
                  <tr className="bg-blue-50/40">
                    <td className="py-2 px-4">
                      <span className="font-semibold text-blue-800">
                        Full Semester Advance Payment Rebate (5%)
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                        Rebate
                      </span>
                    </td>
                    <td className="py-2 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2 px-4 text-right font-bold font-mono text-blue-700">
                      -{formatCur(planRebateUsd)}
                    </td>
                  </tr>
                )}

                {/* Dorm */}
                {dormCostUsd > 0 && (
                  <tr>
                    <td className="py-2.5 px-4">
                      <span className="font-semibold text-slate-800">{dormObj.name}</span>
                      <span className="text-[10px] text-slate-400 block">{dormObj.description}</span>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-semibold">
                        Housing
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2.5 px-4 text-right font-semibold font-mono text-slate-800">
                      +{formatCur(dormCostUsd)}
                    </td>
                  </tr>
                )}

                {/* Meal Plan */}
                {mealCostUsd > 0 && (
                  <tr>
                    <td className="py-2.5 px-4">
                      <span className="font-semibold text-slate-800">{mealObj.name}</span>
                      <span className="text-[10px] text-slate-400 block">{mealObj.description}</span>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[10px] font-semibold">
                        Dining
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2.5 px-4 text-right font-semibold font-mono text-slate-800">
                      +{formatCur(mealCostUsd)}
                    </td>
                  </tr>
                )}

                {/* Transit Pass */}
                {transportCostUsd > 0 && (
                  <tr>
                    <td className="py-2.5 px-4">
                      <span className="font-semibold text-slate-800">Campus & Metro Transit Shuttle Pass</span>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">
                        Transit
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2.5 px-4 text-right font-semibold font-mono text-slate-800">
                      +{formatCur(transportCostUsd)}
                    </td>
                  </tr>
                )}

                {/* High-Perf Cloud Lab */}
                {labCostUsd > 0 && (
                  <tr>
                    <td className="py-2.5 px-4">
                      <span className="font-semibold text-slate-800">High-Performance Cloud & AI Lab Cluster Pass</span>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-semibold">
                        Tech Lab
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2.5 px-4 text-right font-semibold font-mono text-slate-800">
                      +{formatCur(labCostUsd)}
                    </td>
                  </tr>
                )}

                {/* Health Insurance */}
                {healthCostUsd > 0 && (
                  <tr>
                    <td className="py-2.5 px-4">
                      <span className="font-semibold text-slate-800">University Medical & Emergency Health Insurance</span>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-semibold">
                        Medical
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2.5 px-4 text-right font-semibold font-mono text-slate-800">
                      +{formatCur(healthCostUsd)}
                    </td>
                  </tr>
                )}

                {/* Library Pass */}
                {libraryCostUsd > 0 && (
                  <tr>
                    <td className="py-2.5 px-4">
                      <span className="font-semibold text-slate-800">Library Book Bank & ACM/IEEE Digital Journal Access</span>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-semibold">
                        Resources
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-slate-400">—</td>
                    <td className="py-2.5 px-4 text-right font-semibold font-mono text-slate-800">
                      +{formatCur(libraryCostUsd)}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Grand Total Strip */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <div>
              <div className="text-[11px] text-blue-200 font-semibold uppercase tracking-wider">
                Selected Payment Plan: <span className="text-white font-bold">{planObj.name}</span>
              </div>
              <div className="text-xs text-blue-300 mt-0.5">
                {planObj.description}
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] text-blue-300 uppercase block font-semibold">
                Total Net Semester Due
              </span>
              <span className="text-2xl font-black text-white font-mono">
                {formatCur(finalTotalUsd)}
              </span>
            </div>
          </div>

          {/* Installment Milestone Schedule */}
          {planObj.installmentsCount > 1 && (
            <div className="space-y-2 pt-2">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Scheduled Installment Due Dates</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {installmentDates.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-slate-800 text-xs">{item.name}</div>
                      <div className="text-[10px] text-slate-500">Due: {item.date}</div>
                      <div className="text-[9px] text-slate-400 italic">{item.note}</div>
                    </div>
                    <div className="text-right font-mono font-bold text-blue-700 text-sm">
                      {formatCur(installmentAmountUsd)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Verification Footnote & Seals */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Certified valid for bank student educational loan verification</span>
            </div>
            <div className="font-mono text-[10px] text-slate-400">
              System Stamp: AUTH-{Math.random().toString(36).substring(2, 9).toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
