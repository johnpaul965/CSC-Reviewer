import { Router } from "express";
import { db, topicsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { ListTopicsQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/topics", async (req, res) => {
  const parsed = ListTopicsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid query params" });
  }
  const { subject } = parsed.data;
  let topics;
  if (subject) {
    topics = await db.select().from(topicsTable).where(eq(topicsTable.subject, subject as "english" | "math" | "logic" | "general_info")).orderBy(desc(topicsTable.importanceScore));
  } else {
    topics = await db.select().from(topicsTable).orderBy(desc(topicsTable.importanceScore));
  }
  return res.json(topics);
});

router.get("/topics/frequency-analysis", async (req, res) => {
  const frequencyAnalysis = {
    questionTypes: [
      { name: "Grammar & Correct Usage", frequency: 30, recurrenceRate: 95, importanceScore: 98, estimatedExamRelevance: 98, confidenceLevel: "high" },
      { name: "Reading Comprehension", frequency: 25, recurrenceRate: 95, importanceScore: 95, estimatedExamRelevance: 95, confidenceLevel: "high" },
      { name: "Vocabulary / Word Meaning", frequency: 20, recurrenceRate: 90, importanceScore: 90, estimatedExamRelevance: 90, confidenceLevel: "high" },
      { name: "Analogy", frequency: 20, recurrenceRate: 88, importanceScore: 88, estimatedExamRelevance: 88, confidenceLevel: "high" },
      { name: "Numerical Reasoning / Word Problems", frequency: 30, recurrenceRate: 95, importanceScore: 96, estimatedExamRelevance: 96, confidenceLevel: "high" },
      { name: "Percentage & Ratio", frequency: 20, recurrenceRate: 92, importanceScore: 92, estimatedExamRelevance: 92, confidenceLevel: "high" },
      { name: "Algebra & Equations", frequency: 20, recurrenceRate: 90, importanceScore: 90, estimatedExamRelevance: 90, confidenceLevel: "high" },
      { name: "Data Interpretation / Graph", frequency: 15, recurrenceRate: 80, importanceScore: 82, estimatedExamRelevance: 82, confidenceLevel: "high" },
      { name: "Series Completion / Number Series", frequency: 15, recurrenceRate: 85, importanceScore: 85, estimatedExamRelevance: 85, confidenceLevel: "high" },
      { name: "Logical Reasoning", frequency: 25, recurrenceRate: 93, importanceScore: 94, estimatedExamRelevance: 94, confidenceLevel: "high" },
      { name: "Philippine Constitution", frequency: 20, recurrenceRate: 90, importanceScore: 92, estimatedExamRelevance: 92, confidenceLevel: "high" },
      { name: "Philippine History", frequency: 15, recurrenceRate: 85, importanceScore: 87, estimatedExamRelevance: 87, confidenceLevel: "high" },
      { name: "Government & Current Events", frequency: 15, recurrenceRate: 82, importanceScore: 83, estimatedExamRelevance: 83, confidenceLevel: "medium" },
    ],
    mathFormulas: [
      { name: "Percentage: (Part / Whole) × 100", frequency: 28, recurrenceRate: 96, importanceScore: 97, estimatedExamRelevance: 97, confidenceLevel: "high" },
      { name: "Distance = Speed × Time", frequency: 22, recurrenceRate: 93, importanceScore: 94, estimatedExamRelevance: 94, confidenceLevel: "high" },
      { name: "Simple Interest = PRT", frequency: 22, recurrenceRate: 92, importanceScore: 93, estimatedExamRelevance: 93, confidenceLevel: "high" },
      { name: "Ratio & Proportion: a/b = c/d", frequency: 25, recurrenceRate: 94, importanceScore: 95, estimatedExamRelevance: 95, confidenceLevel: "high" },
      { name: "Work Problems: (1/A + 1/B = 1/T)", frequency: 20, recurrenceRate: 88, importanceScore: 89, estimatedExamRelevance: 89, confidenceLevel: "high" },
      { name: "Mixture Problems", frequency: 15, recurrenceRate: 82, importanceScore: 83, estimatedExamRelevance: 83, confidenceLevel: "high" },
      { name: "Age Problems (linear equations)", frequency: 18, recurrenceRate: 85, importanceScore: 86, estimatedExamRelevance: 86, confidenceLevel: "high" },
      { name: "Area & Perimeter formulas", frequency: 16, recurrenceRate: 83, importanceScore: 84, estimatedExamRelevance: 84, confidenceLevel: "high" },
      { name: "Number Series / Pattern", frequency: 20, recurrenceRate: 88, importanceScore: 88, estimatedExamRelevance: 88, confidenceLevel: "high" },
      { name: "Quadratic Formula / Factoring", frequency: 12, recurrenceRate: 75, importanceScore: 76, estimatedExamRelevance: 76, confidenceLevel: "medium" },
    ],
    grammarConcepts: [
      { name: "Subject-Verb Agreement", frequency: 30, recurrenceRate: 98, importanceScore: 99, estimatedExamRelevance: 99, confidenceLevel: "high" },
      { name: "Pronoun-Antecedent Agreement", frequency: 22, recurrenceRate: 92, importanceScore: 93, estimatedExamRelevance: 93, confidenceLevel: "high" },
      { name: "Correct Use of Tenses", frequency: 25, recurrenceRate: 95, importanceScore: 96, estimatedExamRelevance: 96, confidenceLevel: "high" },
      { name: "Correct Use of Prepositions", frequency: 20, recurrenceRate: 90, importanceScore: 91, estimatedExamRelevance: 91, confidenceLevel: "high" },
      { name: "Parallel Structure", frequency: 18, recurrenceRate: 88, importanceScore: 89, estimatedExamRelevance: 89, confidenceLevel: "high" },
      { name: "Dangling / Misplaced Modifiers", frequency: 15, recurrenceRate: 84, importanceScore: 85, estimatedExamRelevance: 85, confidenceLevel: "high" },
      { name: "Idiomatic Expressions", frequency: 18, recurrenceRate: 86, importanceScore: 87, estimatedExamRelevance: 87, confidenceLevel: "high" },
      { name: "Active vs Passive Voice", frequency: 15, recurrenceRate: 83, importanceScore: 84, estimatedExamRelevance: 84, confidenceLevel: "high" },
      { name: "Connectives / Conjunctions", frequency: 12, recurrenceRate: 80, importanceScore: 81, estimatedExamRelevance: 81, confidenceLevel: "medium" },
      { name: "Sentence Completion / Cloze", frequency: 20, recurrenceRate: 88, importanceScore: 88, estimatedExamRelevance: 88, confidenceLevel: "high" },
    ],
    logicStructures: [
      { name: "Deductive Reasoning (syllogisms)", frequency: 25, recurrenceRate: 93, importanceScore: 94, estimatedExamRelevance: 94, confidenceLevel: "high" },
      { name: "Inductive Reasoning / Pattern", frequency: 20, recurrenceRate: 88, importanceScore: 89, estimatedExamRelevance: 89, confidenceLevel: "high" },
      { name: "If-Then (Conditional Logic)", frequency: 22, recurrenceRate: 90, importanceScore: 91, estimatedExamRelevance: 91, confidenceLevel: "high" },
      { name: "All / Some / None quantifiers", frequency: 18, recurrenceRate: 86, importanceScore: 87, estimatedExamRelevance: 87, confidenceLevel: "high" },
      { name: "Cause and Effect", frequency: 15, recurrenceRate: 82, importanceScore: 83, estimatedExamRelevance: 83, confidenceLevel: "high" },
      { name: "Seating / Arrangement Problems", frequency: 15, recurrenceRate: 80, importanceScore: 82, estimatedExamRelevance: 82, confidenceLevel: "high" },
      { name: "Coding / Decoding", frequency: 12, recurrenceRate: 76, importanceScore: 77, estimatedExamRelevance: 77, confidenceLevel: "medium" },
      { name: "Blood Relation Problems", frequency: 10, recurrenceRate: 72, importanceScore: 73, estimatedExamRelevance: 73, confidenceLevel: "medium" },
    ],
    governmentTopics: [
      { name: "Three Branches of Philippine Government", frequency: 25, recurrenceRate: 96, importanceScore: 97, estimatedExamRelevance: 97, confidenceLevel: "high" },
      { name: "Civil Service Commission (CSC) mandate", frequency: 22, recurrenceRate: 94, importanceScore: 95, estimatedExamRelevance: 95, confidenceLevel: "high" },
      { name: "Republic Acts related to civil service", frequency: 18, recurrenceRate: 88, importanceScore: 90, estimatedExamRelevance: 90, confidenceLevel: "high" },
      { name: "Code of Conduct for Public Officials", frequency: 20, recurrenceRate: 90, importanceScore: 92, estimatedExamRelevance: 92, confidenceLevel: "high" },
      { name: "Ombudsman / Anti-Graft laws", frequency: 16, recurrenceRate: 85, importanceScore: 87, estimatedExamRelevance: 87, confidenceLevel: "high" },
      { name: "Local Government Code", frequency: 14, recurrenceRate: 82, importanceScore: 83, estimatedExamRelevance: 83, confidenceLevel: "high" },
      { name: "PDAF / DAP / Budget process", frequency: 12, recurrenceRate: 78, importanceScore: 79, estimatedExamRelevance: 79, confidenceLevel: "medium" },
      { name: "FOI / Transparency in government", frequency: 12, recurrenceRate: 78, importanceScore: 80, estimatedExamRelevance: 80, confidenceLevel: "medium" },
    ],
    constitutionTopics: [
      { name: "Bill of Rights (Article III)", frequency: 28, recurrenceRate: 97, importanceScore: 98, estimatedExamRelevance: 98, confidenceLevel: "high" },
      { name: "National Territory (Article I)", frequency: 20, recurrenceRate: 90, importanceScore: 92, estimatedExamRelevance: 92, confidenceLevel: "high" },
      { name: "Citizenship (Article IV)", frequency: 18, recurrenceRate: 88, importanceScore: 90, estimatedExamRelevance: 90, confidenceLevel: "high" },
      { name: "Suffrage (Article V)", frequency: 15, recurrenceRate: 84, importanceScore: 86, estimatedExamRelevance: 86, confidenceLevel: "high" },
      { name: "Legislative Department (Article VI)", frequency: 20, recurrenceRate: 90, importanceScore: 91, estimatedExamRelevance: 91, confidenceLevel: "high" },
      { name: "Executive Department (Article VII)", frequency: 20, recurrenceRate: 90, importanceScore: 92, estimatedExamRelevance: 92, confidenceLevel: "high" },
      { name: "Judicial Department (Article VIII)", frequency: 18, recurrenceRate: 88, importanceScore: 90, estimatedExamRelevance: 90, confidenceLevel: "high" },
      { name: "Constitutional Commissions (Article IX)", frequency: 15, recurrenceRate: 84, importanceScore: 86, estimatedExamRelevance: 86, confidenceLevel: "high" },
      { name: "Declaration of Principles (Article II)", frequency: 18, recurrenceRate: 86, importanceScore: 88, estimatedExamRelevance: 88, confidenceLevel: "high" },
      { name: "Social Justice / Human Rights (Article XIII)", frequency: 14, recurrenceRate: 80, importanceScore: 82, estimatedExamRelevance: 82, confidenceLevel: "medium" },
    ],
  };
  return res.json(frequencyAnalysis);
});

export default router;
