import { Router } from "express";
import { db, reviewerItemsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { GetReviewerParams } from "@workspace/api-zod";

const router = Router();

router.get("/reviewer/:subject", async (req, res) => {
  const parsed = GetReviewerParams.safeParse({ subject: req.params.subject });
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid subject" });
  }
  const items = await db
    .select()
    .from(reviewerItemsTable)
    .where(eq(reviewerItemsTable.subject, parsed.data.subject))
    .orderBy(asc(reviewerItemsTable.rank));

  return res.json(items);
});

export default router;
