import { useState } from "react";
import { useGenerateExam } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { setExam } from "@/lib/exam-store";
import { ShieldAlert, Timer, FileQuestion, Target, Zap, Award } from "lucide-react";

export default function PracticeExam() {
  const [, setLocation] = useLocation();
  const generateExam = useGenerateExam();
  
  const [numQuestions, setNumQuestions] = useState(170);
  const [difficulty, setDifficulty] = useState("medium");
  const [timeLimit, setTimeLimit] = useState(190);
  const [mode, setMode] = useState<"quick" | "standard" | "official">("official");

  const handleModeChange = (m: "quick" | "standard" | "official") => {
    setMode(m);
    if (m === "quick") {
      setNumQuestions(50);
      setTimeLimit(60);
    } else if (m === "standard") {
      setNumQuestions(100);
      setTimeLimit(120);
    } else if (m === "official") {
      setNumQuestions(170);
      setTimeLimit(190);
    }
  };

  const handleStart = () => {
    generateExam.mutate({
      data: {
        numQuestions,
        difficulty,
        timeLimit
      }
    }, {
      onSuccess: (exam) => {
        setExam(exam);
        setLocation("/practice-exam/active");
      }
    });
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12 flex flex-col items-center justify-center min-h-[80vh]">
      <header className="text-center">
        <ShieldAlert className="w-16 h-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-black tracking-tight uppercase">Mock Examination</h1>
        <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
          Simulate the actual Civil Service Exam environment. Select your parameters and enter the testing module.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-4">
        <Card 
          className={`cursor-pointer transition-all ${mode === 'quick' ? 'border-primary border-2 shadow-md bg-primary/5' : 'hover:border-primary/50'}`}
          onClick={() => handleModeChange('quick')}
        >
          <CardContent className="p-6 text-center space-y-2">
            <Zap className={`w-8 h-8 mx-auto ${mode === 'quick' ? 'text-primary' : 'text-muted-foreground'}`} />
            <h3 className="font-bold uppercase tracking-wider">Quick Practice</h3>
            <p className="text-sm text-muted-foreground">50 items • 60 mins</p>
          </CardContent>
        </Card>
        
        <Card 
          className={`cursor-pointer transition-all ${mode === 'standard' ? 'border-primary border-2 shadow-md bg-primary/5' : 'hover:border-primary/50'}`}
          onClick={() => handleModeChange('standard')}
        >
          <CardContent className="p-6 text-center space-y-2">
            <Target className={`w-8 h-8 mx-auto ${mode === 'standard' ? 'text-primary' : 'text-muted-foreground'}`} />
            <h3 className="font-bold uppercase tracking-wider">Standard Practice</h3>
            <p className="text-sm text-muted-foreground">100 items • 120 mins</p>
          </CardContent>
        </Card>

        <Card 
          className={`cursor-pointer transition-all ${mode === 'official' ? 'border-primary border-2 shadow-md bg-primary/5 relative overflow-hidden' : 'hover:border-primary/50 border-primary/20'}`}
          onClick={() => handleModeChange('official')}
        >
          {mode === 'official' && (
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-bl-sm uppercase tracking-wider">
              Recommended
            </div>
          )}
          <CardContent className="p-6 text-center space-y-2">
            <Award className={`w-8 h-8 mx-auto ${mode === 'official' ? 'text-primary' : 'text-muted-foreground'}`} />
            <h3 className="font-bold uppercase tracking-wider text-primary">Full Official</h3>
            <p className="text-sm text-muted-foreground font-medium">170 items • 190 mins</p>
          </CardContent>
        </Card>
      </div>

      <Card className="w-full rounded-sm shadow-sm border-t-4 border-t-primary">
        <CardHeader className="bg-muted/30 border-b border-border text-center">
          <CardTitle className="uppercase tracking-widest text-sm font-bold">Exam Configuration</CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          
          <div className="space-y-3">
            <label className="uppercase text-xs font-bold tracking-wider text-muted-foreground flex items-center gap-2">
              <FileQuestion className="w-4 h-4" /> Number of Questions
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[50, 100, 150, 170, 200].map(num => (
                <Button
                  key={num}
                  variant={numQuestions === num ? "default" : "outline"}
                  onClick={() => setNumQuestions(num)}
                  className={`rounded-sm font-bold text-lg h-14 ${numQuestions === num ? "" : "bg-card"}`}
                >
                  {num}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="uppercase text-xs font-bold tracking-wider text-muted-foreground flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> Target Difficulty
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "easy", label: "Easy (Review)" },
                { id: "medium", label: "Medium (Standard)" },
                { id: "hard", label: "Hard (Challenge)" }
              ].map(diff => (
                <Button
                  key={diff.id}
                  variant={difficulty === diff.id ? "default" : "outline"}
                  onClick={() => setDifficulty(diff.id)}
                  className={`rounded-sm font-bold uppercase tracking-wider text-xs h-14 ${difficulty === diff.id ? "" : "bg-card"}`}
                >
                  {diff.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="uppercase text-xs font-bold tracking-wider text-muted-foreground flex items-center gap-2">
              <Timer className="w-4 h-4" /> Time Limit (Minutes)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[30, 60, 120, 180, 190].map(time => (
                <Button
                  key={time}
                  variant={timeLimit === time ? "default" : "outline"}
                  onClick={() => setTimeLimit(time)}
                  className={`rounded-sm font-bold text-lg h-14 ${timeLimit === time ? "" : "bg-card"}`}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>

        </CardContent>
        <CardFooter className="p-8 pt-0">
          <Button 
            className="w-full h-16 text-lg font-black uppercase tracking-widest rounded-sm" 
            onClick={handleStart}
            disabled={generateExam.isPending}
          >
            {generateExam.isPending ? "Generating Secure Exam..." : "Initialize Examination"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}