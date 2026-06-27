import { useGetReviewer } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, AlertTriangle, Zap, Target } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Reviewer() {
  const params = useParams();
  const subject = params.subject || "general";
  
  const { data: items, isLoading } = useGetReviewer(subject, {
    query: { enabled: !!subject }
  });

  const subjects = ["general", "grammar", "math", "logic", "analogies", "government", "constitution"];

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight uppercase flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-primary" /> High-Yield Reviewer
        </h1>
        <p className="text-muted-foreground mt-2">
          Ranked, high-probability concepts you must master to pass.
        </p>
      </header>

      <Tabs defaultValue={subject} onValueChange={(v) => window.location.href = `/reviewer/${v}`}>
        <TabsList className="w-full justify-start overflow-x-auto h-auto p-1 bg-muted">
          {subjects.map(s => (
            <TabsTrigger key={s} value={s} className="uppercase text-xs font-bold tracking-wider">
              {s}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="space-y-6 pt-4">
        {isLoading ? (
          [...Array(5)].map((_, i) => <Skeleton key={i} className="h-48 w-full" />)
        ) : (
          items?.map((item) => (
            <Card key={item.rank} className="rounded-sm shadow-sm overflow-hidden border-l-4 border-l-primary relative">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground font-black text-sm px-3 py-1 rounded-bl-sm uppercase tracking-wider">
                Rank #{item.rank}
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="pr-24">
                  <h2 className="text-xl font-bold tracking-tight">{item.title}</h2>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline" className="uppercase text-[10px] tracking-wider font-bold rounded-sm">
                      {item.difficulty}
                    </Badge>
                    <Badge variant="secondary" className="uppercase text-[10px] tracking-wider font-bold rounded-sm flex items-center gap-1">
                      <Target className="w-3 h-3" /> {item.likelihoodOfAppearance}% Likelihood
                    </Badge>
                  </div>
                </div>

                <div className="text-sm leading-relaxed whitespace-pre-wrap font-medium">
                  {item.content}
                </div>

                <div className="p-3 bg-muted/50 border border-border rounded-sm text-sm">
                  <span className="uppercase text-xs font-bold tracking-wider block mb-1">Why it matters:</span>
                  {item.whyItMatters}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {item.fastSolutionStrategy && (
                    <div className="p-3 bg-secondary/5 border border-secondary/20 rounded-sm">
                      <div className="uppercase text-[10px] font-bold tracking-wider text-secondary-foreground flex items-center gap-1 mb-1">
                        <Zap className="w-3 h-3" /> Fast Strategy
                      </div>
                      <div className="text-sm font-medium">{item.fastSolutionStrategy}</div>
                    </div>
                  )}
                  {item.commonTraps && (
                    <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-sm">
                      <div className="uppercase text-[10px] font-bold tracking-wider text-destructive flex items-center gap-1 mb-1">
                        <AlertTriangle className="w-3 h-3" /> Common Trap
                      </div>
                      <div className="text-sm font-medium text-destructive/90 dark:text-destructive-foreground">{item.commonTraps}</div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}