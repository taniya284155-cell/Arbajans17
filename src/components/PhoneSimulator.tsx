import React, { useState, useEffect, useRef } from 'react';
import { NoteMaterial, QuizQuestion, PushNotification, StudentProfile, BsebNews, AppBanner } from '../types';
import { 
  Wifi, Battery, Search, Bell, BookOpen, Clock, Award, Star, Download, Share2, 
  ChevronRight, ArrowLeft, Phone, ShieldCheck, Mail, Globe, BookMarked, User, 
  LogOut, Sun, Moon, Info, HelpCircle, AlertCircle, FileText, Check, CheckCircle2, XCircle, ChevronRightSquare, MessageSquare
} from 'lucide-react';
import Leaderboard from './Leaderboard';
import { submitQuizScore } from '../lib/firebase';

interface PhoneSimulatorProps {
  notes: NoteMaterial[];
  questions: QuizQuestion[];
  notifications: PushNotification[];
  banners: AppBanner[];
  news: BsebNews[];
  onBookmarkToggle: (id: string) => void;
  onDownloadToggle: (id: string) => void;
  onAddFeedback: (name: string, phone: string, msg: string) => void;
  currentUser: StudentProfile | null;
  onLogin: (name: string, phone: string, targetClass: '10' | '12') => void;
  onLogout: () => void;
  activeNotificationAlert: PushNotification | null;
  onClearNotificationAlert: () => void;
}

export default function PhoneSimulator({
  notes,
  questions,
  notifications,
  banners,
  news,
  onBookmarkToggle,
  onDownloadToggle,
  onAddFeedback,
  currentUser,
  onLogin,
  onLogout,
  activeNotificationAlert,
  onClearNotificationAlert
}: PhoneSimulatorProps) {
  // Mobile UI screens
  const [currentScreen, setCurrentScreen] = useState<
    'splash' | 'login' | 'otp' | 'dashboard' | 'notes_list' | 'pdf_viewer' | 'quiz_list' | 'quiz_play' | 'quiz_result' | 'news' | 'offline_vault' | 'notifications' | 'support' | 'about'
  >('splash');

  // Phone settings
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState('10:18 AM');
  const [phoneSearch, setPhoneSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedClassFilter, setSelectedClassFilter] = useState<'all' | '10' | '12'>('all');
  const [selectedNote, setSelectedNote] = useState<NoteMaterial | null>(null);

  // Login inputs inside phone
  const [formPhone, setFormPhone] = useState('');
  const [formName, setFormName] = useState('');
  const [formClass, setFormClass] = useState<'10' | '12'>('10');
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');

  // Floating profile drawer inside phone
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);

  // Quiz game state
  const [quizSubject, setQuizSubject] = useState<string>('Science');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTimer, setQuizTimer] = useState(15);
  const [quizIntervalId, setQuizIntervalId] = useState<NodeJS.Timeout | null>(null);
  const [secondsSpent, setSecondsSpent] = useState(0);
  const [refreshLeaderboardToggle, setRefreshLeaderboardToggle] = useState(false);
  const [leaderboardMock, setLeaderboardMock] = useState([
    { name: 'Amit Kumar', score: 8, time: '34s', rank: 1 },
    { name: 'Priya Singh', score: 7, time: '38s', rank: 2 },
    { name: 'Rahul Yadav', score: 6, time: '41s', rank: 3 },
    { name: 'Anjali Gupta', score: 5, time: '29s', rank: 4 }
  ]);

  // Support State
  const [supportMsg, setSupportMsg] = useState('');
  const [supportSuccess, setSupportSuccess] = useState(false);

  // Banner carousel state
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);

  // Real-time time display inside phone simulator
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const mins = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setCurrentTime(`${hours}:${mins} ${ampm}`);
    };
    updateTime();
    const id = setInterval(updateTime, 15000);
    return () => clearInterval(id);
  }, []);

  // Splash screen timeout
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        if (currentUser) {
          setCurrentScreen('dashboard');
        } else {
          setCurrentScreen('login');
        }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen, currentUser]);

  // Handle slide animations for banners
  useEffect(() => {
    if (currentScreen === 'dashboard') {
      const interval = setInterval(() => {
        setActiveBannerIdx((prev) => (prev + 1) % banners.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [currentScreen, banners]);

  // Quiz timer count down logic
  useEffect(() => {
    if (currentScreen === 'quiz_play' && !quizAnswered) {
      const interval = setInterval(() => {
        setQuizTimer((prev) => {
          if (prev <= 1) {
            handleTimeOut();
            return 0;
          }
          return prev - 1;
        });
        setSecondsSpent((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentScreen, quizIndex, quizAnswered]);

  const handleTimeOut = () => {
    setSelectedAnswer(-1); // Marked as timed out / wrong
    setQuizAnswered(true);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (formPhone.length !== 10 || isNaN(Number(formPhone))) {
      alert('कृपया एक वैध 10-अंकीय मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (!formName.trim()) {
      alert('कृपया अपना नाम दर्ज करें।');
      return;
    }
    setCurrentScreen('otp');
    setOtpError('');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === '123456' || otpCode === '1215') {
      onLogin(formName, formPhone, formClass);
      setCurrentScreen('dashboard');
    } else {
      setOtpError('गलत ओटीपी! कृपया सत्यापन के लिए "123456" दर्ज करें।');
    }
  };

  const startQuiz = (subj: string) => {
    const filtered = questions.filter(q => q.subject.toLowerCase() === subj.toLowerCase() || subj === 'all');
    if (filtered.length === 0) {
      alert('इस विषय के लिए वर्तमान में कोई एमसीक्यू प्रश्न उपलब्ध नहीं है।');
      return;
    }
    setQuizSubject(subj);
    setQuizQuestions(filtered);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizTimer(15);
    setSecondsSpent(0);
    setSelectedAnswer(null);
    setQuizAnswered(false);
    setCurrentScreen('quiz_play');
  };

  const handleAnswerSubmit = (optionIndex: number) => {
    if (quizAnswered) return;
    setSelectedAnswer(optionIndex);
    setQuizAnswered(true);
    if (optionIndex === quizQuestions[quizIndex].correctAnswerIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setQuizAnswered(false);
      setQuizTimer(15);
    } else {
      // Save student's score in simulated/real Firestore leaderboard
      const totalSec = Math.max(3, secondsSpent);
      const timeSpentStr = `${totalSec}s`;
      
      const payload = {
        studentName: currentUser?.name || 'लर्निंग स्टूडेंट (Guest)',
        phone: currentUser?.phone || '9999999999',
        score: quizScore,
        totalQuestions: quizQuestions.length,
        timeSpentStr,
        secondsSpent: totalSec,
        subject: quizSubject || 'Science',
        dateStr: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      submitQuizScore(payload)
        .then(() => {
          setRefreshLeaderboardToggle(prev => !prev);
        })
        .catch((err) => {
          console.warn('Leaderboard save failed:', err);
        });

      setCurrentScreen('quiz_result');
    }
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMsg.trim()) return;
    onAddFeedback(currentUser?.name || 'Anonymous', currentUser?.phone || 'Guest Phone', supportMsg);
    setSupportMsg('');
    setSupportSuccess(true);
    setTimeout(() => setSupportSuccess(false), 3000);
  };

  // Filter study notes based on search, target class, and selected subject
  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(phoneSearch.toLowerCase()) || 
                          n.pdfText.toLowerCase().includes(phoneSearch.toLowerCase());
    
    const matchesSubject = selectedSubject ? n.subject.toLowerCase() === selectedSubject.toLowerCase() : true;
    
    let matchesClassStr = true;
    if (selectedClassFilter !== 'all') {
      matchesClassStr = n.targetClass === selectedClassFilter || n.targetClass === 'Both';
    } else if (currentUser) {
      matchesClassStr = n.targetClass === currentUser.targetClass || n.targetClass === 'Both';
    }

    return matchesSearch && matchesSubject && matchesClassStr;
  });

  const uniqueSubjects = Array.from(new Set(notes.map(n => n.subject)));

  // Mock share function inside phone
  const triggerMockShare = (noteTitle: string) => {
    alert(`📢 Share action triggered!\n\nCheck valuable study node: "${noteTitle}" \non Majhriya BSEB Bihar Board App!`);
  };

  const activeAlert = activeNotificationAlert;

  return (
    <div className={`relative w-full max-w-[395px] h-[790px] bg-slate-950 rounded-[50px] p-3.5 shadow-2xl border-[5px] border-slate-800 ring-8 ring-slate-900 mx-auto overflow-hidden flex flex-col transition-all duration-300 ${isDarkMode ? 'ring-slate-950 shadow-slate-900/40' : 'ring-slate-100 shadow-slate-200'}`}>
      
      {/* Physical Hardware Elements */}
      <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50 pointer-events-none">
        {/* Speaker and Camera Pill - Notch */}
        <div className="w-32 h-4.5 bg-slate-950 rounded-b-xl flex items-center justify-between px-3">
          <div className="w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
          <div className="w-14 h-1 bg-slate-800 rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-blue-900/60 rounded-full border border-slate-900"></div>
        </div>
      </div>

      {/* Internal Phone Screen Container */}
      <div className={`flex-1 rounded-[36px] overflow-hidden relative flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-[#F8FAFC] text-slate-850'}`}>
        
        {/* Status Bar */}
        <div className={`px-5 pt-5 pb-2 flex justify-between items-center text-xs font-semibold select-none z-30 transition-colors ${isDarkMode ? 'bg-slate-950 text-slate-300' : 'bg-white text-slate-700'}`}>
          <span className="font-bold tracking-tight text-[11px]">{currentTime}</span>
          <div className="flex items-center gap-1.5 text-[10px]">
            <span className="bg-emerald-500 text-white px-1.5 py-0.2 rounded-sm text-[8px] tracking-wide uppercase font-extrabold animate-pulse">Live</span>
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 ml-0.5 text-slate-500" />
          </div>
        </div>

        {/* Real-time Push Notification alert overlay on screen */}
        {activeAlert && (
          <div className="absolute top-14 left-3 right-3 bg-blue-600/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-lg z-50 border border-blue-400 animate-slideDown flex items-start gap-3">
            <span className="bg-yellow-400 text-black px-1.5 py-1 rounded-md text-sm font-bold animate-bounce flex-shrink-0">📢</span>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-bold truncate">{activeAlert.title}</p>
              <p className="text-[10px] text-blue-100 line-clamp-2 mt-0.5">{activeAlert.body}</p>
              <button 
                onClick={() => {
                  setCurrentScreen('notifications');
                  onClearNotificationAlert();
                }}
                className="mt-1.5 text-[9px] underline text-yellow-300 font-bold tracking-wider uppercase block text-left"
              >
                View Now
              </button>
            </div>
            <button 
              onClick={onClearNotificationAlert}
              className="text-white/80 hover:text-white text-xs bg-black/25 w-5 h-5 rounded-full flex items-center justify-center font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 1: SPLASH SCREEN */}
        {currentScreen === 'splash' && (
          <div className="flex-1 bg-white flex flex-col justify-between p-8 text-center animate-fadeIn">
            <div></div>
            <div className="space-y-4">
              <div className="w-24 h-24 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/20 transform animate-pulse">
                <BookOpen className="w-12 h-12 text-yellow-300 shrink-0" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-blue-600 tracking-tight">Majhriya BSEB</h1>
                <p className="text-xs text-slate-500 font-medium tracking-wide mt-1.5">बिहार विद्यालय परीक्षा समिति (BSEB) गाइड</p>
              </div>
              <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full"></div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-center gap-1">
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold font-mono">BSEB Class 10 & 12 Study Companion</p>
              <button
                id="skip-splash-btn"
                onClick={() => {
                  if (currentUser) {
                    setCurrentScreen('dashboard');
                  } else {
                    setCurrentScreen('login');
                  }
                }}
                className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-600 py-1 px-3 rounded-full font-bold uppercase tracking-wider transition-colors inline-block cursor-pointer mx-auto"
              >
                Skip Intro ⚡
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 2: LOGIN SYSTEM */}
        {currentScreen === 'login' && (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between animate-fadeIn">
            <div>
              <div className="text-right">
                <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono font-bold">V-1.0.0</span>
              </div>
              <div className="mt-8 text-center">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl mx-auto flex items-center justify-center border border-blue-200">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-black text-slate-800 mt-3">विद्यार्थी लॉगिन</h2>
                <p className="text-xs text-slate-500 mt-1">अपना विवरण दर्ज करें और तुरंत पढ़ाई शुरू करें</p>
              </div>

              <form onSubmit={handleSendOtp} className="mt-6 space-y-4 text-left">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">आपका नाम (Your Name) *</label>
                  <input
                    type="text"
                    placeholder="जैसे: सुप्रिया कुमारी"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">मोबाइल नंबर (Mobile Number) *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-xs font-bold text-slate-400">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="10 अंकीय नंबर"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full text-xs pl-12 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">अपनी कक्षा चुनें (Select Class) *</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      id="login-class-10"
                      onClick={() => setFormClass('10')}
                      className={`p-3 border rounded-xl text-center text-xs font-bold transition-all cursor-pointer ${
                        formClass === '10' 
                          ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10' 
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      मल्टी-क्लास 10 (Matric)
                    </button>
                    <button
                      type="button"
                      id="login-class-12"
                      onClick={() => setFormClass('12')}
                      className={`p-3 border rounded-xl text-center text-xs font-bold transition-all cursor-pointer ${
                        formClass === '12' 
                          ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10' 
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      क्लास 12 (Intermediate)
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  id="send-otp-btn"
                  className="w-full bg-blue-600 hover:bg-blue-650 text-white font-bold p-3 py-3.5 rounded-xl text-xs tracking-wider transition-all shadow-md shadow-blue-500/15 cursor-pointer"
                >
                  ओटीपी भेजें (Send OTP) ⚡
                </button>
              </form>
            </div>

            <div className="text-center p-2">
              <span className="text-[10px] text-slate-400 font-medium">By logging in, you accept Bihar Board Privacy Policies.</span>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 3: VERIFY OTP SCREEN */}
        {currentScreen === 'otp' && (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between animate-fadeIn">
            <div>
              <button 
                onClick={() => setCurrentScreen('login')}
                className="text-slate-500 hover:text-slate-800 flex items-center gap-1 text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> वापस
              </button>

              <div className="mt-8 text-center text-left">
                <h2 className="text-xl font-extrabold text-slate-800">ओटीपी सत्यापन</h2>
                <p className="text-xs text-slate-500 mt-1.5">सत्यापन कोड मोबाइल नंबर <strong className="text-blue-600 font-bold">+91 {formPhone}</strong> पर भेजा गया है।</p>
                
                <div className="mt-4 p-2 bg-slate-50 border border-slate-100 rounded-lg text-[11px] text-slate-600">
                  ⚡ <span className="font-semibold text-amber-600">सिम्युलेटर मोड:</span> सत्यापन हेतु मास्टर कोड <strong className="text-slate-900 font-bold">123456</strong> का उपयोग करें।
                </div>
              </div>

              <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">6-अंकीय ओटीपी दर्ज करें *</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="जैसे 123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full text-center text-lg tracking-widest font-mono p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
                    required
                  />
                  {otpError && (
                    <p className="text-red-500 text-[10px] mt-1 text-left font-semibold">{otpError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  id="confirm-otp-btn"
                  className="w-full bg-[#FACC15] text-slate-900 hover:bg-yellow-550 font-extrabold p-3.5 rounded-xl text-xs tracking-wider transition-all cursor-pointer"
                >
                  सत्यापित करें और प्रवेश करें 🎓
                </button>
              </form>
            </div>

            <div className="text-center p-2">
              <p className="text-[10px] text-slate-400">ओटीपी नहीं मिला? <button onClick={() => alert('OTP Resent! Use 123456.')} className="text-blue-600 underline font-bold">पुनः भेजें</button></p>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 4: STUDENT DASHBOARD */}
        {currentScreen === 'dashboard' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            {/* Home Header */}
            <div className={`p-4 pb-3 flex items-center justify-between transition-colors ${isDarkMode ? 'bg-slate-950/40' : 'bg-white'}`}>
              <div className="flex items-center gap-2">
                <div 
                  id="profile-avatar-trigger"
                  onClick={() => setShowProfileDrawer(true)}
                  className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm cursor-pointer shadow-sm hover:scale-105 transition-transform"
                >
                  {currentUser?.name ? currentUser.name[0] : 'S'}
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 font-medium">सुप्रभात 🌸</p>
                  <p className="text-xs font-extrabold text-blue-600">{currentUser?.name || 'लर्निंग स्टूडेंट'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="dark-mode-toggle"
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`p-1.5 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'}`}
                  title="Toggle Simulated Dark Mode"
                >
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  id="bell-notif-trigger"
                  onClick={() => setCurrentScreen('notifications')}
                  className={`relative p-1.5 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'}`}
                >
                  <Bell className="w-4 h-4" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-[8px] w-4 h-4 flex items-center justify-center font-black animate-bounce">
                      {notifications.filter(n => !n.read).length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none pb-12">
              {/* Custom Search bar */}
              <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-colors ${isDarkMode ? 'bg-slate-850 border-slate-800' : 'bg-white border-slate-200'}`}>
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="अध्याय या विषय की खोज करें..."
                  value={phoneSearch}
                  onChange={(e) => {
                    setPhoneSearch(e.target.value);
                    setCurrentScreen('notes_list');
                  }}
                  className="bg-transparent border-none text-xs w-full focus:outline-none"
                />
              </div>

              {/* Dynamic Banners Slider */}
              <div className={`rounded-2xl p-4 text-white bg-gradient-to-r ${banners[activeBannerIdx]?.bgColor || 'from-blue-600 to-indigo-700'} relative overflow-hidden shadow-md transform transition-all duration-300 min-h-[115px]`}>
                <div className="relative z-10 w-2/3">
                  <span className="text-[9px] bg-yellow-400 text-black font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">BSEB 2026</span>
                  <h3 className="font-bold text-xs mt-1.5 leading-snug">{banners[activeBannerIdx]?.title}</h3>
                  <p className="text-[9px] opacity-90 line-clamp-2 mt-1">{banners[activeBannerIdx]?.tagline}</p>
                </div>
                <div className="absolute right-0 bottom-0 opacity-15 transform translate-x-3 translate-y-3">
                  <BookOpen className="w-24 h-24" />
                </div>
                <div className="absolute bottom-2.5 right-3 flex gap-1 z-20">
                  {banners.map((_, i) => (
                    <span 
                      key={i} 
                      className={`w-1.5 h-1.5 rounded-full transition-all ${activeBannerIdx === i ? 'bg-white w-3' : 'bg-white/45'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Bihar Board Official Links section */}
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <span>🔗</span> बिहार बोर्ड महत्वपूर्ण लिंक्स
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      alert('Result Link: redirecting to results.biharboardonline.com');
                    }}
                    className={`p-2.5 rounded-xl text-center border transition-all hover:scale-102 cursor-pointer ${
                      isDarkMode ? 'bg-slate-850/60 border-slate-800 text-yellow-400 hover:bg-slate-850' : 'bg-amber-500/5 border-amber-200 text-amber-800 hover:bg-amber-500/10'
                    }`}
                  >
                    <Award className="w-5 h-5 mx-auto mb-1 text-amber-500" />
                    <span className="text-[10px] font-bold block">10th/12th Result</span>
                  </button>
                  <button
                    onClick={() => {
                      alert('Admit Card Link: Redirecting to secondary.biharboardonline.com');
                    }}
                    className={`p-2.5 rounded-xl text-center border transition-all hover:scale-102 cursor-pointer ${
                      isDarkMode ? 'bg-slate-850/60 border-slate-800 text-blue-450 hover:bg-slate-850' : 'bg-blue-50/70 border-blue-200 text-blue-800 hover:bg-blue-100'
                    }`}
                  >
                    <FileText className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                    <span className="text-[10px] font-bold block">Admit Card</span>
                  </button>
                  <button
                    onClick={() => {
                      alert('Scholarship Link: Redirecting to medhasoft.bih.nic.in');
                    }}
                    className={`p-2.5 rounded-xl text-center border transition-all hover:scale-102 cursor-pointer ${
                      isDarkMode ? 'bg-slate-850/60 border-slate-800 text-emerald-450 hover:bg-slate-850' : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    <ShieldCheck className="w-5 h-5 mx-auto mb-1 text-emerald-600" />
                    <span className="text-[10px] font-bold block">Scholarships</span>
                  </button>
                </div>
              </div>

              {/* Study Material - Quick Classes Navigation */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <span>📚</span> अध्ययन सामग्री (Study Material)
                  </h4>
                  <button 
                    onClick={() => {
                      setSelectedSubject(null);
                      setCurrentScreen('notes_list');
                    }}
                    className="text-[10px] text-blue-600 font-bold hover:underline"
                  >
                    सभी देखें
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setSelectedClassFilter('10');
                      setSelectedSubject(null);
                      setCurrentScreen('notes_list');
                    }}
                    className={`p-3.5 rounded-xl text-left border flex items-center justify-between transition-all group hover:shadow-sm cursor-pointer ${
                      isDarkMode ? 'bg-slate-850 border-slate-800 text-white hover:bg-slate-800' : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="text-[9px] bg-blue-100 text-blue-800 font-extrabold px-1.5 py-0.2 rounded uppercase">Class 10th</span>
                      <p className="font-extrabold text-xs mt-1 text-blue-600">वर्ग 10 नोट्स</p>
                      <p className="text-[9px] text-slate-450">Matric Materials</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => {
                      setSelectedClassFilter('12');
                      setSelectedSubject(null);
                      setCurrentScreen('notes_list');
                    }}
                    className={`p-3.5 rounded-xl text-left border flex items-center justify-between transition-all group hover:shadow-sm cursor-pointer ${
                      isDarkMode ? 'bg-slate-850 border-slate-800 text-white hover:bg-slate-800' : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="text-[9px] bg-yellow-100 text-amber-800 font-extrabold px-1.5 py-0.2 rounded uppercase">Class 12th</span>
                      <p className="font-extrabold text-xs mt-1 text-blue-600">वर्ग 12 नोट्स</p>
                      <p className="text-[9px] text-slate-450">Inter Materials</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Main App Features Grid */}
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <span>⚡</span> मुख्य विशेषताएं (Features)
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setCurrentScreen('quiz_list')}
                    className={`p-3 rounded-xl text-left border flex items-center gap-3 transition-all hover:scale-101 cursor-pointer ${
                      isDarkMode ? 'bg-slate-850 border-slate-800 text-white' : 'bg-white border-slate-200 hover:bg-purple-500/5'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold">🎯</div>
                    <div>
                      <h5 className="text-[11px] font-bold">वस्तुनिष्ठ परीक्षा (Quiz)</h5>
                      <p className="text-[9px] text-slate-450">MCQ Test & Timer</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setCurrentScreen('notes_list')}
                    className={`p-3 rounded-xl text-left border flex items-center gap-3 transition-all hover:scale-101 cursor-pointer ${
                      isDarkMode ? 'bg-slate-850 border-slate-800 text-white' : 'bg-white border-slate-200 hover:bg-blue-500/5'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">📄</div>
                    <div>
                      <h5 className="text-[11px] font-bold">मॉडल पेपर</h5>
                      <p className="text-[9px] text-slate-450">BSEB Model Papers</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setCurrentScreen('offline_vault')}
                    className={`p-3 rounded-xl text-left border flex items-center gap-3 transition-all hover:scale-101 cursor-pointer ${
                      isDarkMode ? 'bg-slate-850 border-slate-800 text-white' : 'bg-white border-slate-200 hover:bg-emerald-500/5'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">💾</div>
                    <div>
                      <h5 className="text-[11px] font-bold">ऑफलाइन सेव्ड PDF</h5>
                      <p className="text-[9px] text-slate-450">Read without Internet</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setCurrentScreen('news')}
                    className={`p-3 rounded-xl text-left border flex items-center gap-3 transition-all hover:scale-101 cursor-pointer ${
                      isDarkMode ? 'bg-slate-850 border-slate-800 text-white' : 'bg-white border-slate-200 hover:bg-amber-500/5'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">📢</div>
                    <div>
                      <h5 className="text-[11px] font-bold">बिहार बोर्ड न्यूज़</h5>
                      <p className="text-[9px] text-slate-450">Latest BSEB Feed</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Motivational Quote widget */}
              <div className={`p-3 rounded-2xl border text-center transition-colors ${isDarkMode ? 'bg-slate-950/20 border-slate-800 text-slate-350' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                <p className="text-[9px] text-slate-400 font-bold tracking-wider uppercase">💡 दैनिक प्रेरणा (Motivational Quote)</p>
                <p className="text-[10px] font-semibold italic mt-1 leading-relaxed">
                  "शिक्षा से ही व्यक्ति अपने जीवन के अंधकार को समाप्त कर सकता है। मन लगाकर अभ्यास करें।"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 5: STUDY NOTES LIST (PDF NOTES INDEX) */}
        {currentScreen === 'notes_list' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className={`p-4 border-b flex items-center justify-between transition-colors ${isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentScreen('dashboard')}
                  className="p-1 rounded-full text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h3 className="text-xs font-black">अध्ययन सामग्री (Notes)</h3>
                  <p className="text-[9px] text-slate-400">Class {currentUser?.targetClass || '10'}th Selected</p>
                </div>
              </div>

              <select
                value={selectedClassFilter}
                onChange={(e) => setSelectedClassFilter(e.target.value as any)}
                className="text-[10px] p-1 border rounded bg-transparent font-bold cursor-pointer"
              >
                <option value="all">Class: All</option>
                <option value="10">Class 10th</option>
                <option value="12">Class 12th</option>
              </select>
            </div>

            {/* Quick Subjects horizontal bar */}
            <div className={`py-2 px-3 flex gap-2 overflow-x-auto scrollbar-none transition-colors border-b ${isDarkMode ? 'bg-slate-950/20 border-slate-800' : 'bg-slate-100 border-slate-150'}`}>
              <button
                id="subj-filter-all"
                onClick={() => setSelectedSubject(null)}
                className={`text-[9px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer ${
                  selectedSubject === null ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border'
                }`}
              >
                All Subjects
              </button>
              {['Science', 'Math', 'Social Science', 'Hindi', 'English', 'Physics', 'Chemistry', 'Biology', 'Commerce'].map((subj) => (
                <button
                  key={subj}
                  id={`subj-filter-${subj.replace(/\s+/g, '-')}`}
                  onClick={() => setSelectedSubject(subj)}
                  className={`text-[9px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer ${
                    selectedSubject === subj ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="p-3">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] ${isDarkMode ? 'bg-slate-850 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="अध्याय नाम से तुरंत सर्च करें..."
                  value={phoneSearch}
                  onChange={(e) => setPhoneSearch(e.target.value)}
                  className="bg-transparent border-none w-full focus:outline-none"
                />
              </div>
            </div>

            {/* Notes List Scrolling */}
            <div className="flex-1 overflow-y-auto p-3.5 pt-0 space-y-2.5 scrollbar-thin pb-12">
              {filteredNotes.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-xs">
                  <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-350" />
                  कोई अध्ययन सामग्री उपलब्ध नहीं है।
                </div>
              ) : (
                filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    id={`note-card-${note.id}`}
                    className={`p-3 rounded-xl border flex flex-col justify-between focus:ring-1 focus:ring-blue-500 group transition-all ${
                      isDarkMode ? 'bg-slate-850/60 border-slate-800' : 'bg-white border-slate-200 hover:shadow-xs'
                    }`}
                  >
                    <div 
                      onClick={() => {
                        setSelectedNote(note);
                        setCurrentScreen('pdf_viewer');
                      }}
                      className="cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                        <span className="text-[8px] bg-blue-100 text-blue-800 font-extrabold px-1.5 py-0.2 rounded">Class {note.targetClass}</span>
                        <span className="text-[8px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded">{note.subject}</span>
                        <span className="text-[8px] bg-indigo-50 text-indigo-850 px-1.5 py-0.2 rounded">{note.type}</span>
                        <span className="text-[8px] text-slate-400 font-sans ml-auto">{note.size}</span>
                      </div>
                      <h4 className="text-[11px] font-bold text-blue-600 line-clamp-2 leading-tight group-hover:underline">
                        {note.title}
                      </h4>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                      <span>👁️ {note.viewsCount} views</span>
                      <div className="flex items-center gap-2">
                        <button
                          id={`bookmark-toggle-btn-${note.id}`}
                          onClick={() => onBookmarkToggle(note.id)}
                          className={`p-1 rounded hover:bg-slate-100 transition-colors cursor-pointer ${note.isBookmarked ? 'text-yellow-500' : 'text-slate-400'}`}
                          title="Bookmark student notes"
                        >
                          <Star className="w-3.5 h-3.5 fill-current" />
                        </button>
                        <button
                          id={`download-toggle-btn-${note.id}`}
                          onClick={() => onDownloadToggle(note.id)}
                          className={`p-1 rounded hover:bg-slate-100 transition-colors cursor-pointer ${note.isDownloaded ? 'text-emerald-600' : 'text-slate-400'}`}
                          title="Download file offline"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => triggerMockShare(note.title)}
                          className="p-1 rounded hover:bg-slate-100 transition-colors text-slate-400 cursor-pointer"
                          title="Share notes link"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 6: IN-APP PDF VIEWER INTERFACE */}
        {currentScreen === 'pdf_viewer' && selectedNote && (
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-900 border-none animate-fadeIn text-white">
            {/* Header */}
            <div className="p-3 bg-slate-950 flex items-center justify-between border-b border-slate-800 z-10">
              <button
                onClick={() => setCurrentScreen('notes_list')}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-800 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="text-center min-w-0 flex-1 px-2">
                <span className="text-[8px] uppercase tracking-wider text-yellow-500 font-extrabold">{selectedNote.subject} • PDF Reader</span>
                <h4 className="text-[10px] font-bold truncate text-slate-100">{selectedNote.title}</h4>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onBookmarkToggle(selectedNote.id)}
                  className={`p-1 rounded ${selectedNote.isBookmarked ? 'text-yellow-500' : 'text-slate-450'}`}
                >
                  <Star className="w-4 h-4 fill-current" />
                </button>
                <button
                  onClick={() => {
                    onDownloadToggle(selectedNote.id);
                    alert(selectedNote.isDownloaded ? 'Notes removed from Offline section' : 'Notes saved to Offline Vault!');
                  }}
                  className={`p-1 rounded ${selectedNote.isDownloaded ? 'text-emerald-505' : 'text-slate-450'}`}
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Simulated PDF Paper Canvas */}
            <div className="flex-1 bg-neutral-800 p-3.5 overflow-y-auto font-sans leading-relaxed text-xs">
              <div id="pdf-paper-sheet" className="p-5 bg-white text-slate-900 rounded shadow-lg min-h-full font-sans select-text select-all">
                {/* Logo and Class Header */}
                <div className="text-center border-b-2 border-double border-slate-350 pb-3 mb-4">
                  <h3 className="font-serif text-sm font-black text-blue-600 tracking-wide">मझरिया (Majhriya) BSEB डिजिटल स्टडी नोट्स</h3>
                  <div className="flex justify-between items-center text-[8px] text-slate-500 font-mono mt-1 font-bold">
                    <span>वर्ग: {selectedNote.targetClass}वीं</span>
                    <span>विषय: {selectedNote.subject}</span>
                    <span>माध्यम: {selectedNote.language}</span>
                  </div>
                </div>

                {/* PDF text contents */}
                <pre className="whitespace-pre-wrap font-sans text-[10px] text-slate-800 leading-snug tracking-normal">
                  {selectedNote.pdfText}
                </pre>

                <div className="mt-8 pt-4 border-t border-dashed border-slate-200 text-center text-[8px] text-slate-400 font-mono">
                  © Majhriya BSEB Publication - ALL RIGHTS RESERVED
                </div>
              </div>
            </div>

            {/* Bottom Pages Indicator Menu */}
            <div className="p-2.5 bg-slate-950 flex items-center justify-between text-[10px] text-slate-400">
              <span>PDF Progress: 100% (Offline mode configured)</span>
              <button
                onClick={() => triggerMockShare(selectedNote.title)}
                className="bg-blue-600 text-white px-2.5 py-1 rounded text-[9px] font-bold flex items-center gap-1"
              >
                <Share2 className="w-3 h-3" /> Share Download Link
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 7: ONLINE MCQ QUIZ - CHOOSE SUBJECT */}
        {currentScreen === 'quiz_list' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className={`p-4 border-b flex items-center gap-3 transition-colors ${isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <button 
                onClick={() => setCurrentScreen('dashboard')}
                className="p-1 rounded-full text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-xs font-black">वस्तुनिष्ठ परीक्षा (Live Quiz)</h3>
                <p className="text-[9px] text-slate-400">Improve chapter retention rate with timers</p>
              </div>
            </div>

            <div className="flex-1 p-4 space-y-4 overflow-y-auto pb-12">
              <div className="p-4 bg-purple-600 rounded-2xl text-white relative overflow-hidden shadow-sm">
                <span className="text-[9px] bg-yellow-400 text-black font-extrabold px-1.5 py-0.5 rounded uppercase">Timed Session</span>
                <h3 className="font-extrabold text-xs mt-1">BSEB MCQ Practice Engine</h3>
                <p className="text-[10px] opacity-90 mt-1 leading-relaxed">
                  Every quiz contains premium board questions. You have exactly 15 seconds per question to answer. Achieve 60% and win a rank!
                </p>
                <div className="absolute right-0 bottom-0 text-7xl opacity-10 font-bold select-none">BSEB</div>
              </div>

              {/* Subject Selectors list */}
              <div>
                <h4 className="text-[10px] text-slate-450 uppercase font-extrabold tracking-wider mb-2.5">Choose Practice Topic</h4>
                <div className="space-y-2.5">
                  {['Science', 'Math', 'Social Science', 'Chemistry'].map((sub) => {
                    const qCount = questions.filter(q => q.subject.toLowerCase() === sub.toLowerCase() || sub === 'all').length;
                    return (
                      <button
                        key={sub}
                        id={`start-quiz-${sub}`}
                        onClick={() => startQuiz(sub)}
                        className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all hover:scale-101 cursor-pointer ${
                          isDarkMode ? 'bg-slate-850 border-slate-800 text-white' : 'bg-white border-slate-205 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-sm">🎯</span>
                          <div>
                            <p className="text-xs font-bold text-slate-800">{sub} Board MCQs</p>
                            <p className="text-[9px] text-slate-450">{qCount} Questions Drafted by Teacher</p>
                          </div>
                        </div>
                        <span className="text-[9px] bg-purple-105 text-purple-850 font-extrabold px-2 py-0.5 rounded">Start &gt;</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 8: MCQ TIMED QUIZ PLAY */}
        {currentScreen === 'quiz_play' && quizQuestions[quizIndex] && (
          <div className="flex-1 flex flex-col justify-between animate-fadeIn p-4 pb-12">
            {/* Header */}
            <div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-purple-600 uppercase tracking-widest">{quizSubject} MCQ Exam</span>
                <span className="font-mono text-slate-500 font-bold">क्वेश्चन {quizIndex + 1} / {quizQuestions.length}</span>
              </div>

              {/* Progress and timer bar */}
              <div className="mt-2 text-left">
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden relative">
                  <div 
                    className={`h-full transition-all duration-1000 ${quizTimer > 5 ? 'bg-purple-600' : 'bg-red-500'}`}
                    style={{ width: `${(quizTimer / 15) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1 font-bold">
                  <span>⏱️ 15s Timer</span>
                  <span className={quizTimer <= 5 ? 'text-red-500 animate-pulse' : ''}>शेष समय: {quizTimer} सेकंड</span>
                </div>
              </div>

              {/* Question card */}
              <div className={`mt-5 p-4.5 rounded-2xl border text-left ${isDarkMode ? 'bg-slate-850 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}`}>
                <h3 className="text-[12px] font-black leading-relaxed text-slate-850">
                  {quizQuestions[quizIndex].question}
                </h3>
              </div>

              {/* Options selection stack */}
              <div className="mt-4 space-y-2.5 text-left">
                {quizQuestions[quizIndex].options.map((option, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const isCorrect = idx === quizQuestions[quizIndex].correctAnswerIndex;
                  const isWrongSelected = isSelected && !isCorrect;

                  let optionStyle = isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200';
                  
                  if (quizAnswered) {
                    if (isCorrect) {
                      optionStyle = 'bg-emerald-100 border-emerald-350 text-emerald-800 font-bold';
                    } else if (isWrongSelected) {
                      optionStyle = 'bg-red-100 border-red-350 text-red-800 font-bold';
                    } else if (isSelected) {
                      optionStyle = 'bg-blue-100 border-blue-300 text-blue-800';
                    }
                  } else {
                    optionStyle += ' hover:bg-slate-50 active:scale-99 cursor-pointer';
                  }

                  return (
                    <button
                      key={idx}
                      id={`quiz-option-${idx}`}
                      onClick={() => handleAnswerSubmit(idx)}
                      disabled={quizAnswered}
                      className={`w-full p-3 border rounded-xl text-left text-xs transition-all relative flex items-center justify-between ${optionStyle}`}
                    >
                      <span className="pr-4">{String.fromCharCode(65 + idx)}) {option}</span>
                      
                      {quizAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {quizAnswered && isWrongSelected && (
                        <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation section if answered */}
              {quizAnswered && quizQuestions[quizIndex].explanation && (
                <div className="mt-4 p-3 bg-blue-50/80 border border-blue-150 rounded-xl text-xs text-[10px] text-blue-800 text-left animate-fadeIn">
                  <span className="font-extrabold block">💡 उत्तर स्पष्टीकरण (Explanation):</span>
                  <p className="mt-1 leading-snug">{quizQuestions[quizIndex].explanation}</p>
                </div>
              )}
            </div>

            {/* Next buttons */}
            <div>
              {quizAnswered ? (
                <button
                  id="quiz-next-btn"
                  onClick={handleNextQuizQuestion}
                  className="w-full bg-blue-600 text-white font-bold p-3 rounded-xl text-xs tracking-wide animate-pulse"
                >
                  {quizIndex === quizQuestions.length - 1 ? 'See Performance' : 'अगला प्रश्न (Next) &gt;'}
                </button>
              ) : (
                <p className="text-[10px] text-slate-450 italic text-center">Please select the correct answer to unlock next.</p>
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 9: MCQ QUIZ RESULTS */}
        {currentScreen === 'quiz_result' && (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between animate-fadeIn text-left pt-10">
            <div>
              <div className="text-center">
                <span className="text-5xl">🏆</span>
                <h2 className="text-xl font-extrabold text-slate-800 mt-3.5">परीक्षा परिणाम (Quiz Over)</h2>
                <p className="text-xs text-slate-500">How you performed on this BSEB practice quiz</p>
              </div>

              {/* Score summary metrics card */}
              <div className="mt-5 p-4 bg-slate-50 rounded-2xl border text-center space-y-2">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Final Score</p>
                <p className="text-4xl font-black text-purple-700 font-mono">{quizScore} / {quizQuestions.length}</p>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-purple-600 h-full"
                    style={{ width: `${(quizScore / quizQuestions.length) * 100}%` }}
                  />
                </div>
                <p className="text-xs font-bold text-slate-700">
                  {quizScore === quizQuestions.length ? '🥇 Perfect score! Excellent work!' : quizScore >= quizQuestions.length * 0.6 ? '🎉 Great! You passed the criteria.' : '📚 Keep practicing to score higher.'}
                </p>
              </div>

              {/* Simulated Leaderboard standing list */}
              <div className="mt-4 border-t border-slate-100 pt-4 text-left">
                <Leaderboard currentSubject={quizSubject} onRefreshTriggered={refreshLeaderboardToggle} />
              </div>
            </div>

            <button
              id="exit-quiz-result-btn"
              onClick={() => setCurrentScreen('dashboard')}
              className="w-full bg-blue-600 text-white font-bold p-3 rounded-xl text-xs transition-all tracking-wide cursor-pointer"
            >
              मुख्य स्क्रीन पर वापस आएं
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 10: BIHAR BOARD NEWS UPDATES FEED */}
        {currentScreen === 'news' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            <div className={`p-4 border-b flex items-center gap-3 transition-colors ${isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <button 
                onClick={() => setCurrentScreen('dashboard')}
                className="p-1 rounded-full text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-xs font-black">बिहार बोर्ड ताज़ा खबरें (BSEB News)</h3>
                <p className="text-[9px] text-slate-400">Official Bihar Board announcements & events</p>
              </div>
            </div>

            <div className="flex-1 p-4 space-y-4 overflow-y-auto pb-12 text-left">
              {news.map((item) => (
                <div 
                  key={item.id}
                  className={`p-3.5 rounded-xl border space-y-1.5 ${
                    isDarkMode ? 'bg-slate-850/65 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-center text-[8px] text-slate-400 font-mono">
                    <span className="bg-blue-100 text-blue-805 px-1.5 py-0.2 rounded font-extrabold uppercase uppercase">Official News</span>
                    <span>{item.dateStr}</span>
                  </div>
                  <h4 className="text-xs font-black text-slate-800 leading-snug">{item.title}</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed font-sans">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 11: OFFLINE VAULT & BOOKMARKS */}
        {currentScreen === 'offline_vault' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className={`p-4 border-b flex items-center gap-3 transition-colors ${isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-white border-slate-205'}`}>
              <button 
                onClick={() => setCurrentScreen('dashboard')}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-xs font-black">ऑफ़लाइन सामग्री</h3>
                <p className="text-[9px] text-slate-400">Review saved items without mobile network</p>
              </div>
            </div>

            <div className="flex-1 p-4 space-y-4 overflow-y-auto pb-12 text-left">
              {/* Box Info */}
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-150 text-emerald-800 text-[10px] leading-snug">
                🔒 सभी सहेजे गए पीडीएफ दस्तावेज़ ऑफ़लाइन मोड में सहेजे गए हैं। इन्हें आप बिना इंटरनेट के कभी भी पढ़ सकते हैं।
              </div>

              {/* Bookmarked section */}
              <div>
                <h4 className="text-[10px] text-slate-450 uppercase font-extrabold tracking-wider mb-2 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" /> Bookmarked Booklets ({notes.filter(n => n.isBookmarked).length})
                </h4>
                {notes.filter(n => n.isBookmarked).length === 0 ? (
                  <p className="text-[10px] text-slate-400 italic pl-5 py-2">No bookmarks pinned. Use star icon to add notes.</p>
                ) : (
                  <div className="space-y-2">
                    {notes.filter(n => n.isBookmarked).map(note => (
                      <div 
                        key={note.id} 
                        onClick={() => {
                          setSelectedNote(note);
                          setCurrentScreen('pdf_viewer');
                        }}
                        className={`p-2.5 rounded-xl border text-[11px] font-bold text-blue-600 hover:bg-slate-50 transition-all cursor-pointer truncate ${isDarkMode ? 'bg-slate-850 border-slate-800' : 'bg-white'}`}
                      >
                        🌟 {note.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Downloaded section */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-[10px] text-slate-450 uppercase font-extrabold tracking-wider mb-2 flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-emerald-600" /> Offline Downloaded PDFs ({notes.filter(n => n.isDownloaded).length})
                </h4>
                {notes.filter(n => n.isDownloaded).length === 0 ? (
                  <p className="text-[10px] text-slate-400 italic pl-5 py-2">No downloaded books. Use down caret icon inside study pages.</p>
                ) : (
                  <div className="space-y-2">
                    {notes.filter(n => n.isDownloaded).map(note => (
                      <div 
                        key={note.id} 
                        onClick={() => {
                          setSelectedNote(note);
                          setCurrentScreen('pdf_viewer');
                        }}
                        className={`p-2.5 rounded-xl border text-[11px] font-bold text-slate-800 hover:bg-slate-50 transition-all cursor-pointer flex justify-between items-center ${isDarkMode ? 'bg-slate-850 border-slate-800 text-slate-200' : 'bg-white'}`}
                      >
                        <span className="truncate">💾 {note.title}</span>
                        <span className="text-[8px] bg-slate-100 text-slate-500 px-1.5 py-0.2 rounded font-mono font-medium">{note.size}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 12: STUDENT NOTIFICATIONS CENTER */}
        {currentScreen === 'notifications' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            <div className={`p-4 border-b flex items-center gap-3 transition-colors ${isDarkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-white border-slate-200'}`}>
              <button 
                onClick={() => setCurrentScreen('dashboard')}
                className="p-1 rounded-full text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-xs font-black">सूचना केंद्र (Notifications)</h3>
                <p className="text-[9px] text-slate-400">Exam alerts & dynamic scholarship portal updates</p>
              </div>
            </div>

            <div className="flex-1 p-4 space-y-3.5 overflow-y-auto pb-12 text-left">
              {notifications.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">No active alerts dispatched.</div>
              ) : (
                notifications.map((item) => (
                  <div 
                    key={item.id} 
                    className={`p-3 rounded-xl border flex gap-3 relative overflow-hidden ${
                      isDarkMode ? 'bg-slate-850/80 border-slate-800' : 'bg-white border-slate-150'
                    }`}
                  >
                    <span className="text-lg flex-shrink-0 mt-0.5">
                      {item.type === 'scholarship' ? '🎓' : item.type === 'exam' ? '📝' : '📢'}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] bg-indigo-50 text-indigo-850 font-bold px-1.5 py-0.2 rounded">{item.type}</span>
                        <span className="text-[8px] text-slate-450 font-mono">{item.timestamp}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 mt-1">{item.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 13: CONTACT SUPPORT & INQUIRIES */}
        {currentScreen === 'support' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            <div className={`p-4 border-b flex items-center gap-3 transition-colors ${isDarkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-white border-slate-200'}`}>
              <button 
                onClick={() => setCurrentScreen('dashboard')}
                className="p-1 rounded-full text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-xs font-black">सहायता डेस्क (Contact Desk)</h3>
                <p className="text-[9px] text-slate-400">Report errors or ask study concerns</p>
              </div>
            </div>

            <div className="flex-1 p-5 space-y-4 overflow-y-auto pb-12 text-left">
              {supportSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-250 text-emerald-800 text-[10px] rounded-lg">
                  🙌 धन्यवाद! आपका संदेश स्कूल डेस्क को भेज दिया गया है। एडमिन पैनल जाँच करें।
                </div>
              )}

              <div className="p-4 bg-blue-600 text-white rounded-xl">
                <h4 className="font-extrabold text-xs">क्या आपको कोई मदद चाहिए?</h4>
                <p className="text-[9px] leading-relaxed mt-1">
                  यदि आपको किसी पीडीएफ या किसी एमसीक्यू के प्रश्न में कोई त्रुटि मिलती है, तो नीचे दिए गए फ़ॉर्म में लिखें। स्कूल टीम 24 घंटे में सहायता करेगी।
                </p>
              </div>

              <form onSubmit={handleSupportSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-0.5">नाम *</label>
                  <input
                    type="text"
                    disabled
                    value={currentUser?.name || 'Anonymous User'}
                    className="w-full text-xs p-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-0.5">मोबाइल नंबर *</label>
                  <input
                    type="text"
                    disabled
                    value={currentUser?.phone || '+91 0000000000'}
                    className="w-full text-xs p-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-0.5">आपका प्रश्न या शिकायत (Message) *</label>
                  <textarea
                    placeholder="कृपया अपनी शिकायत विस्तार से लिखें..."
                    value={supportMsg}
                    onChange={(e) => setSupportMsg(e.target.value)}
                    rows={4}
                    className="w-full text-xs p-2.5 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-600 bg-white"
                    required
                  />
                </div>

                <button
                  type="submit"
                  id="submit-support-btn"
                  className="w-full bg-[#FACC15] text-slate-900 font-extrabold p-3 rounded-lg text-xs"
                >
                  संदेश भेजें / Submit Ticket
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SCREEN 14: ABOUT APP & PRIVACY */}
        {currentScreen === 'about' && (
          <div className="flex-1 flex flex-col overflow-hidden animate-fadeIn">
            <div className={`p-4 border-b flex items-center gap-3 transition-colors ${isDarkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-white border-slate-200'}`}>
              <button 
                onClick={() => setCurrentScreen('dashboard')}
                className="p-1 rounded-full text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="text-xs font-black">ऐप के बारे में (About App)</h3>
                <p className="text-[9px] text-slate-400">Application terms and documentation</p>
              </div>
            </div>

            <div className="flex-1 p-5 space-y-4 overflow-y-auto pb-12 text-left text-xs leading-relaxed">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mx-auto flex items-center justify-center font-bold text-lg mb-2">🏫</div>
                <h4 className="font-extrabold text-xs">Majhriya BSEB Mobile Application</h4>
                <p className="text-[9px] text-slate-500">Version 1.0.0 (Stable Release)</p>
              </div>

              <div>
                <h5 className="font-extrabold text-[11px] text-slate-700">📌 ऐप का परिचय (Introduction):</h5>
                <p className="text-[10px] text-slate-550 mt-1">
                  यह मोबाइल एप्लीकेशन बिहार विद्यालय परीक्षा समिति (BSEB) के कक्षा 10वीं और 12वीं के छात्रों की सुविधा के लिए बनाया गया है। यहाँ विद्यार्थियों को मुफ्त पीडीएफ नोट्स, लघु उत्तरीय उत्तर, वस्तुनिष्ठ प्रश्न और ऑनलाइन टाइमर मॉक टेस्ट की सुविधा मिलती है।
                </p>
              </div>

              <div>
                <h5 className="font-extrabold text-[11px] text-slate-700">🔒 गोपनीयता नीति (Privacy Policy):</h5>
                <p className="text-[10px] text-slate-550 mt-0.5">
                  हम छात्रों की निजता का सम्मान करते हैं। मोबाइल ओटीपी प्रमाणीकरण केवल सुरक्षा के लिए उपयोग किया जाता है। छात्र डेटा को विज्ञापनदाताओं के लिए किसी भी परिस्थिति में साझा नहीं किया जाता।
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-[9px] text-slate-500">
                <span className="font-bold">Contact Support details:</span><br />
                📧 Email: support@majhriyabseb.com<br />
                📍 Location: Majhriya, West Champaran, Bihar, India - 845450
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* Bottom Interactive Navigation Rail */}
        {currentScreen !== 'splash' && currentScreen !== 'login' && currentScreen !== 'otp' && (
          <div className={`absolute bottom-0 inset-x-0 h-14 border-t px-6 flex justify-between items-center z-35 transition-all text-slate-450 ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
            <button
              id="nav-home-btn"
              onClick={() => {
                setSelectedSubject(null);
                setCurrentScreen('dashboard');
              }}
              className={`flex flex-col items-center gap-0.5 cursor-pointer hover:text-blue-600 ${currentScreen === 'dashboard' ? 'text-blue-600' : 'text-slate-450'}`}
            >
              <span className="text-sm">🏠</span>
              <span className="text-[8px] font-bold">Home</span>
            </button>
            <button
              id="nav-quiz-btn"
              onClick={() => setCurrentScreen('quiz_list')}
              className={`flex flex-col items-center gap-0.5 cursor-pointer hover:text-blue-600 ${currentScreen === 'quiz_list' || currentScreen === 'quiz_play' || currentScreen === 'quiz_result' ? 'text-blue-700' : 'text-slate-450'}`}
            >
              <span className="text-sm">🎯</span>
              <span className="text-[8px] font-bold">Quiz</span>
            </button>
            <button
              id="nav-offline-btn"
              onClick={() => setCurrentScreen('offline_vault')}
              className={`flex flex-col items-center gap-0.5 cursor-pointer hover:text-blue-600 ${currentScreen === 'offline_vault' ? 'text-emerald-600' : 'text-slate-450'}`}
            >
              <span className="text-sm">📥</span>
              <span className="text-[8px] font-bold">Saved</span>
            </button>
            <button
              id="nav-support-btn"
              onClick={() => setCurrentScreen('support')}
              className={`flex flex-col items-center gap-0.5 cursor-pointer hover:text-blue-600 ${currentScreen === 'support' ? 'text-blue-600' : 'text-slate-450'}`}
            >
              <span className="text-sm">📞</span>
              <span className="text-[8px] font-bold">Support</span>
            </button>
            <button
              id="nav-about-btn"
              onClick={() => setCurrentScreen('about')}
              className={`flex flex-col items-center gap-0.5 cursor-pointer hover:text-blue-600 ${currentScreen === 'about' ? 'text-blue-600' : 'text-slate-450'}`}
            >
              <span className="text-sm">ℹ️</span>
              <span className="text-[8px] font-bold">About</span>
            </button>
          </div>
        )}

        {/* PROFILE SIDE-DRAWER */}
        {showProfileDrawer && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-end justify-center animate-fadeIn">
            <div className={`w-full max-h-[420px] rounded-t-[32px] p-6 shadow-2xl text-left transform transition-transform duration-300 animate-slideUp ${isDarkMode ? 'bg-slate-900 border-t border-slate-800 text-white' : 'bg-white text-slate-800'}`}>
              <div className="flex justify-between items-center pb-4 border-b border-slate-150">
                <h4 className="text-xs font-black uppercase tracking-wider">👩‍🎓 प्रोफाइल विवरण (Student ID)</h4>
                <button 
                  onClick={() => setShowProfileDrawer(false)}
                  className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-205 flex items-center justify-center font-bold text-xs"
                >
                  ×
                </button>
              </div>

              <div className="py-5 flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold border-2 border-yellow-405">
                  {currentUser?.name ? currentUser.name[0] : 'S'}
                </div>
                <div className="space-y-0.5">
                  <h5 className="font-extrabold text-sm text-blue-600">{currentUser?.name || 'लर्निंग स्टूडेंट'}</h5>
                  <p className="text-[10px] text-slate-500 font-mono">📱 +91 {currentUser?.phone || '0000000000'}</p>
                  <p className="text-[10px] text-slate-550">📍 जिला: पश्चिम चंपारण (West Champaran, Bihar)</p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl border flex justify-between items-center text-[10px]">
                  <span className="text-slate-400">BOARD ENROLLMENT:</span>
                  <span className="font-bold">BSEB MATRIC/INTER 2026</span>
                </div>
                <div className="p-2.5 rounded-xl border flex justify-between items-center text-[10px]">
                  <span className="text-slate-400">ACTIVE STANDARD CLASS:</span>
                  <span className="font-bold">वर्ग {currentUser?.targetClass || '10'}वीं</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex gap-3">
                <button
                  id="profile-drawer-close-btn"
                  onClick={() => setShowProfileDrawer(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs text-center transition-all cursor-pointer"
                >
                  बंद करें (Close)
                </button>
                <button
                  id="profile-logout-btn"
                  onClick={() => {
                    onLogout();
                    setShowProfileDrawer(false);
                    setCurrentScreen('login');
                  }}
                  className="bg-red-500 hover:bg-red-650 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  लॉगआउट
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
