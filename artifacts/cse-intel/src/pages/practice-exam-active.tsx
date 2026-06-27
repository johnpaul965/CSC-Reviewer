import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useSubmitExam } from "@workspace/api-client-react";
import { getExam, setExamResult } from "@/lib/exam-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Timer, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function PracticeExamActive() {
  const [, setLocation] = useLocation();
  const exam = getExam();
  const submitExam = useSubmitExam();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState((exam?.timeLimit || 60) * 60);

  useEffect(() => {
    if (!exam) {
      setLocation("/practice-exam");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [exam]);

  if (!exam) return null;

  const currentQuestion = exam.questions[currentIndex];
  const progress = (Object.keys(answers).length / exam.questions.length) * 100;

  const handleAnswer = (choice: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: choice }));
    // Auto advance after short delay if not at end
    if (currentIndex < exam.questions.length - 1) {
      setTimeout(() => setCurrentIndex(c => c + 1), 300);
    }
  };

  const handleSubmit = () => {
    const formattedAnswers = Object.entries(answers).map(([qId, ans]) => ({
      questionId: parseInt(qId, 10),
      selectedAnswer: ans
    }));

    submitExam.mutate({
      data: {
        examId: exam.id,
        answers: formattedAnswers,
        timeTaken: (exam.timeLimit * 60) - timeLeft
      }
    }, {
      onSuccess: (result) => {
        setExamResult(result);
        setLocation("/practice-exam/results");
      }
    });
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <header className="flex justify-between items-end mb-4 shrink-0">
        <div>
          <div className="uppercase text-xs font-bold tracking-wider text-muted-foreground mb-1">Testing Module Active</div>
          <div className="text-2xl font-black uppercase">Question {currentIndex + 1} of {exam.questions.length}</div>
        </div>
        <div className={`flex items-center gap-2 text-2xl font-black tabular-nums tracking-tight ${timeLeft < 300 ? 'text-destructive' : 'text-primary'}`}>
          <Timer className="w-6 h-6" />
          {formatTime(timeLeft)}
        </div>
      </header>

      <Progress value={progress} className="h-2 rounded-none mb-6 shrink-0 bg-muted border border-border" />

      <Card className="flex-1 flex flex-col rounded-sm shadow-sm border-t-4 border-t-primary mb-6 overflow-hidden">
        <CardContent className="p-8 flex-1 overflow-y-auto">
          <div className="uppercase text-[10px] tracking-widest font-bold text-muted-foreground mb-4 border border-border inline-block px-2 py-1 rounded-sm bg-muted/50">
            {currentQuestion.subject.replace("_", " ")}
          </div>
          <div className="text-xl md:text-2xl font-bold leading-snug mb-8">
            {currentQuestion.text}
          </div>

          <div className="space-y-3">
            {currentQuestion.choices.map((choice: string, i: number) => {
              const letter = String.fromCharCode(65 + i);
              const isSelected = answers[currentQuestion.id] === choice;
              
              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(choice)}
                  className={`w-full text-left p-4 border rounded-sm flex items-center transition-all ${
                    isSelected 
                      ? "bg-primary border-primary text-primary-foreground shadow-md" 
                      : "bg-card border-border hover:border-primary hover:bg-primary/5"
                  }`}
                >
                  <div className={`w-8 h-8 rounded flex items-center justify-center font-bold mr-4 shrink-0 ${
                    isSelected ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    {letter}
                  </div>
                  <div className="font-medium text-lg leading-snug">
                    {choice}
                  </div>
                  {isSelected && <CheckCircle2 className="w-5 h-5 ml-auto text-primary-foreground shrink-0" />}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between items-center shrink-0">
        <Button 
          variant="outline" 
          size="lg"
          onClick={() => setCurrentIndex(c => Math.max(0, c - 1))}
          disabled={currentIndex === 0}
          className="rounded-sm uppercase font-bold tracking-wider"
        >
          <ChevronLeft className="w-5 h-5 mr-2" /> Previous
        </Button>

        {currentIndex === exam.questions.length - 1 ? (
          <Button 
            size="lg"
            variant="destructive"
            onClick={handleSubmit}
            disabled={submitExam.isPending}
            className="rounded-sm uppercase font-bold tracking-wider px-8"
          >
            {submitExam.isPending ? "Submitting..." : "Submit Examination"}
          </Button>
        ) : (
          <Button 
            size="lg"
            onClick={() => setCurrentIndex(c => Math.min(exam.questions.length - 1, c + 1))}
            className="rounded-sm uppercase font-bold tracking-wider bg-primary text-primary-foreground"
          >
            Next <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}