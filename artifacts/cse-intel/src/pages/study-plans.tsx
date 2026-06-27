import { useListStudyPlans } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarDays, ArrowRight, CheckSquare } from "lucide-react";

export default function StudyPlans() {
  const { data: plans, isLoading } = useListStudyPlans();

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <header className="text-center max-w-2xl mx-auto">
        <CalendarDays className="w-12 h-12 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-black tracking-tight uppercase">Tactical Study Plans</h1>
        <p className="text-muted-foreground mt-4 text-lg">
          Structured, data-driven daily schedules designed to maximize your passing probability based on your available timeline.
        </p>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-64 w-full" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans?.map((plan) => (
            <Card key={plan.duration} className="rounded-sm shadow-sm border-t-4 border-t-primary flex flex-col">
              <CardHeader>
                <div className="text-5xl font-black tabular-nums text-primary mb-2">
                  {plan.duration}<span className="text-2xl text-muted-foreground ml-1">Days</span>
                </div>
                <CardTitle className="text-xl uppercase tracking-tight">{plan.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <p className="text-sm text-muted-foreground">{plan.description}</p>
                <div className="space-y-2">
                  <div className="text-xs uppercase font-bold tracking-wider text-muted-foreground">High-Yield Focus:</div>
                  <ul className="space-y-1">
                    {plan.highYieldTopics.slice(0, 3).map((topic, i) => (
                      <li key={i} className="text-sm font-medium flex items-start gap-2">
                        <CheckSquare className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {topic}
                      </li>
                    ))}
                    {plan.highYieldTopics.length > 3 && (
                      <li className="text-sm text-muted-foreground ml-6">+{plan.highYieldTopics.length - 3} more</li>
                    )}
                  </ul>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full rounded-sm uppercase tracking-wider font-bold" size="lg">
                  <Link href={`/study-plans/${plan.duration}`}>
                    View Plan <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}