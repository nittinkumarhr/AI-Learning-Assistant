import { useState } from "react";
import { AITutor } from "./AITutor";
import { ProgressChart } from "./ProgressChart";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { useTranslation, Language } from "../utils/translations";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  BookOpen, 
  Brain, 
  BarChart3, 
  User, 
  Award, 
  Calendar, 
  Download, 
  Play, 
  CheckCircle, 
  Clock, 
  Wifi, 
  WifiOff,
  Video,
  FileText,
  PlayCircle,
  Pause
} from "lucide-react";

interface StudentDashboardProps {
  language: Language;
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

const getAchievements = (t: any) => [
  { title: t.firstSteps, description: t.firstStepsDesc, icon: '🎯', earned: true },
  { title: t.quickLearner, description: t.quickLearnerDesc, icon: '⚡', earned: true },
  { title: t.mathWizard, description: t.mathWizardDesc, icon: '🧮', earned: true },
  { title: t.scienceExplorer, description: t.scienceExplorerDesc, icon: '🔬', earned: false },
  { title: t.consistencyChampion, description: t.consistencyChampionDesc, icon: '🏆', earned: false },
];

// Mock data for learning content
const mockWeeklyPackets = [
  {
    id: 'week1',
    title: 'Week 1: Mathematics Basics',
    description: 'Algebra, Geometry, and Problem Solving',
    status: 'downloaded',
    size: '12.5 MB',
    subjects: ['Mathematics']
  },
  {
    id: 'week2', 
    title: 'Week 2: Science Fundamentals',
    description: 'Physics, Chemistry, and Biology Basics',
    status: 'ready',
    size: '15.2 MB',
    downloadTime: '~3 min',
    subjects: ['Physics', 'Chemistry', 'Biology']
  },
  {
    id: 'week3',
    title: 'Week 3: History & Geography', 
    description: 'Ancient Civilizations and World Geography',
    status: 'coming-soon',
    availableIn: '2 days',
    subjects: ['History', 'Geography']
  }
];

const mockLearningVideos = [
  {
    id: 'algebra-basics',
    title: 'Algebra Basics',
    description: 'Introduction to Variables',
    duration: '8:45',
    thumbnail: 'https://images.unsplash.com/photo-1581089778245-3ce67677f718?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBtYXRoZW1hdGljcyUyMGxlYXJuaW5nJTIwdmlkZW98ZW58MXx8fHwxNzU3NTc2OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    status: 'offline',
    subject: 'Mathematics'
  },
  {
    id: 'science-experiments',
    title: 'Science Experiments',
    description: 'Basic Chemistry',
    duration: '12:30',
    thumbnail: 'https://images.unsplash.com/photo-1605781645799-c9c7d820b4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTc0ODE1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    status: 'stream',
    subject: 'Science'
  },
  {
    id: 'history-lesson',
    title: 'History Lesson',
    description: 'Ancient Civilizations', 
    duration: '15:20',
    thumbnail: 'https://images.unsplash.com/photo-1694878982098-1cec80d96eca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwb25saW5lJTIwbGVhcm5pbmclMjB2aWRlb3xlbnwxfHx8fDE3NTc1NzY5NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    status: 'download',
    subject: 'History'
  }
];

export function StudentDashboard({ language, studentName }: StudentDashboardProps) {
  const [activeTab, setActiveTab] = useState('learn');
  const [downloadProgress, setDownloadProgress] = useState({
    'physics-videos': 68,
    'chemistry-worksheets': 0
  });
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const t = useTranslation(language);
  const achievements = getAchievements(t);

  const totalQuestionsAttempted = mockSubjectData.reduce((sum, subject) => sum + subject.questionsAttempted, 0);
  const overallAccuracy = Math.round(
    mockSubjectData.reduce((sum, subject) => sum + (subject.accuracy * subject.questionsAttempted), 0) / totalQuestionsAttempted
  );

  // Handler functions for content interactions
  const handleDownloadPacket = (packetId: string) => {
    console.log(`Downloading packet: ${packetId}`);
    // Simulate download progress
    // In real app, this would trigger actual download
  };

  const handlePlayVideo = (videoId: string) => {
    setPlayingVideo(videoId);
    console.log(`Playing video: ${videoId}`);
    // In real app, this would open video player
  };

  const handleDownloadVideo = (videoId: string) => {
    console.log(`Downloading video: ${videoId}`);
    // In real app, this would start video download
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t.welcomeBack}, {studentName}!</h1>
              <p className="text-gray-600 mt-1">{t.continueJourning}</p>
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
                    <p className="text-sm text-gray-600">{t.questionsAttempted}</p>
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
                    <p className="text-sm text-gray-600">{t.overallAccuracy}</p>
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
                    <p className="text-sm text-gray-600">{t.currentLevel}</p>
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
                    <p className="text-sm text-gray-600">{t.achievements}</p>
                    <p className="text-xl font-semibold">{achievements.filter(a => a.earned).length}/{achievements.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="learn" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              {t.aiTutor}
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Content
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              {t.progress}
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              {t.achievements}
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              {t.profile}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="learn" className="space-y-6">
            <AITutor language={language} studentId="student-1" />
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            {/* Download Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Learning Packets */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5 text-blue-600" />
                    Weekly Learning Packets
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="font-medium">Week 1: Mathematics Basics</span>
                        </div>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Downloaded
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Algebra, Geometry, and Problem Solving</p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex items-center gap-1">
                          <PlayCircle className="w-4 h-4" />
                          View Offline
                        </Button>
                        <Badge variant="outline" className="text-xs">
                          12.5 MB
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Download className="w-4 h-4 text-blue-600" />
                          <span className="font-medium">Week 2: Science Fundamentals</span>
                        </div>
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          Ready
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Physics, Chemistry, and Biology Basics</p>
                      <div className="flex items-center justify-between">
                        <Button size="sm" className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          Download Now
                        </Button>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          ~3 min
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">Size: 15.2 MB</div>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span className="font-medium text-gray-600">Week 3: History & Geography</span>
                        </div>
                        <Badge variant="outline" className="text-gray-600">
                          Coming Soon
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 mb-3">Ancient Civilizations and World Geography</p>
                      <div className="text-xs text-gray-400">Available in 2 days</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Video Learning Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-5 h-5 text-purple-600" />
                    Learning Videos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-lg mb-2">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1581089778245-3ce67677f718?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBtYXRoZW1hdGljcyUyMGxlYXJuaW5nJTIwdmlkZW98ZW58MXx8fHwxNzU3NTc2OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Mathematics Video"
                          className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center group-hover:bg-opacity-30 transition-all">
                          <div className="w-12 h-12 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                            <Play className="w-6 h-6 text-gray-800 ml-1" />
                          </div>
                        </div>
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-black bg-opacity-70 text-white text-xs">
                            8:45
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-sm">Algebra Basics</h4>
                          <p className="text-xs text-gray-600">Introduction to Variables</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <WifiOff className="w-3 h-3 text-green-600" />
                          <span className="text-xs text-green-600">Offline</span>
                        </div>
                      </div>
                    </div>

                    <div className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-lg mb-2">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1605781645799-c9c7d820b4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTc0ODE1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Science Video"
                          className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center group-hover:bg-opacity-30 transition-all">
                          <div className="w-12 h-12 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                            <Play className="w-6 h-6 text-gray-800 ml-1" />
                          </div>
                        </div>
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-black bg-opacity-70 text-white text-xs">
                            12:30
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-sm">Science Experiments</h4>
                          <p className="text-xs text-gray-600">Basic Chemistry</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Wifi className="w-3 h-3 text-blue-600" />
                          <span className="text-xs text-blue-600">Stream</span>
                        </div>
                      </div>
                    </div>

                    <div className="group cursor-pointer opacity-60">
                      <div className="relative overflow-hidden rounded-lg mb-2">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1694878982098-1cec80d96eca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwb25saW5lJTIwbGVhcm5pbmclMjB2aWRlb3xlbnwxfHx8fDE3NTc1NzY5NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Learning Video"  
                          className="w-full h-32 object-cover grayscale"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                          <div className="w-12 h-12 bg-gray-600 bg-opacity-90 rounded-full flex items-center justify-center">
                            <Download className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-gray-600 text-white text-xs">
                            15:20
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-sm text-gray-600">History Lesson</h4>
                          <p className="text-xs text-gray-500">Ancient Civilizations</p>
                        </div>
                        <Button size="sm" variant="outline" className="text-xs">
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Download Progress & Offline Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Download Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5 text-orange-600" />
                    Download Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Physics Video Series</span>
                        <span className="text-sm text-orange-600">68%</span>
                      </div>
                      <Progress value={68} className="h-2 mb-2" />
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>15.2 MB / 22.4 MB</span>
                        <span>2 min remaining</span>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Chemistry Worksheets</span>
                        <span className="text-sm text-gray-500">Queued</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>8.5 MB</span>
                        <span>Waiting...</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Wifi className="w-4 h-4" />
                      <span>Connected • Auto-download enabled</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Storage & Offline Content */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <WifiOff className="w-5 h-5 text-green-600" />
                    Offline Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">Math Worksheets</div>
                          <div className="text-xs text-gray-600">45 files • 12.3 MB</div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                        Available
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <Video className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">Video Lessons</div>
                          <div className="text-xs text-gray-600">8 videos • 156 MB</div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                        Available
                      </Badge>
                    </div>

                    <div className="pt-2 border-t">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Offline Storage:</span>
                        <span className="font-medium">168.3 MB / 500 MB</span>
                      </div>
                      <Progress value={34} className="h-2 mt-2" />
                      <div className="text-xs text-gray-500 mt-1">331.7 MB available</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Low Bandwidth Mode */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wifi className="w-5 h-5 text-blue-600" />
                  Network Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Wifi className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium">Low Bandwidth Mode</div>
                      <div className="text-sm text-gray-600">
                        Prioritizes text content and compresses media for slower connections
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Enable
                  </Button>
                </div>
              </CardContent>
            </Card>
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
                            {t.earned}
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