import React, { useState, useEffect } from 'react';
import { NoteMaterial, QuizQuestion, PushNotification, StudentProfile } from './types';
import { 
  INITIAL_NOTES, 
  INITIAL_QUIZ_QUESTIONS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_NEWS, 
  INITIAL_BANNERS 
} from './data';
import PhoneSimulator from './components/PhoneSimulator';
import AdminPanel from './components/AdminPanel';
import FlutterExporter from './components/FlutterExporter';
import { 
  BookOpen, Layers, Terminal, Sparkles, Database, ShieldCheck, Download, 
  Settings, HelpCircle, GraduationCap, Github, Laptop, Wifi, BookMarked, MessageSquare, Check 
} from 'lucide-react';

export default function App() {
  // Global simulation states
  const [notes, setNotes] = useState<NoteMaterial[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [notifications, setNotifications] = useState<PushNotification[]>([]);
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [news, setNews] = useState(INITIAL_NEWS);
  
  // Real-time student profile
  const [currentUser, setCurrentUser] = useState<StudentProfile | null>(null);

  // Live support logs & student feedbacks submitted from Phone
  const [feedbackLogs, setFeedbackLogs] = useState<{ id: string; name: string; phone: string; message: string; date: string }[]>([]);

  // Sliding phone alert notification state
  const [activeAlert, setActiveAlert] = useState<PushNotification | null>(null);

  // Workspace controls selection
  const [workspaceTab, setWorkspaceTab] = useState<'admin' | 'code' | 'docs'>('admin');

  // Load state from LocalStorage on mount to support persistence
  useEffect(() => {
    // Notes
    const savedNotes = localStorage.getItem('majhriya_bseb_notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      setNotes(INITIAL_NOTES);
      localStorage.setItem('majhriya_bseb_notes', JSON.stringify(INITIAL_NOTES));
    }

    // MCQ Questions
    const savedQuestions = localStorage.getItem('majhriya_bseb_questions');
    if (savedQuestions) {
      setQuestions(JSON.parse(savedQuestions));
    } else {
      setQuestions(INITIAL_QUIZ_QUESTIONS);
      localStorage.setItem('majhriya_bseb_questions', JSON.stringify(INITIAL_QUIZ_QUESTIONS));
    }

    // Notifications
    const savedNotifications = localStorage.getItem('majhriya_bseb_notifications');
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    } else {
      setNotifications(INITIAL_NOTIFICATIONS);
      localStorage.setItem('majhriya_bseb_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
    }

    // Student Login
    const savedUser = localStorage.getItem('majhriya_bseb_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    // Support logs
    const savedInquiries = localStorage.getItem('majhriya_bseb_inquiries');
    if (savedInquiries) {
      setFeedbackLogs(JSON.parse(savedInquiries));
    } else {
      const defaultLogs = [
        { id: 'f-1', name: 'सुप्रिया सिंह', phone: '9876543210', message: 'क्या भौतिकी अध्याय 2 (अम्ल क्षार) के वैकल्पिक प्रश्न उत्तर भी शामिल होंगे?', date: 'May 24, 2026' }
      ];
      setFeedbackLogs(defaultLogs);
      localStorage.setItem('majhriya_bseb_inquiries', JSON.stringify(defaultLogs));
    }
  }, []);

  // Sync helpers
  const saveNotesToStorage = (updatedNotes: NoteMaterial[]) => {
    setNotes(updatedNotes);
    localStorage.setItem('majhriya_bseb_notes', JSON.stringify(updatedNotes));
  };

  const saveQuestionsToStorage = (updatedQuizzes: QuizQuestion[]) => {
    setQuestions(updatedQuizzes);
    localStorage.setItem('majhriya_bseb_questions', JSON.stringify(updatedQuizzes));
  };

  // State handlers triggered by Admin or Phone interactions
  const handlePublishNote = (newNoteData: Omit<NoteMaterial, 'id' | 'dateStr' | 'viewsCount'>) => {
    const formattedNote: NoteMaterial = {
      ...newNoteData,
      id: `note-${Date.now()}`,
      dateStr: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      viewsCount: 0,
      isBookmarked: false,
      isDownloaded: false
    };
    const updated = [formattedNote, ...notes];
    saveNotesToStorage(updated);
  };

  const handlePublishQuestion = (newQuizData: Omit<QuizQuestion, 'id'>) => {
    const formattedQuiz: QuizQuestion = {
      ...newQuizData,
      id: `q-${Date.now()}`
    };
    const updated = [formattedQuiz, ...questions];
    saveQuestionsToStorage(updated);
  };

  const handlePushNotification = (newNotifData: Omit<PushNotification, 'id' | 'timestamp'>) => {
    const formattedNotif: PushNotification = {
      ...newNotifData,
      id: `n-${Date.now()}`,
      timestamp: 'Just now',
      read: false
    };
    const updated = [formattedNotif, ...notifications];
    setNotifications(updated);
    localStorage.setItem('majhriya_bseb_notifications', JSON.stringify(updated));
    
    // Broadcast hot alert to mobile device frame
    setActiveAlert(formattedNotif);
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter(n => n.id !== id);
    saveNotesToStorage(updated);
  };

  const handleDeleteQuestion = (id: string) => {
    const updated = questions.filter(q => q.id !== id);
    saveQuestionsToStorage(updated);
  };

  // Student operations inside phone simulator
  const handleBookmarkToggle = (id: string) => {
    const updated = notes.map(n => n.id === id ? { ...n, isBookmarked: !n.isBookmarked } : n);
    saveNotesToStorage(updated);
  };

  const handleDownloadToggle = (id: string) => {
    const updated = notes.map(n => n.id === id ? { ...n, isDownloaded: !n.isDownloaded } : n);
    saveNotesToStorage(updated);
  };

  const handleStudentLogin = (name: string, phone: string, targetClass: '10' | '12') => {
    const user: StudentProfile = {
      name,
      phone,
      targetClass,
      district: 'पश्चिम चंपारण (West Champaran)',
      avatar: `https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop`
    };
    setCurrentUser(user);
    localStorage.setItem('majhriya_bseb_user', JSON.stringify(user));
  };

  const handleStudentLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('majhriya_bseb_user');
  };

  const handleAddFeedback = (name: string, phone: string, msg: string) => {
    const newLog = {
      id: `f-${Date.now()}`,
      name,
      phone,
      message: msg,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    const updated = [newLog, ...feedbackLogs];
    setFeedbackLogs(updated);
    localStorage.setItem('majhriya_bseb_inquiries', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Dynamic Global Top Workspace Header */}
      <header className="bg-slate-900 border-b border-slate-800 text-white p-4.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-lg text-yellow-300 shadow-md">
              M
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight flex items-center gap-2">
                Majhriya BSEB <span className="text-[10px] bg-blue-600/60 text-blue-200 px-2 py-0.5 rounded-full border border-blue-500/40">Bihar Board App Suite</span>
              </h1>
              <p className="text-xs text-slate-400">Class 10 & 12 Board study center, MCQ Quiz generator and Flutter Dart codebase exporter</p>
            </div>
          </div>

          {/* Core App statistics status */}
          <div className="flex items-center gap-3.5 flex-wrap text-xs font-mono">
            <div className="bg-slate-950/50 rounded-lg p-2 px-3 border border-slate-800 flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-blue-500" />
              <span>Firestore Notes: <strong className="text-blue-450 font-bold">{notes.length}</strong></span>
            </div>
            <div className="bg-slate-950/50 rounded-lg p-2 px-3 border border-slate-800 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Quizzes active: <strong className="text-purple-400 font-bold">{questions.length}</strong></span>
            </div>
            <div className="bg-slate-950/50 rounded-lg p-2 px-3 border border-slate-800 flex items-center gap-2">
              <Wifi className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span>FCM Simulator: <strong className="text-emerald-450 font-bold">Online</strong></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main split work environment */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-16">
        
        {/* Left column: Setup checklist & interactive guide (Width: 3/12) */}
        <section className="lg:col-span-3 space-y-5">
          {/* Quick interactive steps */}
          <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl p-5 text-white shadow-md border border-slate-800">
            <h3 className="font-extrabold text-xs tracking-wider uppercase text-yellow-400 mb-3 flex items-center gap-1.5">
              <span>🚀</span> Fast-Track Evaluation Guide
            </h3>
            
            <div className="space-y-3 text-xs leading-relaxed text-slate-300">
              <p>This developer utility lets you interactively trace the full "Majhriya BSEB" mobile Android app flow.</p>
              
              <ul className="space-y-2.5 list-none pl-1">
                <li className="flex gap-2">
                  <span className="text-yellow-400">①</span>
                  <span>
                    <strong>Student OTP Login:</strong> Enter name, numeric phone number in phone screen and use master OTP <code className="bg-slate-800 px-1 py-0.5 rounded text-white font-bold">123456</code> to log in.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">②</span>
                  <span>
                    <strong>Study & Bookmarks:</strong> Scroll subject materials, view integrated PDF text sheets, and tag notes to save them in offline vaults.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">③</span>
                  <span>
                    <strong>Admin Publishing:</strong> Fill out forms in the admin pane (notes/MCQs) to immediately update lists inside the smartphone.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-400">④</span>
                  <span>
                    <strong>Trigger FCM Alerts:</strong> Send customized notices from Administrator tab to instantly see a push alert drop down on the phone header!
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Help box */}
          <div className="bg-white rounded-2xl p-4.5 border border-slate-200 text-xs text-slate-600 shadow-xs space-y-3">
            <h4 className="font-black text-slate-800 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              How our system satisfies APK Specs:
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-1.5 text-[11px]">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p><strong>Package & SDKs:</strong> Prepared Gradle settings for target 34, namespace <code className="font-bold">com.majhriyabseb.app</code> and minSdk 23.</p>
              </div>
              <div className="flex items-start gap-1.5 text-[11px]">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p><strong>Clean Modern UI:</strong> Theme utilizes brand Blues (#2563EB) & Yellows (#FACC15) with premium visual card ratios.</p>
              </div>
              <div className="flex items-start gap-1.5 text-[11px]">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p><strong>Stateful backend representation:</strong> Firestore, Auth, and Storage flows are mapped into reliable code templates.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Middle column: Smartphone Simulator Device (Width: 4/12) */}
        <section className="lg:col-span-4 flex flex-col items-center">
          <div className="text-center mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-200/50 py-1 px-3 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Interactive Mobile Simulator
          </div>
          
          <PhoneSimulator 
            notes={notes}
            questions={questions}
            notifications={notifications}
            banners={banners}
            news={news}
            onBookmarkToggle={handleBookmarkToggle}
            onDownloadToggle={handleDownloadToggle}
            onAddFeedback={handleAddFeedback}
            currentUser={currentUser}
            onLogin={handleStudentLogin}
            onLogout={handleStudentLogout}
            activeNotificationAlert={activeAlert}
            onClearNotificationAlert={() => setActiveAlert(null)}
          />
        </section>

        {/* Right column: Administration controller & Flutter Dart codebase (Width: 5/12) */}
        <section className="lg:col-span-5 h-full space-y-4">
          
          <div className="flex border-b border-slate-200">
            <button
              id="work-tab-admin"
              onClick={() => setWorkspaceTab('admin')}
              className={`flex-1 pb-3 pt-1 text-center font-bold text-xs tracking-wide transition-all ${
                workspaceTab === 'admin' 
                  ? 'border-b-2 border-blue-600 text-blue-600' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              💼 Admin Control Hub
            </button>
            <button
              id="work-tab-code"
              onClick={() => setWorkspaceTab('code')}
              className={`flex-1 pb-3 pt-1 text-center font-bold text-xs tracking-wide transition-all ${
                workspaceTab === 'code' 
                  ? 'border-b-2 border-blue-600 text-blue-600' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              📂 Flutter Source Files
            </button>
            <button
              id="work-tab-docs"
              onClick={() => setWorkspaceTab('docs')}
              className={`flex-1 pb-3 pt-1 text-center font-bold text-xs tracking-wide transition-all ${
                workspaceTab === 'docs' 
                  ? 'border-b-2 border-blue-600 text-blue-600' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              📗 Setup & APK Compiling Docs
            </button>
          </div>

          <div className="min-h-[640px]">
            {workspaceTab === 'admin' && (
              <AdminPanel 
                onPublishNote={handlePublishNote}
                onPublishQuestion={handlePublishQuestion}
                onPushNotification={handlePushNotification}
                allNotes={notes}
                allQuestions={questions}
                onDeleteNote={handleDeleteNote}
                onDeleteQuestion={handleDeleteQuestion}
                simulatedUsers={currentUser ? [currentUser] : []}
                liveFeedbackLogs={feedbackLogs}
              />
            )}

            {workspaceTab === 'code' && (
              <FlutterExporter />
            )}

            {workspaceTab === 'docs' && (
              <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm text-left text-xs leading-relaxed space-y-6">
                <div>
                  <h3 className="text-sm font-extrabold text-blue-600 flex items-center gap-1.5 mb-2">
                    <Database className="w-4 h-4" />
                    Firebase Setup Guide (Firestore & OTP)
                  </h3>
                  
                  <ol className="space-y-3.5 list-decimal pl-4.5 text-slate-700">
                    <li>
                      <strong>Create Project:</strong> Open <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-semibold">Firebase Console</a>, click "Add Project", and name it e.g. <code className="bg-slate-105 px-1 py-0.5 rounded">majhriya-bseb-app</code>.
                    </li>
                    <li>
                      <strong>Add Android Application:</strong> Click the Android icon, enter package name exactly as configured: <code className="bg-slate-105 px-1 py-0.5 rounded text-blue-600 font-bold font-mono">com.majhriyabseb.app</code>, click register, and download the <code className="font-mono bg-slate-100 p-0.5 text-slate-800 font-bold">google-services.json</code> configuration file. Drop it inside the Android source path: <code className="font-mono text-slate-700">android/app/</code>.
                    </li>
                    <li>
                      <strong>Enable Phone Auth (OTP):</strong> In Firebase sidebar, locate Build &gt; Authentication &gt; Sign-in method tab. Turn on **Phone** credential support. Add any whitelist phone numbers for Google Play Store compliance during manual check reviews (such as +91 9999988888 with code 123456).
                    </li>
                    <li>
                      <strong>Provision Firestore & Storage:</strong> Activate cloud Firestore first under Test / Production rules. Enable Google Storage service buckets to host notes study material PDFs. Use the security rule templates listed below.
                    </li>
                  </ol>
                </div>

                <div className="pt-4 border-t border-slate-150">
                  <h3 className="text-sm font-extrabold text-blue-600 flex items-center gap-1.5 mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    Firebase Database Security Rules
                  </h3>
                  <p className="text-slate-600 mb-2">Configure secure rules inside Firebase Firestore to prevent unauthenticated write access on courses study notes:</p>
                  
                  <pre className="p-3 bg-slate-900 text-emerald-400 rounded-lg text-[10px] font-mono whitespace-pre-wrap overflow-x-auto">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{note} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    match /quizzes/{quiz} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    match /support_logs/{log} {
      allow create: if true;
      allow read, update, delete: if request.auth != null && request.auth.token.admin == true;
    }
  }
}`}
                  </pre>
                </div>

                <div className="pt-4 border-t border-slate-150">
                  <h3 className="text-sm font-extrabold text-blue-600 flex items-center gap-1.5 mb-2">
                    <Download className="w-4 h-4" />
                    BSEB APK Build Steps
                  </h3>
                  
                  <div className="space-y-3 font-sans text-slate-700">
                    <p>To compile the production-ready Android APK manually, execute the following commands in order inside your Flutter SDK terminal environment:</p>
                    
                    <div className="space-y-2 font-mono text-[11px] bg-slate-900 text-slate-100 p-4 rounded-lg">
                      <p className="text-slate-400"># 1. Clean build caches</p>
                      <p className="text-yellow-400">flutter clean</p>
                      
                      <p className="text-slate-400 mt-2"># 2. Get dependencies mapped in pubspec.yaml</p>
                      <p className="text-yellow-400">flutter pub get</p>
                      
                      <p className="text-slate-400 mt-2"># 3. Compile Flutter release Android app bundle (APK)</p>
                      <p className="text-yellow-400">flutter build apk --release --target-platform android-arm,android-arm64</p>
                    </div>

                    <p className="text-[11px] text-slate-500 mt-2">
                      💡 The built, signed APK file will be outputted under: <br />
                      <code className="bg-slate-105 px-1 py-0.5 rounded text-amber-700 font-bold">build/app/outputs/flutter-apk/app-release.apk</code>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

      </main>
    </div>
  );
}
