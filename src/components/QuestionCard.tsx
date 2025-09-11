import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle, XCircle, Volume2 } from "lucide-react";
import { useState } from "react";

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  subject: string;
  explanation: string;
}

interface QuestionCardProps {
  question: Question;
  onAnswer: (questionId: string, selectedAnswer: number, isCorrect: boolean) => void;
  language: string;
}

export function QuestionCard({ question, onAnswer, language }: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    setHasAnswered(true);
    
    const isCorrect = answerIndex === question.correctAnswer;
    onAnswer(question.id, answerIndex, isCorrect);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : language === 'bn' ? 'bn-BD' : 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            {question.text}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => speakText(question.text)}
              className="p-1 h-8 w-8"
            >
              <Volume2 className="w-4 h-4" />
            </Button>
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary">{question.subject}</Badge>
            <Badge className={getDifficultyColor(question.difficulty)}>
              {question.difficulty}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={
                showResult
                  ? index === question.correctAnswer
                    ? "default"
                    : index === selectedAnswer
                    ? "destructive"
                    : "outline"
                  : "outline"
              }
              className={`justify-start p-4 h-auto text-left ${
                showResult
                  ? index === question.correctAnswer
                    ? "bg-green-500 hover:bg-green-600"
                    : index === selectedAnswer && index !== question.correctAnswer
                    ? "bg-red-500 hover:bg-red-600"
                    : ""
                  : ""
              }`}
              onClick={() => handleAnswer(index)}
              disabled={hasAnswered}
            >
              <div className="flex items-center gap-3 w-full">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {showResult && index === question.correctAnswer && (
                  <CheckCircle className="w-5 h-5" />
                )}
                {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                  <XCircle className="w-5 h-5" />
                )}
              </div>
            </Button>
          ))}
        </div>

        {showResult && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Volume2 
                className="w-4 h-4 cursor-pointer" 
                onClick={() => speakText(question.explanation)}
              />
              <span className="font-medium">Explanation:</span>
            </div>
            <p className="text-sm text-gray-700">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}