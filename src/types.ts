export interface NoteMaterial {
  id: string;
  title: string;
  subject: string;
  targetClass: '10' | '12' | 'Both';
  type: 'Notes' | 'Model Paper' | 'Previous Year' | 'Important Questions' | 'Objective Questions';
  pdfText: string;
  language: 'Hindi' | 'English' | 'Both';
  dateStr: string;
  viewsCount: number;
  size: string;
  isBookmarked?: boolean;
  isDownloaded?: boolean;
}

export interface QuizQuestion {
  id: string;
  subject: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

export interface PushNotification {
  id: string;
  title: string;
  body: string;
  type: 'exam' | 'result' | 'scholarship' | 'news';
  timestamp: string;
  read?: boolean;
}

export interface BsebNews {
  id: string;
  title: string;
  content: string;
  dateStr: string;
}

export interface AppBanner {
  id: string;
  title: string;
  tagline: string;
  btnText: string;
  bgColor: string;
}

export interface StudentProfile {
  name: string;
  phone: string;
  targetClass: '10' | '12';
  district: string;
  avatar: string;
}

export interface QuizScore {
  id: string;
  studentName: string;
  phone: string;
  score: number;
  totalQuestions: number;
  timeSpentStr: string;
  secondsSpent: number;
  subject: string;
  dateStr: string;
}

