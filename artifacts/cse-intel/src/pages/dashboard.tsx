import {
  useGetDashboardStats,
  useGetSubjectBreakdown,
  useGetHighYieldTopics,
  useGetExamHistory,
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ArrowRight, Target, Brain, AlertTriangle, CheckCircle2, Info, Clock, History } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: breakdown, isLoading: breakdownLoading } = useGetSubjectBreakdown();
  const { data: highYield, isLoading: highYieldLoading } = useGetHighYieldTopics();
  const { data: history, isLoading: historyLoading } = useGetExamHistory();

  if (statsLoading || breakdownLoading || highYieldLoading || historyLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  const secondsPerItem = stats?.officialTimeMinutes && stats?.officialExamItems 
    ? Math.round((stats.officialTimeMinutes * 60) / stats.officialExamItems)
    : 67;

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight text-foreground uppercase">
          Intelligence Overview
        </h1>
        <p className="text-muted-foreground mt-2">
          Strategic data and exam predictions based on historical patterns.
        </p>
      </header>

      {stats?.officialExamItems && (
        <Card className="bg-primary/10 border-primary border-l-4">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3 text-primary">
              <Info className="h-6 w-6" />
              <div>
                <h3 className="font-black uppercase tracking-wide">Official Exam Format</h3>
                <p className="text-sm font-medium opacity-90">
                  {stats.officialExamItems} items | {stats.officialTimeMinutes} minutes | ~{secondsPerItem} seconds per item
                </p>
              </div>
            </div>
            <Link href="/practice-exam" className="text-sm font-bold bg-primary text-primary-foreground px-4 py-2 rounded-sm uppercase tracking-wider hover:bg-primary/90 transition-colors">
              Simulate Now
            </Link>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary shadow-sm rounded-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Library className="w-4 h-4" /> Indexed Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{stats?.totalQuestions?.toLocaleString() || 0}</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-secondary shadow-sm rounded-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Target className="w-4 h-4" /> High-Confidence Topics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{stats?.highConfidenceTopics || 0}</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-destructive shadow-sm rounded-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Avg Exam Relevance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{stats?.avgExamRelevance?.toFixed(1) || 0}%</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-600 shadow-sm rounded-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Est. Passing Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{stats?.passingRate?.toFixed(1) || 0}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight uppercase flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" /> Subject Intelligence
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {breakdown?.map((subject) => (
              <Card key={subject.subject} className="rounded-sm shadow-sm">
                <CardContent className="p-4 flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <span className="font-bold uppercase tracking-wider text-sm">
                      {subject.subject.replace("_", " ")}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      {subject.questionCount} Qs
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Progress value={subject.avgImportance} className="h-2 bg-muted flex-1" />
                    <span className="text-xs font-bold w-12 text-right">
                      {subject.avgImportance.toFixed(0)}%
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight uppercase flex items-center gap-2">
            <Target className="w-5 h-5 text-destructive" /> Top High-Yield Topics
          </h2>
          <Card className="rounded-sm shadow-sm overflow-hidden">
            <div className="divide-y border-border">
              {highYield?.map((topic, i) => (
                <div key={topic.id} className="p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate">{topic.name}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">
                      {topic.subject.replace("_", " ")}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-destructive">{topic.importanceScore}%</div>
                    <div className="text-[10px] text-muted-foreground uppercase">Impact</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="space-y-4 mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight uppercase flex items-center gap-2">
            <History className="w-5 h-5 text-primary" /> Examination History
          </h2>
          <Link href="/weakness" className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
            View Weakness Profile <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <Card className="rounded-sm shadow-sm overflow-hidden">
          {history && history.length > 0 ? (
            <div className="divide-y border-border">
              {history.slice(0, 10).map((exam) => (
                <div key={exam.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-12 rounded-full ${exam.passed ? 'bg-green-500' : 'bg-destructive'}`} />
                    <div>
                      <div className="font-bold">{format(new Date(exam.takenAt), "MMM d, yyyy - h:mm a")}</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider">
                        {exam.totalQuestions} Questions • {exam.timeLimit} Min
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-black text-lg">{exam.percentage.toFixed(1)}%</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Score</div>
                    </div>
                    <Badge variant={exam.passed ? "default" : "destructive"} className={exam.passed ? "bg-green-500 hover:bg-green-600" : ""}>
                      {exam.passed ? "PASSED" : "FAILED"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground">
              <p>No exams taken yet. Start a practice exam to build your profile.</p>
              <Link href="/practice-exam">
                <Button className="mt-4" variant="outline">Take First Exam</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

// Minimal icons wrapper if not imported from lucide-react above
import { Library } from "lucide-react";
import { Button } from "@/components/ui/button";
