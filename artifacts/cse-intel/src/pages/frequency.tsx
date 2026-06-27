import { useGetFrequencyAnalysis } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Activity, Target } from "lucide-react";

export default function Frequency() {
  const { data, isLoading } = useGetFrequencyAnalysis();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-1/3" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-64 w-full" />)}
        </div>
      </div>
    );
  }

  if (!data) return <div>No data</div>;

  const categories = [
    { title: "Question Types", data: data.questionTypes, color: "bg-primary" },
    { title: "Math Formulas", data: data.mathFormulas, color: "bg-secondary" },
    { title: "Grammar Concepts", data: data.grammarConcepts, color: "bg-primary" },
    { title: "Logic Structures", data: data.logicStructures, color: "bg-secondary" },
    { title: "Government Topics", data: data.governmentTopics, color: "bg-destructive" },
    { title: "Constitution Topics", data: data.constitutionTopics, color: "bg-destructive" },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight uppercase flex items-center gap-3">
          <Activity className="w-8 h-8 text-primary" /> Frequency Analysis
        </h1>
        <p className="text-muted-foreground mt-2">
          Historical appearance rates and predicted exam relevance for core concepts.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((category) => (
          <Card key={category.title} className="rounded-sm shadow-sm overflow-hidden border-t-4 border-t-primary">
            <CardHeader className="bg-muted/30 pb-4 border-b border-border">
              <CardTitle className="uppercase tracking-wider text-sm font-bold flex items-center gap-2">
                <Target className="w-4 h-4" /> {category.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y border-border">
                {category.data.map((item, i) => (
                  <div key={i} className="p-4 hover:bg-muted/30 transition-colors flex items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="font-bold text-sm truncate">{item.name}</div>
                        {item.confidenceLevel === "high" && (
                          <Badge variant="destructive" className="uppercase text-[9px] px-1 py-0 h-4 tracking-widest rounded-sm">High Conf</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={item.importanceScore} className="h-1.5 flex-1 rounded-none" />
                        <span className="text-xs font-bold text-muted-foreground w-8 text-right">{item.importanceScore}%</span>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-xl font-black tabular-nums leading-none">{item.frequency}</div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Freq</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}