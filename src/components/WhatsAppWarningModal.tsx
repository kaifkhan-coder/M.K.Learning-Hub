import React, { useState } from 'react';
import { StudentProfile, HomeworkTask } from '../types';
import { X, Send, Copy, CheckCircle2, AlertTriangle, Phone, MessageSquare, ShieldAlert } from 'lucide-react';

interface WhatsAppWarningModalProps {
  isOpen: boolean;
  student: StudentProfile | null;
  homeworkTasks: HomeworkTask[];
  onClose: () => void;
}

export const WhatsAppWarningModal: React.FC<WhatsAppWarningModalProps> = ({
  isOpen,
  student,
  homeworkTasks,
  onClose
}) => {
  if (!isOpen || !student) return null;

  // Find overdue or pending homeworks for this student
  const studentPendingHomeworks = homeworkTasks.filter((hw) => {
    const isTargeted =
      hw.targetStudentId === 'all' ||
      hw.targetStudentId === student.id ||
      hw.targetGrade === 'All' ||
      hw.targetGrade === student.grade;
    const isCompleted = hw.completedStudentIds.includes(student.id);
    return isTargeted && !isCompleted;
  });

  const selectedHw = studentPendingHomeworks[0] || homeworkTasks[0];

  const [phoneInput, setPhoneInput] = useState(student.parentPhone || '+91 ');
  const [templateType, setTemplateType] = useState<'overdue' | 'reminder' | 'urgent'>('overdue');
  const [copied, setCopied] = useState(false);

  // Generate official professional Indian school notice message text
  const generateMessageText = () => {
    const hwTitle = selectedHw ? selectedHw.title : 'Assigned Daily Indian Curriculum Homework';
    const dueDate = selectedHw ? selectedHw.dueDate : 'Immediate';

    if (templateType === 'overdue') {
      return `📢 *OFFICIAL NOTICE - KAIF'S FUN LEARNING LAB* 📢

Dear Parent of *${student.name}* (${student.grade}),

This is an urgent academic notice from Kaif Sir regarding *${student.name}*'s learning progress.

⚠️ *Issue:* Homework not completed on time.
📌 *Pending Task:* ${hwTitle}
📅 *Due Date:* ${dueDate}

Regular daily practice of the Indian CBSE/ICSE curriculum is mandatory for your child's cognitive development. Please ensure ${student.name} completes their pending homework on the app today.

For any queries, please reach out to Kaif Sir.

Regards,
*Kaif Sir*
Founder & Educator, Kaif's Fun Learning Lab`;
    } else if (templateType === 'urgent') {
      return `🚨 *FINAL WARNING NOTICE FROM KAIF SIR* 🚨

Respected Parent of *${student.name}*,

We are writing to express serious concern regarding *${student.name}*'s incomplete homework tasks in Kaif's Learning Lab.

📌 *Unfinished Homework:* ${hwTitle}
🎯 *Class Standard:* ${student.grade}

Failure to complete assignments consistently affects concept mastery in Alphabets & Maths. Please make sure ${student.name} logs in and finishes the assigned task immediately.

Thank you for your cooperation.

Sincerely,
*Kaif Sir*
Kaif's Fun Learning Lab`;
    } else {
      return `🌼 *FRIENDLY HOMEWORK REMINDER - KAIF SIR* 🌼

Dear Parent of *${student.name}*,

Greetings! This is a gentle reminder from Kaif Sir that *${student.name}* has a pending homework assignment in Kaif's Fun Learning Lab:

📚 *Topic:* ${hwTitle}
📅 *Target Date:* ${dueDate}

Kindly encourage ${student.name} to spend 10-15 minutes completing this fun activity today.

Best wishes,
*Kaif Sir*`;
    }
  };

  const messageText = generateMessageText();

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendWhatsApp = () => {
    // Sanitize phone number to digits only
    const cleanPhone = phoneInput.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl border-2 border-emerald-100 max-w-xl w-full relative space-y-5 my-8">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center shadow-xs">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md text-[10px] font-black uppercase">
                  Official Parent Notice
                </span>
                <span className="text-xs text-slate-400 font-bold">{student.grade}</span>
              </div>
              <h3 className="text-xl font-black text-slate-800">Send WhatsApp Warning Notice</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Student Info Card */}
        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{student.avatarEmoji}</span>
            <div>
              <h4 className="font-extrabold text-sm text-slate-800">{student.name}</h4>
              <p className="text-xs text-slate-500 font-medium">
                Pending Tasks: <span className="font-bold text-rose-600">{studentPendingHomeworks.length} Incomplete</span>
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-[10px] font-black text-slate-400 uppercase">Parent WhatsApp</div>
            <div className="text-xs font-black text-emerald-700 flex items-center gap-1 justify-end">
              <Phone className="w-3 h-3" /> {phoneInput}
            </div>
          </div>
        </div>

        {/* Phone Input */}
        <div>
          <label className="block text-xs font-black text-slate-600 uppercase mb-1">
            Parent Mobile / WhatsApp Number (With Country Code e.g. +91):
          </label>
          <input
            type="text"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="+91 9876543210"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:border-emerald-600 focus:outline-none"
          />
        </div>

        {/* Notice Type Templates */}
        <div>
          <label className="block text-xs font-black text-slate-600 uppercase mb-1.5">Select Notice Template:</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setTemplateType('overdue')}
              className={`p-2.5 rounded-xl border text-xs font-extrabold text-center transition flex flex-col items-center gap-1 ${
                templateType === 'overdue'
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <AlertTriangle className="w-4 h-4" /> Overdue Warning
            </button>

            <button
              type="button"
              onClick={() => setTemplateType('urgent')}
              className={`p-2.5 rounded-xl border text-xs font-extrabold text-center transition flex flex-col items-center gap-1 ${
                templateType === 'urgent'
                  ? 'bg-rose-600 text-white border-rose-700 shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ShieldAlert className="w-4 h-4" /> Urgent Notice
            </button>

            <button
              type="button"
              onClick={() => setTemplateType('reminder')}
              className={`p-2.5 rounded-xl border text-xs font-extrabold text-center transition flex flex-col items-center gap-1 ${
                templateType === 'reminder'
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <MessageSquare className="w-4 h-4" /> Gentle Reminder
            </button>
          </div>
        </div>

        {/* Message Preview Box */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-black text-slate-500 uppercase">
            <span>Live WhatsApp Message Preview:</span>
            {copied && <span className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Copied!</span>}
          </div>
          <div className="bg-emerald-950/90 text-emerald-100 p-4 rounded-2xl text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto border border-emerald-800 shadow-inner">
            {messageText}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleCopyMessage}
            className="w-1/2 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs rounded-2xl transition flex items-center justify-center gap-1.5"
          >
            <Copy className="w-4 h-4" /> Copy Text
          </button>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="w-1/2 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs rounded-2xl shadow transition flex items-center justify-center gap-1.5"
          >
            <Send className="w-4 h-4" /> Send on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};
