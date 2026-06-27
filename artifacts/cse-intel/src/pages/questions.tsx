import { useState } from "react";
import { useListQuestions, getListQuestionsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Questions() {
  const [subject, setSubject] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<string>("all");
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading } = useListQuestions({
    subject: subject === "all" ? undefined : subject,
    search: search || undefined,
    difficulty: difficulty === "all" ? undefined : difficulty,
    limit,
    offset: (page - 1) * limit
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight uppercase">Question Bank</h1>
        <p className="text-muted-foreground mt-1">Browse, filter, and analyze the historical question database.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search questions..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select 
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm md:w-[200px]"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="all">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <Tabs defaultValue="all" value={subject} onValueChange={setSubject}>
        <TabsList className="w-full justify-start overflow-x-auto h-auto p-1 bg-muted">
          <TabsTrigger value="all" className="uppercase text-xs font-bold tracking-wider">All</TabsTrigger>
          <TabsTrigger value="english" className="uppercase text-xs font-bold tracking-wider">English</TabsTrigger>
          <TabsTrigger value="math" className="uppercase text-xs font-bold tracking-wider">Math</TabsTrigger>
          <TabsTrigger value="logic" className="uppercase text-xs font-bold tracking-wider">Logic</TabsTrigger>
          <TabsTrigger value="general_info" className="uppercase text-xs font-bold tracking-wider">Gen Info</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        {isLoading ? (
          [...Array(5)].map((_, i) => <Skeleton key={i} className="h-32 w-full" />)
        ) : (
          data?.questions.map((q) => (
            <QuestionCard key={q.id} question={q} />
          ))
        )}
        
        {data?.questions && data.questions.length === 0 && (
          <div className="text-center py-12 text-muted-foreground font-medium uppercase tracking-wider text-sm">
            No questions found.
          </div>
        )}
      </div>

      <div className="flex justify-between items-center pt-4">
        <Button 
          variant="outline" 
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Previous
        </Button>
        <div className="text-sm font-bold">
          Page {page}
        </div>
        <Button 
          variant="outline" 
          onClick={() => setPage(p => p + 1)}
          disabled={!data || data.questions.length < limit}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

function QuestionCard({ question }: { question: any }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="rounded-sm shadow-sm border-l-4 border-l-primary">
      <CardContent className="p-4 sm:p-6 space-y-4">
        <div className="flex justify-between items-start gap-4">
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary" className="uppercase text-[10px] tracking-wider font-bold rounded-sm">
              {question.subject.replace("_", " ")}
            </Badge>
            <Badge variant="outline" className="uppercase text-[10px] tracking-wider font-bold rounded-sm">
              {question.topic}
            </Badge>
            <Badge variant="destructive" className="uppercase text-[10px] tracking-wider font-bold rounded-sm bg-primary text-primary-foreground border-transparent">
              {question.difficulty}
            </Badge>
            {question.confidenceLevel === "high" && (
              <Badge variant="destructive" className="uppercase text-[10px] tracking-wider font-bold rounded-sm bg-destructive text-destructive-foreground">
                High Confidence
              </Badge>
            )}
          </div>
          <Link href={`/question/${question.id}`}>
            <Button variant="ghost" size="sm" className="h-8 uppercase text-xs font-bold tracking-wider rounded-sm">
              Details
            </Button>
          </Link>
        </div>
        
        <div className="text-base sm:text-lg font-medium leading-snug">
          {question.text}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {question.choices.map((choice: string, i: number) => {
            const letter = String.fromCharCode(65 + i);
            const isAnswer = choice === question.answer;
            return (
              <div 
                key={i} 
                className={`p-3 border rounded-sm text-sm ${expanded && isAnswer ? "bg-green-100 border-green-300 dark:bg-green-900/30 dark:border-green-800 font-bold" : "bg-card border-border"}`}
              >
                <span className="font-bold mr-2 text-muted-foreground">{letter}.</span>
                {choice}
              </div>
            );
          })}
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setExpanded(!expanded)} 
          className="w-full flex justify-between items-center rounded-sm uppercase text-xs font-bold tracking-wider"
        >
          {expanded ? "Hide Explanation" : "Show Answer & Explanation"}
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>

        {expanded && (
          <div className="p-4 bg-muted/50 rounded-sm text-sm space-y-2 border border-border">
            <div><span className="font-bold uppercase tracking-wider text-xs">Answer:</span> {question.answer}</div>
            <div><span className="font-bold uppercase tracking-wider text-xs">Explanation:</span> {question.explanation}</div>
            {question.fastSolution && (
              <div className="pt-2"><span className="font-bold text-primary uppercase tracking-wider text-xs">Fast Solution:</span> {question.fastSolution}</div>
            )}
            {question.commonTraps && (
              <div className="pt-2"><span className="font-bold text-destructive uppercase tracking-wider text-xs">Common Trap:</span> {question.commonTraps}</div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}