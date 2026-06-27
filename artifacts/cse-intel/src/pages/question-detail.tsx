import { useGetQuestion } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Brain, Target, AlertTriangle, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export default function QuestionDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  
  const { data: question, isLoading } = useGetQuestion(id, {
    query: { enabled: !!id }
  });

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!question) {
    return <div>Question not found.</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <Button variant="ghost" size="sm" asChild className="rounded-sm -ml-3">
        <Link href="/questions" className="flex items-center gap-2 uppercase text-xs font-bold tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Bank
        </Link>
      </Button>

      <div className="flex gap-2 flex-wrap">
        <Badge variant="secondary" className="uppercase text-xs tracking-wider font-bold rounded-sm">
          {question.subject.replace("_", " ")}
        </Badge>
        <Badge variant="outline" className="uppercase text-xs tracking-wider font-bold rounded-sm">
          {question.topic}
        </Badge>
        <Badge variant="destructive" className="uppercase text-xs tracking-wider font-bold rounded-sm bg-primary text-primary-foreground border-transparent">
          {question.difficulty}
        </Badge>
        {question.confidenceLevel === "high" && (
          <Badge variant="destructive" className="uppercase text-xs tracking-wider font-bold rounded-sm bg-destructive text-destructive-foreground">
            High Confidence
          </Badge>
        )}
      </div>

      <Card className="rounded-sm shadow-sm border-l-4 border-l-primary">
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="text-xl md:text-2xl font-bold leading-snug">
            {question.text}
          </div>

          <div className="grid grid-cols-1 gap-3">
            {question.choices.map((choice: string, i: number) => {
              const letter = String.fromCharCode(65 + i);
              const isAnswer = choice === question.answer;
              return (
                <div 
                  key={i} 
                  className={`p-4 border rounded-sm flex items-center ${isAnswer ? "bg-green-100 border-green-300 dark:bg-green-900/30 dark:border-green-800 shadow-sm" : "bg-card border-border"}`}
                >
                  <div className={`w-8 h-8 rounded flex items-center justify-center font-bold mr-4 ${isAnswer ? "bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200" : "bg-muted text-muted-foreground"}`}>
                    {letter}
                  </div>
                  <div className={`font-medium ${isAnswer ? "text-green-900 dark:text-green-100 font-bold" : ""}`}>
                    {choice}
                  </div>
                  {isAnswer && <div className="ml-auto text-xs uppercase font-bold text-green-700 dark:text-green-400 tracking-wider">Correct Answer</div>}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="rounded-sm shadow-sm border-t-4 border-t-primary">
            <CardHeader className="pb-2">
              <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
                <Brain className="w-4 h-4 text-primary" /> Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{question.explanation}</p>
            </CardContent>
          </Card>

          {question.fastSolution && (
            <Card className="rounded-sm shadow-sm border-t-4 border-t-secondary bg-secondary/5">
              <CardHeader className="pb-2">
                <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
                  <Zap className="w-4 h-4 text-secondary-foreground" /> Fast Solution Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed font-medium">{question.fastSolution}</p>
              </CardContent>
            </Card>
          )}

          {question.commonTraps && (
            <Card className="rounded-sm shadow-sm border-t-4 border-t-destructive bg-destructive/5">
              <CardHeader className="pb-2">
                <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" /> Common Traps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed font-medium text-destructive/80 dark:text-destructive-foreground/80">{question.commonTraps}</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="rounded-sm shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
                <Target className="w-4 h-4" /> Intelligence Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Exam Relevance</span>
                  <span className="text-sm font-black">{question.examRelevance}%</span>
                </div>
                <Progress value={question.examRelevance} className="h-2 rounded-sm" />
              </div>
              
              <div className="pt-4 border-t border-border">
                <span className="text-xs uppercase font-bold tracking-wider text-muted-foreground block mb-1">Source</span>
                <span className="text-sm font-medium">{question.source || "Historical Civil Service Exam Pattern"}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}