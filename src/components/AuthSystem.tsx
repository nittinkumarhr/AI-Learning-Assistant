import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription } from "./ui/alert";
import { useTranslation, Language } from "../utils/translations";
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, Users, AlertCircle, Heart, Phone } from "lucide-react";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'parent';
  grade?: string; // For students
  subject?: string; // For teachers
  phoneNumber?: string; // For parents
  childName?: string; // For parents
}

interface AuthSystemProps {
  language: Language;
  onLogin: (user: AuthUser) => void;
  onBack: () => void;
  initialRole: 'student' | 'teacher' | 'parent';
}

export function AuthSystem({ language, onLogin, onBack, initialRole }: AuthSystemProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    grade: '',
    subject: '',
    schoolId: '',
    phoneNumber: '',
    childName: ''
  });

  const t = useTranslation(language);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError(t.fillAllFields || 'Please fill in all required fields');
      return false;
    }

    if (authMode === 'signup') {
      if (!formData.name) {
        setError(t.nameRequired || 'Name is required');
        return false;
      }
      
      if (formData.password !== formData.confirmPassword) {
        setError(t.passwordMismatch || 'Passwords do not match');
        return false;
      }

      if (formData.password.length < 6) {
        setError(t.passwordTooShort || 'Password must be at least 6 characters');
        return false;
      }

      if (initialRole === 'student' && !formData.grade) {
        setError(t.gradeRequired || 'Grade is required for students');
        return false;
      }

      if (initialRole === 'teacher' && !formData.subject) {
        setError(t.subjectRequired || 'Subject is required for teachers');
        return false;
      }

      if (initialRole === 'parent' && !formData.phoneNumber) {
        setError(t.phoneRequired || 'Phone number is required for parents');
        return false;
      }

      if (initialRole === 'parent' && !formData.childName) {
        setError(t.nameRequired || 'Child name is required');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock authentication - in real app, this would call your backend
      const user: AuthUser = {
        id: Date.now().toString(),
        name: formData.name || formData.email.split('@')[0],
        email: formData.email,
        role: initialRole,
        ...(initialRole === 'student' && { grade: formData.grade }),
        ...(initialRole === 'teacher' && { subject: formData.subject }),
        ...(initialRole === 'parent' && { 
          phoneNumber: formData.phoneNumber,
          childName: formData.childName 
        })
      };

      onLogin(user);
    } catch (err) {
      setError(t.authError || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const grades = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const subjects = [
    t.mathematics,
    t.science, 
    t.physics,
    t.history,
    t.geography,
    'English',
    'Computer Science'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-400/10 to-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="mb-6 bg-white/70 backdrop-blur-sm border border-white/20 hover:bg-white/90 transition-all duration-200"
            >
              ← {t.back || 'Back'}
            </Button>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className={`p-4 rounded-2xl shadow-xl ${
                initialRole === 'student' 
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-700' 
                  : initialRole === 'teacher'
                  ? 'bg-gradient-to-br from-emerald-600 to-green-700'
                  : 'bg-gradient-to-br from-purple-600 to-pink-700'
              }`}>
                {initialRole === 'student' ? (
                  <GraduationCap className="w-8 h-8 text-white" />
                ) : initialRole === 'teacher' ? (
                  <Users className="w-8 h-8 text-white" />
                ) : (
                  <Heart className="w-8 h-8 text-white" />
                )}
              </div>
              <div>
                <h1 className={`text-3xl font-bold bg-gradient-to-r ${
                  initialRole === 'student'
                    ? 'from-blue-700 to-indigo-700'
                    : initialRole === 'teacher'
                    ? 'from-emerald-700 to-green-700'
                    : 'from-purple-700 to-pink-700'
                } bg-clip-text text-transparent`}>
                  {initialRole === 'student' ? t.studentRole : initialRole === 'teacher' ? t.teacherRole : t.parentRole}
                </h1>
                <div className={`h-1 w-24 rounded-full mt-2 bg-gradient-to-r ${
                  initialRole === 'student'
                    ? 'from-blue-500 to-indigo-600'
                    : initialRole === 'teacher'
                    ? 'from-emerald-500 to-green-600'
                    : 'from-purple-500 to-pink-600'
                }`}></div>
              </div>
            </div>
          </div>

          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl overflow-hidden relative">
            <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${
              initialRole === 'student'
                ? 'from-blue-500 to-indigo-600'
                : initialRole === 'teacher'
                ? 'from-emerald-500 to-green-600'
                : 'from-purple-500 to-pink-600'
            }`}></div>
            
            <CardHeader className="pt-8">
              <Tabs value={authMode} onValueChange={(value) => setAuthMode(value as 'login' | 'signup')}>
                <TabsList className="grid w-full grid-cols-2 bg-gray-100/80 backdrop-blur-sm">
                  <TabsTrigger 
                    value="login" 
                    className="data-[state=active]:bg-white data-[state=active]:shadow-lg transition-all duration-200"
                  >
                    {t.login || 'Login'}
                  </TabsTrigger>
                  <TabsTrigger 
                    value="signup"
                    className="data-[state=active]:bg-white data-[state=active]:shadow-lg transition-all duration-200"
                  >
                    {t.signup || 'Sign Up'}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>

            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {authMode === 'signup' && (
                  <div className="space-y-2">
                    <Label htmlFor="name">{t.yourName}</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="name"
                        type="text"
                        placeholder={t.enterFullName || 'Enter your full name'}
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">{t.email || 'Email'}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={t.enterEmail || 'Enter your email'}
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">{t.password || 'Password'}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder={t.enterPassword || 'Enter your password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                  </div>
                </div>

                {authMode === 'signup' && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">{t.confirmPassword || 'Confirm Password'}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="confirmPassword"
                          type="password"
                          placeholder={t.confirmPassword || 'Confirm your password'}
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    {initialRole === 'student' && (
                      <div className="space-y-2">
                        <Label htmlFor="grade">{t.grade}</Label>
                        <select
                          id="grade"
                          value={formData.grade}
                          onChange={(e) => handleInputChange('grade', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/90 backdrop-blur-sm transition-all duration-200"
                        >
                          <option value="">{t.selectGrade || 'Select Grade'}</option>
                          {grades.map(grade => (
                            <option key={grade} value={grade}>{t.grade} {grade}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {initialRole === 'teacher' && (
                      <div className="space-y-2">
                        <Label htmlFor="subject">{t.subject || 'Subject'}</Label>
                        <select
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => handleInputChange('subject', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white/90 backdrop-blur-sm transition-all duration-200"
                        >
                          <option value="">{t.selectSubject || 'Select Subject'}</option>
                          {subjects.map(subject => (
                            <option key={subject} value={subject}>{subject}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {initialRole === 'parent' && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="childName">Child's Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="childName"
                              type="text"
                              placeholder="Enter your child's name"
                              value={formData.childName}
                              onChange={(e) => handleInputChange('childName', e.target.value)}
                              className="pl-10"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phoneNumber">{t.phoneNumber}</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="phoneNumber"
                              type="tel"
                              placeholder={t.enterPhoneNumber || 'Enter your phone number'}
                              value={formData.phoneNumber}
                              onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                              className="pl-10"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="schoolId">{t.schoolId || 'School ID'} ({t.optional || 'Optional'})</Label>
                      <Input
                        id="schoolId"
                        type="text"
                        placeholder={t.enterSchoolId || 'Enter your school ID'}
                        value={formData.schoolId}
                        onChange={(e) => handleInputChange('schoolId', e.target.value)}
                      />
                    </div>
                  </>
                )}

                <Button 
                  type="submit" 
                  className={`w-full py-3 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] ${
                    initialRole === 'student'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800'
                      : initialRole === 'teacher'
                      ? 'bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800'
                      : 'bg-gradient-to-r from-purple-600 to-pink-700 hover:from-purple-700 hover:to-pink-800'
                  } text-white`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      {t.loading}
                    </div>
                  ) : (
                    authMode === 'login' ? t.login || 'Login' : t.signup || 'Sign Up'
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-gray-600">
                {authMode === 'login' ? (
                  <p className="bg-gray-50/80 backdrop-blur-sm rounded-lg p-3 border border-gray-200/50">
                    {t.noAccount || "Don't have an account?"}{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className={`font-semibold hover:underline transition-colors ${
                        initialRole === 'student' ? 'text-blue-600 hover:text-blue-700' : 'text-emerald-600 hover:text-emerald-700'
                      }`}
                    >
                      {t.signup || 'Sign up'}
                    </button>
                  </p>
                ) : (
                  <p className="bg-gray-50/80 backdrop-blur-sm rounded-lg p-3 border border-gray-200/50">
                    {t.haveAccount || 'Already have an account?'}{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className={`font-semibold hover:underline transition-colors ${
                        initialRole === 'student' ? 'text-blue-600 hover:text-blue-700' : 'text-emerald-600 hover:text-emerald-700'
                      }`}
                    >
                      {t.login || 'Login'}
                    </button>
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}