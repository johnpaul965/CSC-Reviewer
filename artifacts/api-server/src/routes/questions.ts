import { Router } from "express";
import { db, questionsTable, topicsTable } from "@workspace/db";
import { eq, like, and, sql } from "drizzle-orm";
import {
  ListQuestionsQueryParams,
  CreateQuestionBody,
  GetQuestionParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/questions", async (req, res) => {
  const parsed = ListQuestionsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid query params" });
  }
  const { subject, topic, difficulty, search, limit = 20, offset = 0 } = parsed.data;

  const conditions = [];
  if (subject) conditions.push(eq(questionsTable.subject, subject as "english" | "math" | "logic" | "general_info"));
  if (difficulty) conditions.push(eq(questionsTable.difficulty, difficulty as "easy" | "medium" | "hard"));
  if (topic) conditions.push(like(questionsTable.topic, `%${topic}%`));
  if (search) conditions.push(like(questionsTable.text, `%${search}%`));

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const [questions, countResult] = await Promise.all([
    db.select().from(questionsTable).where(where).limit(limit).offset(offset),
    db.select({ count: sql<number>`count(*)` }).from(questionsTable).where(where),
  ]);

  return res.json({ questions, total: Number(countResult[0].count) });
});

router.post("/questions", async (req, res) => {
  const parsed = CreateQuestionBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body" });
  }
  const [question] = await db.insert(questionsTable).values(parsed.data).returning();
  return res.status(201).json(question);
});

router.get("/questions/:id", async (req, res) => {
  const parsed = GetQuestionParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const [question] = await db.select().from(questionsTable).where(eq(questionsTable.id, parsed.data.id));
  if (!question) return res.status(404).json({ error: "Not found" });
  return res.json(question);
});

export default router;
