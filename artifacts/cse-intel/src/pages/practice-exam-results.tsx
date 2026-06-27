import { useLocation, Link } from "wouter";
import { getExamResult } from "@/lib/exam-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Target, ArrowRight, BookOpen, AlertTriangle, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export default function PracticeExamResults() {
  const [, setLocation] = useLocation();
  const result = getExamResult();

  if (!result) {
    setLocation("/practice-exam");
    return null;
  }

  const handleDrillWeakness = () => {
    if (result.weakTopics && result.weakTopics.length > 0) {
      sessionStorage.setItem('cse_weak_topics', JSON.stringify(result.weakTopics));
      setLocation("/practice-exam/adaptive");
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <header className="text-center border-b border-border pb-8">
        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6 ${result.passed ? "bg-green-100 text-green-700" : "bg-destructive/10 text-destructive"}`}>
          {result.passed ? <CheckCircle2 className="w-12 h-12" /> : <XCircle className="w-12 h-12" />}
        </div>
        <div className="uppercase text-xs font-bold tracking-widest text-muted-foreground mb-2">Examination Concluded</div>
        <h1 className="text-5xl font-black tracking-tight uppercase mb-4">
          {result.passed ? "Passing Grade Achieved" : "Did Not Pass"}
        </h1>
        <div className="flex justify-center items-center gap-6">
          <div className="text-center">
            <div className="text-4xl font-black">{result.percentage.toFixed(1)}%</div>
            <div className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">Final Score</div>
          </div>
          <div className="w-px h-12 bg-border"></div>
          <div className="text-center">
            <div className="text-4xl font-black">{result.correctAnswers}/{result.totalQuestions}</div>
            <div className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground">Correct</div>
          </div>
        </div>
      </header>

      {/* WEAKNESS DETECTION SECTION */}
      {result.weakTopics && result.weakTopics.length > 0 && (
        <Card className="border-2 border-destructive shadow-sm rounded-sm bg-destructive/5">
          <CardHeader className="pb-2 border-b border-destructive/20 bg-destructive/10">
            <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-4 h-4" /> Weak Areas Detected
            </CardTitle>
            <CardDescription className="text-destructive/80">Immediate intervention recommended for these topics.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.weakTopics.map((topic, i) => (
                <div key={i} className="bg-card p-4 rounded-sm border border-border flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <div className="font-bold text-sm">{topic.topic}</div>
                    <div className={`font-black ${topic.percentage < 50 ? 'text-destructive' : topic.percentage < 70 ? 'text-orange-500' : 'text-yellow-600'}`}>
                      {topic.percentage.toFixed(0)}%
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider bg-muted/50 rounded-sm">
                      {topic.subject.replace("_", " ")}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
                      {topic.correct}/{topic.total} Correct
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <Button 
              onClick={handleDrillWeakness}
              className="w-full mt-4 h-14 font-black uppercase tracking-widest rounded-sm" 
              variant="destructive"
            >
              <Zap className="w-4 h-4 mr-2" /> Drill Weak Areas
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card className="rounded-sm shadow-sm border-t-4 border-t-primary">
            <CardHeader className="pb-2">
              <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
                <Target className="w-4 h-4" /> Subject Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.subjectBreakdown.map((sb) => (
                <div key={sb.subject} className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold uppercase tracking-wider">
                    <span>{sb.subject.replace("_", " ")}</span>
                    <span className={sb.percentage >= 80 ? "text-green-600" : sb.percentage >= 60 ? "text-yellow-600" : "text-destructive"}>
                      {sb.percentage.toFixed(0)}%
                    </span>
                  </div>
                  <Progress value={sb.percentage} className="h-2 rounded-none bg-muted border border-border" />
                  <div className="text-xs text-muted-foreground text-right">{sb.correct}/{sb.total}</div>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Button asChild className="w-full rounded-sm h-14 font-black uppercase tracking-widest" size="lg">
            <Link href="/practice-exam">
              Take Another Exam <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-black tracking-tight uppercase flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" /> Post-Action Review
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-2">
            {result.review.map((item, index) => (
              <AccordionItem key={item.questionId} value={`item-${index}`} className="border bg-card rounded-sm shadow-sm px-4">
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-center gap-3 text-left">
                    <div className="shrink-0 mt-0.5">
                      {item.correct ? 
                        <CheckCircle2 className="w-5 h-5 text-green-600" /> : 
                        <XCircle className="w-5 h-5 text-destructive" />
                      }
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Question {index + 1}</div>
                      <div className="font-medium line-clamp-1">{item.explanation.substring(0, 80)}...</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 border-t border-border mt-2 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-muted/50 border border-border rounded-sm">
                      <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Your Answer</div>
                      <div className={`font-bold ${item.correct ? "text-green-700" : "text-destructive"}`}>
                        {item.selectedAnswer || "No Answer"}
                      </div>
                    </div>
                    <div className="p-3 bg-primary/5 border border-primary/20 rounded-sm">
                      <div className="text-[10px] uppercase font-bold tracking-widest text-primary mb-1">Correct Answer</div>
                      <div className="font-bold text-primary-foreground">
                        {item.correctAnswer}
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-muted border border-border rounded-sm">
                    <div className="text-xs uppercase font-bold tracking-widest text-muted-foreground mb-2">Explanation</div>
                    <p className="text-sm font-medium leading-relaxed">{item.explanation}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}