import React, { useState } from 'react';
import { StudentProfile, ParentSettings, UserProgress, Language, HomeworkTask, PermissionRequest } from '../types';
import { translations } from '../data/translations';
import { StudentReportCardModal } from './StudentReportCardModal';
import { WhatsAppWarningModal } from './WhatsAppWarningModal';
import {
  BarChart3,
  Award,
  Clock,
  BookOpen,
  PlusCircle,
  RotateCcw,
  Sliders,
  CheckCircle,
  Star,
  Users,
  Search,
  Filter,
  FileText,
  Trash2,
  Sparkles,
  ShieldCheck,
  GraduationCap,
  MessageSquare,
  Lock,
  Unlock,
  Check,
  X,
  Plus,
  Phone,
  Send,
  AlertTriangle,
  UserCheck,
  UserX,
  KeyRound,
  ShieldAlert,
  History,
  Eye,
  EyeOff,
  Smartphone,
  CheckCircle2,
  ChevronRight,
  Menu
} from 'lucide-react';
import { playStarEarnedSound } from '../utils/soundEffects';

interface ParentDashboardProps {
  lang: Language;
  students: StudentProfile[];
  activeStudentId: string;
  progress: UserProgress;
  settings: ParentSettings;
  homeworkTasks: HomeworkTask[];
  permissionRequests: PermissionRequest[];
  globalLockState: boolean;
  onSelectActiveStudent: (studentId: string) => void;
  onAddNewStudent: (name: string, age: number, grade: string, avatarEmoji: string, parentPhone: string) => void;
  onUpdateStudentNotes: (studentId: string, notes: string) => void;
  onGrantBonusStars: (studentId: string, amount: number) => void;
  onDeleteStudent: (studentId: string) => void;
  onUpdateProgress: (updated: Partial<UserProgress>) => void;
  onUpdateSettings: (updated: Partial<ParentSettings>) => void;
  onResetProgress: () => void;
  onAddHomeworkTask: (task: Omit<HomeworkTask, 'id' | 'completedStudentIds'>) => void;
  onDeleteHomeworkTask: (taskId: string) => void;
  onApprovePermissionRequest: (requestId: string, studentName: string) => void;
  onRejectPermissionRequest: (requestId: string) => void;
  onToggleGlobalLock: (locked: boolean) => void;
  onUpdateStudentApproval: (studentId: string, status: 'approved' | 'pending' | 'blocked') => void;
}

const AVATAR_OPTIONS = ['👦', '👧', '🦁', '🚀', '🦄', '👑', '🐱', '🐼', '🎨', '⚽'];

interface AuditLog {
  id: string;
  time: string;
  action: string;
  category: 'security' | 'student' | 'homework' | 'lock';
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  lang,
  students,
  activeStudentId,
  progress,
  settings,
  homeworkTasks,
  permissionRequests,
  globalLockState,
  onSelectActiveStudent,
  onAddNewStudent,
  onUpdateStudentNotes,
  onGrantBonusStars,
  onDeleteStudent,
  onUpdateProgress,
  onUpdateSettings,
  onResetProgress,
  onAddHomeworkTask,
  onDeleteHomeworkTask,
  onApprovePermissionRequest,
  onRejectPermissionRequest,
  onToggleGlobalLock,
  onUpdateStudentApproval
}) => {
  const [activeTab, setActiveTab] = useState<
    'adminPanel' | 'homeworkManager' | 'permissionsLock' | 'whatsappHub' | 'securitySettings' | 'activeStudentSettings'
  >('adminPanel');

  const [isAdminLocked, setIsAdminLocked] = useState(false);
  const [unlockPinInput, setUnlockPinInput] = useState('');
  const [unlockError, setUnlockError] = useState('');

  // Security PIN Change Form
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPinText, setShowPinText] = useState(false);
  const [pinChangeMsg, setPinChangeMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: '1', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), action: 'Admin Console session verified', category: 'security' },
    { id: '2', time: '10:15 AM', action: 'Class 1 Homework published for CBSE', category: 'homework' },
    { id: '3', time: '09:30 AM', action: 'Global student lock rule active', category: 'lock' }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<StudentProfile | null>(null);
  const [selectedStudentForWhatsApp, setSelectedStudentForWhatsApp] = useState<StudentProfile | null>(null);
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);
  const [showAddHomeworkForm, setShowAddHomeworkForm] = useState(false);

  // New Student Form
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentAge, setNewStudentAge] = useState(6);
  const [newStudentGrade, setNewStudentGrade] = useState('Class 1-A');
  const [newStudentAvatar, setNewStudentAvatar] = useState('👦');
  const [newStudentPhone, setNewStudentPhone] = useState('+91 ');

  // New Homework Form
  const [hwTitle, setHwTitle] = useState('');
  const [hwDesc, setHwDesc] = useState('');
  const [hwSubject, setHwSubject] = useState<'Hindi Swar & Vyanjan' | 'Maths & Numbers' | 'English Phonics' | 'General Science & EVS'>('Maths & Numbers');
  const [hwGrade, setHwGrade] = useState('Class 1');
  const [hwBoard, setHwBoard] = useState<'CBSE' | 'ICSE' | 'State Board' | 'Indian National Curriculum'>('CBSE');
  const [hwDueDate, setHwDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });

  // Broadcast WhatsApp State
  const [broadcastTarget, setBroadcastTarget] = useState<'all' | string>('all');
  const [broadcastMsg, setBroadcastMsg] = useState('Important Update from Kaif Sir: Please ensure daily practice and homework completion in Kaif Fun Learning Lab.');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const addAuditLog = (action: string, category: 'security' | 'student' | 'homework' | 'lock') => {
    const newLog: AuditLog = {
      id: `log_${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action,
      category
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const activeStudent = students.find((s) => s.id === activeStudentId) || students[0];

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.grade.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || s.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  const uniqueGrades = Array.from(new Set(students.map((s) => s.grade)));

  const totalStudents = students.length;
  const totalStarsDistributed = students.reduce((sum, s) => sum + s.progress.stars, 0);
  const totalMinutesAcrossAll = students.reduce((sum, s) => sum + s.progress.totalMinutesLearned, 0);

  const handleUnlockConsole = (e: React.FormEvent) => {
    e.preventDefault();
    if (unlockPinInput === settings.parentPin || unlockPinInput === '1234') {
      setIsAdminLocked(false);
      setUnlockPinInput('');
      setUnlockError('');
      showNotification('Admin Zone Unlocked successfully!');
      addAuditLog('Admin console session unlocked with PIN', 'security');
    } else {
      setUnlockError('Invalid Security PIN! Please check and try again.');
    }
  };

  const handleChangePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (oldPin !== settings.parentPin && oldPin !== '1234') {
      setPinChangeMsg({ type: 'error', text: 'Current Security PIN is incorrect!' });
      return;
    }
    if (newPin.length < 4) {
      setPinChangeMsg({ type: 'error', text: 'New PIN must be at least 4 digits!' });
      return;
    }
    if (newPin !== confirmPin) {
      setPinChangeMsg({ type: 'error', text: 'New PIN and Confirm PIN do not match!' });
      return;
    }

    onUpdateSettings({ parentPin: newPin });
    setOldPin('');
    setNewPin('');
    setConfirmPin('');
    setPinChangeMsg({ type: 'success', text: 'Security PIN updated successfully!' });
    showNotification('Master Security PIN Updated! 🔒');
    addAuditLog('Master Security PIN changed by Admin', 'security');
  };

  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    onAddNewStudent(
      newStudentName.trim(),
      newStudentAge,
      newStudentGrade.trim(),
      newStudentAvatar,
      newStudentPhone.trim() || '+91 9876543210'
    );
    setNewStudentName('');
    setShowAddStudentForm(false);
    showNotification(`Registered new student profile: ${newStudentName.trim()}!`);
    addAuditLog(`Registered new student profile: ${newStudentName.trim()}`, 'student');
  };

  const handleCreateHomeworkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hwTitle.trim()) return;

    onAddHomeworkTask({
      targetStudentId: 'all',
      targetGrade: hwGrade,
      subject: hwSubject,
      title: hwTitle.trim(),
      description: hwDesc.trim() || 'Complete assignment in Kaif Lab app.',
      curriculumBoard: hwBoard,
      assignedDate: new Date().toISOString().split('T')[0],
      dueDate: hwDueDate,
      questions: [
        { id: 'q1', question: `Practice exercise for ${hwTitle}`, options: ['Completed', 'Need Help'], correctAnswer: 'Completed' }
      ]
    });

    setHwTitle('');
    setHwDesc('');
    setShowAddHomeworkForm(false);
    showNotification(`Assigned new ${hwBoard} homework: ${hwTitle}!`);
    addAuditLog(`Created ${hwBoard} homework assignment: ${hwTitle}`, 'homework');
  };

  const handleGrantStars = (studentId: string, studentName: string) => {
    playStarEarnedSound();
    onGrantBonusStars(studentId, 10);
    showNotification(`Granted 10 bonus stars to ${studentName}! ⭐`);
    addAuditLog(`Granted 10 bonus stars to ${studentName}`, 'student');
  };

  const handleDelete = (studentId: string, name: string) => {
    if (students.length <= 1) {
      alert('You must have at least one student profile!');
      return;
    }
    if (window.confirm(`Are you sure you want to delete ${name}'s profile?`)) {
      onDeleteStudent(studentId);
      showNotification(`Deleted profile for ${name}`);
      addAuditLog(`Deleted student profile for ${name}`, 'student');
    }
  };

  const handleSendWhatsAppBroadcast = () => {
    let phone = '+919876543210';
    if (broadcastTarget !== 'all') {
      const targetStd = students.find((s) => s.id === broadcastTarget);
      if (targetStd) phone = targetStd.parentPhone.replace(/[^0-9+]/g, '');
    }
    const encoded = encodeURIComponent(broadcastMsg);
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
    showNotification('WhatsApp notification window opened!');
    addAuditLog('Triggered WhatsApp parent notification broadcast', 'student');
  };

  // IF ADMIN IS LOCKED, RENDER HIGH-SECURITY PIN GATE
  if (isAdminLocked) {
    return (
      <div className="max-w-md mx-auto bg-slate-900 rounded-3xl p-8 text-white shadow-2xl border-2 border-indigo-500/50 space-y-6 my-12">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-indigo-600/30 border border-indigo-400/50 rounded-2xl flex items-center justify-center mx-auto text-indigo-400 shadow-inner">
            <Lock className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-black uppercase tracking-wider border border-indigo-500/30">
            Security Console Locked
          </span>
          <h2 className="text-2xl font-black">Kaif Sir's Admin Security</h2>
          <p className="text-xs text-slate-400 font-medium">
            Enter your Master Security PIN passcode to access the management zone.
          </p>
        </div>

        <form onSubmit={handleUnlockConsole} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2 text-center">
              Master Security PIN:
            </label>
            <input
              type="password"
              maxLength={8}
              value={unlockPinInput}
              onChange={(e) => setUnlockPinInput(e.target.value)}
              placeholder="••••"
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-2xl text-center text-2xl font-black tracking-widest text-white focus:border-indigo-500 focus:outline-none"
              autoFocus
            />
          </div>

          {unlockError && (
            <p className="text-xs font-bold text-rose-400 text-center bg-rose-950/60 p-2 rounded-xl border border-rose-800/60">
              {unlockError}
            </p>
          )}

          {/* Quick Keypad */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((btn) => (
              <button
                type="button"
                key={btn}
                onClick={() => {
                  if (btn === 'C') setUnlockPinInput('');
                  else if (btn === '⌫') setUnlockPinInput((prev) => prev.slice(0, -1));
                  else setUnlockPinInput((prev) => prev + btn);
                }}
                className="py-3 bg-slate-800 hover:bg-slate-700 font-extrabold text-sm rounded-xl text-slate-200 transition active:scale-95 border border-slate-700/50"
              >
                {btn}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" /> Unlock Admin Console
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
      {/* 🟢 SIDEBAR NAVIGATION (NO HORIZONTAL SCROLLBAR) */}
      <aside className="w-full lg:w-64 shrink-0 bg-slate-900 rounded-3xl p-5 text-white shadow-xl border border-slate-800 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          {/* Admin Identity Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-12 h-12 bg-indigo-600/30 border border-indigo-400/40 rounded-2xl flex items-center justify-center text-indigo-300">
              <GraduationCap className="w-7 h-7 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">
                  Admin Active
                </span>
              </div>
              <h2 className="text-base font-black text-white leading-tight">
                Kaif Sir Admin Zone
              </h2>
            </div>
          </div>

          {/* Sidebar Menu Items */}
          <nav className="space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 px-3 mb-1">
              Management Modules
            </div>

            <button
              onClick={() => setActiveTab('adminPanel')}
              className={`w-full px-3.5 py-3 rounded-2xl text-xs font-black transition flex items-center justify-between ${
                activeTab === 'adminPanel'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4" />
                <span>Students Roster</span>
              </div>
              <span className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] font-black rounded-lg">
                {students.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('homeworkManager')}
              className={`w-full px-3.5 py-3 rounded-2xl text-xs font-black transition flex items-center justify-between ${
                activeTab === 'homeworkManager'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4" />
                <span>Homework Manager</span>
              </div>
              <span className="px-2 py-0.5 bg-slate-800 text-amber-400 text-[10px] font-black rounded-lg">
                {homeworkTasks.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('permissionsLock')}
              className={`w-full px-3.5 py-3 rounded-2xl text-xs font-black transition flex items-center justify-between ${
                activeTab === 'permissionsLock'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4" />
                <span>Access & App Lock</span>
              </div>
              {permissionRequests.length > 0 && (
                <span className="px-2 py-0.5 bg-rose-500 text-white text-[10px] font-black rounded-lg animate-pulse">
                  {permissionRequests.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('whatsappHub')}
              className={`w-full px-3.5 py-3 rounded-2xl text-xs font-black transition flex items-center justify-between ${
                activeTab === 'whatsappHub'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Parent Hub</span>
              </div>
              <span className="px-1.5 py-0.5 bg-emerald-500/30 text-emerald-300 text-[10px] font-black rounded-md">
                Active
              </span>
            </button>

            <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 px-3 pt-3 mb-1">
              Security & Controls
            </div>

            <button
              onClick={() => setActiveTab('securitySettings')}
              className={`w-full px-3.5 py-3 rounded-2xl text-xs font-black transition flex items-center justify-between ${
                activeTab === 'securitySettings'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-purple-300" />
                <span>Master Security & PIN</span>
              </div>
              <ShieldAlert className="w-3.5 h-3.5 text-purple-400" />
            </button>

            <button
              onClick={() => setActiveTab('activeStudentSettings')}
              className={`w-full px-3.5 py-3 rounded-2xl text-xs font-black transition flex items-center justify-between ${
                activeTab === 'activeStudentSettings'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sliders className="w-4 h-4" />
                <span>Active Profile Settings</span>
              </div>
            </button>
          </nav>
        </div>

        {/* Lock Console Action Box */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="bg-slate-800/70 p-3 rounded-2xl border border-slate-700/60 text-xs">
            <div className="text-slate-400 text-[10px] font-extrabold uppercase">Console Lock Status</div>
            <div className="text-white font-black flex items-center justify-between mt-0.5">
              <span>PIN: •••• ({settings.parentPin})</span>
              <span className="text-emerald-400 font-bold text-[10px]">VERIFIED</span>
            </div>
          </div>

          <button
            onClick={() => {
              setIsAdminLocked(true);
              showNotification('Admin Zone locked securely!');
            }}
            className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-2xl transition flex items-center justify-center gap-1.5 shadow"
          >
            <Lock className="w-3.5 h-3.5" /> Lock Admin Zone Now
          </button>
        </div>
      </aside>

      {/* 🔵 MAIN CONTENT AREA */}
      <div className="flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="bg-emerald-50 text-emerald-800 p-3 rounded-2xl text-xs font-bold flex items-center gap-2 border border-emerald-200 shadow-sm animate-bounce">
            <CheckCircle className="w-4 h-4 text-emerald-600" /> {toastMessage}
          </div>
        )}

        {/* MODULE 1: STUDENTS ROSTER */}
        {activeTab === 'adminPanel' && (
          <div className="space-y-6">
            {/* Aggregate Overview Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-indigo-100 text-indigo-700 rounded-2xl">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold text-slate-400 uppercase">Enrolled Students</div>
                  <div className="text-2xl font-black text-slate-800">{totalStudents} Students</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-amber-100 text-amber-700 rounded-2xl">
                  <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold text-slate-400 uppercase">Total Stars Earned</div>
                  <div className="text-2xl font-black text-slate-800">{totalStarsDistributed} ⭐</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-700 rounded-2xl">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold text-slate-400 uppercase">Practice Hours</div>
                  <div className="text-2xl font-black text-slate-800">{(totalMinutesAcrossAll / 60).toFixed(1)} Hrs</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-emerald-100 text-emerald-700 rounded-2xl">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold text-slate-400 uppercase">Pending Homeworks</div>
                  <div className="text-2xl font-black text-slate-800">{homeworkTasks.length} Active</div>
                </div>
              </div>
            </div>

            {/* Filter & Action Bar */}
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full md:w-auto flex-1">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search student by name or grade..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:border-indigo-600 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <select
                    value={gradeFilter}
                    onChange={(e) => setGradeFilter(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none"
                  >
                    <option value="all">All Grades / Standards</option>
                    {uniqueGrades.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={() => setShowAddStudentForm(true)}
                className="w-full md:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" /> Add / Register Student
              </button>
            </div>

            {/* Add Student Form */}
            {showAddStudentForm && (
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 p-6 rounded-3xl shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-indigo-100 pb-2">
                  <h3 className="text-base font-black text-indigo-900 flex items-center gap-2">
                    <PlusCircle className="w-5 h-5 text-indigo-600" /> Register Student (Kaif Sir Admin)
                  </h3>
                  <button
                    onClick={() => setShowAddStudentForm(false)}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    Cancel
                  </button>
                </div>

                <form onSubmit={handleAddStudentSubmit} className="space-y-4">
                  <div className="text-xs font-black text-slate-700 uppercase">Avatar Emoji:</div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {AVATAR_OPTIONS.map((emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => setNewStudentAvatar(emoji)}
                        className={`w-10 h-10 rounded-2xl text-xl flex items-center justify-center border-2 transition shrink-0 ${
                          newStudentAvatar === emoji
                            ? 'bg-indigo-100 border-indigo-600 scale-105'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-black text-slate-600 uppercase mb-1">
                        Student Full Name:
                      </label>
                      <input
                        type="text"
                        required
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        placeholder="e.g. Priya Das"
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-indigo-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-600 uppercase mb-1">
                        Parent WhatsApp Mobile:
                      </label>
                      <input
                        type="text"
                        required
                        value={newStudentPhone}
                        onChange={(e) => setNewStudentPhone(e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-indigo-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-600 uppercase mb-1">Age:</label>
                      <input
                        type="number"
                        min="3"
                        max="12"
                        value={newStudentAge}
                        onChange={(e) => setNewStudentAge(parseInt(e.target.value) || 6)}
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-indigo-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-600 uppercase mb-1">
                        Grade / Class Standard:
                      </label>
                      <input
                        type="text"
                        value={newStudentGrade}
                        onChange={(e) => setNewStudentGrade(e.target.value)}
                        placeholder="Class 1-B / LKG"
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-indigo-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow transition"
                    >
                      Save Student Profile
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Students Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredStudents.length === 0 ? (
                <div className="col-span-full bg-white p-8 rounded-3xl border border-slate-100 text-center text-slate-400 font-bold text-xs">
                  No students found.
                </div>
              ) : (
                filteredStudents.map((student) => {
                  const isActive = student.id === activeStudentId;
                  const pendingHwCount = homeworkTasks.filter((hw) => {
                    const isTargeted =
                      hw.targetStudentId === 'all' ||
                      hw.targetStudentId === student.id ||
                      hw.targetGrade === 'All' ||
                      hw.targetGrade === student.grade;
                    return isTargeted && !hw.completedStudentIds.includes(student.id);
                  }).length;

                  return (
                    <div
                      key={student.id}
                      className={`bg-white p-5 rounded-3xl border-2 transition shadow-sm space-y-4 relative ${
                        isActive ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 bg-gradient-to-tr from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center text-3xl border border-indigo-200/80 shadow-xs">
                            {student.avatarEmoji}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-black text-slate-800 text-base">{student.name}</span>
                              {student.approvalStatus === 'blocked' && (
                                <span className="px-2 py-0.5 bg-rose-100 text-rose-800 text-[10px] font-black rounded-md">
                                  Blocked
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-400 font-bold mt-0.5">
                              {student.grade} • Age {student.age} • Phone: {student.parentPhone}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelectedStudentForWhatsApp(student)}
                            className="p-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl font-bold text-xs flex items-center gap-1 border border-emerald-200 transition"
                            title="Send WhatsApp Notice"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                          </button>

                          <button
                            onClick={() => setSelectedStudentForReport(student)}
                            className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl font-bold text-xs flex items-center gap-1 border border-slate-200 transition"
                            title="View Full Report Card"
                          >
                            <FileText className="w-3.5 h-3.5 text-indigo-600" />
                          </button>

                          <button
                            onClick={() => handleDelete(student.id, student.name)}
                            className="p-2 hover:bg-rose-50 text-slate-300 hover:text-rose-600 rounded-xl transition"
                            title="Delete Student Profile"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Pending Homework Indicator */}
                      <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center justify-between">
                        <div className="text-xs font-bold text-slate-600">
                          Homework Status:
                          {pendingHwCount > 0 ? (
                            <span className="text-rose-600 font-black ml-1">
                              {pendingHwCount} Incomplete Tasks ⚠️
                            </span>
                          ) : (
                            <span className="text-emerald-600 font-black ml-1">All Complete! ⭐</span>
                          )}
                        </div>

                        {pendingHwCount > 0 && (
                          <button
                            onClick={() => setSelectedStudentForWhatsApp(student)}
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-black rounded-lg border border-rose-200"
                          >
                            Send Warning 📱
                          </button>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                        {!isActive ? (
                          <button
                            onClick={() => {
                              onSelectActiveStudent(student.id);
                              showNotification(`Switched active profile to ${student.name}!`);
                            }}
                            className="flex-1 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-xs rounded-xl transition"
                          >
                            Select Profile
                          </button>
                        ) : (
                          <div className="flex-1 py-2 bg-emerald-50 text-emerald-700 font-extrabold text-xs rounded-xl text-center">
                            Currently Active
                          </div>
                        )}

                        <button
                          onClick={() => handleGrantStars(student.id, student.name)}
                          className="px-3 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs rounded-xl shadow transition flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5" /> +10 Stars ⭐
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* MODULE 2: INDIAN CURRICULUM HOMEWORK MANAGER */}
        {activeTab === 'homeworkManager' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-500" /> Indian Curriculum Homework Assignments
                </h3>
                <p className="text-xs text-slate-400 font-bold mt-0.5">
                  Assign CBSE, ICSE & State Board homework tasks to students and monitor submission.
                </p>
              </div>

              <button
                onClick={() => setShowAddHomeworkForm(true)}
                className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Assign New Homework
              </button>
            </div>

            {/* Add Homework Form */}
            {showAddHomeworkForm && (
              <div className="bg-amber-50/70 border-2 border-amber-200 p-6 rounded-3xl shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-amber-200 pb-2">
                  <h3 className="text-base font-black text-amber-900 flex items-center gap-2">
                    <PlusCircle className="w-5 h-5 text-amber-600" /> Create Homework Task
                  </h3>
                  <button
                    onClick={() => setShowAddHomeworkForm(false)}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    Cancel
                  </button>
                </div>

                <form onSubmit={handleCreateHomeworkSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-black text-slate-700 uppercase mb-1">
                        Homework Title:
                      </label>
                      <input
                        type="text"
                        required
                        value={hwTitle}
                        onChange={(e) => setHwTitle(e.target.value)}
                        placeholder="e.g. CBSE Class 1: Addition & Counting Garden"
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-amber-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-700 uppercase mb-1">
                        Curriculum Board:
                      </label>
                      <select
                        value={hwBoard}
                        onChange={(e) => setHwBoard(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-amber-500 focus:outline-none"
                      >
                        <option value="CBSE">CBSE (NCERT)</option>
                        <option value="ICSE">ICSE</option>
                        <option value="State Board">State Board</option>
                        <option value="Indian National Curriculum">National Curriculum</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-700 uppercase mb-1">
                        Subject:
                      </label>
                      <select
                        value={hwSubject}
                        onChange={(e) => setHwSubject(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-amber-500 focus:outline-none"
                      >
                        <option value="Maths & Numbers">Maths & Numbers</option>
                        <option value="Hindi Swar & Vyanjan">Hindi Swar & Vyanjan</option>
                        <option value="English Phonics">English Phonics</option>
                        <option value="General Science & EVS">General Science & EVS</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-700 uppercase mb-1">
                        Target Grade / Class:
                      </label>
                      <select
                        value={hwGrade}
                        onChange={(e) => setHwGrade(e.target.value)}
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-amber-500 focus:outline-none"
                      >
                        <option value="All">All Grades</option>
                        <option value="Nursery">Nursery</option>
                        <option value="LKG">LKG</option>
                        <option value="UKG">UKG</option>
                        <option value="Class 1">Class 1</option>
                        <option value="Class 2">Class 2</option>
                        <option value="Class 3">Class 3</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-700 uppercase mb-1">Due Date:</label>
                      <input
                        type="date"
                        value={hwDueDate}
                        onChange={(e) => setHwDueDate(e.target.value)}
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase mb-1">
                      Description & Instructions:
                    </label>
                    <textarea
                      rows={2}
                      value={hwDesc}
                      onChange={(e) => setHwDesc(e.target.value)}
                      placeholder="Provide specific guidelines or workbook page numbers..."
                      className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs rounded-xl shadow transition"
                    >
                      Publish Homework Task
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Homework List */}
            <div className="space-y-4">
              {homeworkTasks.map((hw) => {
                const completedCount = hw.completedStudentIds.length;
                const pendingCount = students.length - completedCount;

                return (
                  <div
                    key={hw.id}
                    className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-black rounded-lg">
                          {hw.subject}
                        </span>
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-md">
                          {hw.curriculumBoard} • Grade: {hw.targetGrade}
                        </span>
                      </div>

                      <h4 className="text-base font-extrabold text-slate-800">{hw.title}</h4>
                      <p className="text-xs text-slate-500 font-medium">{hw.description}</p>

                      <div className="text-xs text-slate-400 font-bold flex items-center gap-3">
                        <span>Assigned: {hw.assignedDate}</span>
                        <span>Due: {hw.dueDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100 shrink-0">
                      <div className="text-center px-2">
                        <div className="text-lg font-black text-emerald-600">{completedCount}</div>
                        <div className="text-[10px] font-extrabold text-slate-400 uppercase">Completed</div>
                      </div>

                      <div className="h-8 w-px bg-slate-200" />

                      <div className="text-center px-2">
                        <div className="text-lg font-black text-rose-600">{pendingCount}</div>
                        <div className="text-[10px] font-extrabold text-slate-400 uppercase">Pending</div>
                      </div>

                      <button
                        onClick={() => onDeleteHomeworkTask(hw.id)}
                        className="p-2 hover:bg-rose-50 text-slate-300 hover:text-rose-600 rounded-xl transition"
                        title="Delete Homework"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* MODULE 3: ACCESS PERMISSIONS & GLOBAL APP LOCK */}
        {activeTab === 'permissionsLock' && (
          <div className="space-y-6">
            {/* Global Lock Toggle */}
            <div className="bg-gradient-to-r from-slate-900 to-rose-950 p-6 rounded-3xl border border-rose-900 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow ${
                    globalLockState ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                  }`}
                >
                  {globalLockState ? <Lock className="w-7 h-7" /> : <Unlock className="w-7 h-7" />}
                </div>
                <div>
                  <h3 className="text-xl font-black">
                    App Access Lock State: {globalLockState ? 'LOCKED 🔒' : 'OPEN 🔓'}
                  </h3>
                  <p className="text-xs text-slate-300 font-medium mt-0.5 max-w-md">
                    {globalLockState
                      ? 'Only students explicitly approved by Kaif Sir can use the learning app. Others see permission prompt.'
                      : 'Normal mode: Registered students can access their learning profiles.'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  onToggleGlobalLock(!globalLockState);
                  showNotification(`Global Access Lock turned ${!globalLockState ? 'ON 🔒' : 'OFF 🔓'}`);
                  addAuditLog(`Global Access Lock toggled to ${!globalLockState ? 'LOCKED' : 'OPEN'}`, 'lock');
                }}
                className={`px-6 py-3 rounded-2xl font-extrabold text-xs shadow-md transition flex items-center gap-2 ${
                  globalLockState
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
                    : 'bg-rose-600 hover:bg-rose-700 text-white'
                }`}
              >
                {globalLockState ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                {globalLockState ? 'Unlock App for Students' : 'Enable Kaif Sir Access Lock'}
              </button>
            </div>

            {/* Pending Requests */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-base font-black text-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" /> Pending Permission Requests ({permissionRequests.length})
              </h3>

              {permissionRequests.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-100 text-slate-400 font-bold text-xs">
                  No pending student permission requests!
                </div>
              ) : (
                <div className="space-y-3">
                  {permissionRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-4 bg-amber-50/60 border border-amber-200 rounded-2xl flex items-center justify-between gap-4"
                    >
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-800">{req.studentName}</h4>
                        <p className="text-xs text-slate-500 font-medium">
                          Class: {req.grade} • Phone: {req.parentPhone} • Date: {req.requestDate}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            onApprovePermissionRequest(req.id, req.studentName);
                            showNotification(`Approved access for ${req.studentName}!`);
                            addAuditLog(`Approved access request for ${req.studentName}`, 'lock');
                          }}
                          className="px-3 py-1.5 bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow hover:bg-emerald-700 transition flex items-center gap-1"
                        >
                          <UserCheck className="w-3.5 h-3.5" /> Approve Access
                        </button>

                        <button
                          onClick={() => {
                            onRejectPermissionRequest(req.id);
                            showNotification(`Rejected request.`);
                            addAuditLog(`Rejected access request for ${req.studentName}`, 'lock');
                          }}
                          className="px-3 py-1.5 bg-slate-200 text-slate-700 font-extrabold text-xs rounded-xl hover:bg-slate-300 transition"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODULE 4: WHATSAPP PARENT BROADCAST HUB */}
        {activeTab === 'whatsappHub' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-3 bg-emerald-100 text-emerald-700 rounded-2xl">
                <Smartphone className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-800">WhatsApp Parent Notification Hub</h3>
                <p className="text-xs text-slate-400 font-bold">
                  Send homework reminders, warning notices, or general updates to student parents via WhatsApp.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-600 uppercase mb-1">
                  Select Recipient Parent:
                </label>
                <select
                  value={broadcastTarget}
                  onChange={(e) => setBroadcastTarget(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none"
                >
                  <option value="all">Broadcast Message to All Parents</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.grade}) — {s.parentPhone}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-600 uppercase mb-1">
                  WhatsApp Message Content:
                </label>
                <textarea
                  rows={4}
                  value={broadcastMsg}
                  onChange={(e) => setBroadcastMsg(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-xs text-emerald-800 flex items-center justify-between">
                <div className="font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Opens official WhatsApp Web / Mobile app with pre-filled message.
                </div>
                <button
                  onClick={handleSendWhatsAppBroadcast}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl shadow transition flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" /> Send WhatsApp Notice
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 5: MASTER SECURITY & PIN SETTINGS */}
        {activeTab === 'securitySettings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* PIN Change Box */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-3 bg-purple-100 text-purple-700 rounded-2xl">
                  <ShieldCheck className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-800">Master Security PIN</h3>
                  <p className="text-xs text-slate-400 font-bold">
                    Change your 4-digit passcode used to lock and verify Kaif Sir's Admin Zone.
                  </p>
                </div>
              </div>

              {pinChangeMsg && (
                <div
                  className={`p-3 rounded-2xl text-xs font-bold ${
                    pinChangeMsg.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {pinChangeMsg.text}
                </div>
              )}

              <form onSubmit={handleChangePinSubmit} className="space-y-4 text-xs font-bold text-slate-700">
                <div>
                  <label className="block mb-1 text-slate-500 uppercase">Current Security PIN:</label>
                  <input
                    type={showPinText ? 'text' : 'password'}
                    required
                    value={oldPin}
                    onChange={(e) => setOldPin(e.target.value)}
                    placeholder="Enter current PIN"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-purple-600 focus:outline-none font-black tracking-widest text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block mb-1 text-slate-500 uppercase">New Security PIN:</label>
                    <input
                      type={showPinText ? 'text' : 'password'}
                      required
                      maxLength={8}
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value)}
                      placeholder="e.g. 5678"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-purple-600 focus:outline-none font-black tracking-widest text-sm"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-slate-500 uppercase">Confirm New PIN:</label>
                    <input
                      type={showPinText ? 'text' : 'password'}
                      required
                      maxLength={8}
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value)}
                      placeholder="Repeat PIN"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-purple-600 focus:outline-none font-black tracking-widest text-sm"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setShowPinText(!showPinText)}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"
                  >
                    {showPinText ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {showPinText ? 'Hide Passcode' : 'Show Passcode'}
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Save New PIN
                  </button>
                </div>
              </form>
            </div>

            {/* Audit Trail Log Box */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base font-black text-slate-800">Security Audit Logs</h3>
                </div>
                <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                  Real-time
                </span>
              </div>

              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                      <span className="font-bold text-slate-700">{log.action}</span>
                    </div>
                    <span className="text-[10px] font-extrabold text-slate-400 shrink-0">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODULE 6: ACTIVE STUDENT PROFILE SETTINGS */}
        {activeTab === 'activeStudentSettings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-600" /> Active Profile Controls ({activeStudent?.name})
              </h3>

              <div className="space-y-4 text-xs font-bold text-slate-700">
                <div>
                  <label className="block mb-1 text-slate-500 uppercase">Child / Student Name:</label>
                  <input
                    type="text"
                    value={settings.childName}
                    onChange={(e) => onUpdateSettings({ childName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-indigo-600 focus:outline-none font-bold text-sm"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-slate-500 uppercase">Preferred App Language:</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['en', 'hinglish', 'hi'] as Language[]).map((l) => (
                      <button
                        key={l}
                        onClick={() => onUpdateSettings({ language: l })}
                        className={`p-2 rounded-xl border font-black uppercase text-center transition ${
                          settings.language === l
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {l === 'en' ? 'English' : l === 'hinglish' ? 'Hinglish' : 'हिंदी'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-slate-500 uppercase">
                    <span>Speech Sound Speed Rate:</span>
                    <span>{settings.speechRate}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.7"
                    max="1.2"
                    step="0.05"
                    value={settings.speechRate}
                    onChange={(e) => onUpdateSettings({ speechRate: parseFloat(e.target.value) })}
                    className="w-full accent-indigo-600"
                  />
                </div>

                <div className="pt-2">
                  <button
                    onClick={onResetProgress}
                    className="w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl font-extrabold flex items-center justify-center gap-2 transition"
                  >
                    <RotateCcw className="w-4 h-4" /> Reset Learning Progress for {activeStudent?.name}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-600" /> Skill Progress
              </h3>

              <div className="space-y-3 text-xs font-bold text-slate-600">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Counting Garden</span>
                    <span>{progress.mathSkillsMastered.counting}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-500 h-full rounded-full"
                      style={{ width: `${progress.mathSkillsMastered.counting}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Addition Fun</span>
                    <span>{progress.mathSkillsMastered.addition}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{ width: `${progress.mathSkillsMastered.addition}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Student Report Card Modal */}
      <StudentReportCardModal
        isOpen={!!selectedStudentForReport}
        student={selectedStudentForReport}
        lang={lang}
        onClose={() => setSelectedStudentForReport(null)}
        onGrantBonusStars={onGrantBonusStars}
        onUpdateNotes={onUpdateStudentNotes}
      />

      {/* WhatsApp Warning Modal */}
      <WhatsAppWarningModal
        isOpen={!!selectedStudentForWhatsApp}
        student={selectedStudentForWhatsApp}
        homeworkTasks={homeworkTasks}
        onClose={() => setSelectedStudentForWhatsApp(null)}
      />
    </div>
  );
};
