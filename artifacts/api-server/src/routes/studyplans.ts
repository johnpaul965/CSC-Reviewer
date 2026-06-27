import { Router } from "express";
import { GetStudyPlanParams } from "@workspace/api-zod";

const router = Router();

const STUDY_PLANS = [
  {
    duration: 7,
    title: "7-Day Crash Course",
    description: "Maximum intensity. Focus only on the highest-yield topics that determine passing status. Ideal for those with limited time.",
    highYieldTopics: [
      "Subject-Verb Agreement",
      "Percentage & Ratio",
      "Deductive Reasoning",
      "Bill of Rights",
      "Reading Comprehension",
      "Simple Interest",
      "Analogy Patterns",
    ],
    passingStrategy: "Focus exclusively on HIGH CONFIDENCE topics. Do not waste time on LOW frequency items. Aim for 80% mastery on the top 7 topics listed. Skip memorization-heavy items — focus on logic and patterns.",
    schedule: [
      {
        day: 1,
        focus: "English Grammar Foundations",
        topics: ["Subject-Verb Agreement", "Pronoun-Antecedent Agreement", "Correct Verb Tenses"],
        estimatedHours: 4,
        activities: [
          "Study the 10 rules of subject-verb agreement with examples",
          "Drill 50 grammar questions from question bank",
          "Review pronoun usage with collective nouns",
          "Practice 20 sentence correction exercises",
        ],
      },
      {
        day: 2,
        focus: "Math Core: Percentage, Ratio & Interest",
        topics: ["Percentage problems", "Ratio & Proportion", "Simple Interest"],
        estimatedHours: 4,
        activities: [
          "Memorize the 3 percentage formula variations",
          "Solve 30 percentage word problems",
          "Practice 20 ratio and proportion problems",
          "Drill simple interest with PRT formula",
        ],
      },
      {
        day: 3,
        focus: "Logic & Reasoning",
        topics: ["Deductive Reasoning / Syllogisms", "Conditional Logic (If-Then)", "All/Some/None quantifiers"],
        estimatedHours: 4,
        activities: [
          "Study valid syllogism patterns",
          "Drill 40 logical reasoning questions",
          "Practice conditional statements and contrapositive",
          "Solve arrangement and seating problems",
        ],
      },
      {
        day: 4,
        focus: "Philippine Constitution",
        topics: ["Bill of Rights", "Legislative Department", "Executive Department", "National Territory"],
        estimatedHours: 4,
        activities: [
          "Read and annotate Article III (Bill of Rights)",
          "Memorize powers of Congress vs President",
          "Answer 40 Constitution trivia questions",
          "Review citizenship and suffrage rules",
        ],
      },
      {
        day: 5,
        focus: "Reading Comprehension & Vocabulary",
        topics: ["Reading Comprehension strategies", "Vocabulary in Context", "Analogy patterns"],
        estimatedHours: 4,
        activities: [
          "Practice 5 full reading comprehension passages",
          "Study the 12 most common analogy relationship types",
          "Drill 30 analogy questions",
          "Review common vocabulary used in government documents",
        ],
      },
      {
        day: 6,
        focus: "Math: Word Problems & Number Series",
        topics: ["Distance-Rate-Time", "Work Problems", "Age Problems", "Number Series"],
        estimatedHours: 4,
        activities: [
          "Solve 20 distance-rate-time problems using formula",
          "Practice work problems with pipe/cistern variations",
          "Drill 15 age problem equations",
          "Identify number series patterns (arithmetic, geometric, Fibonacci)",
        ],
      },
      {
        day: 7,
        focus: "Full Mock Exam + Review Weak Areas",
        topics: ["All subjects"],
        estimatedHours: 5,
        activities: [
          "Take a 100-question timed practice exam",
          "Score and identify subjects below 70%",
          "Re-study failed topics using reviewer",
          "Rest and light review the evening before",
        ],
      },
    ],
  },
  {
    duration: 14,
    title: "14-Day Focused Preparation",
    description: "Balanced and thorough. Two weeks to build a solid foundation across all subjects with targeted practice.",
    highYieldTopics: [
      "Subject-Verb Agreement",
      "Reading Comprehension",
      "Analogy Patterns",
      "Percentage & Ratio",
      "Simple Interest",
      "Distance-Rate-Time",
      "Work Problems",
      "Bill of Rights",
      "Branches of Government",
      "Deductive Reasoning",
      "Conditional Logic",
      "Philippine History",
    ],
    passingStrategy: "Two-week split: Days 1-7 build subject foundations; Days 8-14 do intensive drilling and mock exams. Aim for 75%+ on all subjects before exam day.",
    schedule: [
      { day: 1, focus: "Grammar: Subject-Verb Agreement", topics: ["10 rules of SVA", "Special cases: collective nouns, indefinite pronouns"], estimatedHours: 3, activities: ["Study all 10 SVA rules", "Drill 40 SVA questions", "Note common traps with either/neither"] },
      { day: 2, focus: "Grammar: Tenses & Pronoun Agreement", topics: ["12 tenses of English verbs", "Pronoun-antecedent agreement rules"], estimatedHours: 3, activities: ["Review 12 verb tenses with timelines", "Drill 30 tense correction questions", "Practice pronoun agreement with compound antecedents"] },
      { day: 3, focus: "Grammar: Modifiers, Parallel Structure, Idioms", topics: ["Dangling modifiers", "Parallel structure", "Common idiomatic expressions"], estimatedHours: 3, activities: ["Identify 10 dangling modifier patterns", "Practice parallel structure rewrites", "Memorize 20 common idiomatic expressions"] },
      { day: 4, focus: "Vocabulary & Reading Comprehension", topics: ["Context clues strategies", "Reading comprehension question types", "Inference questions"], estimatedHours: 3, activities: ["Study 4 context clue strategies", "Practice 4 reading passages", "Drill main idea and inference questions"] },
      { day: 5, focus: "Analogy Patterns", topics: ["12 analogy relationship types", "Part-to-whole, cause-effect, synonym/antonym"], estimatedHours: 3, activities: ["Memorize 12 analogy types", "Drill 50 analogy questions", "Practice elimination strategies"] },
      { day: 6, focus: "Math: Percentage, Ratio & Proportion", topics: ["Percentage formulas", "Ratio simplification", "Proportion cross-multiplication"], estimatedHours: 3, activities: ["Memorize 3 percentage formula variations", "Solve 30 percentage problems", "Practice ratio and proportion word problems"] },
      { day: 7, focus: "Math: Simple Interest & Age Problems", topics: ["Simple Interest PRT", "Compound vs simple interest", "Age problems with linear equations"], estimatedHours: 3, activities: ["Drill 20 simple interest problems", "Set up and solve 15 age problem equations", "Review common traps in time period conversions"] },
      { day: 8, focus: "Math: Distance-Rate-Time & Work Problems", topics: ["D=RT formula variants", "Work problems with multiple workers"], estimatedHours: 3, activities: ["Solve 20 distance problems", "Practice 15 work problems", "Master rate-of-work formula"] },
      { day: 9, focus: "Math: Number Series & Data Interpretation", topics: ["Arithmetic & geometric sequences", "Graph reading skills"], estimatedHours: 3, activities: ["Identify 8 number series types", "Drill 20 series completion questions", "Practice 10 bar/line/pie graph questions"] },
      { day: 10, focus: "Logic: Deductive Reasoning & Syllogisms", topics: ["Valid syllogism patterns", "Invalid fallacy patterns"], estimatedHours: 3, activities: ["Study Venn diagram approach to syllogisms", "Drill 40 deductive reasoning questions", "Practice identifying fallacies"] },
      { day: 11, focus: "Logic: Conditional & Inductive Reasoning", topics: ["If-Then logic", "Contrapositive & converse", "Inductive patterns"], estimatedHours: 3, activities: ["Map all 4 conditional forms", "Solve 30 conditional reasoning questions", "Practice arrangement problems"] },
      { day: 12, focus: "Philippine Constitution", topics: ["Bill of Rights", "Citizenship", "Legislative & Executive Departments"], estimatedHours: 3, activities: ["Read Bill of Rights section by section", "Memorize powers of President", "Drill 50 Constitution questions"] },
      { day: 13, focus: "General Information: History & Government", topics: ["Philippine History highlights", "Government structure", "Civil Service laws"], estimatedHours: 3, activities: ["Timeline review of Philippine history", "Study 3 branches and their powers", "Review RA 7041, RA 6713, RA 3019"] },
      { day: 14, focus: "Two Full Mock Exams + Final Review", topics: ["All subjects"], estimatedHours: 6, activities: ["Take 150-question timed mock exam in the morning", "Score and review all wrong answers", "Take 50-question targeted exam in the afternoon", "Light review of personal weak points"] },
    ],
  },
  {
    duration: 30,
    title: "30-Day Comprehensive Study",
    description: "The most balanced approach. One month to deeply understand each subject area, build habits, and peak on exam day.",
    highYieldTopics: [
      "All Grammar Rules (SVA, tenses, modifiers)",
      "All Math Formulas (percentage, ratio, interest, DRT, work)",
      "All Logic Types (deductive, inductive, conditional)",
      "Full Philippine Constitution",
      "Philippine History (Rizal, Revolution, Commonwealth, Republic)",
      "Government Structure & Civil Service Laws",
      "Vocabulary & Analogy Patterns",
    ],
    passingStrategy: "Week 1: English. Week 2: Math. Week 3: Logic & General Info. Week 4: Integration, mock exams, and gap-filling. Take a mock exam every 5 days.",
    schedule: Array.from({ length: 30 }, (_, i) => {
      const day = i + 1;
      const week = Math.ceil(day / 7);
      const weekDay = ((day - 1) % 7) + 1;
      const weekFocus = week === 1 ? "English" : week === 2 ? "Math" : week === 3 ? "Logic & General Info" : "Integration & Mock Exams";
      const topicsMap: Record<number, string[]> = {
        1: ["SVA rules 1-5"], 2: ["SVA rules 6-10, Special cases"], 3: ["Verb tenses"], 4: ["Pronoun agreement"],
        5: ["Modifiers & Parallel Structure"], 6: ["Idioms & Prepositions"], 7: ["English mock + review"],
        8: ["Percentage formulas"], 9: ["Ratio & Proportion"], 10: ["Simple Interest"],
        11: ["Distance-Rate-Time"], 12: ["Work Problems"], 13: ["Age & Mixture Problems"],
        14: ["Number Series + Math mock"],
        15: ["Deductive Reasoning"], 16: ["Conditional Logic"], 17: ["Inductive Reasoning"],
        18: ["Bill of Rights"], 19: ["PH Constitution Articles I-V"], 20: ["Executive & Legislative"],
        21: ["General Info: History"],
        22: ["Full mock exam 1"], 23: ["Review mock 1 errors"], 24: ["Vocabulary & Analogy"],
        25: ["Math weak areas"], 26: ["Logic weak areas"], 27: ["Full mock exam 2"],
        28: ["Review mock 2 errors"], 29: ["High-yield rapid review"], 30: ["Light review + rest"],
      };
      return {
        day,
        focus: `Week ${week}: ${weekFocus}`,
        topics: topicsMap[day] || [`${weekFocus} continued`],
        estimatedHours: day === 7 || day === 14 || day === 22 || day === 27 ? 5 : 2.5,
        activities: [
          `Study ${topicsMap[day]?.[0] || weekFocus} concepts`,
          `Drill 30 practice questions on today's topic`,
          "Review mistakes and note patterns",
          day % 5 === 0 ? "Take a 50-question mini-mock exam" : "Flashcard review of key rules",
        ],
      };
    }),
  },
  {
    duration: 60,
    title: "60-Day Elite Preparation",
    description: "The gold standard preparation program. Two months to master every subject, build stamina, and enter the exam room with maximum confidence.",
    highYieldTopics: [
      "Complete Grammar Mastery",
      "Complete Math Problem-Solving",
      "Advanced Logic & Reasoning",
      "Full Philippine Constitution & History",
      "Civil Service Laws & Ethics",
      "Current Events & Government",
      "Speed & Accuracy Training",
    ],
    passingStrategy: "Phase 1 (Days 1-20): Foundation building per subject. Phase 2 (Days 21-40): Drilling and pattern recognition. Phase 3 (Days 41-55): Mock exams and integration. Phase 4 (Days 56-60): Peak performance and confidence building.",
    schedule: Array.from({ length: 60 }, (_, i) => {
      const day = i + 1;
      const phase = day <= 20 ? "Foundation" : day <= 40 ? "Drilling" : day <= 55 ? "Integration" : "Peak Performance";
      return {
        day,
        focus: `Phase ${day <= 20 ? 1 : day <= 40 ? 2 : day <= 55 ? 3 : 4}: ${phase}`,
        topics: [`Day ${day} study topics`],
        estimatedHours: day % 7 === 0 ? 5 : 2,
        activities: [
          "Study new material for 45 minutes",
          "Drill 25 practice questions",
          "Review previous day's mistakes",
          day % 10 === 0 ? "Take full 100-question timed mock exam" : "Spaced repetition flashcards",
        ],
      };
    }),
  },
];

router.get("/study-plans", async (req, res) => {
  return res.json(STUDY_PLANS.map(p => ({
    duration: p.duration,
    title: p.title,
    description: p.description,
    highYieldTopics: p.highYieldTopics,
    passingStrategy: p.passingStrategy,
    schedule: [],
  })));
});

router.get("/study-plans/:duration", async (req, res) => {
  const parsed = GetStudyPlanParams.safeParse({ duration: Number(req.params.duration) });
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid duration" });
  }
  const plan = STUDY_PLANS.find(p => p.duration === parsed.data.duration);
  if (!plan) return res.status(404).json({ error: "Study plan not found" });
  return res.json(plan);
});

export default router;
