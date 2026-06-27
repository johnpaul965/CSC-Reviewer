import { Exam, ExamResult } from "@workspace/api-client-react";

let currentExam: Exam | null = null;
let currentExamResult: ExamResult | null = null;

export const setExam = (exam: Exam | null) => {
  currentExam = exam;
};

export const getExam = () => currentExam;

export const setExamResult = (result: ExamResult | null) => {
  currentExamResult = result;
};

export const getExamResult = () => currentExamResult;
