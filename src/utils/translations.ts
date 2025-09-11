export type Language = 'en' | 'hi' | 'bn' | 'te' | 'mr' | 'ta';

export interface Translations {
  // Common UI elements
  welcome: string;
  continue: string;
  start: string;
  next: string;
  previous: string;
  submit: string;
  cancel: string;
  loading: string;
  
  // Landing page
  appTitle: string;
  appDescription: string;
  chooseRole: string;
  studentRole: string;
  teacherRole: string;
  parentRole: string;
  startLearning: string;
  viewDashboard: string;
  enterName: string;
  yourName: string;
  
  // Student features
  adaptiveQuestions: string;
  voiceSupport: string;
  progressTracking: string;
  achievements: string;
  
  // Teacher features
  studentAnalytics: string;
  performanceReports: string;
  progressMonitoring: string;
  classOverview: string;
  
  // Parent features
  childProgress: string;
  testNotifications: string;
  parentDashboard: string;
  childPerformance: string;
  weeklyReports: string;
  phoneNumber: string;
  enterPhoneNumber: string;
  phoneRequired: string;
  
  // Dashboard
  welcomeBack: string;
  continueJourning: string;
  questionsAttempted: string;
  overallAccuracy: string;
  currentLevel: string;
  aiTutor: string;
  progress: string;
  profile: string;
  
  // AI Tutor
  aiLearningAssistant: string;
  questions: string;
  correct: string;
  accuracy: string;
  level: string;
  currentStreak: string;
  sessionComplete: string;
  startNewSession: string;
  
  // Question difficulties
  easy: string;
  medium: string;
  hard: string;
  
  // Subjects
  mathematics: string;
  science: string;
  history: string;
  geography: string;
  physics: string;
  
  // Achievements
  firstSteps: string;
  firstStepsDesc: string;
  quickLearner: string;
  quickLearnerDesc: string;
  mathWizard: string;
  mathWizardDesc: string;
  scienceExplorer: string;
  scienceExplorerDesc: string;
  consistencyChampion: string;
  consistencyChampionDesc: string;
  earned: string;
  
  // Teacher Dashboard
  teacherDashboard: string;
  totalStudents: string;
  classAverage: string;
  questionsCompleted: string;
  needAttention: string;
  recentActivity: string;
  studentsNeedingAttention: string;
  strugglingWith: string;
  contact: string;
  studentManagement: string;
  searchStudents: string;
  filterByGrade: string;
  allGrades: string;
  export: string;
  lastActive: string;
  studentDetails: string;
  performanceSummary: string;
  grade: string;
  subjectAnalysis: string;
  strongSubjects: string;
  needsImprovement: string;
  
  // Technology
  aiMlAlgorithms: string;
  nlpVoiceProcessing: string;
  multiLanguageSupport: string;
  cloudAnalytics: string;
  
  // Content delivery & offline features
  downloadingContent: string;
  contentReady: string;
  offlineMode: string;
  syncingData: string;
  updateAvailable: string;
  downloadUpdate: string;
  lowBandwidth: string;
  weeklyPacket: string;
  downloadPacket: string;
  resumeDownload: string;
  smsNotifications: string;
  
  // Download Content & Video Learning
  downloadContent: string;
  videoLearning: string;
  offlineContent: string;
  learningVideos: string;
  downloadProgress: string;
  videoSamples: string;
  offlineAvailable: string;
  downloadNow: string;
  viewOffline: string;
  contentLibrary: string;
  learningMaterial: string;
  downloadedContent: string;
  watchVideo: string;
  downloadSize: string;
  estimatedTime: string;
  
  // Explanation
  explanation: string;
  
  // Navigation
  switchRole: string;
  
  // Authentication
  login: string;
  signup: string;
  email: string;
  password: string;
  confirmPassword: string;
  enterFullName: string;
  enterEmail: string;
  enterPassword: string;
  fillAllFields: string;
  nameRequired: string;
  passwordMismatch: string;
  passwordTooShort: string;
  gradeRequired: string;
  subjectRequired: string;
  authError: string;
  back: string;
  selectGrade: string;
  subject: string;
  selectSubject: string;
  schoolId: string;
  optional: string;
  enterSchoolId: string;
  noAccount: string;
  haveAccount: string;
  authenticateFirst: string;
  getStarted: string;
  logout: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Common UI elements
    welcome: "Welcome",
    continue: "Continue",
    start: "Start",
    next: "Next",
    previous: "Previous", 
    submit: "Submit",
    cancel: "Cancel",
    loading: "Loading",
    
    // Landing page
    appTitle: "AI Learning Assistant",
    appDescription: "Personalized AI-powered education for government schools with adaptive learning, multi-language support, and comprehensive teacher analytics.",
    chooseRole: "Choose Your Role",
    studentRole: "I'm a Student",
    teacherRole: "I'm a Teacher",
    parentRole: "I'm a Parent",
    startLearning: "Start Learning",
    viewDashboard: "View Dashboard",
    enterName: "Enter your name:",
    yourName: "Your name",
    
    // Student features
    adaptiveQuestions: "Adaptive Questions",
    voiceSupport: "Voice Support",
    progressTracking: "Progress Tracking",
    achievements: "Achievements",
    
    // Teacher features
    studentAnalytics: "Student Analytics",
    performanceReports: "Performance Reports",
    progressMonitoring: "Progress Monitoring",
    classOverview: "Class Overview",
    
    // Parent features
    childProgress: "Child Progress",
    testNotifications: "Test Notifications",
    parentDashboard: "Parent Dashboard",
    childPerformance: "Child Performance",
    weeklyReports: "Weekly Reports",
    phoneNumber: "Phone Number",
    enterPhoneNumber: "Enter your phone number",
    phoneRequired: "Phone number is required for parents",
    
    // Dashboard
    welcomeBack: "Welcome back",
    continueJourning: "Continue your learning journey",
    questionsAttempted: "Questions Attempted",
    overallAccuracy: "Overall Accuracy",
    currentLevel: "Current Level",
    aiTutor: "AI Tutor",
    progress: "Progress",
    profile: "Profile",
    
    // AI Tutor
    aiLearningAssistant: "AI Learning Assistant",
    questions: "Questions",
    correct: "Correct",
    accuracy: "Accuracy",
    level: "Level",
    currentStreak: "Current Streak",
    sessionComplete: "Session Complete!",
    startNewSession: "Start New Session",
    
    // Question difficulties
    easy: "Easy",
    medium: "Medium", 
    hard: "Hard",
    
    // Subjects
    mathematics: "Mathematics",
    science: "Science",
    history: "History",
    geography: "Geography",
    physics: "Physics",
    
    // Achievements
    firstSteps: "First Steps",
    firstStepsDesc: "Completed your first lesson",
    quickLearner: "Quick Learner",
    quickLearnerDesc: "Answered 5 questions correctly in a row",
    mathWizard: "Math Wizard",
    mathWizardDesc: "Scored 90%+ in Mathematics",
    scienceExplorer: "Science Explorer",
    scienceExplorerDesc: "Completed 50 science questions",
    consistencyChampion: "Consistency Champion",
    consistencyChampionDesc: "Study for 7 days straight",
    earned: "Earned!",
    
    // Teacher Dashboard
    teacherDashboard: "Teacher Dashboard",
    totalStudents: "Total Students",
    classAverage: "Class Average",
    questionsCompleted: "Questions Completed",
    needAttention: "Need Attention",
    recentActivity: "Recent Student Activity",
    studentsNeedingAttention: "Students Needing Attention",
    strugglingWith: "Struggling with",
    contact: "Contact",
    studentManagement: "Student Management",
    searchStudents: "Search students...",
    filterByGrade: "Filter by grade",
    allGrades: "All Grades",
    export: "Export",
    lastActive: "Last active",
    studentDetails: "Student Details",
    performanceSummary: "Performance Summary",
    grade: "Grade",
    subjectAnalysis: "Subject Analysis",
    strongSubjects: "Strong Subjects",
    needsImprovement: "Needs Improvement",
    
    // Technology
    aiMlAlgorithms: "AI/ML Algorithms",
    nlpVoiceProcessing: "NLP & Voice Processing",
    multiLanguageSupport: "Multi-Language Support",
    cloudAnalytics: "Cloud Analytics",
    
    // Content delivery & offline features
    downloadingContent: "Downloading Content",
    contentReady: "Content Ready",
    offlineMode: "Offline Mode",
    syncingData: "Syncing Data",
    updateAvailable: "Update Available",
    downloadUpdate: "Download Update",
    lowBandwidth: "Low Bandwidth Mode",
    weeklyPacket: "Weekly Learning Packet",
    downloadPacket: "Download Packet",
    resumeDownload: "Resume Download",
    smsNotifications: "SMS Notifications",
    
    // Explanation
    explanation: "Explanation",
    
    // Navigation
    switchRole: "Switch Role",
    
    // Authentication
    login: "Login",
    signup: "Sign Up",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm Password",
    enterFullName: "Enter your full name",
    enterEmail: "Enter your email",
    enterPassword: "Enter your password",
    fillAllFields: "Please fill in all required fields",
    nameRequired: "Name is required",
    passwordMismatch: "Passwords do not match",
    passwordTooShort: "Password must be at least 6 characters",
    gradeRequired: "Grade is required for students",
    subjectRequired: "Subject is required for teachers",
    authError: "Authentication failed. Please try again.",
    back: "Back",
    selectGrade: "Select Grade",
    subject: "Subject",
    selectSubject: "Select Subject",
    schoolId: "School ID",
    optional: "Optional",
    enterSchoolId: "Enter your school ID",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    authenticateFirst: "Please authenticate to continue",
    getStarted: "Get Started",
    logout: "Logout",
  },
  
  hi: {
    // Common UI elements
    welcome: "स्वागत",
    continue: "जारी रखें",
    start: "शुरू करें",
    next: "अगला",
    previous: "पिछला",
    submit: "जमा करें",
    cancel: "रद्द करें",
    loading: "लोड हो रहा है",
    
    // Landing page
    appTitle: "एआई लर्निंग असिस्टेंट",
    appDescription: "सरकारी स्कूलों के लिए व्यक्तिगत एआई-संचालित शिक्षा जिसमें अनुकूली शिक्षा, बहु-भाषा समर्थन और व्यापक शिक्षक विश्लेषण है।",
    chooseRole: "अपनी भूमिका चुनें",
    studentRole: "मैं एक छात्र हूं",
    teacherRole: "मैं एक शिक्षक हूं",
    parentRole: "मैं एक अभिभावक हूं",
    startLearning: "सीखना शुरू करें",
    viewDashboard: "डैशबोर्ड देखें",
    enterName: "अपना नाम दर्ज करें:",
    yourName: "आपका नाम",
    
    // Student features
    adaptiveQuestions: "अनुकूली प्रश्न",
    voiceSupport: "आवाज़ समर्थन",
    progressTracking: "प्रगति ट्रैकिंग",
    achievements: "उपलब्धियां",
    
    // Teacher features
    studentAnalytics: "छात्र विश्लेषण",
    performanceReports: "प्रदर्शन रिपोर्ट",
    progressMonitoring: "प्रगति निगरानी",
    classOverview: "कक्षा अवलोकन",
    
    // Parent features
    childProgress: "बच्चे की प्रगति",
    testNotifications: "टेस्ट सूचनाएं",
    parentDashboard: "अभिभावक डैशबोर्ड",
    childPerformance: "बच्चे का प्रदर्शन",
    weeklyReports: "साप्ताहिक रिपोर्ट",
    phoneNumber: "फोन नंबर",
    enterPhoneNumber: "अपना फोन नंबर दर्ज करें",
    phoneRequired: "अभिभावकों के लिए फोन नंबर आवश्यक है",
    
    // Dashboard
    welcomeBack: "वापस स्वागत है",
    continueJourning: "अपनी सीखने की यात्रा जारी रखें",
    questionsAttempted: "प्रयास किए गए प्रश्न",
    overallAccuracy: "समग्र सटीकता",
    currentLevel: "वर्तमान स्तर",
    aiTutor: "एआई ट्यूटर",
    progress: "प्रगति",
    profile: "प्रोफ़ाइल",
    
    // AI Tutor
    aiLearningAssistant: "एआई लर्निंग असिस्टेंट",
    questions: "प्रश्न",
    correct: "सही",
    accuracy: "सटीकता",
    level: "स्तर",
    currentStreak: "वर्तमान स्ट्रीक",
    sessionComplete: "सत्र पूरा!",
    startNewSession: "नया सत्र शुरू करें",
    
    // Question difficulties
    easy: "आसान",
    medium: "मध्यम",
    hard: "कठिन",
    
    // Subjects
    mathematics: "गणित",
    science: "विज्ञान",
    history: "इतिहास",
    geography: "भूगोल",
    physics: "भौतिकी",
    
    // Achievements
    firstSteps: "पहले कदम",
    firstStepsDesc: "आपका पहला पाठ पूरा किया",
    quickLearner: "तेज़ लर्नर",
    quickLearnerDesc: "लगातार 5 प्रश्नों का सही उत्तर दिया",
    mathWizard: "गणित विज़ार्ड",
    mathWizardDesc: "गणित में 90%+ स्कोर किया",
    scienceExplorer: "विज्ञान एक्सप्लोरर",
    scienceExplorerDesc: "50 विज्ञान प्रश्न पूरे किए",
    consistencyChampion: "निरंतरता चैंपियन",
    consistencyChampionDesc: "लगातार 7 दिन अध्ययन किया",
    earned: "अर्जित!",
    
    // Teacher Dashboard
    teacherDashboard: "शिक्षक डैशबोर्ड",
    totalStudents: "कुल छात्र",
    classAverage: "कक्षा औसत",
    questionsCompleted: "पूरे किए गए प्रश्न",
    needAttention: "ध्यान की आवश्यकता",
    recentActivity: "हाल की छात्र गतिविधि",
    studentsNeedingAttention: "ध्यान की आवश्यकता वाले छात्र",
    strugglingWith: "संघर्ष कर रहे हैं",
    contact: "संपर्क",
    studentManagement: "छात्र प्रबंधन",
    searchStudents: "छात���रों को खोजें...",
    filterByGrade: "ग्रेड के अनुसार फ़िल्टर करें",
    allGrades: "सभी ग्रेड",
    export: "निर्यात",
    lastActive: "अंतिम सक्रिय",
    studentDetails: "छात्र विवरण",
    performanceSummary: "प्रदर्शन सारांश",
    grade: "ग्रेड",
    subjectAnalysis: "विषय विश्लेषण",
    strongSubjects: "मजबूत विषय",
    needsImprovement: "सुधार की आवश्यकता",
    
    // Technology
    aiMlAlgorithms: "एआई/एमएल एल्गोरिदम",
    nlpVoiceProcessing: "एनएलपी और आवाज़ प्रसंस्करण",
    multiLanguageSupport: "बहु-भाषा समर्थन",
    cloudAnalytics: "क्लाउड एनालिटिक्स",
    
    // Content delivery & offline features
    downloadingContent: "सामग्री डाउनलोड हो रही है",
    contentReady: "सामग्री तैयार",
    offlineMode: "ऑफलाइन मोड",
    syncingData: "डेटा सिंक हो रहा है",
    updateAvailable: "अपडेट उपलब्ध",
    downloadUpdate: "अपडेट डाउनलोड करें",
    lowBandwidth: "कम बैंडविड्थ मोड",
    weeklyPacket: "साप्ताहिक शिक्षण पैकेट",
    downloadPacket: "पैकेट डाउनलोड करें",
    resumeDownload: "डाउनलोड जारी रखें",
    smsNotifications: "SMS सूचनाएं",
    
    // Explanation
    explanation: "व्याख्या",
    
    // Navigation
    switchRole: "भूमिका बदलें",
    
    // Authentication
    login: "लॉगिन",
    signup: "साइन अप",
    email: "ईमेल",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    enterFullName: "अपना पूरा नाम दर्ज करें",
    enterEmail: "अपना ईमेल दर्ज करें",
    enterPassword: "अपना पासवर्ड दर्ज करें",
    fillAllFields: "कृपया सभी आवश्यक फील्ड भरें",
    nameRequired: "नाम आवश्यक है",
    passwordMismatch: "पासवर्ड मेल नहीं खाते",
    passwordTooShort: "पासवर्ड कम से कम 6 अक्षर का होना चाहिए",
    gradeRequired: "छात्रों के लिए ग्रेड आवश्यक है",
    subjectRequired: "शिक्षकों के लिए विषय आवश्यक है",
    authError: "प्रमाणीकरण असफल। कृपया फिर से कोशिश करें।",
    back: "वापस",
    selectGrade: "ग्रेड चुनें",
    subject: "विषय",
    selectSubject: "विषय चुनें",
    schoolId: "स्कूल आईडी",
    optional: "वैकल्पिक",
    enterSchoolId: "अपना स्कूल आईडी दर्ज करें",
    noAccount: "खाता नहीं है?",
    haveAccount: "पहले से खाता है?",
    authenticateFirst: "कृपया जारी रखने के लिए प्रमाणीकरण करें",
    getStarted: "शुरू करें",
    logout: "लॉगआउट",
  },
  
  bn: {
    // Common UI elements
    welcome: "স্বাগতম",
    continue: "চালিয়ে যান",
    start: "শুরু করুন",
    next: "পরবর্তী",
    previous: "পূর্ববর্���ী",
    submit: "জমা দিন",
    cancel: "বাতিল করুন",
    loading: "লোড হচ্ছে",
    
    // Landing page
    appTitle: "এআই লার্নিং অ্যাসিস্ট্যান্ট",
    appDescription: "সরকারি স্কুলের জন্য ব্যক্তিগত এআই-চালিত শিক্ষা যা অভিযোজিত শিক্ষা, বহুভাষিক সহায়তা এবং ব্যাপক শিক্ষক বিশ্লেষণ সহ।",
    chooseRole: "আপনার ভূমিকা নির্বাচন করুন",
    studentRole: "আমি একজন ছাত্র",
    teacherRole: "আমি একজন শিক্ষক",
    startLearning: "শিক্ষা শুরু করুন",
    viewDashboard: "ড্যাশবোর্ড দেখুন",
    enterName: "আপনার নাম লিখুন:",
    yourName: "আপনার নাম",
    
    // Student features
    adaptiveQuestions: "অভিযোজিত প্রশ্ন",
    voiceSupport: "কণ্ঠস্বর সহায়তা",
    progressTracking: "অগ্রগতি ট্র্যাকিং",
    achievements: "অর্জন",
    
    // Teacher features
    studentAnalytics: "ছাত্র বিশ্লেষণ",
    performanceReports: "কর্মক্ষমতা রিপোর্ট",
    progressMonitoring: "অগ্রগতি পর্যবেক্ষণ",
    classOverview: "ক্লাস ওভারভিউ",
    
    // Dashboard
    welcomeBack: "স্বাগত ফিরে",
    continueJourning: "আপনার শিক্ষা যাত্রা অব্যাহত রাখুন",
    questionsAttempted: "প্রচেষ্টা করা প্রশ্ন",
    overallAccuracy: "সামগ্রিক নির্ভুলতা",
    currentLevel: "বর্তমান স্তর",
    aiTutor: "এআই টিউটর",
    progress: "অগ্রগতি",
    profile: "প্রোফাইল",
    
    // AI Tutor
    aiLearningAssistant: "এআই লার্নিং অ্যাসিস্ট্যান্ট",
    questions: "প্রশ্ন",
    correct: "সঠিক",
    accuracy: "নির্ভুলতা",
    level: "স্তর",
    currentStreak: "বর্তমান স্ট্রিক",
    sessionComplete: "সেশন সম্পন্ন!",
    startNewSession: "নতুন সেশন শুরু করুন",
    
    // Question difficulties
    easy: "সহজ",
    medium: "মধ্যম",
    hard: "কঠিন",
    
    // Subjects
    mathematics: "গণিত",
    science: "বিজ্ঞান",
    history: "ইতিহাস",
    geography: "ভূগোল",
    physics: "পদার্থবিজ্ঞান",
    
    // Achievements
    firstSteps: "প্রথম পদক্ষেপ",
    firstStepsDesc: "আপনার প্রথম পাঠ সম্পন্ন করেছেন",
    quickLearner: "দ্রুত শিক্ষার্থী",
    quickLearnerDesc: "পরপর ৫টি প্রশ্নের সঠিক উত্তর দিয়েছেন",
    mathWizard: "গণিত উইজার্ড",
    mathWizardDesc: "গণিতে ৯০%+ স্কোর করেছেন",
    scienceExplorer: "বিজ্ঞান এক্সপ্লোরার",
    scienceExplorerDesc: "৫০টি বিজ্ঞান প্রশ্ন সম্পন্ন করেছেন",
    consistencyChampion: "ধারাবাহিকতা চ্যাম্পিয়ন",
    consistencyChampionDesc: "৭ দিন ধরে পড়াশোনা করেছেন",
    earned: "অর্জিত!",
    
    // Teacher Dashboard
    teacherDashboard: "শিক্ষক ড্যাশবোর্ড",
    totalStudents: "মোট ছাত্র",
    classAverage: "ক্লাস গড়",
    questionsCompleted: "সম্পন্ন প্রশ্ন",
    needAttention: "মনোযোগ প্রয়োজন",
    recentActivity: "সাম্প্রতিক ছাত্র কার্যকলাপ",
    studentsNeedingAttention: "মনোযোগ প্রয়োজন এমন ছাত্র",
    strugglingWith: "সংগ্রাম করছে",
    contact: "যোগাযোগ",
    studentManagement: "ছাত্র ব্যবস্থাপনা",
    searchStudents: "ছাত্র খুঁজুন...",
    filterByGrade: "গ্রেড অনুযায়ী ফিল্টার করুন",
    allGrades: "সব গ্রেড",
    export: "রপ্তানি",
    lastActive: "সর্বশেষ সক্রিয়",
    studentDetails: "ছাত্র বিবরণ",
    performanceSummary: "কর্মক্ষমতা সারসংক্ষেপ",
    grade: "গ্রেড",
    subjectAnalysis: "বিষয় বিশ্লেষণ",
    strongSubjects: "শক্তিশালী বিষয়",
    needsImprovement: "উন্নতি প্রয়োজন",
    
    // Technology
    aiMlAlgorithms: "এআই/এমএল অ্যালগরিদম",
    nlpVoiceProcessing: "এনএলপি ও কণ্��স্বর প্রক্রিয়াকরণ",
    multiLanguageSupport: "বহুভাষিক সহায়তা",
    cloudAnalytics: "ক্লাউড অ্যানালিটিক্স",
    
    // Explanation
    explanation: "ব্যাখ্যা",
    
    // Navigation
    switchRole: "ভূমিকা পরিবর্তন",
    
    // Authentication
    login: "লগইন",
    signup: "সাইন আপ",
    email: "ইমেইল",
    password: "পাসওয়ার্ড",
    confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",
    enterFullName: "আপনার পূর্ণ নাম লিখুন",
    enterEmail: "আপনার ইমেইল লিখুন",
    enterPassword: "আপনার পাসওয়ার্ড লিখুন",
    fillAllFields: "অনুগ্রহ করে সব প্রয়োজনীয় ক্ষেত্র পূরণ করুন",
    nameRequired: "নাম প্রয়োজন",
    passwordMismatch: "পাসওয়ার্ড মিলছে না",
    passwordTooShort: "পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে",
    gradeRequired: "ছাত্রদের জন্য গ্রেড প্রয়োজন",
    subjectRequired: "শিক্ষকদের জন্য বিষয় প্রয়োজন",
    authError: "প্রমাণীকরণ ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।",
    back: "পিছনে",
    selectGrade: "গ্রেড নির্বাচন করুন",
    subject: "বিষয়",
    selectSubject: "বিষয় নির্বাচন করুন",
    schoolId: "স্কুল আইডি",
    optional: "ঐচ্ছিক",
    enterSchoolId: "আপনার স্কুল আইডি লিখুন",
    noAccount: "অ্যাকাউন্ট নেই?",
    haveAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে?",
    authenticateFirst: "অনুগ্রহ করে এগিয়ে যেতে প্রমাণীকরণ করুন",
    getStarted: "শুরু করুন",
    logout: "লগআউট",
  },
  
  te: {
    // Common UI elements  
    welcome: "స్వాగతం",
    continue: "కొనసాగించు",
    start: "ప్రారంభించు",
    next: "తరువాత",
    previous: "మునుపటి",
    submit: "సమర్పించు", 
    cancel: "రద్దు చేయి",
    loading: "లోడ్ అవుతోంది",
    
    // Landing page
    appTitle: "AI లెర్నింగ్ అసిస్టెంట్",
    appDescription: "అనుకూల అభ్యాసం, బహుభాషా మద్దతు మరియు సమగ్ర గురువు విశ్లేషణలతో ప్రభుత్వ పాఠశాలల కోసం వ్యక్తిగత AI-శక్తితో నడిచే విద్య.",
    chooseRole: "మీ పాత్రను ఎంచుకోండి",
    studentRole: "నేను విద్యార్థిని",
    teacherRole: "��ేను గురువుని",
    startLearning: "అభ్యాసం ప్రారంభించు",
    viewDashboard: "డ్యాష్‌బోర్డ్ చూడండి",
    enterName: "మీ పేరు నమోదు చేయండి:",
    yourName: "మీ పేరు",
    
    // Student features
    adaptiveQuestions: "అనుకూల ప్రశ్నలు",
    voiceSupport: "వాయిస్ మద్దతు",
    progressTracking: "పురోగతి ట్రాకింగ్",
    achievements: "సాధనలు",
    
    // Teacher features
    studentAnalytics: "విద్యార్థి విశ్లేషణలు",
    performanceReports: "పనితీరు నివేదికలు",
    progressMonitoring: "పురోగతి పర్యవేక్షణ",
    classOverview: "తరగతి అవలోకనం",
    
    // Dashboard
    welcomeBack: "తిరిగి స్వాగతం",
    continueJourning: "మీ అభ్యాస ప్రయాణాన్ని కొనసాగించండి",
    questionsAttempted: "ప్రయత్నించిన ప్రశ్నలు",
    overallAccuracy: "మొత్తం ఖచ్చితత్వం",
    currentLevel: "ప్రస్తుత స్థాయి",
    aiTutor: "AI ట్యూటర్",
    progress: "పురోగతి",
    profile: "ప్రొఫైల్",
    
    // AI Tutor
    aiLearningAssistant: "AI లెర్నింగ్ అసిస్టెంట్",
    questions: "ప్రశ్నలు",
    correct: "సరైనది",
    accuracy: "ఖచ్చితత్వం",
    level: "స్థాయి",
    currentStreak: "ప్రస్తుత స్ట్రీక్",
    sessionComplete: "సెషన్ పూర్తయింది!",
    startNewSession: "కొత్త సెషన్ ప్రారంభించు",
    
    // Question difficulties
    easy: "సులభం",
    medium: "మధ్యమం",
    hard: "కష్టం",
    
    // Subjects
    mathematics: "గణితం",
    science: "సైన్స్",
    history: "చరిత్ర",
    geography: "భూగోళశాస్త్రం",
    physics: "భౌతికశాస్త్రం",
    
    // Achievements
    firstSteps: "మొదటి అడుగులు",
    firstStepsDesc: "మీ మొదటి పాఠాన్ని పూర్తి చేశారు",
    quickLearner: "వేగవంతమైన అభ్యాసకుడు",
    quickLearnerDesc: "వరుసగా 5 ప్రశ్నలకు సరైన సమాధ���నం ఇచ్చారు",
    mathWizard: "మ్యాథ్ విజార్డ్",
    mathWizardDesc: "గణితంలో 90%+ స్కోర్ చేశారు",
    scienceExplorer: "సైన్స్ ఎక్స్‌ప్లోరర్",
    scienceExplorerDesc: "50 సైన్స్ ప్రశ్నలను పూర్తి చేశారు",
    consistencyChampion: "స్థిరత్వ ఛాంపియన్",
    consistencyChampionDesc: "7 రోజులు వరుసగా అధ్యయనం చేశారు",
    earned: "సంపాదించారు!",
    
    // Teacher Dashboard
    teacherDashboard: "గురువు డ్యాష్‌బోర్డ్",
    totalStudents: "మొత్తం విద్యార్థులు",
    classAverage: "తరగతి సగటు",
    questionsCompleted: "పూర్తయిన ప్రశ్నలు",
    needAttention: "దృష్టి అవసరం",
    recentActivity: "ఇటీవలి విద్యార్థి కార్యకలాపాలు",
    studentsNeedingAttention: "దృష్టి అవసరమైన విద్యార్థులు",
    strugglingWith: "కష్టపడుతున్నారు",
    contact: "సంప్రదింపు",
    studentManagement: "విద్��ార్థి నిర్వహణ",
    searchStudents: "విద్యార్థులను వెతకండి...",
    filterByGrade: "గ్రేడ్ ఆధారంగా ఫిల్టర్ చేయండి",
    allGrades: "అన్ని గ్రేడ్‌లు",
    export: "ఎగుమతి",
    lastActive: "చివరిసారి క్రియాశీలం",
    studentDetails: "విద్యార్థి వివరాలు",
    performanceSummary: "పనితీరు సారాంశం",
    grade: "గ్రేడ్",
    subjectAnalysis: "విషయ విశ్లేషణ",
    strongSubjects: "బలమైన విషయాలు",
    needsImprovement: "మెరుగుదల అవసరం",
    
    // Technology
    aiMlAlgorithms: "AI/ML అల్గారిథమ్‌లు",
    nlpVoiceProcessing: "NLP & వాయిస్ ప్రాసెసింగ్",
    multiLanguageSupport: "బహుభాషా మద్దతు",
    cloudAnalytics: "క్లౌడ్ అనలిటిక్స్",
    
    // Explanation
    explanation: "వివరణ",
    
    // Navigation
    switchRole: "పాత్ర మార్చు",
    
    // Authentication
    login: "లాగిన్",
    signup: "సైన్ అప్",
    email: "ఇమెయిల్",
    password: "పాస్‌వర్డ్",
    confirmPassword: "పాస్‌వర్డ్ నిర్ధారించండి",
    enterFullName: "మీ పూర్తి పేరు నమోదు చేయండి",
    enterEmail: "మీ ఇమెయిల్ నమోదు చేయండి",
    enterPassword: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
    fillAllFields: "దయచేసి అన్ని అవసరమైన ఫీల్డ్‌లను పూరించండి",
    nameRequired: "పేరు అవసరం",
    passwordMismatch: "పాస్‌వర్డ్‌లు సరిపోలడం లేదు",
    passwordTooShort: "పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి",
    gradeRequired: "విద్యార్థులకు గ్రేడ్ అవసరం",
    subjectRequired: "గురువులకు విషయం అవసరం",
    authError: "ప్రమాణీకరణ విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి।",
    back: "వెనుకకు",
    selectGrade: "గ్రేడ్ ఎంచుకోండి",
    subject: "విషయం",
    selectSubject: "విషయం ఎంచుకోండి",
    schoolId: "పాఠశాల ID",
    optional: "ఐచ్ఛికం",
    enterSchoolId: "మీ పాఠశాల ID నమోదు చేయండి",
    noAccount: "ఖాతా లేదా?",
    haveAccount: "ఇప్పటికే ఖాతా ఉందా?",
    authenticateFirst: "దయచేసి కొనసాగడానికి ప్రమాణీకరణ చేయండి",
    getStarted: "ప్రారంభించండి",
    logout: "లాగ్ అవుట్",
  },
  
  mr: {
    // Common UI elements
    welcome: "स्वागत",
    continue: "चालू ठेवा",
    start: "सुरुवात करा",
    next: "पुढे",
    previous: "मागे",
    submit: "सबमिट करा",
    cancel: "रद्द करा",
    loading: "लोड होत आहे",
    
    // Landing page
    appTitle: "AI लर्निंग असिस्टंट",
    appDescription: "अनुकूली शिक्षण, बहुभाषिक समर्थन आणि सर्वसमावेशक शिक्षक विश्लेषणासह सरकारी शाळांसाठी वैयक्तिक AI-चालित शिक्षण.",
    chooseRole: "तुमची भूमिका निवडा",
    studentRole: "मी विद्यार्थी आहे",
    teacherRole: "मी शिक्षक आहे",
    startLearning: "शिकणे सुरू करा",
    viewDashboard: "डॅशबोर्ड पहा",
    enterName: "तुमचे नाव टाका:",
    yourName: "तुमचे नाव",
    
    // Student features
    adaptiveQuestions: "अनुकूली प्रश्न",
    voiceSupport: "आवाज समर्थन",
    progressTracking: "प्रगती ट्रॅकिंग",
    achievements: "सिद्धी",
    
    // Teacher features
    studentAnalytics: "वि���्यार्थी विश्लेषण",
    performanceReports: "कामगिरी अहवाल",
    progressMonitoring: "प्रगती निरीक्षण",
    classOverview: "वर्ग अवलोकन",
    
    // Dashboard
    welcomeBack: "परत स्वागत",
    continueJourning: "तुमचा शिकण्याचा प्रवास चालू ठेवा",
    questionsAttempted: "प्रयत्न केलेले प्रश्न",
    overallAccuracy: "एकूण अचूकता",
    currentLevel: "सध्याचा स्तर",
    aiTutor: "AI शिक्षक",
    progress: "प्रगती",
    profile: "प्रोफाइल",
    
    // AI Tutor
    aiLearningAssistant: "AI लर्निंग असिस्टंट",
    questions: "प्रश्न",
    correct: "बरोबर",
    accuracy: "अचूकता",
    level: "स्तर",
    currentStreak: "सध्याची स्ट्रीक",
    sessionComplete: "सत्र पूर्ण!",
    startNewSession: "नवे सत्र सुरू करा",
    
    // Question difficulties
    easy: "सोपे",
    medium: "मध्यम",
    hard: "कठीण",
    
    // Subjects
    mathematics: "गणित",
    science: "��िज्ञान",
    history: "इतिहास",
    geography: "भूगोल",
    physics: "भौतिकशास्त्र",
    
    // Achievements
    firstSteps: "पहिली पावले",
    firstStepsDesc: "तुमचा पहिला धडा पूर्ण केला",
    quickLearner: "जलद शिकणारा",
    quickLearnerDesc: "सलग 5 प्रश्नांची बरोबर उत्तरे दिली",
    mathWizard: "गणित जादूगार",
    mathWizardDesc: "गणितात 90%+ गुण मिळवले",
    scienceExplorer: "विज्ञान संशोधक",
    scienceExplorerDesc: "50 विज्ञान प्रश्न पूर्ण केले",
    consistencyChampion: "सातत्य चॅम्पियन",
    consistencyChampionDesc: "7 दिवस सलग अभ्यास केला",
    earned: "मिळवले!",
    
    // Teacher Dashboard
    teacherDashboard: "शिक्षक डॅशबोर्ड",
    totalStudents: "एकूण विद्यार्थी",
    classAverage: "वर्ग सरासरी",
    questionsCompleted: "पूर्ण केलेले प्रश्न",
    needAttention: "लक्ष आवश्यक",
    recentActivity: "अलीकडील विद्यार्थी क्रियाकलाप",
    studentsNeedingAttention: "लक्ष हवे असलेले विद्यार्थी",
    strugglingWith: "संघर्ष करत आहे",
    contact: "संपर्क",
    studentManagement: "विद्यार्थी व्यवस्थापन",
    searchStudents: "विद्यार्थी शोधा...",
    filterByGrade: "वर्गानुसार फिल्टर करा",
    allGrades: "सर्व वर्ग",
    export: "निर्यात",
    lastActive: "शेवटचे सक्रिय",
    studentDetails: "विद्यार्थी तपशील",
    performanceSummary: "कामगिरी सारांश",
    grade: "वर्ग",
    subjectAnalysis: "विषय विश्लेषण",
    strongSubjects: "मजबूत विषय",
    needsImprovement: "सुधारणा आवश्यक",
    
    // Technology
    aiMlAlgorithms: "AI/ML अल्गोरिदम",
    nlpVoiceProcessing: "NLP आणि आवाज प्रक्रिया",
    multiLanguageSupport: "बहुभाषिक समर्थन",
    cloudAnalytics: "क्लाउड अॅनालिटिक्स",
    
    // Explanation
    explanation: "स्पष��टीकरण",
    
    // Navigation
    switchRole: "भूमिका बदला",
    
    // Authentication
    login: "लॉगिन",
    signup: "साइन अप",
    email: "ईमेल",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड पुष्टी करा",
    enterFullName: "तुमचे पूर्ण नाव टाका",
    enterEmail: "तुमचा ईमेल टाका",
    enterPassword: "तुमचा पासवर्ड टाका",
    fillAllFields: "कृपया सर्व आवश्यक फील्ड भरा",
    nameRequired: "नाव आवश्यक आहे",
    passwordMismatch: "पासवर्ड जुळत नाहीत",
    passwordTooShort: "पासवर्ड किमान 6 अक्षरांचा असावा",
    gradeRequired: "विद्यार्थ्यांसाठी वर्ग आवश्यक आहे",
    subjectRequired: "शिक्षकांसाठी विषय आवश्यक आहे",
    authError: "प्रमाणीकरण अयशस्वी. कृपया पुन्हा प्रयत्न करा.",
    back: "मागे",
    selectGrade: "वर्ग निवडा",
    subject: "विषय",
    selectSubject: "विषय निवडा",
    schoolId: "शाळा ID",
    optional: "पर्यायी",
    enterSchoolId: "तुमचा शाळा ID टाका",
    noAccount: "खाते नाही?",
    haveAccount: "आधीच खाते आहे?",
    authenticateFirst: "कृपया पुढे जाण्यासाठी प्रमाणीकरण करा",
    getStarted: "सुरुवात करा",
    logout: "लॉगआउट",
  },
  
  ta: {
    // Common UI elements
    welcome: "வரவேற்கிறோம்",
    continue: "தொடரவும்",
    start: "தொடங்கவும்",
    next: "அடுத்து",
    previous: "முன்பது",
    submit: "சமர்ப்பிக்கவும்",
    cancel: "ரத்து செய்யவும்",
    loading: "ஏற்றுகிறது",
    
    // Landing page
    appTitle: "AI கற்றல் உதவியாளர்",
    appDescription: "தகவமைக்கப்பட்ட கற்றல், பல மொழி ஆதரவு மற்றும் விரிவான ஆசிரியர் பகுப்பாய்வுடன் அரசு பள்ளிகளுக்கான தனிப்பட்ட AI-இயங்கும் கல்வி.",
    chooseRole: "உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்",
    studentRole: "நான் ஒரு மாணவர்",
    teacherRole: "நான் ஒரு ஆசிரியர்",
    startLearning: "கற்றலைத் தொடங்கவும்",
    viewDashboard: "டாஷ்போர்டைப் பார்க்கவும்",
    enterName: "உங்கள் பெயரை உள்ளிடவும்:",
    yourName: "உங்கள் பெயர்",
    
    // Student features
    adaptiveQuestions: "தகவமைக்கப்பட்ட கேள்விகள்",
    voiceSupport: "குரல் ஆதரவு",
    progressTracking: "முன்னேற்றம் கண்காணிப்பு",
    achievements: "சாதனைகள்",
    
    // Teacher features
    studentAnalytics: "மாணவர் பகுப்பாய்வு",
    performanceReports: "செயல்திறன் அறிக்கைகள்",
    progressMonitoring: "முன்னேற்ற கண்காணிப்பு",
    classOverview: "வகுப்பு கண்ணோட்டம்",
    
    // Dashboard
    welcomeBack: "மீண்டும் வரவேற்கிறோம்",
    continueJourning: "உங்கள் கற்றல் பயணத்தைத் தொடரவும்",
    questionsAttempted: "முயற்சித்த கேள்விகள்",
    overallAccuracy: "ஒட்டுமொத்த துல்லியம்",
    currentLevel: "தற்போதைய நிலை",
    aiTutor: "AI பயிற்சியாளர்",
    progress: "முன்னேற்���ம்",
    profile: "சுயவிவரம்",
    
    // AI Tutor
    aiLearningAssistant: "AI கற்றல் உதவியாளர்",
    questions: "கேள்விகள்",
    correct: "சரியான",
    accuracy: "துல்லியம்",
    level: "நிலை",
    currentStreak: "தற்போதைய தொடர்",
    sessionComplete: "அமர்வு முடிந்தது!",
    startNewSession: "புதிய அமர்வைத் தொடங்கவும்",
    
    // Question difficulties
    easy: "எளிதான",
    medium: "நடுத்தர",
    hard: "கடினமான",
    
    // Subjects
    mathematics: "கணிதம்",
    science: "அறிவியல்",
    history: "வரலாறு",
    geography: "புவியியல்",
    physics: "இயற்பியல்",
    
    // Achievements
    firstSteps: "முதல் படிகள்",
    firstStepsDesc: "உங்கள் முதல் பாடத்தை முடித்தீர்கள்",
    quickLearner: "விரைவு கற்பவர்",
    quickLearnerDesc: "தொடர்ந்து 5 கேள்விகளுக்கு சரியான பதில் அளித்தீர்கள்",
    mathWizard: "கணித மந்திரவாதி",
    mathWizardDesc: "கணிதத்தில் 90%+ மதிப்பெண் பெற்றீர்கள்",
    scienceExplorer: "அறிவியல் ஆய்வாளர்",
    scienceExplorerDesc: "50 அறிவியல் கேள்விகளை முடித்தீர்கள்",
    consistencyChampion: "நிலைத்தன்மை வெற்றியாளர்",
    consistencyChampionDesc: "7 நாட்கள் தொடர்ந்து படித்தீர்கள்",
    earned: "பெற்றீர்கள்!",
    
    // Teacher Dashboard
    teacherDashboard: "ஆசிரியர் டாஷ்போர்டு",
    totalStudents: "மொத்த மாணவர்கள்",
    classAverage: "வகுப்பு சராசரி",
    questionsCompleted: "முடிக்கப்பட்ட கேள்விகள்",
    needAttention: "கவனம் தேவை",
    recentActivity: "சமீபத்திய மாணவர் செயல்பாடு",
    studentsNeedingAttention: "கவனம் தேவைப்படும் மாணவர்கள்",
    strugglingWith: "போராடுகிறார்கள்",
    contact: "தொடர்பு",
    studentManagement: "மாண��ர் நிர்வாகம்",
    searchStudents: "மாணவர்களைத் தேடவும்...",
    filterByGrade: "தரத்தின் அடிப்படையில் வடிகட்டவும்",
    allGrades: "அனைத்து தரங்கள்",
    export: "ஏற்றுமதி",
    lastActive: "கடைசியாக செயல்பட்டது",
    studentDetails: "மாணவர் விவரங்கள்",
    performanceSummary: "செயல்திறன் சுருக்கம்",
    grade: "தரம்",
    subjectAnalysis: "பாட பகுப்பாய்வு",
    strongSubjects: "வலுவான பாடங்கள்",
    needsImprovement: "முன்னேற்றம் தேவை",
    
    // Technology
    aiMlAlgorithms: "AI/ML அல்காரிதம்கள்",
    nlpVoiceProcessing: "NLP & குரல் செயலாக்கம்",
    multiLanguageSupport: "பல மொழி ஆதரவு",
    cloudAnalytics: "மேக பகுப்பாய்வு",
    
    // Explanation
    explanation: "விளக்கம்",
    
    // Navigation
    switchRole: "பங்கை மாற்றவும்",
    
    // Authentication
    login: "உள்நுழைவு",
    signup: "பதிவு செய்யவும்",
    email: "மின்னஞ்சல்",
    password: "கடவுச்சொல்",
    confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    enterFullName: "உங்கள் முழு பெயரை உள்ளிடவும்",
    enterEmail: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
    enterPassword: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
    fillAllFields: "தயவுசெய்து அனைத்து தேவையான புலங்களையும் நிரப்பவும்",
    nameRequired: "பெயர் தேவை",
    passwordMismatch: "கடவுச்சொற்கள் பொருந்தவில்லை",
    passwordTooShort: "கடவுச்சொல் குறைந்தது 6 எழுத்துகளாக இருக்க வேண்டும்",
    gradeRequired: "மாணவர்களுக்கு தரம் தேவை",
    subjectRequired: "ஆசிரியர்களுக்கு பாடம் தேவை",
    authError: "அங்கீகாரம் தோல்வியடைந்தது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
    back: "பின்னர்",
    selectGrade: "தரத்தைத் தேர்ந்தெடுக்கவும்",
    subject: "பாடம்",
    selectSubject: "பாடத்தைத் தேர்ந்தெடுக்கவும்",
    schoolId: "பள்ளி ID",
    optional: "விருப்பமானது",
    enterSchoolId: "உங்கள் பள்ளி ID ஐ உள்ளிடவும்",
    noAccount: "கணக்கு இல்லையா?",
    haveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    authenticateFirst: "தயவுசெய்து தொடர அங்கீகாரம் செய்யவும்",
    getStarted: "தொடங்கவும்",
    logout: "வெளியேற",
  },
};

export function useTranslation(language: Language = 'en') {
  return translations[language] || translations.en;
}