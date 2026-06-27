import { pgTable, serial, text, real, integer, pgEnum, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const subjectEnum = pgEnum("subject", ["english", "math", "logic", "general_info"]);
export const difficultyEnum = pgEnum("difficulty", ["easy", "medium", "hard"]);
export const confidenceEnum = pgEnum("confidence_level", ["high", "medium", "low"]);

export const questionsTable = pgTable("questions", {
  id: serial("id").primaryKey(),
  subject: subjectEnum("subject").notNull(),
  topic: text("topic").notNull(),
  text: text("text").notNull(),
  choices: text("choices").array().notNull(),
  answer: text("answer").notNull(),
  explanation: text("explanation").notNull(),
  difficulty: difficultyEnum("difficulty").notNull().default("medium"),
  confidenceLevel: confidenceEnum("confidence_level").notNull().default("medium"),
  examRelevance: real("exam_relevance").notNull().default(50),
  source: text("source"),
  commonTraps: text("common_traps"),
  fastSolution: text("fast_solution"),
});

export const insertQuestionSchema = createInsertSchema(questionsTable).omit({ id: true });
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;
export type Question = typeof questionsTable.$inferSelect;

export const topicsTable = pgTable("topics", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  subject: subjectEnum("subject").notNull(),
  frequency: integer("frequency").notNull().default(0),
  recurrenceRate: real("recurrence_rate").notNull().default(0),
  importanceScore: real("importance_score").notNull().default(0),
  examRelevance: real("exam_relevance").notNull().default(0),
  confidenceLevel: confidenceEnum("confidence_level").notNull().default("medium"),
});

export const insertTopicSchema = createInsertSchema(topicsTable).omit({ id: true });
export type InsertTopic = z.infer<typeof insertTopicSchema>;
export type Topic = typeof topicsTable.$inferSelect;

export const reviewerItemsTable = pgTable("reviewer_items", {
  id: serial("id").primaryKey(),
  rank: integer("rank").notNull(),
  subject: text("subject").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  whyItMatters: text("why_it_matters").notNull(),
  likelihoodOfAppearance: real("likelihood_of_appearance").notNull().default(0),
  difficulty: difficultyEnum("difficulty").notNull().default("medium"),
  commonTraps: text("common_traps").notNull(),
  fastSolutionStrategy: text("fast_solution_strategy").notNull(),
});

export type ReviewerItem = typeof reviewerItemsTable.$inferSelect;

export const examResultsTable = pgTable("exam_results", {
  id: serial("id").primaryKey(),
  examId: text("exam_id").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  correctAnswers: integer("correct_answers").notNull(),
  percentage: real("percentage").notNull(),
  passed: text("passed").notNull(),
  timeTaken: integer("time_taken"),
  subjectBreakdown: jsonb("subject_breakdown").notNull(),
  weakTopics: jsonb("weak_topics").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type ExamResult = typeof examResultsTable.$inferSelect;
