import { useState, useEffect } from "react";
import { StudentDashboard } from "./components/StudentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ParentDashboard } from "./components/ParentDashboard";
import { AuthSystem, AuthUser } from "./components/AuthSystem";
import { LanguageSelector } from "./components/LanguageSelector";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { useTranslation, Language } from "./utils/translations";
import { storage } from "./utils/storage";
import { 
  GraduationCap, 
  Users, 
  Brain, 
  Globe, 
  BookOpen, 
  BarChart3, 
  Mic,
  LogOut,
  Heart
} from "lucide-react";

type UserRole = 'none' | 'student' | 'teacher' | 'parent';
type AppState = 'landing' | 'auth' | 'dashboard';

export default function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [selectedRole, setSelectedRole] = useState<UserRole>('none');
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthUser | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState(true);
  const t = useTranslation(language);

  // Load saved user session and language preference on app start
  useEffect(() => {
    const savedUser = storage.getUser();
    const savedLanguage = storage.getLanguage() as Language;
    
    if (savedUser) {
      setAuthenticatedUser(savedUser);
      setAppState('dashboard');
    }
    
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
    
    setIsLoading(false);
  }, []);

  // Save language preference when it changes
  useEffect(() => {
    storage.saveLanguage(language);
  }, [language]);

  const handleRoleSelection = (role: UserRole) => {
    setSelectedRole(role);
    setAppState('auth');
  };

  const handleLogin = (user: AuthUser) => {
    storage.saveUser(user); // Save user to localStorage
    setAuthenticatedUser(user);
    setAppState('dashboard');
  };

  const handleLogout = () => {
    storage.removeUser(); // Clear user from localStorage
    setAuthenticatedUser(null);
    setSelectedRole('none');
    setAppState('landing');
  };

  const handleBackToLanding = () => {
    setSelectedRole('none');
    setAppState('landing');
  };

  // Show authentication screen
  if (appState === 'auth' && selectedRole !== 'none') {
    return (
      <AuthSystem
        language={language}
        onLogin={handleLogin}
        onBack={handleBackToLanding}
        initialRole={selectedRole}
      />
    );
  }

  // Landing page for role selection
  if (appState === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-400/10 to-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-gradient-to-br from-indigo-400/5 to-purple-500/5 rounded-full blur-2xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="relative p-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-lg">
                <Brain className="w-10 h-10 text-white" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 bg-clip-text text-transparent">
                  {t.appTitle}
                </h1>
                <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mt-2"></div>
              </div>
            </div>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-medium">
              {t.appDescription}
            </p>
          </div>

          {/* Language Selection */}
          <div className="flex justify-center mb-12">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <LanguageSelector value={language} onChange={setLanguage} />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader className="relative z-10">
                <div className="mx-auto p-4 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl w-fit mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">{t.aiTutor}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-gray-600 leading-relaxed">
                  Questions adapt based on student performance with personalized difficulty levels
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader className="relative z-10">
                <div className="mx-auto p-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl w-fit mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">{t.multiLanguageSupport}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-gray-600 leading-relaxed">
                  Voice and text explanations in local languages for better understanding
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader className="relative z-10">
                <div className="mx-auto p-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl w-fit mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">{t.teacherDashboard}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-gray-600 leading-relaxed">
                  Comprehensive performance analytics and insights for each student
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Role Selection */}
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
                {t.chooseRole}
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Student Card */}
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4 group overflow-hidden relative cursor-pointer"
                    onClick={() => handleRoleSelection('student')}>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                
                <CardHeader className="relative z-10 p-8">
                  <div className="flex items-center gap-6">
                    <div className="p-5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-xl group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-800 mb-2">{t.studentRole}</CardTitle>
                      <p className="text-gray-600 font-medium">{t.startLearning}</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10 p-8 pt-0 space-y-6">
                  <Button
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRoleSelection('student');
                    }}
                  >
                    <BookOpen className="w-5 h-5 mr-3" />
                    {t.getStarted}
                  </Button>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="font-semibold text-gray-700 mb-4">Features for students:</p>
                    <div className="grid grid-cols-2 gap-3">
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors">
                        {t.adaptiveQuestions}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors">
                        {t.voiceSupport}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 transition-colors">
                        {t.progressTracking}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-cyan-50 text-cyan-700 border border-cyan-200 hover:bg-cyan-100 transition-colors">
                        {t.achievements}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Teacher Card */}
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4 group overflow-hidden relative cursor-pointer"
                    onClick={() => handleRoleSelection('teacher')}>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-green-600"></div>
                
                <CardHeader className="relative z-10 p-8">
                  <div className="flex items-center gap-6">
                    <div className="p-5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl shadow-xl group-hover:scale-110 transition-transform">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-800 mb-2">{t.teacherRole}</CardTitle>
                      <p className="text-gray-600 font-medium">Monitor and guide student progress</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10 p-8 pt-0 space-y-6">
                  <Button
                    className="w-full py-4 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRoleSelection('teacher');
                    }}
                  >
                    <BarChart3 className="w-5 h-5 mr-3" />
                    {t.getStarted}
                  </Button>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="font-semibold text-gray-700 mb-4">Features for teachers:</p>
                    <div className="grid grid-cols-2 gap-3">
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors">
                        {t.studentAnalytics}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-colors">
                        {t.performanceReports}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 transition-colors">
                        {t.progressMonitoring}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-cyan-50 text-cyan-700 border border-cyan-200 hover:bg-cyan-100 transition-colors">
                        {t.classOverview}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Parent Card */}
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4 group overflow-hidden relative cursor-pointer"
                    onClick={() => handleRoleSelection('parent')}>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-pink-600"></div>
                
                <CardHeader className="relative z-10 p-8">
                  <div className="flex items-center gap-6">
                    <div className="p-5 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl shadow-xl group-hover:scale-110 transition-transform">
                      <Heart className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-800 mb-2">{t.parentRole}</CardTitle>
                      <p className="text-gray-600 font-medium">Monitor your child's learning progress</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10 p-8 pt-0 space-y-6">
                  <Button
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-700 hover:from-purple-700 hover:to-pink-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRoleSelection('parent');
                    }}
                  >
                    <Heart className="w-5 h-5 mr-3" />
                    {t.getStarted}
                  </Button>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="font-semibold text-gray-700 mb-4">Features for parents:</p>
                    <div className="grid grid-cols-2 gap-3">
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 transition-colors">
                        {t.childProgress}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-pink-50 text-pink-700 border border-pink-200 hover:bg-pink-100 transition-colors">
                        {t.testNotifications}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100 transition-colors">
                        {t.weeklyReports}
                      </Badge>
                      <Badge variant="secondary" className="justify-center py-2 px-3 bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200 hover:bg-fuchsia-100 transition-colors">
                        {t.smsNotifications}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mt-20 text-center">
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-8">
                Powered by Advanced Technology
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-blue-50/80 hover:bg-blue-100/80 transition-colors group">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-blue-800">{t.aiMlAlgorithms}</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-green-50/80 hover:bg-green-100/80 transition-colors group">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                    <Mic className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-green-800">{t.nlpVoiceProcessing}</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-purple-50/80 hover:bg-purple-100/80 transition-colors group">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-purple-800">{t.multiLanguageSupport}</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-orange-50/80 hover:bg-orange-100/80 transition-colors group">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-orange-800">{t.cloudAnalytics}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard for authenticated users
  if (appState === 'dashboard' && authenticatedUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Top navigation */}
        <div className="bg-white/90 backdrop-blur-sm border-b border-gray-200/50 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg">
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="font-bold text-xl bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                    {t.appTitle}
                  </span>
                  {authenticatedUser.role === 'teacher' && (
                    <div className="text-sm text-gray-600 font-medium">Teacher Portal</div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:block">
                  <div className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50">
                    <span className="font-medium text-gray-700">
                      {t.welcomeBack}, <span className="text-blue-700">{authenticatedUser.name}</span>
                    </span>

                  </div>
                </div>
                <div className="bg-white/70 backdrop-blur-sm rounded-xl p-2 border border-gray-200/50">
                  <LanguageSelector value={language} onChange={setLanguage} />
                </div>
                <Button 
                  variant="outline" 
                  onClick={handleLogout}
                  className="bg-white/70 backdrop-blur-sm border-gray-200/50 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-all duration-200"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t.logout}
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative z-10">
          {authenticatedUser.role === 'student' ? (
            <StudentDashboard language={language} studentName={authenticatedUser.name} />
          ) : authenticatedUser.role === 'teacher' ? (
            <TeacherDashboard language={language} />
          ) : authenticatedUser.role === 'parent' ? (
            <ParentDashboard language={language} parentName={authenticatedUser.name} />
          ) : (
            <div className="p-8 text-center">Unknown user role: {authenticatedUser.role}</div>
          )}
        </div>
      </div>
    );
  }

  return null;
}