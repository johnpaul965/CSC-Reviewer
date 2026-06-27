import { Router, type IRouter } from "express";
import healthRouter from "./health";
import questionsRouter from "./questions";
import topicsRouter from "./topics";
import reviewerRouter from "./reviewer";
import studyPlansRouter from "./studyplans";
import examRouter from "./exam";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(questionsRouter);
router.use(topicsRouter);
router.use(reviewerRouter);
router.use(studyPlansRouter);
router.use(examRouter);
router.use(statsRouter);

export default router;
