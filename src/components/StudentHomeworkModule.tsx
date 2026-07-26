import React, { useState } from 'react';
import { HomeworkTask, StudentProfile, Language } from '../types';
import { BookOpen, CheckCircle2, Clock, Award, Check, Sparkles, AlertCircle, FileText, Send, ArrowRight } from 'lucide-react';
import { playCorrectSound, playStarEarnedSound } from '../utils/soundEffects';

interface StudentHomeworkModuleProps {
  lang: Language;
  activeStudent: StudentProfile;
  homeworkTasks: HomeworkTask[];
  onCompleteHomework: (homeworkId: string, studentId: string) => void;
}

export const StudentHomeworkModule: React.FC<StudentHomeworkModuleProps> = ({
  lang,
  activeStudent,
  homeworkTasks,
  onCompleteHomework
}) => {
  const [activeTab, setActiveTab] = useState<'pending' | 'completed'>('pending');
  const [selectedTask, setSelectedTask] = useState<HomeworkTask | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isFinishedQuiz, setIsFinishedQuiz] = useState(false);

  // Filter tasks applicable to this active student
  const studentApplicableTasks = homeworkTasks.filter((hw) => {
    return (
      hw.targetStudentId === 'all' ||
      hw.targetStudentId === activeStudent.id ||
      hw.targetGrade === 'All' ||
      hw.targetGrade === activeStudent.grade
    );
  });

  const pendingTasks = studentApplicableTasks.filter(
    (hw) => !hw.completedStudentIds.includes(activeStudent.id)
  );
  const completedTasks = studentApplicableTasks.filter((hw) =>
    hw.completedStudentIds.includes(activeStudent.id)
  );

  const displayedTasks = activeTab === 'pending' ? pendingTasks : completedTasks;

  const handleStartTask = (task: HomeworkTask) => {
    setSelectedTask(task);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsFinishedQuiz(false);
  };

  const handleSelectOption = (qId: string, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: option }));
    playCorrectSound();
  };

  const handleSubmitQuiz = () => {
    if (!selectedTask) return;
    playStarEarnedSound();
    setIsFinishedQuiz(true);
    onCompleteHomework(selectedTask.id, activeStudent.id);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-white/30">
            📚
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-white/20 text-white rounded-lg text-xs font-black uppercase tracking-wider border border-white/20">
                Indian Curriculum (CBSE / ICSE)
              </span>
              <span className="text-xs text-amber-100 font-bold">{activeStudent.grade}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
              {activeStudent.name}'s Homework Lab
            </h2>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-black/20 p-1.5 rounded-2xl border border-white/20 w-full md:w-auto">
          <button
            onClick={() => {
              setActiveTab('pending');
              setSelectedTask(null);
            }}
            className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 ${
              activeTab === 'pending'
                ? 'bg-white text-orange-700 shadow'
                : 'text-amber-100 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" /> Pending ({pendingTasks.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('completed');
              setSelectedTask(null);
            }}
            className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 ${
              activeTab === 'completed'
                ? 'bg-white text-orange-700 shadow'
                : 'text-amber-100 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" /> Completed ({completedTasks.length})
          </button>
        </div>
      </div>

      {/* Main Task List OR Selected Task Solving View */}
      {!selectedTask ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayedTasks.length === 0 ? (
            <div className="col-span-full bg-white p-12 rounded-3xl border border-slate-100 text-center space-y-3">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-3xl">
                {activeTab === 'pending' ? '🎉' : '⭐'}
              </div>
              <h3 className="text-lg font-black text-slate-800">
                {activeTab === 'pending'
                  ? 'No Pending Homework!'
                  : 'No Completed Homework Yet'}
              </h3>
              <p className="text-xs text-slate-400 font-medium max-w-sm mx-auto">
                {activeTab === 'pending'
                  ? 'You have finished all your assigned tasks from Kaif Sir! Great job!'
                  : 'Complete pending tasks to earn bonus stars and rewards!'}
              </p>
            </div>
          ) : (
            displayedTasks.map((task) => {
              const isCompleted = task.completedStudentIds.includes(activeStudent.id);
              return (
                <div
                  key={task.id}
                  className="bg-white p-5 rounded-3xl border-2 border-slate-100 hover:border-amber-300 transition shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-amber-50 text-amber-800 font-black text-[11px] rounded-xl border border-amber-200/60">
                        {task.subject}
                      </span>
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-600 font-bold text-[10px] rounded-md">
                        Board: {task.curriculumBoard}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-slate-800 leading-snug">
                        {task.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
                        {task.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-bold text-slate-400 pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" /> Due: {task.dueDate}
                      </span>
                      <span>Target: {task.targetGrade}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-xs font-black text-amber-600 flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-amber-500" /> Reward: +15 Stars ⭐
                    </div>

                    {!isCompleted ? (
                      <button
                        onClick={() => handleStartTask(task)}
                        className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5"
                      >
                        Start Homework <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 font-extrabold text-xs rounded-xl flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Submitted
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* TASK SOLVING INTERFACE */
        <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-amber-200 shadow-lg space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 font-black text-xs rounded-lg">
                {selectedTask.subject} • {selectedTask.curriculumBoard}
              </span>
              <h3 className="text-xl font-black text-slate-800 mt-1">{selectedTask.title}</h3>
            </div>

            <button
              onClick={() => setSelectedTask(null)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs rounded-xl transition"
            >
              Close
            </button>
          </div>

          {!isFinishedQuiz ? (
            <div className="space-y-6">
              {selectedTask.questions && selectedTask.questions.length > 0 ? (
                <div>
                  <div className="text-xs font-black text-amber-700 uppercase mb-2">
                    Question {currentQuestionIndex + 1} of {selectedTask.questions.length}:
                  </div>

                  <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/80 mb-4">
                    <p className="text-base font-extrabold text-slate-800">
                      {selectedTask.questions[currentQuestionIndex].question}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedTask.questions[currentQuestionIndex].options.map((opt) => {
                      const qId = selectedTask.questions![currentQuestionIndex].id;
                      const isSelected = selectedAnswers[qId] === opt;
                      return (
                        <button
                          key={opt}
                          onClick={() => handleSelectOption(qId, opt)}
                          className={`p-4 rounded-2xl border-2 font-black text-sm transition text-left flex items-center justify-between ${
                            isSelected
                              ? 'bg-amber-500 text-white border-amber-600 shadow'
                              : 'bg-white border-slate-200 hover:border-amber-400 text-slate-800'
                          }`}
                        >
                          <span>{opt}</span>
                          {isSelected && <Check className="w-5 h-5" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <button
                      disabled={currentQuestionIndex === 0}
                      onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
                      className="px-4 py-2 bg-slate-100 disabled:opacity-50 text-slate-700 font-bold text-xs rounded-xl"
                    >
                      Previous
                    </button>

                    {currentQuestionIndex < selectedTask.questions.length - 1 ? (
                      <button
                        onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                        className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs rounded-xl shadow transition"
                      >
                        Next Question
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmitQuiz}
                        className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5"
                      >
                        <Send className="w-4 h-4" /> Submit Homework
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Simple Submission for non-quiz task */
                <div className="text-center space-y-4 py-6">
                  <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto text-3xl">
                    ✏️
                  </div>
                  <h4 className="text-lg font-black text-slate-800">Complete & Submit Assignment</h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Make sure you have completed writing and practicing this topic in your workbook! Click below to mark as completed.
                  </p>
                  <button
                    onClick={handleSubmitQuiz}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-2xl shadow transition"
                  >
                    Submit Homework to Kaif Sir ⭐
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* FINISHED STATE */
            <div className="text-center space-y-4 py-8 animate-bounce">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-3xl flex items-center justify-center mx-auto text-4xl shadow-md border-2 border-emerald-200">
                🎉
              </div>
              <h3 className="text-2xl font-black text-slate-800">Homework Submitted Successfully!</h3>
              <p className="text-xs font-bold text-slate-500">
                Kaif Sir has received your submission. You earned <span className="text-amber-600 font-extrabold">+15 Stars ⭐</span>!
              </p>
              <button
                onClick={() => setSelectedTask(null)}
                className="px-6 py-2.5 bg-indigo-600 text-white font-extrabold text-xs rounded-xl shadow"
              >
                Back to Homework List
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
