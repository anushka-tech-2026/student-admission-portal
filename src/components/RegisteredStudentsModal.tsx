import React, { useState } from 'react';
import {
  X,
  Search,
  Users,
  Trash2,
  Download,
  Eye,
  FileSpreadsheet,
  GraduationCap,
  Calendar,
  Phone,
  Mail,
  ShieldCheck,
  FileText,
  BarChart3,
  Award,
  Layers,
  Sparkles,
  PieChart as PieChartIcon,
  CheckCircle2,
} from 'lucide-react';
import { RegisteredStudent } from '../types';
import { COURSES } from '../data/coursesAndSkills';
import { StudentIDCard } from './StudentIDCard';
import { PrintCertificateModal } from './PrintCertificateModal';

interface RegisteredStudentsModalProps {
  students: RegisteredStudent[];
  onClose: () => void;
  onDeleteStudent: (id: string) => void;
  onClearAll: () => void;
  onEditStudent?: (student: RegisteredStudent) => void;
}

export const RegisteredStudentsModal: React.FC<RegisteredStudentsModalProps> = ({
  students,
  onClose,
  onDeleteStudent,
  onClearAll,
  onEditStudent,
}) => {
  const [activeTab, setActiveTab] = useState<'records' | 'analytics'>('records');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('ALL');
  const [viewingStudent, setViewingStudent] = useState<RegisteredStudent | null>(null);
  const [certStudent, setCertStudent] = useState<RegisteredStudent | null>(null);

  const filteredStudents = students.filter((std) => {
    const matchesSearch =
      std.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      std.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      std.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      std.phone.includes(searchTerm);

    const matchesCourse =
      selectedCourseFilter === 'ALL' || std.course === selectedCourseFilter;

    const matchesStatus =
      selectedStatusFilter === 'ALL' || std.status === selectedStatusFilter;

    return matchesSearch && matchesCourse && matchesStatus;
  });

  const handleExportCSV = () => {
    if (students.length === 0) return;
    const headers = [
      'Registration Number',
      'Full Name',
      'Course',
      'Email',
      'Phone',
      'DOB',
      'Gender',
      'Blood Group',
      'Skills',
      'Address',
      'Registration Date',
      'Status',
    ];

    const rows = students.map((s) => [
      `"${s.registrationNumber}"`,
      `"${s.fullName}"`,
      `"${s.course}"`,
      `"${s.email}"`,
      `"${s.phone}"`,
      `"${s.dateOfBirth}"`,
      `"${s.gender}"`,
      `"${s.bloodGroup || 'N/A'}"`,
      `"${(s.skills || []).join(', ')}"`,
      `"${s.address.replace(/"/g, '""')}"`,
      `"${s.registrationDate}"`,
      `"${s.status}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `Registered_Students_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Compute analytics data
  const totalStudents = students.length;
  const courseCounts: { [key: string]: number } = {};
  const genderCounts: { [key: string]: number } = { Male: 0, Female: 0, Other: 0 };
  const skillFrequency: { [key: string]: number } = {};

  students.forEach((s) => {
    if (s.course) {
      courseCounts[s.course] = (courseCounts[s.course] || 0) + 1;
    }
    if (s.gender && genderCounts[s.gender] !== undefined) {
      genderCounts[s.gender]++;
    }
    if (s.skills) {
      s.skills.forEach((sk) => {
        skillFrequency[sk] = (skillFrequency[sk] || 0) + 1;
      });
    }
  });

  const sortedSkills = Object.entries(skillFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-5 sm:p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight text-white">
                Admissions & Student Registry
              </h3>
              <p className="text-xs text-blue-200">
                {totalStudents} Candidate{totalStudents === 1 ? '' : 's'} on active university registry
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* View Switcher Tabs */}
            <div className="bg-white/10 p-1 rounded-xl flex items-center gap-1 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('records')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'records'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Records ({students.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('analytics')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'analytics'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Analytics</span>
              </button>
            </div>

            <button
              onClick={handleExportCSV}
              disabled={students.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white rounded-xl transition-colors cursor-pointer border border-white/20"
              title="Export all student records as CSV"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ================= TAB 1: RECORDS DIRECTORY ================= */}
        {activeTab === 'records' && (
          <>
            {/* Filter and Search Bar */}
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row gap-3 items-center justify-between shrink-0">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, reg ID, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-500">Course:</span>
                  <select
                    value={selectedCourseFilter}
                    onChange={(e) => setSelectedCourseFilter(e.target.value)}
                    className="bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="ALL">All Courses</option>
                    {COURSES.map((c) => (
                      <option key={c.shortName} value={c.shortName}>
                        {c.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-500">Status:</span>
                  <select
                    value={selectedStatusFilter}
                    onChange={(e) => setSelectedStatusFilter(e.target.value)}
                    className="bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="Verified">Verified</option>
                    <option value="Active">Active</option>
                  </select>
                </div>

                {students.length > 0 && (
                  <button
                    onClick={onClearAll}
                    className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2.5 py-1.5 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer ml-auto"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>

            {/* Main Records Grid */}
            <div className="p-6 overflow-y-auto flex-1 bg-slate-50/40">
              {filteredStudents.length === 0 ? (
                <div className="text-center py-16 space-y-3 bg-white rounded-2xl border border-slate-200">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                    <Users className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-bold text-slate-800">No Student Records Found</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    {searchTerm || selectedCourseFilter !== 'ALL' || selectedStatusFilter !== 'ALL'
                      ? 'No applicants match your active search or filter criteria.'
                      : 'No students have been registered yet. Complete the registration form to add students.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredStudents.map((student) => (
                    <div
                      key={student.id}
                      className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        {/* Header with Avatar & Reg ID */}
                        <div className="flex items-start gap-3">
                          <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center font-bold text-slate-700 text-sm">
                            {student.photoUrl ? (
                              <img
                                src={student.photoUrl}
                                alt={student.fullName}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <span>
                                {student.fullName
                                  .split(' ')
                                  .filter(Boolean)
                                  .slice(0, 2)
                                  .map((n) => n[0])
                                  .join('')}
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 truncate">
                                {student.registrationNumber}
                              </span>
                              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded">
                                {student.status}
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm mt-1 truncate">
                              {student.fullName}
                            </h4>
                          </div>
                        </div>

                        {/* Quick Info Rows */}
                        <div className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-100">
                          <div className="flex items-center justify-between text-slate-700 font-medium">
                            <span>Course:</span>
                            <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                              {student.course}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 truncate text-slate-500">
                            <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{student.email}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{student.phone}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>DOB: {student.dateOfBirth}</span>
                          </div>
                        </div>

                        {/* Skills preview */}
                        {student.skills && student.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {student.skills.slice(0, 3).map((s) => (
                              <span
                                key={s}
                                className="bg-slate-100 text-slate-600 text-[10px] px-1.5 py-0.5 rounded font-medium"
                              >
                                {s}
                              </span>
                            ))}
                            {student.skills.length > 3 && (
                              <span className="text-[10px] text-slate-400 font-medium self-center">
                                +{student.skills.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Card Action Buttons */}
                      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setViewingStudent(student)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-2 py-1.5 rounded-lg transition-colors cursor-pointer"
                            title="View digital ID card"
                          >
                            <Eye className="w-3 h-3" />
                            <span>ID Card</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setCertStudent(student)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2 py-1.5 rounded-lg transition-colors cursor-pointer"
                            title="View official Admission Letter / Certificate"
                          >
                            <Award className="w-3 h-3 text-amber-600" />
                            <span>Certificate</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-0.5">
                          {onEditStudent && (
                            <button
                              type="button"
                              onClick={() => {
                                onEditStudent(student);
                                onClose();
                              }}
                              className="px-2 py-1 text-[11px] font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                              title="Edit registration data"
                            >
                              Edit
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onDeleteStudent(student.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete student record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* ================= TAB 2: ADMISSIONS ANALYTICS ================= */}
        {activeTab === 'analytics' && (
          <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50/40">
            {/* Top Stat Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Total Registrations
                </span>
                <span className="text-2xl font-extrabold text-slate-900 mt-1 block">
                  {totalStudents}
                </span>
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                  <CheckCircle2 className="w-3 h-3" /> 100% Processed
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Active Courses
                </span>
                <span className="text-2xl font-extrabold text-blue-600 mt-1 block">
                  {Object.keys(courseCounts).length}
                </span>
                <span className="text-[11px] text-slate-500 font-medium mt-1 block">
                  Across 5 Departments
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Gender Diversity
                </span>
                <span className="text-xs font-bold text-slate-800 mt-2 block space-y-0.5">
                  <span className="text-blue-600">{genderCounts.Male || 0} Male</span> •{' '}
                  <span className="text-purple-600">{genderCounts.Female || 0} Female</span>
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">Balanced intake</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Average Skills / Student
                </span>
                <span className="text-2xl font-extrabold text-indigo-600 mt-1 block">
                  {totalStudents > 0
                    ? (
                        students.reduce((acc, s) => acc + (s.skills?.length || 0), 0) /
                        totalStudents
                      ).toFixed(1)
                    : 0}
                </span>
                <span className="text-[11px] text-slate-500 font-medium mt-1 block">
                  Technical readiness
                </span>
              </div>
            </div>

            {/* Visual Charts / Breakdown Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Course Distribution */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                    Enrollment Distribution by Degree Course
                  </h4>
                  <span className="text-xs text-slate-400 font-mono">
                    {totalStudents} applicants
                  </span>
                </div>

                <div className="space-y-3">
                  {COURSES.map((course) => {
                    const count = courseCounts[course.shortName] || 0;
                    const percent =
                      totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;

                    return (
                      <div key={course.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                          <span>{course.name}</span>
                          <span className="font-mono text-slate-500">
                            {count} ({percent}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Tech Skills Ranking */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Most Prevalent Competencies & Skills
                  </h4>
                  <span className="text-xs text-slate-400 font-mono">Verified tags</span>
                </div>

                <div className="space-y-2.5">
                  {sortedSkills.length === 0 ? (
                    <p className="text-xs text-slate-400 italic py-4 text-center">
                      No skills recorded yet.
                    </p>
                  ) : (
                    sortedSkills.map(([skill, freq]) => {
                      const percent = Math.round((freq / totalStudents) * 100);
                      return (
                        <div key={skill} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                            <span className="font-medium text-slate-800">{skill}</span>
                            <span className="font-mono text-slate-500">
                              {freq} student{freq === 1 ? '' : 's'} ({percent}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full transition-all duration-500"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Viewing Specific Student ID Modal Preview */}
        {viewingStudent && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h4 className="font-bold text-slate-900 text-base">Digital Identity Badge</h4>
                <button
                  onClick={() => setViewingStudent(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-full cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-2 flex justify-center">
                <StudentIDCard
                  formData={viewingStudent}
                  registrationNumber={viewingStudent.registrationNumber}
                  isRegistered={true}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setCertStudent(viewingStudent);
                  }}
                  className="px-4 py-2 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer"
                >
                  View Admission Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setViewingStudent(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Print Certificate Modal */}
        {certStudent && (
          <PrintCertificateModal
            student={certStudent}
            onClose={() => setCertStudent(null)}
          />
        )}
      </div>
    </div>
  );
};
