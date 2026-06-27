import { Router } from "express";
import { db, questionsTable, topicsTable, examResultsTable } from "@workspace/db";
import { sql, desc, eq } from "drizzle-orm";

const router = Router();

router.get("/stats/dashboard", async (req, res) => {
  const [totalQ, totalT, highConf, subjectCounts, avgRel] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(questionsTable),
    db.select({ count: sql<number>`count(*)` }).from(topicsTable),
    db.select({ count: sql<number>`count(*)` }).from(topicsTable).where(eq(topicsTable.confidenceLevel, "high")),
    db.select({ subject: questionsTable.subject, count: sql<number>`count(*)` }).from(questionsTable).groupBy(questionsTable.subject),
    db.select({ avg: sql<number>`avg(exam_relevance)` }).from(topicsTable),
  ]);

  const subjectCountsObj: Record<string, number> = {};
  subjectCounts.forEach(r => { subjectCountsObj[r.subject] = Number(r.count); });

  return res.json({
    totalQuestions: Number(totalQ[0].count),
    totalTopics: Number(totalT[0].count),
    highConfidenceTopics: Number(highConf[0].count),
    subjectCounts: subjectCountsObj,
    avgExamRelevance: Math.round(Number(avgRel[0].avg) || 0),
    passingRate: 80,
    officialExamItems: 170,
    officialTimeMinutes: 190,
  });
});

router.get("/stats/subject-breakdown", async (req, res) => {
  const subjects = ["english", "math", "logic", "general_info"] as const;

  const breakdown = await Promise.all(subjects.map(async subject => {
    const [qCount, tData, topTopics] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(questionsTable).where(eq(questionsTable.subject, subject)),
      db.select({ count: sql<number>`count(*)`, avg: sql<number>`avg(importance_score)` }).from(topicsTable).where(eq(topicsTable.subject, subject)),
      db.select({ name: topicsTable.name }).from(topicsTable).where(eq(topicsTable.subject, subject)).orderBy(desc(topicsTable.importanceScore)).limit(3),
    ]);
    return {
      subject,
      questionCount: Number(qCount[0].count),
      topicCount: Number(tData[0].count),
      avgImportance: Math.round(Number(tData[0].avg) || 0),
      topTopics: topTopics.map(t => t.name),
    };
  }));

  return res.json(breakdown);
});

router.get("/stats/high-yield-topics", async (req, res) => {
  const topics = await db.select().from(topicsTable).orderBy(desc(topicsTable.importanceScore)).limit(20);
  return res.json(topics);
});

router.get("/stats/weakness", async (req, res) => {
  const history = await db.select().from(examResultsTable).orderBy(sql`created_at DESC`).limit(10);

  if (history.length === 0) {
    return res.json({
      weakTopics: [],
      strongTopics: [],
      overallAverage: 0,
      totalExamsTaken: 0,
      recommendation: "Take a practice exam first to generate your weakness profile.",
    });
  }

  // Aggregate topic performance across all exams
  const topicAgg = new Map<string, { subject: string; correct: number; total: number }>();

  history.forEach(exam => {
    const wt = exam.weakTopics as Array<{ topic: string; subject: string; correct: number; total: number; percentage: number }>;
    if (Array.isArray(wt)) {
      wt.forEach(item => {
        if (!topicAgg.has(item.topic)) {
          topicAgg.set(item.topic, { subject: item.subject, correct: 0, total: 0 });
        }
        const agg = topicAgg.get(item.topic)!;
        agg.correct += item.correct;
        agg.total += item.total;
      });
    }
  });

  const allTopics = Array.from(topicAgg.entries()).map(([topic, s]) => ({
    topic,
    subject: s.subject,
    correct: s.correct,
    total: s.total,
    percentage: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
  }));

  const sorted = [...allTopics].sort((a, b) => a.percentage - b.percentage);
  const weakTopics = sorted.filter(t => t.percentage < 70).slice(0, 10);
  const strongTopics = sorted.filter(t => t.percentage >= 80).slice(-5).reverse();

  const overallAverage = history.length > 0
    ? Math.round(history.reduce((sum, e) => sum + e.percentage, 0) / history.length)
    : 0;

  const worstSubject = weakTopics[0]?.subject ?? null;
  const recommendation = weakTopics.length === 0
    ? "Excellent! You have no significant weak areas. Focus on speed and maintaining consistency."
    : `Your weakest topics are in ${worstSubject ?? "general areas"}. Focus your next study session on: ${weakTopics.slice(0, 3).map(t => t.topic).join(", ")}.`;

  return res.json({
    weakTopics,
    strongTopics,
    overallAverage,
    totalExamsTaken: history.length,
    recommendation,
  });
});

export default router;
