export interface SMSNotification {
  id: string;
  phoneNumber: string;
  message: string;
  type: 'score' | 'attendance' | 'progress' | 'achievement';
  timestamp: Date;
  sent: boolean;
  retryCount: number;
}

export interface USSDRequest {
  sessionId: string;
  phoneNumber: string;
  input: string;
  step: number;
}

export interface USSDResponse {
  message: string;
  hasNext: boolean;
  options?: string[];
}

export class SMSNotificationManager {
  private static instance: SMSNotificationManager;
  private pendingNotifications: SMSNotification[] = [];
  private ussdSessions = new Map<string, any>();

  static getInstance(): SMSNotificationManager {
    if (!SMSNotificationManager.instance) {
      SMSNotificationManager.instance = new SMSNotificationManager();
    }
    return SMSNotificationManager.instance;
  }

  constructor() {
    this.loadPendingNotifications();
    this.startRetryProcess();
  }

  // Send test score to parent via SMS
  async sendTestScore(
    parentPhone: string,
    studentName: string,
    subject: string,
    score: number,
    totalQuestions: number,
    language: string = 'en'
  ): Promise<boolean> {
    const message = this.formatScoreMessage(
      studentName, 
      subject, 
      score, 
      totalQuestions, 
      language
    );

    const notification: SMSNotification = {
      id: `score-${Date.now()}`,
      phoneNumber: parentPhone,
      message,
      type: 'score',
      timestamp: new Date(),
      sent: false,
      retryCount: 0
    };

    return this.queueNotification(notification);
  }

  // Send attendance notification
  async sendAttendanceAlert(
    parentPhone: string,
    studentName: string,
    status: 'present' | 'absent',
    date: Date,
    language: string = 'en'
  ): Promise<boolean> {
    const message = this.formatAttendanceMessage(studentName, status, date, language);

    const notification: SMSNotification = {
      id: `attendance-${Date.now()}`,
      phoneNumber: parentPhone,
      message,
      type: 'attendance',
      timestamp: new Date(),
      sent: false,
      retryCount: 0
    };

    return this.queueNotification(notification);
  }

  // Send weekly progress summary
  async sendWeeklyProgress(
    parentPhone: string,
    studentName: string,
    progressData: {
      questionsCompleted: number;
      accuracy: number;
      subjectsStudied: string[];
      timeSpent: number; // minutes
    },
    language: string = 'en'
  ): Promise<boolean> {
    const message = this.formatProgressMessage(studentName, progressData, language);

    const notification: SMSNotification = {
      id: `progress-${Date.now()}`,
      phoneNumber: parentPhone,
      message,
      type: 'progress',
      timestamp: new Date(),
      sent: false,
      retryCount: 0
    };

    return this.queueNotification(notification);
  }

  // USSD menu system for basic interactions
  handleUSSDRequest(request: USSDRequest): USSDResponse {
    const { sessionId, phoneNumber, input, step } = request;

    if (!this.ussdSessions.has(sessionId)) {
      this.ussdSessions.set(sessionId, {
        phoneNumber,
        currentStep: 0,
        data: {}
      });
    }

    const session = this.ussdSessions.get(sessionId);

    switch (step) {
      case 0: // Main menu
        return {
          message: "AI Learning Assistant\n1. Check child's progress\n2. View recent scores\n3. Attendance status\n4. Weekly report\n0. Exit",
          hasNext: true,
          options: ['1', '2', '3', '4', '0']
        };

      case 1: // Handle main menu selection
        return this.handleMainMenuSelection(session, input);

      case 2: // Handle sub-menu selection
        return this.handleSubMenuSelection(session, input);

      default:
        return {
          message: "Session ended. Thank you!",
          hasNext: false
        };
    }
  }

  // Format score message in different languages
  private formatScoreMessage(
    studentName: string,
    subject: string,
    score: number,
    total: number,
    language: string
  ): string {
    const percentage = Math.round((score / total) * 100);
    
    const templates = {
      en: `🎓 ${studentName} scored ${score}/${total} (${percentage}%) in ${subject}. Keep encouraging their learning! - AI Learning Assistant`,
      hi: `🎓 ${studentName} ने ${subject} में ${score}/${total} (${percentage}%) अंक प्राप्त किए। उनकी पढ़ाई को प्रोत्साहित करते रहें! - AI लर्निंग असिस्टेंट`,
      bn: `🎓 ${studentName} ${subject} এ ${score}/${total} (${percentage}%) নম্বর পেয়েছে। তাদের শেখায় উৎসাহ দিন! - AI লার্নিং অ্যাসিস্ট্যান্ট`,
      te: `🎓 ${studentName} ${subject} లో ${score}/${total} (${percentage}%) మార్కులు పొందారు. వారి అభ్యాసాన్ని ప్రోత్సహించండి! - AI లెర్నింగ్ అసిస్టెంట్`,
      ta: `🎓 ${studentName} ${subject} இல் ${score}/${total} (${percentage}%) மதிப்பெண்கள் பெற்றுள்ளார். அவர்களின் கற்றலை ஊக்குவிக்கவும்! - AI கற்றல் உதவியாளர்`,
      mr: `🎓 ${studentName} ने ${subject} मध्ये ${score}/${total} (${percentage}%) गुण मिळवले. त्यांच्या शिकण्याला प्रोत्साहन द्या! - AI लर्निंग असिस्टंट`
    };

    return templates[language as keyof typeof templates] || templates.en;
  }

  // Format attendance message
  private formatAttendanceMessage(
    studentName: string,
    status: 'present' | 'absent',
    date: Date,
    language: string
  ): string {
    const dateStr = date.toLocaleDateString();
    const statusIcon = status === 'present' ? '✅' : '❌';
    
    const templates = {
      en: `${statusIcon} ${studentName} is ${status} today (${dateStr}). - AI Learning Assistant`,
      hi: `${statusIcon} ${studentName} आज ${status === 'present' ? 'उपस्थित' : 'अनुपस्थित'} है (${dateStr})। - AI लर्निंग असिस्टेंट`,
      bn: `${statusIcon} ${studentName} আজ ${status === 'present' ? 'উপস্থিত' : 'অনুপস্থিত'} (${dateStr})। - AI লার্নিং অ্যাসিস্ট্যান্ট`,
      te: `${statusIcon} ${studentName} ఈరోజు ${status === 'present' ? 'హాజరు' : 'గైర్హాజరు'} (${dateStr})। - AI లెర్నింగ్ అసిస్టెంట్`,
      ta: `${statusIcon} ${studentName} இன்று ${status === 'present' ? 'வந்துள்ளார்' : 'வரவில்லை'} (${dateStr})। - AI கற்றல் உதவியாளர்`,
      mr: `${statusIcon} ${studentName} आज ${status === 'present' ? 'उपस्थित' : 'अनुपस्थित'} आहे (${dateStr})। - AI लर्निंग असिस्टंट`
    };

    return templates[language as keyof typeof templates] || templates.en;
  }

  // Format progress message
  private formatProgressMessage(
    studentName: string,
    data: {
      questionsCompleted: number;
      accuracy: number;
      subjectsStudied: string[];
      timeSpent: number;
    },
    language: string
  ): string {
    const { questionsCompleted, accuracy, subjectsStudied, timeSpent } = data;
    const hours = Math.floor(timeSpent / 60);
    const minutes = timeSpent % 60;
    
    const templates = {
      en: `📊 Weekly Report for ${studentName}:\n✅ ${questionsCompleted} questions completed\n🎯 ${accuracy}% accuracy\n📚 Studied: ${subjectsStudied.join(', ')}\n⏱️ Time: ${hours}h ${minutes}m\n- AI Learning Assistant`,
      hi: `📊 ${studentName} की साप्ताहिक रिपोर्ट:\n✅ ${questionsCompleted} प्रश्न पूरे किए\n🎯 ${accuracy}% सटीकता\n📚 अध्ययन: ${subjectsStudied.join(', ')}\n⏱️ समय: ${hours}घं ${minutes}मि\n- AI लर्निंग असिस्टेंट`,
      bn: `📊 ${studentName} এর সাপ্তাহিক রিপোর্ট:\n✅ ${questionsCompleted} প্রশ্ন সম্পন্ন\n🎯 ${accuracy}% নির্ভুলতা\n📚 অধ্যয়ন: ${subjectsStudied.join(', ')}\n⏱️ সময়: ${hours}ঘ ${minutes}মি\n- AI লার্নিং অ্যাসিস্ট্যান্ট`,
      te: `📊 ${studentName} వారపు రిపోర్ట్:\n✅ ${questionsCompleted} ప్రశ్నలు పూర్తి\n🎯 ${accuracy}% ఖచ్చితత్వం\n📚 అధ్యయనం: ${subjectsStudied.join(', ')}\n⏱️ సమయం: ${hours}గం ${minutes}ని\n- AI లెర్నింగ్ అసిస్టెంట్`,
      ta: `📊 ${studentName} வார அறிக்கை:\n✅ ${questionsCompleted} கேள்விகள் முடிந்தது\n🎯 ${accuracy}% துல்லியம்\n📚 படித்தது: ${subjectsStudied.join(', ')}\n⏱️ நேரம்: ${hours}ம ${minutes}நி\n- AI கற்றல் உதவியாளர்`,
      mr: `📊 ${studentName} चा साप्ताहिक अहवाल:\n✅ ${questionsCompleted} प्रश्न पूर्ण\n🎯 ${accuracy}% अचूकता\n📚 अभ्यास: ${subjectsStudied.join(', ')}\n⏱️ वेळ: ${hours}त ${minutes}मि\n- AI लर्निंग असिस्टंट`
    };

    return templates[language as keyof typeof templates] || templates.en;
  }

  // Queue notification for sending
  private async queueNotification(notification: SMSNotification): Promise<boolean> {
    this.pendingNotifications.push(notification);
    this.savePendingNotifications();
    
    // Try to send immediately
    return this.sendNotification(notification);
  }

  // Send SMS notification
  private async sendNotification(notification: SMSNotification): Promise<boolean> {
    try {
      // Mock SMS API call - replace with actual SMS gateway
      const response = await fetch('/api/send-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: notification.phoneNumber,
          message: notification.message,
          type: notification.type
        })
      });

      if (response.ok) {
        notification.sent = true;
        this.removePendingNotification(notification.id);
        return true;
      } else {
        throw new Error('SMS sending failed');
      }
    } catch (error) {
      console.error('SMS send error:', error);
      notification.retryCount++;
      
      // Remove if max retries exceeded
      if (notification.retryCount >= 3) {
        this.removePendingNotification(notification.id);
      }
      
      return false;
    }
  }

  // Handle USSD main menu selection
  private handleMainMenuSelection(session: any, input: string): USSDResponse {
    switch (input) {
      case '1': // Child's progress
        session.currentMenu = 'progress';
        return {
          message: "Child's Progress:\n📊 Last 7 days:\n• Questions: 45\n• Accuracy: 78%\n• Best subject: Math\n• Time spent: 3h 20m\n\n0. Back",
          hasNext: true
        };

      case '2': // Recent scores
        session.currentMenu = 'scores';
        return {
          message: "Recent Test Scores:\n🎓 Math: 85% (Yesterday)\n🎓 Science: 92% (2 days ago)\n🎓 English: 78% (3 days ago)\n\n0. Back",
          hasNext: true
        };

      case '3': // Attendance
        session.currentMenu = 'attendance';
        return {
          message: "Attendance Status:\n✅ Today: Present\n✅ Yesterday: Present\n❌ Day before: Absent\n📊 This week: 4/5 days\n\n0. Back",
          hasNext: true
        };

      case '4': // Weekly report
        session.currentMenu = 'weekly';
        return {
          message: "Weekly Report:\n📚 Subjects studied: 4\n⏱️ Total time: 8h 15m\n🎯 Avg accuracy: 82%\n🏆 Achievements: 2\n\n0. Back",
          hasNext: true
        };

      case '0': // Exit
        this.ussdSessions.delete(session.sessionId);
        return {
          message: "Thank you for using AI Learning Assistant!",
          hasNext: false
        };

      default:
        return {
          message: "Invalid option. Please try again.\n\n1. Progress\n2. Scores\n3. Attendance\n4. Weekly\n0. Exit",
          hasNext: true
        };
    }
  }

  // Handle sub-menu selection
  private handleSubMenuSelection(session: any, input: string): USSDResponse {
    if (input === '0') {
      return {
        message: "AI Learning Assistant\n1. Check child's progress\n2. View recent scores\n3. Attendance status\n4. Weekly report\n0. Exit",
        hasNext: true
      };
    }

    return {
      message: "Invalid option. Press 0 to go back.",
      hasNext: true
    };
  }

  // Retry failed notifications
  private startRetryProcess(): void {
    setInterval(() => {
      if (navigator.onLine && this.pendingNotifications.length > 0) {
        const toRetry = this.pendingNotifications.filter(n => !n.sent && n.retryCount < 3);
        toRetry.forEach(notification => {
          this.sendNotification(notification);
        });
      }
    }, 5 * 60 * 1000); // Retry every 5 minutes
  }

  // Persistence methods
  private savePendingNotifications(): void {
    localStorage.setItem('pending-sms', JSON.stringify(this.pendingNotifications));
  }

  private loadPendingNotifications(): void {
    const stored = localStorage.getItem('pending-sms');
    if (stored) {
      this.pendingNotifications = JSON.parse(stored);
    }
  }

  private removePendingNotification(id: string): void {
    this.pendingNotifications = this.pendingNotifications.filter(n => n.id !== id);
    this.savePendingNotifications();
  }

  // Get pending notifications count
  getPendingCount(): number {
    return this.pendingNotifications.filter(n => !n.sent).length;
  }

  // Clear all notifications
  clearAll(): void {
    this.pendingNotifications = [];
    localStorage.removeItem('pending-sms');
  }
}

export default SMSNotificationManager;