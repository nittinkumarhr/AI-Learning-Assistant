import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useTranslation, Language } from "../utils/translations";
import { 
  Heart, 
  BookOpen, 
  TrendingUp, 
  Bell, 
  Calendar,
  Award,
  MessageSquare,
  Download,
  Phone,
  Activity
} from "lucide-react";
import { ProgressChart } from "./ProgressChart";
import SMSNotificationManager from "../utils/smsNotifications";
import ContentDeliveryManager from "../utils/contentDelivery";
// import AutoUpdateManager from "../utils/autoUpdate"; // Disabled to prevent API errors

interface ParentDashboardProps {
  language: Language;
  parentName: string;
}

// Mock child data
const childData = {
  name: "Raj Sharma",
  grade: "Class 8A",
  totalQuestions: 156,
  accuracy: 87,
  currentLevel: "Advanced",
  weeklyGoal: 200,
  currentStreak: 5,
  subjects: [
    { name: "Mathematics", accuracy: 92, questionsAttempted: 45, progress: 85 },
    { name: "Science", accuracy: 84, questionsAttempted: 38, progress: 78 },
    { name: "History", accuracy: 89, questionsAttempted: 35, progress: 82 },
    { name: "Geography", accuracy: 76, questionsAttempted: 28, progress: 65 }
  ],
  recentScores: [
    { date: "2024-01-07", subject: "Mathematics", score: 18, total: 20, percentage: 90 },
    { date: "2024-01-06", subject: "Science", score: 16, total: 20, percentage: 80 },
    { date: "2024-01-05", subject: "History", score: 19, total: 20, percentage: 95 },
    { date: "2024-01-04", subject: "Mathematics", score: 17, total: 20, percentage: 85 }
  ],
  weeklyActivity: [
    { date: '2024-01-01', timeSpent: 35, questionsCompleted: 15 },
    { date: '2024-01-02', timeSpent: 42, questionsCompleted: 18 },
    { date: '2024-01-03', timeSpent: 38, questionsCompleted: 16 },
    { date: '2024-01-04', timeSpent: 45, questionsCompleted: 20 },
    { date: '2024-01-05', timeSpent: 40, questionsCompleted: 17 },
    { date: '2024-01-06', timeSpent: 50, questionsCompleted: 22 },
    { date: '2024-01-07', timeSpent: 38, questionsCompleted: 16 }
  ]
};

const mockNotifications = [
  { id: 1, type: "score", message: "Raj scored 90% in Mathematics test", time: "2 hours ago", read: false },
  { id: 2, type: "achievement", message: "Raj earned 'Math Wizard' achievement", time: "1 day ago", read: false },
  { id: 3, type: "attendance", message: "Raj was present today", time: "5 hours ago", read: true },
  { id: 4, type: "progress", message: "Weekly progress report available", time: "2 days ago", read: true }
];

export function ParentDashboard({ language, parentName }: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState(mockNotifications);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const t = useTranslation(language);

  const smsManager = SMSNotificationManager.getInstance();
  const contentManager = ContentDeliveryManager.getInstance();
  // const updateManager = AutoUpdateManager.getInstance(); // Disabled to prevent API errors

  useEffect(() => {
    // Monitor network status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initialize auto-update - Disabled for now to prevent API errors
    // updateManager.initialize((status) => {
    //   if (status.hasUpdate) {
    //     console.log('Update available:', status);
    //   }
    // });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleDownloadWeeklyPacket = async () => {
    setIsDownloading(true);
    try {
      await contentManager.downloadWeeklyPacket(
        childData.grade.split(' ')[1], // Extract grade number
        new Date().getWeek(), // Get current week
        (progress) => setDownloadProgress(progress)
      );
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
      setDownloadProgress(0);
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const totalTimeThisWeek = childData.weeklyActivity.reduce((sum, day) => sum + day.timeSpent, 0);
  const totalQuestionsThisWeek = childData.weeklyActivity.reduce((sum, day) => sum + day.questionsCompleted, 0);

  const progressData = childData.weeklyActivity.map(day => ({
    date: day.date,
    score: Math.round((day.questionsCompleted / 25) * 100), // Convert to percentage
    questionsAttempted: day.questionsCompleted
  }));

  const subjectData = childData.subjects.map(subject => ({
    subject: subject.name,
    accuracy: subject.accuracy,
    questionsAttempted: subject.questionsAttempted
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-700 to-pink-700 bg-clip-text text-transparent">
                {t.parentDashboard}
              </h1>
              <p className="text-gray-600 mt-1">{t.welcomeBack}, {parentName}!</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Button variant="outline" size="sm">
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs bg-red-500">
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </div>
              {!isOnline && (
                <Badge variant="destructive" className="animate-pulse">
                  {t.offlineMode}
                </Badge>
              )}
            </div>
          </div>

          {/* Child Info Card */}
          <Card className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/20 rounded-full">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{childData.name}</h2>
                    <p className="text-purple-100">{childData.grade} • {t.currentLevel}: {childData.currentLevel}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{childData.accuracy}%</div>
                  <div className="text-purple-100">{t.overallAccuracy}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-purple-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t.questionsAttempted}</p>
                  <p className="text-xl font-semibold">{childData.totalQuestions}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">This Week</p>
                  <p className="text-xl font-semibold">{totalQuestionsThisWeek}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Study Time</p>
                  <p className="text-xl font-semibold">{Math.round(totalTimeThisWeek / 60)}h {totalTimeThisWeek % 60}m</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Award className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t.currentStreak}</p>
                  <p className="text-xl font-semibold">{childData.currentStreak} days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              {t.childProgress}
            </TabsTrigger>
            <TabsTrigger value="scores" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Recent Scores
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              {t.testNotifications}
              {unreadCount > 0 && (
                <Badge className="h-5 w-5 p-0 text-xs">{unreadCount}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="offline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Offline
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Subject Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>{t.subjectAnalysis}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {childData.subjects.map((subject) => (
                      <div key={subject.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{subject.name}</span>
                          <Badge variant={subject.accuracy >= 85 ? 'default' : subject.accuracy >= 70 ? 'secondary' : 'destructive'}>
                            {subject.accuracy}%
                          </Badge>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${subject.progress}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-600">
                          {subject.questionsAttempted} questions completed
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Weekly Activity Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <ProgressChart 
                    progressData={progressData}
                    subjectData={subjectData}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="scores" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Test Scores</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {childData.recentScores.map((score, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${
                          score.percentage >= 90 ? 'bg-green-100' :
                          score.percentage >= 80 ? 'bg-blue-100' :
                          score.percentage >= 70 ? 'bg-yellow-100' : 'bg-red-100'
                        }`}>
                          <BookOpen className={`w-5 h-5 ${
                            score.percentage >= 90 ? 'text-green-600' :
                            score.percentage >= 80 ? 'text-blue-600' :
                            score.percentage >= 70 ? 'text-yellow-600' : 'text-red-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium">{score.subject}</p>
                          <p className="text-sm text-gray-600">{new Date(score.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold">{score.score}/{score.total}</div>
                        <Badge variant={score.percentage >= 85 ? 'default' : score.percentage >= 70 ? 'secondary' : 'destructive'}>
                          {score.percentage}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{t.testNotifications}</span>
                  <Badge variant="secondary">{unreadCount} unread</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                        notification.read ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {notification.type === 'score' && <TrendingUp className="w-4 h-4 text-green-600" />}
                            {notification.type === 'achievement' && <Award className="w-4 h-4 text-yellow-600" />}
                            {notification.type === 'attendance' && <Calendar className="w-4 h-4 text-blue-600" />}
                            {notification.type === 'progress' && <Activity className="w-4 h-4 text-purple-600" />}
                            <span className="text-sm text-gray-600 capitalize">{notification.type}</span>
                          </div>
                          <p className={`${notification.read ? 'text-gray-700' : 'text-gray-900 font-medium'}`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="offline" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    {t.weeklyPacket}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">Download lessons and quizzes for offline study</p>
                  
                  {isDownloading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t.downloadingContent}</span>
                        <span>{Math.round(downloadProgress)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full transition-all"
                          style={{ width: `${downloadProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  <Button 
                    onClick={handleDownloadWeeklyPacket}
                    disabled={isDownloading || !isOnline}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-700 hover:from-purple-700 hover:to-pink-800"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {isDownloading ? 'Downloading...' : t.downloadPacket}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    {t.smsNotifications}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">Get updates via SMS when internet is unavailable</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Pending notifications:</span>
                      <Badge variant="secondary">{smsManager.getPendingCount()}</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Network status:</span>
                      <Badge variant={isOnline ? 'default' : 'destructive'}>
                        {isOnline ? 'Connected' : 'Offline'}
                      </Badge>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Configure SMS Settings
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Offline Content */}
            <Card>
              <CardHeader>
                <CardTitle>Downloaded Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {contentManager.getAllStoredPackets().map((packet, index) => (
                    <div key={packet.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Week {packet.week}</span>
                        <Badge variant="secondary">{(packet.size / 1024 / 1024).toFixed(1)} MB</Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {packet.subjects.join(', ')}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Downloaded: {packet.downloadedAt ? new Date(packet.downloadedAt).toLocaleDateString() : 'Unknown'}
                      </p>
                    </div>
                  ))}
                  
                  {contentManager.getAllStoredPackets().length === 0 && (
                    <div className="col-span-3 text-center py-8 text-gray-500">
                      No offline content available. Download a weekly packet to get started.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Helper to get week number
declare global {
  interface Date {
    getWeek(): number;
  }
}

Date.prototype.getWeek = function() {
  const date = new Date(this.getTime());
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + 3 - (date.getDay() + 6) % 7);
  const week1 = new Date(date.getFullYear(), 0, 4);
  return 1 + Math.round(((date.getTime() - week1.getTime()) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
};