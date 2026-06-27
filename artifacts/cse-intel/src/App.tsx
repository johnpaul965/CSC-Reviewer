import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";

// Pages
import Dashboard from "@/pages/dashboard";
import Questions from "@/pages/questions";
import QuestionDetail from "@/pages/question-detail";
import Frequency from "@/pages/frequency";
import Reviewer from "@/pages/reviewer";
import StudyPlans from "@/pages/study-plans";
import StudyPlanDetail from "@/pages/study-plan-detail";
import PracticeExam from "@/pages/practice-exam";
import PracticeExamActive from "@/pages/practice-exam-active";
import PracticeExamResults from "@/pages/practice-exam-results";
import PracticeExamAdaptive from "@/pages/practice-exam-adaptive";
import WeaknessProfile from "@/pages/weakness";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/questions" component={Questions} />
        <Route path="/question/:id" component={QuestionDetail} />
        <Route path="/frequency" component={Frequency} />
        <Route path="/reviewer/:subject" component={Reviewer} />
        <Route path="/study-plans" component={StudyPlans} />
        <Route path="/study-plans/:duration" component={StudyPlanDetail} />
        <Route path="/practice-exam" component={PracticeExam} />
        <Route path="/practice-exam/active" component={PracticeExamActive} />
        <Route path="/practice-exam/results" component={PracticeExamResults} />
        <Route path="/practice-exam/adaptive" component={PracticeExamAdaptive} />
        <Route path="/weakness" component={WeaknessProfile} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
