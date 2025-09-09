import { useState } from "react";
import { StudentDashboard } from "./components/StudentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { LanguageSelector } from "./components/LanguageSelector";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Badge } from "./components/ui/badge";
import { 
  GraduationCap, 
  Users, 
  Brain, 
  Globe, 
  BookOpen, 
  BarChart3, 
  Mic,
  Volume2,
  Settings
} from "lucide-react";

type UserRole = 'none' | 'student' | 'teacher';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>('none');
  const [language, setLanguage] = useState('en');
  const [studentName, setStudentName] = useState('');

  // Landing page for role selection
  if (userRole === 'none') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-3 bg-blue-600 rounded-full">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900">AI Learning Assistant</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Personalized AI-powered education for government schools with adaptive learning, 
              multi-language support, and comprehensive teacher analytics.
            </p>
          </div>

          {/* Language Selection */}
          <div className="flex justify-center mb-8">
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto p-3 bg-green-100 rounded-full w-fit mb-4">
                  <Brain className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Adaptive AI Tutor</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Questions adapt based on student performance with personalized difficulty levels
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto p-3 bg-purple-100 rounded-full w-fit mb-4">
                  <Globe className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Multi-Language Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Voice and text explanations in local languages for better understanding
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto p-3 bg-orange-100 rounded-full w-fit mb-4">
                  <BarChart3 className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>Teacher Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Comprehensive performance analytics and insights for each student
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Role Selection */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Choose Your Role</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Student Card */}
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-300">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <GraduationCap className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">I'm a Student</CardTitle>
                      <p className="text-gray-600">Start learning with AI assistance</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Enter your name:</label>
                    <Input
                      placeholder="Your name"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                    />
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => studentName.trim() && setUserRole('student')}
                    disabled={!studentName.trim()}
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Start Learning
                  </Button>
                  
                  <div className="pt-2 border-t">
                    <p className="text-sm text-gray-600 mb-2">Features for students:</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">Adaptive Questions</Badge>
                      <Badge variant="secondary" className="text-xs">Voice Support</Badge>
                      <Badge variant="secondary" className="text-xs">Progress Tracking</Badge>
                      <Badge variant="secondary" className="text-xs">Achievements</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Teacher Card */}
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-300">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-full">
                      <Users className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">I'm a Teacher</CardTitle>
                      <p className="text-gray-600">Monitor and guide student progress</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    className="w-full"
                    onClick={() => setUserRole('teacher')}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Dashboard
                  </Button>
                  
                  <div className="pt-2 border-t">
                    <p className="text-sm text-gray-600 mb-2">Features for teachers:</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">Student Analytics</Badge>
                      <Badge variant="secondary" className="text-xs">Performance Reports</Badge>
                      <Badge variant="secondary" className="text-xs">Progress Monitoring</Badge>
                      <Badge variant="secondary" className="text-xs">Class Overview</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mt-16 text-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Powered by Advanced Technology</h3>
            <div className="flex justify-center items-center gap-8 flex-wrap">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-600" />
                <span className="text-sm">AI/ML Algorithms</span>
              </div>
              <div className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-green-600" />
                <span className="text-sm">NLP & Voice Processing</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Multi-Language Support</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Cloud Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Student Dashboard
  if (userRole === 'student') {
    return (
      <div>
        {/* Top navigation */}
        <div className="bg-white border-b px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Brain className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">AI Learning Assistant</span>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSelector value={language} onChange={setLanguage} />
              <Button variant="outline" onClick={() => setUserRole('none')}>
                Switch Role
              </Button>
            </div>
          </div>
        </div>
        <StudentDashboard language={language} studentName={studentName} />
      </div>
    );
  }

  // Teacher Dashboard
  if (userRole === 'teacher') {
    return (
      <div>
        {/* Top navigation */}
        <div className="bg-white border-b px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Brain className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">AI Learning Assistant - Teacher Portal</span>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSelector value={language} onChange={setLanguage} />
              <Button variant="outline" onClick={() => setUserRole('none')}>
                Switch Role
              </Button>
            </div>
          </div>
        </div>
        <TeacherDashboard />
      </div>
    );
  }

  return null;
}