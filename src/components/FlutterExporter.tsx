import React, { useState } from 'react';
import { FileCode, Folder, Copy, Check, Info, ShieldAlert, Award, Database, Settings } from 'lucide-react';

export default function FlutterExporter() {
  const [selectedFile, setSelectedFile] = useState<string>('pubspec.yaml');
  const [copied, setCopied] = useState(false);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const folderStructure = [
    { name: 'android/app/build.gradle', icon: FileCode, path: 'build.gradle' },
    { name: 'pubspec.yaml', icon: FileCode, path: 'pubspec.yaml' },
    { name: 'lib/main.dart', icon: FileCode, path: 'main.dart' },
    { name: 'lib/services/firebase_service.dart', icon: FileCode, path: 'firebase_service.dart' },
    { name: 'lib/screens/splash_screen.dart', icon: FileCode, path: 'splash_screen.dart' },
    { name: 'lib/screens/login_screen.dart', icon: FileCode, path: 'login_screen.dart' },
    { name: 'lib/screens/home_screen.dart', icon: FileCode, path: 'home_screen.dart' },
    { name: 'lib/screens/pdf_viewer_screen.dart', icon: FileCode, path: 'pdf_viewer_screen.dart' },
    { name: 'lib/screens/quiz_screen.dart', icon: FileCode, path: 'quiz_screen.dart' },
    { name: 'lib/screens/admin_panel_screen.dart', icon: FileCode, path: 'admin_panel.dart' },
  ];

  const filesCode: Record<string, string> = {
    'build.gradle': `defaultConfig {
    applicationId "com.majhriyabseb.app"
    minSdkVersion 23
    targetSdkVersion 34
    versionCode 1
    versionName "1.0.0"
    testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
}`,
    'pubspec.yaml': `name: majhriya_bseb
description: Bihar Board Class 10 & 12 Study Companion App.
version: 1.0.0+1

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.6
  firebase_core: ^2.27.0
  firebase_auth: ^4.17.8
  cloud_firestore: ^4.15.8
  firebase_storage: ^11.6.9
  firebase_messaging: ^14.7.19
  flutter_pdfview: ^1.3.2
  path_provider: ^2.1.2
  dio: ^5.4.0
  shared_preferences: ^2.2.2
  google_fonts: ^6.1.0
  intl: ^0.19.0
  share_plus: ^7.2.1

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/logo.png`,
    'main.dart': `import 'package:flutter/material';
import 'package:firebase_core/firebase_core.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'screens/splash_screen.dart';
import 'screens/home_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  
  SharedPreferences prefs = await SharedPreferences.getInstance();
  bool isLoggedIn = prefs.getBool('isLoggedIn') ?? false;

  runApp(MajhriyaBsebApp(isLoggedIn: isLoggedIn));
}

class MajhriyaBsebApp extends StatelessWidget {
  final bool isLoggedIn;
  const MajhriyaBsebApp({Key? key, required this.isLoggedIn}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Majhriya BSEB',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primaryColor: const Color(0xFF2563EB),
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF2563EB),
          primary: const Color(0xFF2563EB),
          secondary: const Color(0xFFFACC15),
        ),
        useMaterial3: true,
      ),
      home: SplashScreen(isLoggedIn: isLoggedIn),
    );
  }
}`,
    'firebase_service.dart': `import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_messaging/firebase_messaging.dart';

class FirebaseService {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final FirebaseFirestore _db = FirebaseFirestore.instance;
  final FirebaseMessaging _fcm = FirebaseMessaging.instance;

  // Sign in using Phone OTP
  Future<void> sendOtp(String phoneNumber, Function(String, int?) codeSent) async {
    await _auth.verifyPhoneNumber(
      phoneNumber: '+91' + phoneNumber,
      verificationCompleted: (PhoneAuthCredential credential) async {
        await _auth.signInWithCredential(credential);
      },
      verificationFailed: (FirebaseAuthException e) {
        throw Exception(e.message);
      },
      codeSent: (String verificationId, int? resendToken) {
        codeSent(verificationId, resendToken);
      },
      codeAutoRetrievalTimeout: (String verificationId) {},
    );
  }

  Future<UserCredential> verifyOtp(String verificationId, String smsCode) async {
    PhoneAuthCredential credential = PhoneAuthProvider.credential(
      verificationId: verificationId,
      smsCode: smsCode,
    );
    return await _auth.signInWithCredential(credential);
  }

  // Subscribe to Notifications
  Future<void> initNotifications() async {
    await _fcm.requestPermission();
    _fcm.subscribeToTopic('bseb_announcements');
    _fcm.subscribeToTopic('exam_alerts');
  }

  // Get notes dynamically
  Stream<QuerySnapshot> getNotes(String targetClass, {String? subject}) {
    Query query = _db.collection('notes')
        .where('targetClass', whereIn: [targetClass, 'Both']);
        
    if (subject != null) {
      query = query.where('subject', isEqualTo: subject);
    }
    return query.snapshots();
  }
}`,
    'splash_screen.dart': `import 'dart:async';
import 'package:flutter/material';
import 'login_screen.dart';
import 'home_screen.dart';

class SplashScreen extends StatefulWidget {
  final bool isLoggedIn;
  const SplashScreen({Key? key, required this.isLoggedIn}) : super(key: key);

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  @override
  void initState() {
    super.initState();
    Timer(const Duration(seconds: 2), () {
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (context) => widget.isLoggedIn 
              ? const HomeScreen() 
              : const LoginScreen(),
        ),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    return const Scaffold(
      backgroundColor: Colors.white,
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Image(
              image: AssetImage('assets/logo.png'),
              width: 120,
              height: 120,
              errorBuilder: null,
            ),
            SizedBox(height: 20),
            Text(
              'Majhriya BSEB',
              style: TextStyle(
                fontSize: 28,
                fontWeight: FontWeight.bold,
                color: Color(0xFF2563EB),
                letterSpacing: 1.1,
              ),
            ),
            SizedBox(height: 6),
            Text(
              'Bihar Board Study Hub',
              style: TextStyle(
                fontSize: 14,
                color: Colors.grey,
              ),
            ),
          ],
        ),
      ),
    );
  }
}`,
    'login_screen.dart': `import 'package:flutter/material';
import 'package:shared_preferences/shared_preferences.dart';
import 'home_screen.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({Key? key}) : super(key: key);

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _phoneController = TextEditingController();
  final _otpController = TextEditingController();
  bool _otpSent = false;
  String _simulatedOtp = "123456";

  void _sendOtp() {
    if (_phoneController.text.length != 10) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please enter a valid 10-digit number')),
      );
      return;
    }
    setState(() {
      _otpSent = true;
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Simulated OTP sent to the entered number (Use: 123456)')),
    );
  }

  void _verifyOtp() async {
    if (_otpController.text == _simulatedOtp) {
      SharedPreferences prefs = await SharedPreferences.getInstance();
      await prefs.setBool('isLoggedIn', true);
      await prefs.setString('userPhone', _phoneController.text);
      
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(builder: (context) => const HomeScreen()),
      );
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Invalid OTP. Use 123456 for testing.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 24.0),
        child: Center(
          child: SingleChildScrollView(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const Icon(Icons.school, size: 80, color: Color(0xFF2563EB)),
                const SizedBox(height: 16),
                const Text(
                  'Majhriya BSEB',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Color(0xFF2563EB)),
                ),
                const SizedBox(height: 32),
                if (!_otpSent) ...[
                  const Text('Enter Mobile Number', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  TextField(
                    controller: _phoneController,
                    keyboardType: TextInputType.phone,
                    decoration: const InputDecoration(
                      prefixText: '+91 ',
                      border: OutlineInputBorder(),
                      hintText: 'Enter 10 digit number',
                    ),
                  ),
                  const SizedBox(height: 16),
                  ElevatedButton(
                    onPressed: _sendOtp,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF2563EB),
                      padding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                    child: const Text('Send OTP', style: TextStyle(color: Colors.white)),
                  )
                ] else ...[
                  const Text('Enter 6-digit OTP', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  TextField(
                    controller: _otpController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(
                      border: OutlineInputBorder(),
                      hintText: 'Enter Code e.g. 123456',
                    ),
                  ),
                  const SizedBox(height: 16),
                  ElevatedButton(
                    onPressed: _verifyOtp,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFFFACC15),
                      padding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                    child: const Text('Verify & Let\\'s Study', style: TextStyle(color: Colors.black, fontWeight: FontWeight.bold)),
                  ),
                  TextButton(
                    onPressed: () => setState(() => _otpSent = false),
                    child: const Text('Change Number', style: TextStyle(color: Color(0xFF2563EB))),
                  )
                ]
              ],
            ),
          ),
        ),
      ),
    );
  }
}`,
    'home_screen.dart': `import 'package:flutter/material';

class HomeScreen extends StatelessWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Majhriya BSEB'),
        actions: [
          IconButton(icon: const Icon(Icons.notifications), onPressed: () {}),
          IconButton(icon: const Icon(Icons.info), onPressed: () {}),
        ],
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              color: const Color(0xFF2563EB),
              child: const Column(
                children: [
                  Text(
                    'बिहार बोर्ड परीक्षा 2026',
                    style: TextStyle(color: Colors.white, fontSize: 18),
                  ),
                  SizedBox(height: 8),
                  Text(
                    '"सफलता का मुख्य आधार लगातार मेहनत है।"',
                    style: TextStyle(color: Colors.yellow, fontStyle: FontStyle.italic),
                  )
                ],
              ),
            ),
            GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: 2,
              padding: const EdgeInsets.all(16),
              children: [
                _buildCard(context, 'Class 10 Notes', Icons.menu_book, Colors.blue),
                _buildCard(context, 'Class 12 Notes', Icons.import_contacts, Colors.orange),
                _buildCard(context, 'Online Quiz / MCQ', Icons.quiz, Colors.purple),
                _buildCard(context, 'Bihar Board News', Icons.campaign, Colors.teal),
                _buildCard(context, 'Model Papers', Icons.description, Colors.pink),
                _buildCard(context, 'Important Qs', Icons.star, Colors.indigo),
              ],
            )
          ],
        ),
      ),
    );
  }

  Widget _buildCard(BuildContext ctx, String name, IconData icon, Color col) {
    return Card(
      child: InkWell(
        onTap: () {},
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 40, color: col),
            const SizedBox(height: 8),
            Text(name, style: const TextStyle(fontWeight: FontWeight.bold))
          ],
        ),
      ),
    );
  }
}`,
    'pdf_viewer_screen.dart': `import 'package:flutter/material';
import 'package:flutter_pdfview/flutter_pdfview.dart';

class PdfViewerScreen extends StatelessWidget {
  final String title;
  final String path;
  const PdfViewerScreen({Key? key, required this.title, required this.path}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(title),
        actions: [
          IconButton(icon: const Icon(Icons.bookmark_border), onPressed: () {}),
          IconButton(icon: const Icon(Icons.share), onPressed: () {}),
        ],
      ),
      body: PDFView(
        filePath: path,
        enableSwipe: true,
        swipeHorizontal: false,
        autoSpacing: true,
        pageFling: true,
        onError: (error) {
          print(error.toString());
        },
      ),
    );
  }
}`,
    'quiz_screen.dart': `import 'package:flutter/material';
import 'dart:async';

class QuizScreen extends StatefulWidget {
  const QuizScreen({Key? key}) : super(key: key);

  @override
  State<QuizScreen> createState() => _QuizScreenState();
}

class _QuizScreenState extends State<QuizScreen> {
  int _currentQuestionIndex = 0;
  int _score = 0;
  Timer? _timer;
  int _secondsLeft = 15;

  final List<Map<String, dynamic>> _questions = [
    {
      'question': 'विद्युत धारा का SI मात्रक क्या है? (SI unit of Current?)',
      'options': ['Volt', 'Coulomb', 'Ampere', 'Ohm'],
      'ans': 2
    },
    {
      'question': 'चूना पत्थर का रासायनिक सूत्र क्या है? (Formula of Limestone?)',
      'options': ['Ca(OH)2', 'CaO', 'CaCO3', 'CaCl2'],
      'ans': 2
    }
  ];

  @override
  void initState() {
    super.initState();
    _startTimer();
  }

  void _startTimer() {
    _secondsLeft = 15;
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_secondsLeft == 0) {
        timer.cancel();
        _nextQuestion();
      } else {
        setState(() {
          _secondsLeft--;
        });
      }
    });
  }

  void _answerQuestion(int selectIndex) {
    _timer?.cancel();
    if (selectIndex == _questions[_currentQuestionIndex]['ans']) {
      _score++;
    }
    _nextQuestion();
  }

  void _nextQuestion() {
    if (_currentQuestionIndex < _questions.length - 1) {
      setState(() {
        _currentQuestionIndex++;
      });
      _startTimer();
    } else {
      _showResults();
    }
  }

  void _showResults() {
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (ctx) => AlertDialog(
        title: const Text('Quiz Completed!'),
        content: Text('Your Score: \$_score / \${_questions.length}'),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.pop(ctx);
              Navigator.pop(context);
            },
            child: const Text('Close'),
          )
        ],
      ),
    );
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    var q = _questions[_currentQuestionIndex];
    return Scaffold(
      appBar: AppBar(title: Text('MCQ Live Practice (\$_secondsLeft s)')),
      body: PageView(
        children: [
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                LinearProgressIndicator(value: _secondsLeft / 15),
                const SizedBox(height: 20),
                Text(q['question'] as String, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 20),
                ...(q['options'] as List<String>).asMap().entries.map((entry) {
                  return ElevatedButton(
                    onPressed: () => _answerQuestion(entry.key),
                    child: Text(entry.value),
                  );
                }).toList()
              ],
            ),
          )
        ],
      ),
    );
  }
}`,
    'admin_panel.dart': `import 'package:flutter/material';
import 'package:cloud_firestore/cloud_firestore.dart';

class AdminPanelScreen extends StatelessWidget {
  const AdminPanelScreen({Key? key}) : super(key: key);

  void _addNotes() async {
    await FirebaseFirestore.instance.collection('notes').add({
      'title': 'Math Chapter 2: Polynomials Basic',
      'subject': 'Math',
      'targetClass': '10',
      'language': 'Hindi',
      'pdfUrl': 'https://firebasestorage.googleapis.com/...',
      'createdAt': FieldValue.serverTimestamp()
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('BSEB Admin Console')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          ElevatedButton(
            onPressed: _addNotes,
            child: const Text('Add Physics PDF Notes'),
          )
        ],
      ),
    );
  }
}`
  };

  const activeCode = filesCode[selectedFile] || '';

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-150 rounded-xl overflow-hidden border border-slate-800">
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-yellow-500 animate-spin-slow" />
          <div>
            <h3 className="text-white font-semibold text-sm">Flutter Source Code Hub</h3>
            <p className="text-slate-400 text-xs">Ready-to-copy project modules with complete dependencies</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs bg-slate-900 border border-slate-700/60 text-slate-350 py-1 px-2.5 rounded-md">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          com.majhriyabseb.app
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden min-h-[500px]">
        {/* Left Folder Map */}
        <div className="w-52 bg-slate-950 p-2 overflow-y-auto border-r border-slate-800 text-xs select-none space-y-1 scrollbar-thin">
          <div className="px-2 py-1.5 font-semibold text-slate-400 tracking-wider uppercase text-[10px]">Project Directory</div>
          {folderStructure.map((item) => {
            const isSelected = item.path === selectedFile;
            return (
              <button
                key={item.name}
                id={`file-tab-${item.path}`}
                onClick={() => {
                  setSelectedFile(item.path);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left transition-colors ${
                  isSelected 
                    ? 'bg-blue-600/20 text-blue-400 font-medium border border-blue-500/30' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <item.icon className={`w-3.5 h-3.5 flex-shrink-0 ${isSelected ? 'text-blue-450' : 'text-slate-550'}`} />
                <span className="truncate">{item.name}</span>
              </button>
            );
          })}
          
          <div className="mt-4 p-2 bg-slate-900/60 rounded border border-slate-800/40 text-[11px] text-slate-400 leading-relaxed">
            <span className="text-amber-400 font-semibold block mb-0.5">ℹ️ APK Target Settings:</span>
            Min SDK: <code className="text-slate-200">23</code><br />
            Target SDK: <code className="text-slate-200">34</code><br />
            Output name: <code className="text-slate-200">majhriya_bseb.apk</code>
          </div>
        </div>

        {/* Right Code Display */}
        <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden relative">
          <div className="bg-slate-900/90 py-1.5 px-4 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono text-slate-200">{selectedFile}</span>
            <button
              id="copy-code-btn"
              onClick={() => handleCopy(activeCode)}
              className="flex items-center gap-1.5 px-2 py-1 bg-slate-800 hover:bg-slate-705 text-white rounded transition-all active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500 font-medium">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy File</span>
                </>
              )}
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto font-mono text-[12px] leading-relaxed select-text scrollbar-thin text-emerald-400">
            <pre className="whitespace-pre">{activeCode}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
