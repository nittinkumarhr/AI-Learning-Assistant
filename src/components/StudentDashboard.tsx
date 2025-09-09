import { useState } from "react";
import { AITutor } from "./AITutor";
import { ProgressChart } from "./ProgressChart";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { BookOpen, Brain, BarChart3, User, Award, Calendar } from "lucide-react";

interface StudentDashboardProps {
  language: string;
  studentName: string;
}

// Mock data for demonstration
const mockProgressData = [
  { date: '2024-01-01', score: 65, questionsAttempted: 10 },
  { date: '2024-01-02', score: 72, questionsAttempted: 12 },
  { date: '2024-01-03', score: 78, questionsAttempted: 15 },
  { date: '2024-01-04', score: 85, questionsAttempted: 18 },
  { date: '2024-01-05', score: 82, questionsAttempted: 20 },
  { date: '2024-01-06', score: 88, questionsAttempted: 22 },
  { date: '2024-01-07', score: 91, questionsAttempted: 25 },
];

const mockSubjectData = [
  { subject: 'Mathematics', accuracy: 85, questionsAttempted: 45 },
  { subject: 'Science', accuracy: 78, questionsAttempted: 38 },
  { subject: 'History', accuracy: 92, questionsAttempted: 25 },
  { subject: 'Geography', accuracy: 73, questionsAttempted: 22 },
];

const achievements = [
  { title: 'First Steps', description: 'Completed your first lesson', icon: '🎯', earned: true },
  { title: 'Quick Learner', description: 'Answered 5 questions correctly in a row', icon: '⚡', earned: true },
  { title: 'Math Wizard', description: 'Scored 90%+ in Mathematics', icon: '🧮', earned: true },
  { title: 'Science Explorer', description: 'Completed 50 science questions', icon: '🔬', earned: false },
  { title: 'Consistency Champion', description: 'Study for 7 days straight', icon: '🏆', earned: false },
];

export function StudentDashboard({ language, studentName }: StudentDashboardProps) {
  const [activeTab, setActiveTab] = useState('learn');

  const totalQuestionsAttempted = mockSubjectData.reduce((sum, subject) => sum + subject.questionsAttempted, 0);
  const overallAccuracy = Math.round(
    mockSubjectData.reduce((sum, subject) => sum + (subject.accuracy * subject.questionsAttempted), 0) / totalQuestionsAttempted
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {studentName}!</h1>
              <p className="text-gray-600 mt-1">Continue your learning journey</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="px-3 py-1">
                <Calendar className="w-4 h-4 mr-1" />
                Day 7 Streak
              </Badge>
              <Badge variant="default" className="px-3 py-1">
                <Award className="w-4 h-4 mr-1" />
                Level 3
              </Badge>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Questions Attempted</p>
                    <p className="text-xl font-semibold">{totalQuestionsAttempted}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Overall Accuracy</p>
                    <p className="text-xl font-semibold">{overallAccuracy}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Brain className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Current Level</p>
                    <p className="text-xl font-semibold">Intermediate</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Award className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Achievements</p>
                    <p className="text-xl font-semibold">{achievements.filter(a => a.earned).length}/{achievements.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="learn" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              AI Tutor
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="learn" className="space-y-6">
            <AITutor language={language} studentId="student-1" />
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <ProgressChart 
              progressData={mockProgressData} 
              subjectData={mockSubjectData} 
            />
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <Card key={index} className={achievement.earned ? 'border-green-200 bg-green-50' : 'border-gray-200'}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`text-2xl ${achievement.earned ? 'grayscale-0' : 'grayscale'}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${achievement.earned ? 'text-green-800' : 'text-gray-600'}`}>
                          {achievement.title}
                        </h3>
                        <p className={`text-sm ${achievement.earned ? 'text-green-600' : 'text-gray-500'}`}>
                          {achievement.description}
                        </p>
                        {achievement.earned && (
                          <Badge variant="default" className="mt-2 bg-green-600">
                            Earned!
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Student Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Name</label>
                    <p className="text-base">{studentName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Grade</label>
                    <p className="text-base">Class 8</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">School</label>
                    <p className="text-base">Government High School, Rural District</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Preferred Language</label>
                    <p className="text-base">{language === 'en' ? 'English' : language === 'hi' ? 'Hindi' : 'Local Language'}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Learning Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Learning Style</label>
                    <p className="text-base">Visual & Audio</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Study Time</label>
                    <p className="text-base">30 minutes/day</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Favorite Subjects</label>
                    <p className="text-base">Mathematics, Science</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Goals</label>
                    <p className="text-base">Improve problem-solving skills</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}