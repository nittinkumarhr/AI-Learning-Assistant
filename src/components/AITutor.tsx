import { useState, useEffect } from "react";
import { QuestionCard } from "./QuestionCard";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Brain, Trophy, Target, TrendingUp } from "lucide-react";

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  subject: string;
  explanation: string;
}

interface StudentPerformance {
  totalQuestions: number;
  correctAnswers: number;
  currentStreak: number;
  adaptiveLevel: 'easy' | 'medium' | 'hard';
}

interface AITutorProps {
  language: string;
  studentId: string;
}

// Mock question bank
const questionBank: Question[] = [
  {
    id: '1',
    text: 'What is 15 + 23?',
    options: ['35', '38', '40', '42'],
    correctAnswer: 1,
    difficulty: 'easy',
    subject: 'Mathematics',
    explanation: 'To add 15 + 23, we add the ones place: 5 + 3 = 8, then the tens place: 1 + 2 = 3, giving us 38.'
  },
  {
    id: '2',
    text: 'Which gas do plants release during photosynthesis?',
    options: ['Carbon Dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'],
    correctAnswer: 1,
    difficulty: 'easy',
    subject: 'Science',
    explanation: 'During photosynthesis, plants use carbon dioxide and water to make glucose and release oxygen as a byproduct.'
  },
  {
    id: '3',
    text: 'What is the area of a rectangle with length 8 cm and width 5 cm?',
    options: ['13 cm²', '26 cm²', '40 cm²', '45 cm²'],
    correctAnswer: 2,
    difficulty: 'medium',
    subject: 'Mathematics',
    explanation: 'Area of rectangle = length × width = 8 × 5 = 40 cm²'
  },
  {
    id: '4',
    text: 'Who wrote the national anthem of India?',
    options: ['Mahatma Gandhi', 'Rabindranath Tagore', 'Jawaharlal Nehru', 'Subhas Chandra Bose'],
    correctAnswer: 1,
    difficulty: 'medium',
    subject: 'History',
    explanation: 'Jana Gana Mana, the national anthem of India, was written by Nobel laureate Rabindranath Tagore.'
  },
  {
    id: '5',
    text: 'If x + 7 = 15, what is the value of x?',
    options: ['6', '7', '8', '9'],
    correctAnswer: 2,
    difficulty: 'hard',
    subject: 'Mathematics',
    explanation: 'To solve x + 7 = 15, subtract 7 from both sides: x = 15 - 7 = 8'
  },
  {
    id: '6',
    text: 'What is the process by which water changes from liquid to vapor?',
    options: ['Condensation', 'Evaporation', 'Precipitation', 'Sublimation'],
    correctAnswer: 1,
    difficulty: 'hard',
    subject: 'Science',
    explanation: 'Evaporation is the process where water molecules gain enough energy to change from liquid state to vapor state.'
  }
];

export function AITutor({ language, studentId }: AITutorProps) {
  const [performance, setPerformance] = useState<StudentPerformance>({
    totalQuestions: 0,
    correctAnswers: 0,
    currentStreak: 0,
    adaptiveLevel: 'easy'
  });
  
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);

  // Adaptive algorithm: select next question based on performance
  const selectNextQuestion = (currentPerformance: StudentPerformance): Question => {
    const availableQuestions = questionBank.filter(q => 
      q.difficulty === currentPerformance.adaptiveLevel
    );
    
    if (availableQuestions.length === 0) {
      return questionBank[0]; // Fallback
    }
    
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    return availableQuestions[randomIndex];
  };

  // Update adaptive level based on performance
  const updateAdaptiveLevel = (newPerformance: StudentPerformance): 'easy' | 'medium' | 'hard' => {
    const accuracy = newPerformance.correctAnswers / newPerformance.totalQuestions;
    
    if (accuracy >= 0.8 && newPerformance.currentStreak >= 3) {
      if (newPerformance.adaptiveLevel === 'easy') return 'medium';
      if (newPerformance.adaptiveLevel === 'medium') return 'hard';
      return 'hard';
    } else if (accuracy < 0.5 && newPerformance.currentStreak === 0) {
      if (newPerformance.adaptiveLevel === 'hard') return 'medium';
      if (newPerformance.adaptiveLevel === 'medium') return 'easy';
      return 'easy';
    }
    
    return newPerformance.adaptiveLevel;
  };

  const handleAnswer = (questionId: string, selectedAnswer: number, isCorrect: boolean) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const newPerformance: StudentPerformance = {
        totalQuestions: performance.totalQuestions + 1,
        correctAnswers: performance.correctAnswers + (isCorrect ? 1 : 0),
        currentStreak: isCorrect ? performance.currentStreak + 1 : 0,
        adaptiveLevel: performance.adaptiveLevel
      };
      
      newPerformance.adaptiveLevel = updateAdaptiveLevel(newPerformance);
      setPerformance(newPerformance);
      
      // Check if session should end (after 10 questions for demo)
      if (newPerformance.totalQuestions >= 10) {
        setSessionComplete(true);
        setCurrentQuestion(null);
      } else {
        // Load next question after a brief delay
        setTimeout(() => {
          const nextQuestion = selectNextQuestion(newPerformance);
          setCurrentQuestion(nextQuestion);
          setIsLoading(false);
        }, 1500);
      }
    }, 1000);
  };

  const startNewSession = () => {
    setPerformance({
      totalQuestions: 0,
      correctAnswers: 0,
      currentStreak: 0,
      adaptiveLevel: 'easy'
    });
    setSessionComplete(false);
    const firstQuestion = selectNextQuestion(performance);
    setCurrentQuestion(firstQuestion);
  };

  useEffect(() => {
    if (!sessionComplete && !currentQuestion) {
      startNewSession();
    }
  }, []);

  const accuracy = performance.totalQuestions > 0 ? 
    Math.round((performance.correctAnswers / performance.totalQuestions) * 100) : 0;

  if (sessionComplete) {
    return (
      <div className="space-y-6">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-500" />
              Session Complete!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl">{performance.totalQuestions}</div>
                <div className="text-sm text-gray-600">Questions</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-2xl">{performance.correctAnswers}</div>
                <div className="text-sm text-gray-600">Correct</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl">{accuracy}%</div>
                <div className="text-sm text-gray-600">Accuracy</div>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl">{performance.currentStreak}</div>
                <div className="text-sm text-gray-600">Final Streak</div>
              </div>
            </div>
            <Button onClick={startNewSession} className="mt-4">
              Start New Session
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Performance Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            AI Learning Assistant
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-500" />
              <span className="text-sm">Questions: {performance.totalQuestions}</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-green-500" />
              <span className="text-sm">Correct: {performance.correctAnswers}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-500" />
              <span className="text-sm">Accuracy: {accuracy}%</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={
                performance.adaptiveLevel === 'easy' ? 'secondary' :
                performance.adaptiveLevel === 'medium' ? 'default' : 'destructive'
              }>
                Level: {performance.adaptiveLevel}
              </Badge>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Current Streak</span>
              <span>{performance.currentStreak}</span>
            </div>
            <Progress value={Math.min(performance.currentStreak * 10, 100)} />
          </div>
        </CardContent>
      </Card>

      {/* Current Question */}
      {isLoading ? (
        <Card className="w-full max-w-2xl mx-auto">
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p>AI is preparing your next question...</p>
            </div>
          </CardContent>
        </Card>
      ) : currentQuestion ? (
        <QuestionCard
          question={currentQuestion}
          onAnswer={handleAnswer}
          language={language}
        />
      ) : null}
    </div>
  );
}