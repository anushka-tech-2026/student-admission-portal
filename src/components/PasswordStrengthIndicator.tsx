import React from 'react';
import { Check, X, Shield, ShieldAlert, ShieldCheck } from 'lucide-react';

interface PasswordStrengthIndicatorProps {
  password?: string;
  confirmPassword?: string;
}

export const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({
  password = '',
  confirmPassword = '',
}) => {
  if (!password) return null;

  const checks = [
    { label: 'At least 8 characters', pass: password.length >= 8 },
    { label: 'Contains uppercase letter (A-Z)', pass: /[A-Z]/.test(password) },
    { label: 'Contains lowercase letter (a-z)', pass: /[a-z]/.test(password) },
    { label: 'Contains a number (0-9)', pass: /[0-9]/.test(password) },
    { label: 'Contains special character (!@#$%^&*)', pass: /[^A-Za-z0-9]/.test(password) },
  ];

  const passedCount = checks.filter((c) => c.pass).length;

  let strengthLabel = 'Weak';
  let strengthColor = 'bg-rose-500 text-rose-700';
  let barWidth = 'w-1/4 bg-rose-500';

  if (passedCount >= 5) {
    strengthLabel = 'Very Strong';
    strengthColor = 'bg-emerald-600 text-emerald-700';
    barWidth = 'w-full bg-emerald-500';
  } else if (passedCount >= 4) {
    strengthLabel = 'Strong';
    strengthColor = 'bg-emerald-500 text-emerald-700';
    barWidth = 'w-3/4 bg-emerald-500';
  } else if (passedCount >= 3) {
    strengthLabel = 'Medium';
    strengthColor = 'bg-amber-500 text-amber-700';
    barWidth = 'w-1/2 bg-amber-500';
  } else if (passedCount >= 2) {
    strengthLabel = 'Fair';
    strengthColor = 'bg-orange-500 text-orange-700';
    barWidth = 'w-1/3 bg-orange-500';
  }

  const isMatching = confirmPassword ? password === confirmPassword : null;

  return (
    <div className="mt-2.5 p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-semibold text-slate-700">
          <Shield className="w-3.5 h-3.5 text-blue-600" />
          <span>Password Strength:</span>
          <span className={`font-bold ${passedCount >= 4 ? 'text-emerald-600' : passedCount >= 3 ? 'text-amber-600' : 'text-rose-600'}`}>
            {strengthLabel}
          </span>
        </div>
        <span className="text-slate-500 font-medium">{passedCount}/5 criteria</span>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
        <div className={`h-full transition-all duration-300 ${barWidth}`} />
      </div>

      {/* Checklist grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
        {checks.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
              item.pass ? 'text-emerald-700' : 'text-slate-400'
            }`}
          >
            {item.pass ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <X className="w-3.5 h-3.5 text-slate-300 shrink-0" />
            )}
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Matching status */}
      {confirmPassword !== '' && (
        <div
          className={`flex items-center gap-1.5 pt-1 border-t border-slate-200 text-xs font-semibold ${
            isMatching ? 'text-emerald-600' : 'text-rose-600'
          }`}
        >
          {isMatching ? (
            <>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Passwords match perfectly!</span>
            </>
          ) : (
            <>
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Passwords do not match yet</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};
