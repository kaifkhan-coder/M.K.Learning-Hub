import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AlphabetModule } from './components/AlphabetModule';
import { MathModule } from './components/MathModule';
import { StudentHomeworkModule } from './components/StudentHomeworkModule';
import { MiniGamesModule } from './components/MiniGamesModule';
import { RewardsModule } from './components/RewardsModule';
import { ParentDashboard } from './components/ParentDashboard';
import { ParentGateModal } from './components/ParentGateModal';
import { AIBuddyModal } from './components/AIBuddyModal';
import { StudentSelectorModal } from './components/StudentSelectorModal';
import { AccessLockedModal } from './components/AccessLockedModal';

import { UserProgress, ParentSettings, StudentProfile, HomeworkTask, PermissionRequest } from './types';
import {
  loadStudentsList,
  saveStudentsList,
  loadActiveStudentId,
  saveActiveStudentId,
  loadParentSettings,
  saveParentSettings,
  loadHomeworkTasks,
  saveHomeworkTasks,
  loadPermissionRequests,
  savePermissionRequests,
  loadGlobalLockState,
  saveGlobalLockState,
  defaultProgress,
  defaultParentSettings
} from './utils/storage';

export default function App() {
  const [students, setStudents] = useState<StudentProfile[]>(loadStudentsList);
  const [activeStudentId, setActiveStudentId] = useState<string>(loadActiveStudentId);
  const [parentSettings, setParentSettings] = useState<ParentSettings>(loadParentSettings);
  const [homeworkTasks, setHomeworkTasks] = useState<HomeworkTask[]>(loadHomeworkTasks);
  const [permissionRequests, setPermissionRequests] = useState<PermissionRequest[]>(loadPermissionRequests);
  const [globalLockState, setGlobalLockState] = useState<boolean>(loadGlobalLockState);

  const [activeTab, setActiveTab] = useState<'alphabets' | 'math' | 'homework' | 'miniGames' | 'rewards' | 'parents'>('alphabets');
  const [isAIBuddyOpen, setIsAIBuddyOpen] = useState<boolean>(false);
  const [isParentGateOpen, setIsParentGateOpen] = useState<boolean>(false);
  const [isStudentSelectorOpen, setIsStudentSelectorOpen] = useState<boolean>(false);
  const [bypassedLock, setBypassedLock] = useState<boolean>(false);

  // Derive current active student profile
  const activeStudent = students.find((s) => s.id === activeStudentId) || students[0] || {
    id: 'std_default',
    name: 'Explorer',
    age: 6,
    grade: 'Class 1',
    avatarEmoji: '👦',
    parentPhone: '+91 9876543210',
    joinedDate: new Date().toISOString().split('T')[0],
    approvalStatus: 'approved',
    progress: defaultProgress
  };

  const userProgress = activeStudent.progress;

  // Determine if app access is currently locked for this user
  const isAccessLocked =
    !bypassedLock &&
    activeTab !== 'parents' &&
    (globalLockState || activeStudent.approvalStatus === 'blocked' || activeStudent.approvalStatus === 'pending');

  // Count pending homeworks for active student
  const pendingHomeworkCount = homeworkTasks.filter((hw) => {
    const isTargeted =
      hw.targetStudentId === 'all' ||
      hw.targetStudentId === activeStudent.id ||
      hw.targetGrade === 'All' ||
      hw.targetGrade === activeStudent.grade;
    return isTargeted && !hw.completedStudentIds.includes(activeStudent.id);
  }).length;

  // Update progress for current active student
  const handleUpdateProgress = (updated: Partial<UserProgress>) => {
    setStudents((prevStudents) => {
      const updatedList = prevStudents.map((s) => {
        if (s.id === activeStudent.id) {
          return {
            ...s,
            progress: { ...s.progress, ...updated }
          };
        }
        return s;
      });
      saveStudentsList(updatedList);
      return updatedList;
    });
  };

  // Switch active student profile
  const handleSelectActiveStudent = (id: string) => {
    setActiveStudentId(id);
    saveActiveStudentId(id);
    const selected = students.find((s) => s.id === id);
    if (selected) {
      handleUpdateSettings({ childName: selected.name });
    }
  };

  // Add new student profile
  const handleAddNewStudent = (
    name: string,
    age: number,
    grade: string,
    avatarEmoji: string,
    parentPhone?: string
  ) => {
    const newStudent: StudentProfile = {
      id: `std_${Date.now()}`,
      name,
      age,
      grade,
      avatarEmoji,
      parentPhone: parentPhone || '+91 9876543210',
      joinedDate: new Date().toISOString().split('T')[0],
      approvalStatus: 'approved',
      teacherNotes: 'Newly registered student profile.',
      progress: {
        ...defaultProgress,
        stars: 10,
        totalMinutesLearned: 0,
        lettersMastered: [],
        quizHistory: []
      }
    };

    setStudents((prev) => {
      const newList = [...prev, newStudent];
      saveStudentsList(newList);
      return newList;
    });

    handleSelectActiveStudent(newStudent.id);
  };

  // Update teacher / parent assessment notes
  const handleUpdateStudentNotes = (studentId: string, notes: string) => {
    setStudents((prev) => {
      const updated = prev.map((s) => (s.id === studentId ? { ...s, teacherNotes: notes } : s));
      saveStudentsList(updated);
      return updated;
    });
  };

  // Grant bonus stars to specific student
  const handleGrantBonusStars = (studentId: string, amount: number) => {
    setStudents((prev) => {
      const updated = prev.map((s) => {
        if (s.id === studentId) {
          return {
            ...s,
            progress: { ...s.progress, stars: s.progress.stars + amount }
          };
        }
        return s;
      });
      saveStudentsList(updated);
      return updated;
    });
  };

  // Delete student profile
  const handleDeleteStudent = (studentId: string) => {
    setStudents((prev) => {
      const updated = prev.filter((s) => s.id !== studentId);
      saveStudentsList(updated);
      if (activeStudentId === studentId && updated.length > 0) {
        setActiveStudentId(updated[0].id);
        saveActiveStudentId(updated[0].id);
      }
      return updated;
    });
  };

  // Homework actions
  const handleCompleteHomework = (homeworkId: string, studentId: string) => {
    setHomeworkTasks((prev) => {
      const updated = prev.map((hw) => {
        if (hw.id === homeworkId && !hw.completedStudentIds.includes(studentId)) {
          return {
            ...hw,
            completedStudentIds: [...hw.completedStudentIds, studentId]
          };
        }
        return hw;
      });
      saveHomeworkTasks(updated);
      return updated;
    });

    // Award bonus 15 stars to the student
    handleGrantBonusStars(studentId, 15);
  };

  const handleAddHomeworkTask = (taskData: Omit<HomeworkTask, 'id' | 'completedStudentIds'>) => {
    const newTask: HomeworkTask = {
      ...taskData,
      id: `hw_${Date.now()}`,
      completedStudentIds: []
    };
    setHomeworkTasks((prev) => {
      const updated = [newTask, ...prev];
      saveHomeworkTasks(updated);
      return updated;
    });
  };

  const handleDeleteHomeworkTask = (taskId: string) => {
    setHomeworkTasks((prev) => {
      const updated = prev.filter((hw) => hw.id !== taskId);
      saveHomeworkTasks(updated);
      return updated;
    });
  };

  // Permission & Global Lock actions
  const handleRequestPermission = (reqData: Omit<PermissionRequest, 'id' | 'status'>) => {
    const newReq: PermissionRequest = {
      ...reqData,
      id: `req_${Date.now()}`,
      status: 'pending'
    };
    setPermissionRequests((prev) => {
      const updated = [newReq, ...prev];
      savePermissionRequests(updated);
      return updated;
    });
  };

  const handleApprovePermissionRequest = (requestId: string, studentName: string) => {
    // Mark request approved
    setPermissionRequests((prev) => {
      const updated = prev.filter((r) => r.id !== requestId);
      savePermissionRequests(updated);
      return updated;
    });

    // Find student or create approved student profile
    const existing = students.find((s) => s.name.toLowerCase() === studentName.toLowerCase());
    if (existing) {
      setStudents((prev) => {
        const updated = prev.map((s) => (s.id === existing.id ? { ...s, approvalStatus: 'approved' as const } : s));
        saveStudentsList(updated);
        return updated;
      });
    } else {
      handleAddNewStudent(studentName, 6, 'Class 1', '👦');
    }
  };

  const handleRejectPermissionRequest = (requestId: string) => {
    setPermissionRequests((prev) => {
      const updated = prev.filter((r) => r.id !== requestId);
      savePermissionRequests(updated);
      return updated;
    });
  };

  const handleToggleGlobalLock = (locked: boolean) => {
    setGlobalLockState(locked);
    saveGlobalLockState(locked);
  };

  const handleUpdateStudentApproval = (studentId: string, status: 'approved' | 'pending' | 'blocked') => {
    setStudents((prev) => {
      const updated = prev.map((s) => (s.id === studentId ? { ...s, approvalStatus: status } : s));
      saveStudentsList(updated);
      return updated;
    });
  };

  // Save parent settings changes
  const handleUpdateSettings = (updated: Partial<ParentSettings>) => {
    setParentSettings((prev) => {
      const newSettings = { ...prev, ...updated };
      saveParentSettings(newSettings);
      return newSettings;
    });
  };

  const handleResetProgress = () => {
    if (window.confirm(`Are you sure you want to reset learning progress for ${activeStudent.name}?`)) {
      handleUpdateProgress(defaultProgress);
    }
  };

  // Track practice time session for active student
  useEffect(() => {
    const timer = setInterval(() => {
      handleUpdateProgress({
        totalMinutesLearned: (activeStudent.progress.totalMinutesLearned || 0) + 1
      });
    }, 60000); // every 1 min

    return () => clearInterval(timer);
  }, [activeStudent.id]);

  return (
    <div className="min-h-screen bg-slate-50/70 font-sans text-slate-800 antialiased selection:bg-amber-200">
      {/* Top Main Navigation */}
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        lang={parentSettings.language}
        onLanguageChange={(lang) => handleUpdateSettings({ language: lang })}
        progress={userProgress}
        activeStudent={activeStudent}
        pendingHomeworkCount={pendingHomeworkCount}
        onOpenStudentSelector={() => setIsStudentSelectorOpen(true)}
        onOpenAIBuddy={() => setIsAIBuddyOpen(true)}
        onOpenParentGate={() => setIsParentGateOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {activeTab === 'alphabets' && (
          <AlphabetModule
            lang={parentSettings.language}
            progress={userProgress}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        {activeTab === 'math' && (
          <MathModule
            lang={parentSettings.language}
            progress={userProgress}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        {activeTab === 'homework' && (
          <StudentHomeworkModule
            lang={parentSettings.language}
            activeStudent={activeStudent}
            homeworkTasks={homeworkTasks}
            onCompleteHomework={handleCompleteHomework}
          />
        )}

        {activeTab === 'miniGames' && (
          <MiniGamesModule
            lang={parentSettings.language}
            progress={userProgress}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        {activeTab === 'rewards' && (
          <RewardsModule
            lang={parentSettings.language}
            progress={userProgress}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        {activeTab === 'parents' && (
          <ParentDashboard
            lang={parentSettings.language}
            students={students}
            activeStudentId={activeStudent.id}
            progress={userProgress}
            settings={parentSettings}
            homeworkTasks={homeworkTasks}
            permissionRequests={permissionRequests}
            globalLockState={globalLockState}
            onSelectActiveStudent={handleSelectActiveStudent}
            onAddNewStudent={handleAddNewStudent}
            onUpdateStudentNotes={handleUpdateStudentNotes}
            onGrantBonusStars={handleGrantBonusStars}
            onDeleteStudent={handleDeleteStudent}
            onUpdateProgress={handleUpdateProgress}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
            onAddHomeworkTask={handleAddHomeworkTask}
            onDeleteHomeworkTask={handleDeleteHomeworkTask}
            onApprovePermissionRequest={handleApprovePermissionRequest}
            onRejectPermissionRequest={handleRejectPermissionRequest}
            onToggleGlobalLock={handleToggleGlobalLock}
            onUpdateStudentApproval={handleUpdateStudentApproval}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400 font-bold">
        <p>✨ Kaif's Fun Learning Lab • Interactive Math, Alphabets & Indian Curriculum Homework for Kids</p>
      </footer>

      {/* Access Permission Locked Modal */}
      <AccessLockedModal
        isOpen={isAccessLocked}
        student={activeStudent}
        parentPin={parentSettings.parentPin}
        onRequestPermission={handleRequestPermission}
        onAdminUnlock={() => setBypassedLock(true)}
      />

      {/* Student Selector Modal */}
      <StudentSelectorModal
        isOpen={isStudentSelectorOpen}
        students={students}
        activeStudentId={activeStudent.id}
        lang={parentSettings.language}
        onClose={() => setIsStudentSelectorOpen(false)}
        onSelectStudent={handleSelectActiveStudent}
        onAddNewStudent={handleAddNewStudent}
      />

      {/* Parent Verification Gate Modal */}
      <ParentGateModal
        isOpen={isParentGateOpen}
        lang={parentSettings.language}
        parentPin={parentSettings.parentPin}
        onClose={() => setIsParentGateOpen(false)}
        onSuccess={() => {
          setIsParentGateOpen(false);
          setActiveTab('parents');
        }}
      />

      {/* AI Buddy Chat Modal */}
      <AIBuddyModal
        isOpen={isAIBuddyOpen}
        lang={parentSettings.language}
        onClose={() => setIsAIBuddyOpen(false)}
      />
    </div>
  );
}
