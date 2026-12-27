import React, { useState } from 'react';
import {
  Calculator,
  Percent,
  Home,
  Bus,
  Cpu,
  Sparkles,
  DollarSign,
  Check,
  CreditCard,
  Utensils,
  HeartPulse,
  BookOpen,
  FileText,
  HelpCircle,
  Coins,
  ChevronRight,
} from 'lucide-react';
import {
  COURSES,
  SCHOLARSHIP_TIERS,
  CURRENCY_RATES,
  DORM_TIERS,
  MEAL_PLANS,
  PAYMENT_PLANS,
  CurrencyConfig,
} from '../data/coursesAndSkills';
import { StudentFormData } from '../types';
import { FeeInvoiceModal } from './FeeInvoiceModal';

interface TuitionCalculatorProps {
  formData: StudentFormData;
  onChange: (field: keyof StudentFormData, value: any) => void;
}

export const TuitionCalculator: React.FC<TuitionCalculatorProps> = ({
  formData,
  onChange,
}) => {
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'concessions' | 'housing' | 'amenities' | 'payment'>('concessions');

  const selectedCourse =
    COURSES.find(
      (c) => c.shortName === formData.course || c.id === formData.course
    ) || COURSES[0];

  const currentCurrency = formData.currency || 'USD';
  const currencyObj =
    CURRENCY_RATES.find((c) => c.code === currentCurrency) || CURRENCY_RATES[0];
  const rate = currencyObj.rate;
  const symbol = currencyObj.symbol;

  const baseTuitionUsd = selectedCourse.baseTuition || 4000;
  const currentTierId = formData.scholarshipTier || 'none';
  const selectedTier =
    SCHOLARSHIP_TIERS.find((t) => t.id === currentTierId) || SCHOLARSHIP_TIERS[0];

  const scholarshipDiscountUsd = Math.round(
    (baseTuitionUsd * selectedTier.discountPercent) / 100
  );

  const alumniDiscountUsd = formData.alumniLegacyWaiver
    ? Math.round(baseTuitionUsd * 0.1)
    : 0;

  // Housing cost
  const selectedDormId = formData.dormTier || (formData.hostelRequired ? 'shared_4' : 'none');
  const dormObj =
    DORM_TIERS.find((d) => d.id === selectedDormId) || DORM_TIERS[0];
  const dormCostUsd = dormObj.costUsd;

  // Meal cost
  const selectedMealId = formData.mealPlan || 'none';
  const mealObj =
    MEAL_PLANS.find((m) => m.id === selectedMealId) || MEAL_PLANS[0];
  const mealCostUsd = mealObj.costUsd;

  const transportCostUsd = formData.transportRequired ? 250 : 0;
  const labCostUsd = formData.labAccessRequired ? 180 : 0;
  const healthCostUsd = formData.healthInsurance ? 160 : 0;
  const libraryCostUsd = formData.libraryAccessPass ? 90 : 0;

  const amenitiesTotalUsd =
    dormCostUsd +
    mealCostUsd +
    transportCostUsd +
    labCostUsd +
    healthCostUsd +
    libraryCostUsd;

  const grossTuitionUsd =
    baseTuitionUsd - scholarshipDiscountUsd - alumniDiscountUsd;

  // Payment plan rebate
  const selectedPlanId = formData.paymentPlan || 'full';
  const planObj =
    PAYMENT_PLANS.find((p) => p.id === selectedPlanId) || PAYMENT_PLANS[0];
  const planRebateUsd =
    planObj.id === 'full' ? Math.round(grossTuitionUsd * planObj.discountRate) : 0;

  const finalEstimatedSemesterFeeUsd =
    grossTuitionUsd - planRebateUsd + amenitiesTotalUsd;

  // Converted value for display
  const formatCur = (valUsd: number) => {
    const converted = Math.round(valUsd * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  // Sync with formData.estimatedFee
  React.useEffect(() => {
    if (formData.estimatedFee !== finalEstimatedSemesterFeeUsd) {
      onChange('estimatedFee', finalEstimatedSemesterFeeUsd);
    }
  }, [finalEstimatedSemesterFeeUsd]);

  const installmentAmountUsd = Math.round(
    finalEstimatedSemesterFeeUsd / (planObj.installmentsCount || 1)
  );

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 p-5 rounded-3xl border border-blue-200/80 shadow-xs space-y-4">
      {/* Top Banner & Currency Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-blue-100/80 pb-4 gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                Semester Tuition & Financial Planner
              </h4>
              <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                Interactive
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Live estimate for <span className="font-semibold text-slate-700">{selectedCourse.name}</span> ({selectedCourse.creditsPerSemester || 20} credits)
            </p>
          </div>
        </div>

        {/* Currency Switcher & View Invoice Button */}
        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          {/* Currency Switcher */}
          <div className="inline-flex items-center bg-white rounded-xl p-1 border border-slate-200 shadow-2xs">
            <Coins className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1" />
            {CURRENCY_RATES.map((curr) => {
              const isCurrSelected = (formData.currency || 'USD') === curr.code;
              return (
                <button
                  key={curr.code}
                  type="button"
                  onClick={() => onChange('currency', curr.code)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    isCurrSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                  title={curr.label}
                >
                  {curr.code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowInvoiceModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-blue-700 font-semibold border border-blue-200 rounded-xl text-xs shadow-2xs transition-colors cursor-pointer"
            title="Generate print-ready tuition estimate statement"
          >
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Fee Invoice Slip</span>
          </button>
        </div>
      </div>

      {/* Hero Financial Readout */}
      <div className="bg-white rounded-2xl p-4 border border-blue-100 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs divide-x divide-slate-100">
          <div className="pr-2">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Base Tuition</span>
            <span className="text-sm font-bold text-slate-800 font-mono">{formatCur(baseTuitionUsd)}</span>
            <span className="text-[9px] text-slate-400 block">{selectedCourse.creditsPerSemester || 20} Credit Hours</span>
          </div>

          <div className="px-2">
            <span className="text-[10px] text-emerald-600 block uppercase font-bold">Scholarship / Aid</span>
            <span className="text-sm font-bold text-emerald-600 font-mono">
              {scholarshipDiscountUsd + alumniDiscountUsd > 0
                ? `-${formatCur(scholarshipDiscountUsd + alumniDiscountUsd)}`
                : 'None'}
            </span>
            <span className="text-[9px] text-emerald-700 block font-medium">
              {selectedTier.discountPercent > 0 ? `${selectedTier.discountPercent}% Merit` : 'Standard'}
            </span>
          </div>

          <div className="px-2">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Housing & Living</span>
            <span className="text-sm font-bold text-slate-800 font-mono">
              {dormCostUsd + mealCostUsd > 0 ? `+${formatCur(dormCostUsd + mealCostUsd)}` : 'Off-Campus'}
            </span>
            <span className="text-[9px] text-slate-400 block">{dormObj.name.split(' ')[0]}</span>
          </div>

          <div className="pl-2">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Facilities / Pass</span>
            <span className="text-sm font-bold text-slate-800 font-mono">
              +{formatCur(transportCostUsd + labCostUsd + healthCostUsd + libraryCostUsd)}
            </span>
            <span className="text-[9px] text-slate-400 block">Labs & Campus Transit</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 text-white px-4 py-3 rounded-xl text-right shrink-0 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-blue-200 block">
            Net Semester Estimate
          </span>
          <span className="text-xl font-black font-mono tracking-tight text-white">
            {formatCur(finalEstimatedSemesterFeeUsd)}
          </span>
          <div className="text-[10px] text-blue-200 mt-0.5">
            {planObj.installmentsCount > 1
              ? `${planObj.installmentsCount} payments of ${formatCur(installmentAmountUsd)}`
              : 'Includes 5% upfront rebate'}
          </div>
        </div>
      </div>

      {/* Interactive Tabs for Fine Customization */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2 overflow-x-auto text-xs font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab('concessions')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'concessions'
              ? 'bg-blue-600 text-white shadow-2xs font-bold'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Percent className="w-3.5 h-3.5" />
          <span>Merit Concession & Grants</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('housing')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'housing'
              ? 'bg-blue-600 text-white shadow-2xs font-bold'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Home className="w-3.5 h-3.5" />
          <span>Housing & Meal Dining</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('amenities')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'amenities'
              ? 'bg-blue-600 text-white shadow-2xs font-bold'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Facilities & Passes</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('payment')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'payment'
              ? 'bg-blue-600 text-white shadow-2xs font-bold'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Payment Schedule & Plan</span>
        </button>
      </div>

      {/* TAB 1: SCHOLARSHIP & CONCESSION */}
      {activeTab === 'concessions' && (
        <div className="space-y-3 animate-in fade-in duration-150">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SCHOLARSHIP_TIERS.map((tier) => {
              const isSelected = (formData.scholarshipTier || 'none') === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onChange('scholarshipTier', tier.id)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'border-white bg-white text-blue-600'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5" />}
                  </div>
                  <div className="text-xs flex-1">
                    <div className="font-bold flex items-center justify-between gap-1">
                      <span>{tier.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {tier.discountPercent > 0 ? `-${tier.discountPercent}%` : 'Standard'}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] mt-0.5 leading-snug ${
                        isSelected ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {tier.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sibling / Alumni Legacy Concession Checkbox */}
          <label className="p-3 bg-white rounded-2xl border border-slate-200 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors">
            <input
              type="checkbox"
              checked={!!formData.alumniLegacyWaiver}
              onChange={(e) => onChange('alumniLegacyWaiver', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <div className="text-xs">
              <span className="font-bold text-slate-800">
                Alumni / Sibling Legacy Concession (Additional -10% Tuition Waiver)
              </span>
              <span className="text-[11px] text-slate-500 block">
                Applicable for applicants with a sibling currently enrolled or a parent who graduated from this university.
              </span>
            </div>
          </label>
        </div>
      )}

      {/* TAB 2: HOUSING & LIVING */}
      {activeTab === 'housing' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Select Campus Housing Option:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DORM_TIERS.map((dorm) => {
                const isDormSelected = selectedDormId === dorm.id;
                return (
                  <button
                    key={dorm.id}
                    type="button"
                    onClick={() => {
                      onChange('dormTier', dorm.id);
                      onChange('hostelRequired', dorm.id !== 'none');
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isDormSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span>{dorm.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                          isDormSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-blue-50 text-blue-800'
                        }`}
                      >
                        {dorm.costUsd > 0 ? `+${formatCur(dorm.costUsd)}/sem` : 'Free / $0'}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] ${
                        isDormSelected ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {dorm.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
              <Utensils className="w-3.5 h-3.5 text-orange-600" />
              <span>Campus Dining Meal Plan:</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {MEAL_PLANS.map((meal) => {
                const isMealSelected = selectedMealId === meal.id;
                return (
                  <button
                    key={meal.id}
                    type="button"
                    onClick={() => onChange('mealPlan', meal.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isMealSelected
                        ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center justify-between mb-1">
                      <span>{meal.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                          isMealSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-orange-50 text-orange-800'
                        }`}
                      >
                        {meal.costUsd > 0 ? `+${formatCur(meal.costUsd)}` : '$0'}
                      </span>
                    </div>
                    <p
                      className={`text-[10px] ${
                        isMealSelected ? 'text-orange-100' : 'text-slate-500'
                      }`}
                    >
                      {meal.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AMENITIES & PASSES */}
      {activeTab === 'amenities' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 animate-in fade-in duration-150">
          {/* Transit Pass */}
          <label
            className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
              formData.transportRequired
                ? 'bg-blue-50 border-blue-400 text-blue-900 ring-1 ring-blue-400'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <input
              type="checkbox"
              checked={!!formData.transportRequired}
              onChange={(e) => onChange('transportRequired', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mt-0.5"
            />
            <div className="text-xs">
              <div className="font-bold flex items-center justify-between">
                <span>Campus & Metro Transit Pass</span>
                <span className="text-[10px] font-mono text-blue-700 font-bold">
                  +{formatCur(250)}/sem
                </span>
              </div>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                Unlimited shuttle bus between campus, city center, and metro stops.
              </span>
            </div>
          </label>

          {/* Cloud Lab */}
          <label
            className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
              formData.labAccessRequired
                ? 'bg-blue-50 border-blue-400 text-blue-900 ring-1 ring-blue-400'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <input
              type="checkbox"
              checked={!!formData.labAccessRequired}
              onChange={(e) => onChange('labAccessRequired', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mt-0.5"
            />
            <div className="text-xs">
              <div className="font-bold flex items-center justify-between">
                <span>High-Perf Cloud & AI Lab Pass</span>
                <span className="text-[10px] font-mono text-blue-700 font-bold">
                  +{formatCur(180)}/sem
                </span>
              </div>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                GPU compute credits, 24/7 robotics lab badge access, and cloud sandbox.
              </span>
            </div>
          </label>

          {/* Health Insurance */}
          <label
            className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
              formData.healthInsurance
                ? 'bg-blue-50 border-blue-400 text-blue-900 ring-1 ring-blue-400'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <input
              type="checkbox"
              checked={!!formData.healthInsurance}
              onChange={(e) => onChange('healthInsurance', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mt-0.5"
            />
            <div className="text-xs">
              <div className="font-bold flex items-center justify-between">
                <span>Student Health & Dental Cover</span>
                <span className="text-[10px] font-mono text-blue-700 font-bold">
                  +{formatCur(160)}/sem
                </span>
              </div>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                On-campus infirmary coverage, prescription subsidies, and accidental injury policy.
              </span>
            </div>
          </label>

          {/* Library Book Bank */}
          <label
            className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
              formData.libraryAccessPass
                ? 'bg-blue-50 border-blue-400 text-blue-900 ring-1 ring-blue-400'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <input
              type="checkbox"
              checked={!!formData.libraryAccessPass}
              onChange={(e) => onChange('libraryAccessPass', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mt-0.5"
            />
            <div className="text-xs">
              <div className="font-bold flex items-center justify-between">
                <span>Library Book Bank & Digital Journals</span>
                <span className="text-[10px] font-mono text-blue-700 font-bold">
                  +{formatCur(90)}/sem
                </span>
              </div>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                Complete semester textbook physical rental kit + ACM/IEEE research access.
              </span>
            </div>
          </label>
        </div>
      )}

      {/* TAB 4: PAYMENT SCHEDULE & PLAN */}
      {activeTab === 'payment' && (
        <div className="space-y-3 animate-in fade-in duration-150">
          <label className="block text-xs font-bold text-slate-700">
            Select Your Preferred Tuition Payment Schedule:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {PAYMENT_PLANS.map((plan) => {
              const isPlanSelected = selectedPlanId === plan.id;
              const perInst = Math.round(
                finalEstimatedSemesterFeeUsd / (plan.installmentsCount || 1)
              );

              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => onChange('paymentPlan', plan.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isPlanSelected
                      ? 'bg-indigo-900 text-white border-indigo-900 shadow-md ring-2 ring-indigo-500/50'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isPlanSelected
                          ? 'bg-indigo-700 text-indigo-100'
                          : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span className="font-mono font-bold text-xs">
                      {plan.installmentsCount === 1 ? '1x' : `${plan.installmentsCount}x Split`}
                    </span>
                  </div>

                  <div className="font-bold text-xs">{plan.name}</div>
                  <p
                    className={`text-[10px] mt-1 line-clamp-2 ${
                      isPlanSelected ? 'text-indigo-200' : 'text-slate-500'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-3 pt-2 border-t border-indigo-100/20 flex items-center justify-between">
                    <span
                      className={`text-[10px] uppercase ${
                        isPlanSelected ? 'text-indigo-300' : 'text-slate-400'
                      }`}
                    >
                      Per Payment
                    </span>
                    <span
                      className={`font-mono font-bold text-sm ${
                        isPlanSelected ? 'text-white' : 'text-indigo-900'
                      }`}
                    >
                      {formatCur(perInst)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Action Footer Strip */}
      <div className="bg-white/90 backdrop-blur-xs p-3 rounded-2xl border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            Bank Education Loan Assistance & Bursar Fee Breakdown letters can be generated anytime.
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowInvoiceModal(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer text-xs"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>View & Print Official Fee Invoice</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Invoice Modal */}
      {showInvoiceModal && (
        <FeeInvoiceModal
          formData={formData}
          onClose={() => setShowInvoiceModal(false)}
        />
      )}
    </div>
  );
};
