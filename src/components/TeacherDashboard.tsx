import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  AlertTriangle, 
  Search,
  Filter,
  Download,
  Eye,
  MessageSquare
} from "lucide-react";
import { ProgressChart } from "./ProgressChart";
import { useTranslation, Language } from "../utils/translations";

interface TeacherDashboardProps {
  language: Language;
}

interface Student {
  id: string;
  name: string;
  grade: string;
  totalQuestions: number;
  accuracy: number;
  lastActive: string;
  currentLevel: string;
  strugglingSubjects: string[];
  strongSubjects: string[];
}

// Mock student data
const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Priya Singh',
    grade: 'Class 8A',
    totalQuestions: 156,
    accuracy: 87,
    lastActive: '2 hours ago',
    currentLevel: 'Advanced',
    strugglingSubjects: ['Physics'],
    strongSubjects: ['Mathematics', 'History']
  },
  {
    id: '2',
    name: 'Rahul Kumar',
    grade: 'Class 8A',
    totalQuestions: 143,
    accuracy: 74,
    lastActive: '5 hours ago',
    currentLevel: 'Intermediate',
    strugglingSubjects: ['Mathematics', 'Science'],
    strongSubjects: ['History', 'Geography']
  },
  {
    id: '3',
    name: 'Anita Sharma',
    grade: 'Class 8B',
    totalQuestions: 198,
    accuracy: 92,
    lastActive: '1 hour ago',
    currentLevel: 'Advanced',
    strugglingSubjects: [],
    strongSubjects: ['Mathematics', 'Science', 'History']
  },
  {
    id: '4',
    name: 'Vikram Patel',
    grade: 'Class 8B',
    totalQuestions: 89,
    accuracy: 65,
    lastActive: '1 day ago',
    currentLevel: 'Beginner',
    strugglingSubjects: ['Mathematics', 'Science', 'History'],
    strongSubjects: ['Geography']
  }
];

// Mock class analytics data
const classProgressData = [
  { date: '2024-01-01', score: 68, questionsAttempted: 45 },
  { date: '2024-01-02', score: 72, questionsAttempted: 52 },
  { date: '2024-01-03', score: 75, questionsAttempted: 48 },
  { date: '2024-01-04', score: 78, questionsAttempted: 55 },
  { date: '2024-01-05', score: 81, questionsAttempted: 60 },
  { date: '2024-01-06', score: 83, questionsAttempted: 58 },
  { date: '2024-01-07', score: 85, questionsAttempted: 62 },
];

const classSubjectData = [
  { subject: 'Mathematics', accuracy: 78, questionsAttempted: 180 },
  { subject: 'Science', accuracy: 72, questionsAttempted: 165 },
  { subject: 'History', accuracy: 86, questionsAttempted: 120 },
  { subject: 'Geography', accuracy: 81, questionsAttempted: 95 },
];

export function TeacherDashboard({ language }: TeacherDashboardProps) {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGrade, setFilterGrade] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');
  const t = useTranslation(language);

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = filterGrade === 'all' || student.grade.includes(filterGrade);
    return matchesSearch && matchesGrade;
  });

  const classStats = {
    totalStudents: mockStudents.length,
    averageAccuracy: Math.round(mockStudents.reduce((sum, s) => sum + s.accuracy, 0) / mockStudents.length),
    totalQuestions: mockStudents.reduce((sum, s) => sum + s.totalQuestions, 0),
    strugglingStudents: mockStudents.filter(s => s.accuracy < 70).length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.teacherDashboard}</h1>
          <p className="text-gray-600">Monitor student progress and provide personalized guidance</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t.totalStudents}</p>
                  <p className="text-xl font-semibold">{classStats.totalStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t.classAverage}</p>
                  <p className="text-xl font-semibold">{classStats.averageAccuracy}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t.questionsCompleted}</p>
                  <p className="text-xl font-semibold">{classStats.totalQuestions}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t.needAttention}</p>
                  <p className="text-xl font-semibold">{classStats.strugglingStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">{t.classOverview}</TabsTrigger>
            <TabsTrigger value="students">{t.studentDetails}</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>{t.recentActivity}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockStudents.slice(0, 3).map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-gray-600">{t.lastActive}: {student.lastActive}</p>
                        </div>
                        <Badge variant={student.accuracy >= 80 ? 'default' : student.accuracy >= 70 ? 'secondary' : 'destructive'}>
                          {student.accuracy}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Students Needing Attention */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    {t.studentsNeedingAttention}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockStudents.filter(s => s.accuracy < 70).map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-red-600">
                            {t.strugglingWith}: {student.strugglingSubjects.join(', ')}
                          </p>
                        </div>
                        <Button size="sm" variant="outline">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          {t.contact}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            {/* Filters and Search */}
            <Card>
              <CardHeader>
                <CardTitle>{t.studentManagement}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder={t.searchStudents}
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <Select value={filterGrade} onValueChange={setFilterGrade}>
                    <SelectTrigger className="w-48">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder={t.filterByGrade} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t.allGrades}</SelectItem>
                      <SelectItem value="8A">Class 8A</SelectItem>
                      <SelectItem value="8B">Class 8B</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    {t.export}
                  </Button>
                </div>

                {/* Student List */}
                <div className="space-y-2">
                  {filteredStudents.map((student) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedStudent(student)}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-gray-600">{student.grade}</p>
                          </div>
                          <Badge variant="secondary">{student.currentLevel}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{student.accuracy}% accuracy</p>
                          <p className="text-xs text-gray-600">{student.totalQuestions} questions</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Selected Student Details */}
            {selectedStudent && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.studentDetails}: {selectedStudent.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">{t.performanceSummary}</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>{t.grade}:</span>
                          <span>{selectedStudent.grade}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t.currentLevel}:</span>
                          <Badge>{selectedStudent.currentLevel}</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>{t.overallAccuracy}:</span>
                          <span>{selectedStudent.accuracy}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t.questionsCompleted}:</span>
                          <span>{selectedStudent.totalQuestions}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t.lastActive}:</span>
                          <span>{selectedStudent.lastActive}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">{t.subjectAnalysis}</h4>
                      <div className="space-y-3">
                        <div>
                          <span className="text-sm font-medium text-green-600">{t.strongSubjects}:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedStudent.strongSubjects.map((subject) => (
                              <Badge key={subject} variant="default" className="text-xs">
                                {subject}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        {selectedStudent.strugglingSubjects.length > 0 && (
                          <div>
                            <span className="text-sm font-medium text-red-600">{t.needsImprovement}:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {selectedStudent.strugglingSubjects.map((subject) => (
                                <Badge key={subject} variant="destructive" className="text-xs">
                                  {subject}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <ProgressChart 
              progressData={classProgressData} 
              subjectData={classSubjectData} 
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}