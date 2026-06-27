import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useGenerateAdaptiveExam } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { setExam } from "@/lib/exam-store";
import { Target, BrainCircuit, ArrowRight, Zap, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PracticeExamAdaptive() {
  const [, setLocation] = useLocation();
  const generateExam = useGenerateAdaptiveExam();
  const [weakTopics, setWeakTopics] = useState<any[]>([]);
  
  useEffect(() => {
    const stored = sessionStorage.getItem('cse_weak_topics');
    if (stored) {
      try {
        setWeakTopics(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse weak topics", e);
      }
    } else {
      setLocation("/weakness");
    }
  }, [setLocation]);

  const handleStart = () => {
    const topicNames = weakTopics.map(t => t.topic);
    generateExam.mutate({
      data: {
        weakTopics: topicNames,
        numQuestions: 50,
        timeLimit: 60
      }
    }, {
      onSuccess: (exam) => {
        setExam(exam);
        setLocation("/practice-exam/active");
      }
    });
  };

  if (weakTopics.length === 0) return null;

  return (
    <div className="space-y-8 max-w-3xl mx-auto pb-12 flex flex-col items-center justify-center min-h-[80vh]">
      <header className="text-center">
        <div className="w-20 h-20 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-6">
          <Target className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-black tracking-tight uppercase">Adaptive Drill</h1>
        <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
          A targeted examination session focused entirely on resolving your identified weakness areas.
        </p>
      </header>

      <Card className="w-full rounded-sm shadow-sm border-t-4 border-t-destructive">
        <CardHeader className="bg-muted/30 border-b border-border text-center">
          <CardTitle className="uppercase tracking-widest text-sm font-bold flex justify-center items-center gap-2">
            <BrainCircuit className="w-4 h-4" /> Active Targets
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="text-center text-sm font-medium text-muted-foreground mb-4">
            This module will generate 50 questions strictly from the following topics:
          </div>
          
          <div className="grid gap-3">
            {weakTopics.map((topic, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-card border border-border rounded-sm">
                <div>
                  <div className="font-bold">{topic.topic}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{topic.subject.replace("_", " ")}</div>
                </div>
                <Badge variant={topic.percentage < 50 ? "destructive" : "outline"} className={topic.percentage >= 50 ? "text-orange-600 border-orange-500/30 bg-orange-500/10" : ""}>
                  {topic.percentage.toFixed(0)}% Mastery
                </Badge>
              </div>
            ))}
          </div>
          
          <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-sm border border-border mt-6">
            <ShieldAlert className="w-8 h-8 text-primary shrink-0" />
            <div className="text-sm">
              <span className="font-bold uppercase tracking-wider block mb-1">Drill Parameters</span>
              50 questions • 60 minutes time limit • High difficulty bias
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-8 pt-0">
          <Button 
            className="w-full h-16 text-lg font-black uppercase tracking-widest rounded-sm" 
            variant="destructive"
            onClick={handleStart}
            disabled={generateExam.isPending}
          >
            {generateExam.isPending ? "Generating Drill..." : (
              <span className="flex items-center gap-2">
                Initialize Drill Sequence <Zap className="w-5 h-5" />
              </span>
            )}
          </Button>
        </CardFooter>
      </Card>
      
      <Button variant="ghost" className="uppercase tracking-widest text-xs font-bold" onClick={() => setLocation("/weakness")}>
        Cancel and Return
      </Button>
    </div>
  );
}