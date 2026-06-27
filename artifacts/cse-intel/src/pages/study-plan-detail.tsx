import { useGetStudyPlan } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Target, CheckCircle2 } from "lucide-react";

export default function StudyPlanDetail() {
  const params = useParams();
  const duration = parseInt(params.duration || "30", 10);
  
  const { data: plan, isLoading } = useGetStudyPlan(duration, {
    query: { enabled: !!duration }
  });

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-32 w-full" />
        {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-48 w-full" />)}
      </div>
    );
  }

  if (!plan) return <div>Plan not found</div>;

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <Button variant="ghost" size="sm" asChild className="rounded-sm -ml-3">
        <Link href="/study-plans" className="flex items-center gap-2 uppercase text-xs font-bold tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Plans
        </Link>
      </Button>

      <header className="space-y-4">
        <div className="inline-flex items-center justify-center px-3 py-1 rounded-sm bg-primary/10 text-primary uppercase text-xs font-bold tracking-wider mb-2">
          {plan.duration}-Day Program
        </div>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase">{plan.title}</h1>
        <p className="text-lg text-muted-foreground">{plan.description}</p>
        
        <Card className="rounded-sm shadow-sm bg-muted/30 border-primary/20">
          <CardContent className="p-4 flex gap-4 items-start">
            <Target className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="uppercase text-xs font-bold tracking-wider mb-1">Passing Strategy</div>
              <div className="text-sm font-medium">{plan.passingStrategy}</div>
            </div>
          </CardContent>
        </Card>
      </header>

      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-border">
        {plan.schedule.map((day) => (
          <div key={day.day} className="relative flex items-start md:justify-between w-full">
            {/* Timeline dot */}
            <div className="absolute left-0 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-background border-4 border-primary text-primary font-black text-sm z-10 shadow-sm">
              {day.day}
            </div>
            
            <div className={`w-full md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 ${day.day % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
              <Card className="rounded-sm shadow-sm border-t-4 border-t-primary/50 hover:border-t-primary transition-colors">
                <CardHeader className="pb-2 pt-4 px-4">
                  <div className="flex justify-between items-center mb-1">
                    <div className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Day {day.day}</div>
                    <div className="flex items-center gap-1 text-xs font-bold bg-muted px-2 py-0.5 rounded-sm">
                      <Clock className="w-3 h-3" /> {day.estimatedHours}h
                    </div>
                  </div>
                  <CardTitle className="text-base uppercase tracking-tight">{day.focus}</CardTitle>
                </CardHeader>
                <CardContent className="px-4 pb-4 space-y-4">
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1.5">Topics</div>
                    <div className="flex flex-wrap gap-1.5">
                      {day.topics.map(t => (
                        <span key={t} className="text-xs px-2 py-1 bg-secondary/20 text-secondary-foreground font-medium rounded-sm border border-secondary/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1.5">Activities</div>
                    <ul className="space-y-1">
                      {day.activities.map((act, i) => (
                        <li key={i} className="text-xs font-medium flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary/70 shrink-0 mt-0.5" />
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}