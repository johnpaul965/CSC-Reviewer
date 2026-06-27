import { useGetWeaknessProfile } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { BrainCircuit, Target, AlertTriangle, TrendingUp, ArrowRight, Activity } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function WeaknessProfile() {
  const { data: profile, isLoading } = useGetWeaknessProfile();
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto pb-12">
        <Skeleton className="h-32 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  const handleStartDrill = () => {
    if (profile?.weakTopics) {
      sessionStorage.setItem('cse_weak_topics', JSON.stringify(profile.weakTopics));
      setLocation("/practice-exam/adaptive");
    }
  };

  if (!profile || profile.totalExams === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-6">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
          <BrainCircuit className="w-12 h-12 text-primary" />
        </div>
        <div className="max-w-md">
          <h1 className="text-2xl font-black tracking-tight uppercase mb-2">No Intelligence Gathered</h1>
          <p className="text-muted-foreground mb-8">
            Your weakness profile is generated after completing practice exams. We need data to analyze your performance patterns.
          </p>
          <Button asChild size="lg" className="rounded-sm font-black uppercase tracking-widest">
            <Link href="/practice-exam">Take an Exam <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-primary" />
            Weakness Profile
          </h1>
          <p className="text-muted-foreground mt-2">
            Targeted analysis based on {profile.totalExams} examination{profile.totalExams > 1 ? 's' : ''}.
          </p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-black">{profile.overallAverage.toFixed(1)}%</div>
          <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Historical Average</div>
        </div>
      </header>

      {profile.recommendationText && (
        <Card className="bg-primary/5 border-primary/20 shadow-sm">
          <CardContent className="p-6 flex gap-4 items-start">
            <Activity className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-1">Strategic Directive</h3>
              <p className="text-sm font-medium leading-relaxed">{profile.recommendationText}</p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-t-4 border-t-destructive shadow-sm rounded-sm">
          <CardHeader className="pb-4 border-b border-border">
            <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" /> Critical Weaknesses
            </CardTitle>
            <CardDescription>Topics requiring immediate intervention</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {profile.weakTopics.length > 0 ? (
              profile.weakTopics.map((topic, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-sm">{topic.topic}</div>
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wider mt-1 rounded-sm bg-muted/50">
                        {topic.subject.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${topic.percentage < 50 ? 'text-destructive' : 'text-orange-500'}`}>
                        {topic.percentage.toFixed(0)}%
                      </div>
                      <div className="text-[10px] text-muted-foreground">{topic.correct}/{topic.total} correct</div>
                    </div>
                  </div>
                  <Progress 
                    value={topic.percentage} 
                    className="h-2 rounded-none bg-muted" 
                    indicatorClassName={topic.percentage < 50 ? "bg-destructive" : "bg-orange-500"}
                  />
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground text-sm font-medium">
                No critical weaknesses detected. Excellent work.
              </div>
            )}
            
            {profile.weakTopics.length > 0 && (
              <Button 
                className="w-full mt-4 rounded-sm uppercase tracking-widest font-black" 
                variant="destructive"
                onClick={handleStartDrill}
              >
                Start Adaptive Drill
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-green-500 shadow-sm rounded-sm">
          <CardHeader className="pb-4 border-b border-border">
            <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" /> Proven Strengths
            </CardTitle>
            <CardDescription>Topics where you demonstrate mastery</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {profile.strongTopics && profile.strongTopics.length > 0 ? (
              profile.strongTopics.map((topic, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-sm">{topic.topic}</div>
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wider mt-1 rounded-sm bg-muted/50">
                        {topic.subject.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">
                        {topic.percentage.toFixed(0)}%
                      </div>
                      <div className="text-[10px] text-muted-foreground">{topic.correct}/{topic.total} correct</div>
                    </div>
                  </div>
                  <Progress 
                    value={topic.percentage} 
                    className="h-2 rounded-none bg-muted" 
                    indicatorClassName="bg-green-500"
                  />
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground text-sm font-medium">
                More data needed to confirm strengths. Keep practicing.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}