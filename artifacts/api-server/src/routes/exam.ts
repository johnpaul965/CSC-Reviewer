import { Router } from "express";
import { db, questionsTable, examResultsTable } from "@workspace/db";
import { eq, sql, and, inArray } from "drizzle-orm";
import { GenerateExamBody, SubmitExamBody, GenerateAdaptiveExamBody as AdaptiveExamBody } from "@workspace/api-zod";
import { randomUUID } from "crypto";

const router = Router();

// In-memory active exams store
const activeExams = new Map<string, { questions: typeof questionsTable.$inferSelect[] }>();

router.post("/exam/generate", async (req, res) => {
  const parsed = GenerateExamBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const { numQuestions = 100, subjects, difficulty, timeLimit = 190 } = parsed.data;

  const conditions = [];
  if (difficulty) conditions.push(eq(questionsTable.difficulty, difficulty as "easy" | "medium" | "hard"));

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  let questions = await db.select().from(questionsTable).where(where).orderBy(sql`RANDOM()`).limit(numQuestions);

  if (questions.length === 0) {
    questions = await db.select().from(questionsTable).orderBy(sql`RANDOM()`).limit(numQuestions);
  }

  // Filter by subjects after fetching if needed (SQLite-compatible way)
  if (subjects && subjects.length > 0) {
    const filtered = questions.filter(q => subjects.includes(q.subject));
    if (filtered.length >= Math.min(20, numQuestions)) {
      questions = filtered.slice(0, numQuestions);
    }
  }

  const examId = randomUUID();
  activeExams.set(examId, { questions });

  return res.json({ id: examId, questions, timeLimit, createdAt: new Date().toISOString() });
});

router.post("/exam/adaptive", async (req, res) => {
  const parsed = AdaptiveExamBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const { weakTopics, numQuestions = 50, timeLimit = 60 } = parsed.data;

  let questions: typeof questionsTable.$inferSelect[] = [];

  if (weakTopics && weakTopics.length > 0) {
    // Get questions from weak topics
    const allQ = await db.select().from(questionsTable).orderBy(sql`RANDOM()`);
    const topicFiltered = allQ.filter(q => weakTopics.some(t => q.topic.toLowerCase().includes(t.toLowerCase())));
    questions = topicFiltered.slice(0, numQuestions);

    // If not enough, pad with random questions from same subjects
    if (questions.length < numQuestions) {
      const existing = new Set(questions.map(q => q.id));
      const pad = allQ.filter(q => !existing.has(q.id)).slice(0, numQuestions - questions.length);
      questions = [...questions, ...pad];
    }
  } else {
    questions = await db.select().from(questionsTable).orderBy(sql`RANDOM()`).limit(numQuestions);
  }

  const examId = randomUUID();
  activeExams.set(examId, { questions });

  return res.json({ id: examId, questions, timeLimit, createdAt: new Date().toISOString() });
});

router.post("/exam/submit", async (req, res) => {
  const parsed = SubmitExamBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const { examId, answers, timeTaken } = parsed.data;

  const exam = activeExams.get(examId);
  if (!exam) return res.status(404).json({ error: "Exam not found or already submitted" });

  const answerMap = new Map(answers.map(a => [a.questionId, a.selectedAnswer]));

  const review = exam.questions.map(q => {
    const selected = answerMap.get(q.id) ?? "";
    return {
      questionId: q.id,
      correct: selected === q.answer,
      selectedAnswer: selected,
      correctAnswer: q.answer,
      explanation: q.explanation,
    };
  });

  const correctAnswers = review.filter(r => r.correct).length;
  const totalQuestions = exam.questions.length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  const passed = percentage >= 80;

  // Subject breakdown
  const subjectGroups = new Map<string, { correct: number; total: number }>();
  exam.questions.forEach(q => {
    if (!subjectGroups.has(q.subject)) subjectGroups.set(q.subject, { correct: 0, total: 0 });
    const g = subjectGroups.get(q.subject)!;
    g.total++;
    if (review.find(r => r.questionId === q.id)?.correct) g.correct++;
  });

  const subjectBreakdown = Array.from(subjectGroups.entries()).map(([subject, s]) => ({
    subject,
    correct: s.correct,
    total: s.total,
    percentage: Math.round((s.correct / s.total) * 100),
  }));

  // Topic-level weakness analysis
  const topicGroups = new Map<string, { subject: string; correct: number; total: number }>();
  exam.questions.forEach(q => {
    if (!topicGroups.has(q.topic)) topicGroups.set(q.topic, { subject: q.subject, correct: 0, total: 0 });
    const g = topicGroups.get(q.topic)!;
    g.total++;
    if (review.find(r => r.questionId === q.id)?.correct) g.correct++;
  });

  const weakTopics = Array.from(topicGroups.entries())
    .map(([topic, s]) => ({
      topic,
      subject: s.subject,
      correct: s.correct,
      total: s.total,
      percentage: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
    }))
    .filter(t => t.total >= 1)
    .sort((a, b) => a.percentage - b.percentage);

  // Persist result to DB
  await db.insert(examResultsTable).values({
    examId,
    totalQuestions,
    correctAnswers,
    percentage,
    passed: passed ? "true" : "false",
    timeTaken: timeTaken ?? null,
    subjectBreakdown,
    weakTopics,
  });

  activeExams.delete(examId);

  return res.json({
    examId,
    score: correctAnswers,
    percentage,
    passed,
    totalQuestions,
    correctAnswers,
    subjectBreakdown,
    weakTopics,
    review,
  });
});

router.get("/exam/history", async (req, res) => {
  const history = await db
    .select()
    .from(examResultsTable)
    .orderBy(sql`created_at DESC`)
    .limit(20);

  return res.json(history.map(h => ({
    id: h.id,
    examId: h.examId,
    totalQuestions: h.totalQuestions,
    correctAnswers: h.correctAnswers,
    percentage: h.percentage,
    passed: h.passed,
    createdAt: h.createdAt?.toISOString() ?? new Date().toISOString(),
  })));
});

export default router;
