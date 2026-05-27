import React, { useState } from 'react';
import { NoteMaterial, QuizQuestion, PushNotification, StudentProfile } from '../types';
import { FileUp, Send, Users, Shield, Plus, MessageSquare, Trash2, CheckCircle, Info, BookOpen, Trophy } from 'lucide-react';
import Leaderboard from './Leaderboard';

interface AdminPanelProps {
  onPublishNote: (note: Omit<NoteMaterial, 'id' | 'dateStr' | 'viewsCount'>) => void;
  onPublishQuestion: (question: Omit<QuizQuestion, 'id'>) => void;
  onPushNotification: (notif: Omit<PushNotification, 'id' | 'timestamp'>) => void;
  allNotes: NoteMaterial[];
  allQuestions: QuizQuestion[];
  onDeleteNote: (id: string) => void;
  onDeleteQuestion: (id: string) => void;
  simulatedUsers: StudentProfile[];
  liveFeedbackLogs: { id: string; name: string; phone: string; message: string; date: string }[];
}

export default function AdminPanel({
  onPublishNote,
  onPublishQuestion,
  onPushNotification,
  allNotes,
  allQuestions,
  onDeleteNote,
  onDeleteQuestion,
  simulatedUsers,
  liveFeedbackLogs
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'notes' | 'quizzes' | 'notifications' | 'queries'>('notes');
  const [successMsg, setSuccessMsg] = useState('');

  // Note States
  const [noteTitle, setNoteTitle] = useState('');
  const [noteClass, setNoteClass] = useState<'10' | '12' | 'Both'>('10');
  const [noteSubject, setNoteSubject] = useState('Science');
  const [noteType, setNoteType] = useState<NoteMaterial['type']>('Notes');
  const [noteLang, setNoteLang] = useState<'Hindi' | 'English' | 'Both'>('Hindi');
  const [noteText, setNoteText] = useState('');

  // Quiz States
  const [quizQuestion, setQuizQuestion] = useState('');
  const [quizSubject, setQuizSubject] = useState('Science');
  const [quizOpt0, setQuizOpt0] = useState('');
  const [quizOpt1, setQuizOpt1] = useState('');
  const [quizOpt2, setQuizOpt2] = useState('');
  const [quizOpt3, setQuizOpt3] = useState('');
  const [quizCorrectIdx, setQuizCorrectIdx] = useState(0);
  const [quizExpl, setQuizExpl] = useState('');

  // Notification States
  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');
  const [notifType, setNotifType] = useState<PushNotification['type']>('news');

  const flashMessage = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle || !noteText) return alert('Please enter note title and content');
    onPublishNote({
      title: noteTitle,
      subject: noteSubject,
      targetClass: noteClass,
      type: noteType,
      pdfText: noteText,
      language: noteLang,
      size: `${(Math.random() * 1.5 + 0.3).toFixed(1)} MB`
    });
    setNoteTitle('');
    setNoteText('');
    flashMessage('📝 Study Document successfully uploaded to Firestore!');
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizQuestion || !quizOpt0 || !quizOpt1) return alert('Please input question and at least 2 options');
    onPublishQuestion({
      subject: quizSubject,
      question: quizQuestion,
      options: [quizOpt0, quizOpt1, quizOpt2 || 'None of these', quizOpt3 || 'None of these'],
      correctAnswerIndex: quizCorrectIdx,
      explanation: quizExpl
    });
    setQuizQuestion('');
    setQuizOpt0('');
    setQuizOpt1('');
    setQuizOpt2('');
    setQuizOpt3('');
    setQuizExpl('');
    flashMessage('⚡ Multiple Choice Question successfully drafted inside MCQ Base!');
  };

  const handleNotifSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle || !notifBody) return alert('Please supply notification title and message body');
    onPushNotification({
      title: notifTitle,
      body: notifBody,
      type: notifType
    });
    setNotifTitle('');
    setNotifBody('');
    flashMessage('🔔 FCM Push notification triggered and sent to registered Android tokens!');
  };

  return (
    <div className="bg-white border border-slate-250 rounded-xl overflow-hidden shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-yellow-300" />
          <div>
            <h3 className="font-bold text-sm">BSEB Administration Control Panel</h3>
            <p className="text-blue-150 text-[11px]">Real-time publisher for study material & quiz engines</p>
          </div>
        </div>
        <div className="bg-blue-500/50 text-xs px-2.5 py-1 rounded-md font-mono font-medium">
          ROLE: MAIN_ADMIN
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50 text-xs text-slate-600 font-medium">
        <button
          id="admin-tab-notes"
          onClick={() => setActiveTab('notes')}
          className={`flex-1 py-3 px-2 border-b-2 text-center transition-all ${
            activeTab === 'notes' ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent hover:bg-slate-100'
          }`}
        >
          📝 Publish Notes ({allNotes.length})
        </button>
        <button
          id="admin-tab-quizzes"
          onClick={() => setActiveTab('quizzes')}
          className={`flex-1 py-3 px-2 border-b-2 text-center transition-all ${
            activeTab === 'quizzes' ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent hover:bg-slate-100'
          }`}
        >
          ⚡ MCQ Quiz Engine ({allQuestions.length})
        </button>
        <button
          id="admin-tab-notifications"
          onClick={() => setActiveTab('notifications')}
          className={`flex-1 py-3 px-2 border-b-2 text-center transition-all ${
            activeTab === 'notifications' ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent hover:bg-slate-100'
          }`}
        >
          🔔 Push FCM Notifications
        </button>
        <button
          id="admin-tab-queries"
          onClick={() => setActiveTab('queries')}
          className={`flex-1 py-3 px-2 border-b-2 text-center transition-all relative ${
            activeTab === 'queries' ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent hover:bg-slate-100'
          }`}
        >
          👥 User Desks
          {liveFeedbackLogs.length > 0 && (
            <span className="absolute top-1.5 right-1.5 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[9px] animate-pulse">
              {liveFeedbackLogs.length}
            </span>
          )}
        </button>
        <button
          id="admin-tab-leaderboards"
          onClick={() => setActiveTab('leaderboards' as any)}
          className={`flex-1 py-3 px-2 border-b-2 text-center transition-all ${
            activeTab === ('leaderboards' as any) ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent hover:bg-slate-100'
          }`}
        >
          🏆 Toppers (Firestore)
        </button>
      </div>

      <div className="flex-1 p-5 overflow-y-auto">
        {/* Success Alert */}
        {successMsg && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-250 text-emerald-800 text-xs rounded-lg flex items-center gap-2 animate-fadeIn">
            <CheckCircle className="w-4 h-4 text-emerald-605 flex-shrink-0" />
            <span className="font-medium">{successMsg}</span>
          </div>
        )}

        {/* Tab 1: PUBLISH STUDY DOCUMENTS */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <form onSubmit={handleNoteSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Select Target Class *</label>
                  <select
                    value={noteClass}
                    onChange={(e) => setNoteClass(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value="10">Class 10 (Matric)</option>
                    <option value="12">Class 12 (Intermediate)</option>
                    <option value="Both">Both (General News/Updates)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject Category *</label>
                  <select
                    value={noteSubject}
                    onChange={(e) => setNoteSubject(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value="Science">Science (विज्ञान)</option>
                    <option value="Math">Math (गणित)</option>
                    <option value="Social Science">Social Science (सामाजिक विज्ञान)</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                    <option value="English">English (अंग्रेजी)</option>
                    <option value="Physics">Physics (भौतिकी)</option>
                    <option value="Chemistry">Chemistry (रसायन शास्त्र)</option>
                    <option value="Biology">Biology (जीव विज्ञान)</option>
                    <option value="Commerce">Commerce / Economics (वाणिज्य)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Document Material Type *</label>
                  <select
                    value={noteType}
                    onChange={(e) => setNoteType(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value="Notes">High-Quality Study Notes</option>
                    <option value="Important Questions">Important Questions with Ans</option>
                    <option value="Model Paper">BSEB Official Model Paper</option>
                    <option value="Previous Year">Previous Year Questions (PYQs)</option>
                    <option value="Objective Questions">Objective MCQ Bank</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Language Support *</label>
                  <select
                    value={noteLang}
                    onChange={(e) => setNoteLang(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value="Hindi">Hindi Medium (हिंदी)</option>
                    <option value="English">English Medium</option>
                    <option value="Both">Bilingual (Hindi + English)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Document Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Science Chapter 2: अम्ल, क्षारक एवं लवण Full Notes & Solutions"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="skinny-label block text-xs font-semibold text-slate-700 mb-1">
                  Interactive PDF Contents (Simulated Document Sheet Viewer) *
                </label>
                <textarea
                  placeholder="Paste or write educational theories, sample problems, objective lists. This generates the interactive PDF view inside the mobile app simulator..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  rows={6}
                  className="w-full text-xs p-3 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  required
                />
              </div>

              <button
                type="submit"
                id="publish-note-btn"
                className="w-full bg-blue-600 hover:bg-blue-650 text-white font-bold p-3 rounded-lg text-xs flex items-center justify-center gap-2 transition-all active:scale-99 hover:shadow-md cursor-pointer"
              >
                <FileUp className="w-4 h-4" />
                Upload Note to Firebase Study Store
              </button>
            </form>

            {/* Note Catalog View */}
            <div className="border-t border-slate-200 pt-5">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Live Published Documents ({allNotes.length})</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[220px] overflow-y-auto scrollbar-thin">
                {allNotes.map((note) => (
                  <div key={note.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/60 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap mb-1">
                        <span className="text-[9px] bg-blue-105 text-blue-800 font-extrabold px-1.5 py-0.5 rounded">Class {note.targetClass}</span>
                        <span className="text-[9px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">{note.subject}</span>
                        <span className="text-[9px] text-slate-450">{note.language}</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 truncate">{note.title}</p>
                      <p className="text-[10px] text-slate-450 mt-0.5">{note.size} • Published on {note.dateStr}</p>
                    </div>
                    <button
                      id={`delete-note-${note.id}`}
                      onClick={() => onDeleteNote(note.id)}
                      className="text-red-500 hover:text-red-750 p-1 bg-red-50 hover:bg-red-100 rounded transition-colors self-center flex-shrink-0 cursor-pointer"
                      title="Delete document"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: MCQ QUIZ ENGINE */}
        {activeTab === 'quizzes' && (
          <div className="space-y-6">
            <form onSubmit={handleQuizSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Target Subject Category *</label>
                  <select
                    value={quizSubject}
                    onChange={(e) => setQuizSubject(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value="Science">Science (विज्ञान)</option>
                    <option value="Math">Math (गणित)</option>
                    <option value="Social Science">Social Science (सामाजिक विज्ञान)</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                    <option value="English">English (अंग्रेजी)</option>
                    <option value="Physics">Physics (भौतिकी)</option>
                    <option value="Chemistry">Chemistry (रसायन शास्त्र)</option>
                    <option value="Biology">Biology (जीव विज्ञान)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Correct Option Code *</label>
                  <select
                    value={quizCorrectIdx}
                    onChange={(e) => setQuizCorrectIdx(parseInt(e.target.value))}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value={0}>Option A (पहला विकल्प)</option>
                    <option value={1}>Option B (दूसरा विकल्प)</option>
                    <option value={2}>Option C (तीसरा विकल्प)</option>
                    <option value={3}>Option D (चौथा विकल्प)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">MCQ Question Statement (Bilingual recommended) *</label>
                <input
                  type="text"
                  placeholder="e.g. विद्युत शक्ति का SI मात्रक क्या है? (What is the SI unit of Electric Power?)"
                  value={quizQuestion}
                  onChange={(e) => setQuizQuestion(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Option A *</label>
                  <input
                    type="text"
                    placeholder="e.g. वाट (Watt)"
                    value={quizOpt0}
                    onChange={(e) => setQuizOpt0(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Option B *</label>
                  <input
                    type="text"
                    placeholder="e.g. जूल (Joule)"
                    value={quizOpt1}
                    onChange={(e) => setQuizOpt1(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Option C (Leave blank to autofill)</label>
                  <input
                    type="text"
                    placeholder="e.g. वोल्ट (Volt)"
                    value={quizOpt2}
                    onChange={(e) => setQuizOpt2(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Option D (Leave blank to autofill)</label>
                  <input
                    type="text"
                    placeholder="e.g. ओम (Ohm)"
                    value={quizOpt3}
                    onChange={(e) => setQuizOpt3(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Answer Explanation / Solution Hint</label>
                <input
                  type="text"
                  placeholder="e.g. विद्युत शक्ति का SI मात्रक वाट (Watt) होता है, जिसे जेम्स वाट के सम्मान में रखा गया।"
                  value={quizExpl}
                  onChange={(e) => setQuizExpl(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                id="publish-quiz-btn"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-lg text-xs flex items-center justify-center gap-2 transition-all active:scale-99 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Draft MCQ in Subjective Quiz Database
              </button>
            </form>

            <div className="border-t border-slate-200 pt-5">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Live Practice Quizzes ({allQuestions.length})</h4>
              <div className="space-y-2 max-h-[220px] overflow-y-auto scrollbar-thin">
                {allQuestions.map((q) => (
                  <div key={q.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <span className="text-[9px] bg-purple-100 text-purple-800 font-bold px-1.5 py-0.5 rounded mb-1 inline-block">{q.subject}</span>
                      <p className="font-semibold text-slate-800">{q.question}</p>
                      <div className="grid grid-cols-2 gap-1 mt-1.5 text-[10px] text-slate-600">
                        {q.options.map((opt, i) => (
                          <div key={i} className={i === q.correctAnswerIndex ? 'text-emerald-600 font-bold' : ''}>
                            {String.fromCharCode(65 + i)}) {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      id={`delete-quiz-${q.id}`}
                      onClick={() => onDeleteQuestion(q.id)}
                      className="text-red-500 hover:text-red-750 p-1 bg-red-50 hover:bg-red-100 rounded transition-colors self-center flex-shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: PUSH FCM NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <div className="space-y-5">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-150 text-blue-800 text-xs flex gap-2">
              <Info className="w-4 h-4 flex-shrink-0 text-blue-600 mt-0.5" />
              <div>
                <span className="font-semibold">Firebase Cloud Messaging (FCM) Simulator:</span>
                <p className="mt-0.5 text-[11px] leading-relaxed">
                  Broadcasting will send a stateful push notification directly into the Mobile App Simulator. The user inside the simulation will receive a banner notice immediately with native animation!
                </p>
              </div>
            </div>

            <form onSubmit={handleNotifSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Target Alert Segment</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['news', 'exam', 'scholarship'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      id={`notif-${type}-selector`}
                      onClick={() => setNotifType(type)}
                      className={`py-2 px-3 border rounded-lg text-center text-xs capitalize transition-all cursor-pointer ${
                        notifType === type 
                          ? 'bg-blue-600 border-blue-600 text-white font-bold shadow-sm' 
                          : 'bg-white border-slate-250 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {type === 'news' ? '📢 BSEB News' : type === 'exam' ? '📝 Exams' : '🎓 Scholarship'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Push Broadcast Title *</label>
                <input
                  type="text"
                  placeholder="e.g. 📢 10th Result checking portal is live now!"
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Alert Message Body *</label>
                <textarea
                  placeholder="Enter the notification detail contents. Users will see this in the notification log and receive a slide-down banner inside the mobile simulator."
                  value={notifBody}
                  onChange={(e) => setNotifBody(e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <button
                type="submit"
                id="send-push-btn"
                className="w-full bg-blue-600 hover:bg-blue-750 text-white font-bold p-3 rounded-lg text-xs flex items-center justify-center gap-2 transition-all active:scale-99 hover:shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Dispatch FCM Push Alert To All Devices
              </button>
            </form>
          </div>
        )}

        {/* Tab 4: USERS & MOCK QUERY DESK */}
        {activeTab === 'queries' && (
          <div className="space-y-6">
            {/* Registered Users */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-600" />
                Simulated Otp Registered Students ({simulatedUsers.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[180px] overflow-y-auto scrollbar-thin">
                {simulatedUsers.map((usr, i) => (
                  <div key={i} className="p-3 bg-slate-50 border border-slate-200/60 rounded-lg flex items-center gap-3">
                    <img
                      src={usr.avatar}
                      referrerPolicy="no-referrer"
                      alt={usr.name}
                      className="w-9 h-9 rounded-full bg-blue-100 border border-blue-200"
                    />
                    <div className="min-w-0 text-xs">
                      <p className="font-bold text-slate-800 truncate">{usr.name}</p>
                      <p className="text-slate-500 text-[10px]">{usr.phone} • {usr.district}</p>
                      <span className="inline-block mt-0.5 text-[9px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.2 rounded">
                        Class {usr.targetClass}th
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Logs */}
            <div className="border-t border-slate-205 pt-5">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-amber-500 animate-pulse" />
                Classroom Help Desk Messages ({liveFeedbackLogs.length})
              </h4>
              
              {liveFeedbackLogs.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-slate-200 rounded-lg text-slate-400 text-xs">
                  No support inquiries reported. Students can fill out the contact form inside the smartphone simulator app!
                </div>
              ) : (
                <div className="space-y-3 max-h-[220px] overflow-y-auto scrollbar-thin">
                  {liveFeedbackLogs.map((log) => (
                    <div key={log.id} className="p-3 bg-amber-50/50 border border-amber-200/60 rounded-lg text-xs">
                      <div className="flex items-center justify-between mb-1 text-[10px] text-slate-550">
                        <span className="font-bold text-slate-700">{log.name} ({log.phone})</span>
                        <span>{log.date}</span>
                      </div>
                      <p className="text-slate-850 p-1.5 bg-white rounded border border-slate-150">{log.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === ('leaderboards' as any) && (
          <div className="space-y-5 animate-fadeIn">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-150 text-blue-800 text-xs flex gap-2">
              <Info className="w-4 h-4 flex-shrink-0 text-blue-600 mt-0.5" />
              <div>
                <span className="font-bold text-slate-855">Firestore Dynamic Standings Desk:</span>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-550">
                  Querying Firestore collection path <strong className="font-bold">/leaderboard</strong> sorted descending by score and ascending by speed. 
                  Below are the live student standings registered via MCQ exam completions inside the phone simulator:
                </p>
              </div>
            </div>

            <div className="max-w-md mx-auto">
              <Leaderboard currentSubject="all" />
            </div>

            <div className="border-t border-slate-200 pt-5 text-center">
              <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider block mb-2">Simulated Firebase Reset Desk</span>
              <button
                id="reset-firestore-leaderboard-btn"
                onClick={() => {
                  if (confirm('क्या आप सचमुच सभी लीडरबोर्ड रिकॉर्ड्स को रीसेट करना चाहते हैं? (Reset simulated Firestore scoreboard?)')) {
                    localStorage.removeItem('majhriya_bseb_firestore_leaderboard');
                    flashMessage('♻️ Firestore simulated leaderboard collection reset to initial seed values!');
                    window.location.reload();
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-extrabold text-xs cursor-pointer border border-red-200 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Reset Simulated Firestore Leaderboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
