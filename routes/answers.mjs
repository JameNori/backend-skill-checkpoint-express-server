import { Router } from "express";
import connectionPool from "../utils/db.mjs";
import answerValidation from "../middleware/answer.validation.mjs";

const answerRouter = Router({ mergeParams: true });

answerRouter.post("/", answerValidation, async (req, res) => {
  const { questionId } = req.params;
  const { content } = req.body;

  try {
    const question = await connectionPool.query(
      "SELECT id FROM questions WHERE id = $1",
      [questionId]
    );
    if (question.rowCount === 0) {
      return res.status(404).json({ message: "Question not found." });
    }
    await connectionPool.query(
      "INSERT INTO answers (question_id, content) VALUES ($1, $2)",
      [questionId, content]
    );
    return res.status(201).json({
      message: "Answer created successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to create answers.",
    });
  }
});

answerRouter.get("/", async (req, res) => {
  const { questionId } = req.params;
  try {
    const questionResult = await connectionPool.query(
      "SELECT * FROM questions WHERE id = $1",
      [questionId]
    );
    if (questionResult.rowCount === 0) {
      return res.status(404).json({ message: "Question not found." });
    }
    const result = await connectionPool.query(
      "SELECT id, content FROM answers WHERE question_id = $1",
      [questionId]
    );
    return res.status(200).json({ data: result.rows });
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch answers." });
  }
});

answerRouter.delete("/", async (req, res) => {
  const { questionId } = req.params;
  try {
    const questionResult = await connectionPool.query(
      "SELECT * FROM questions WHERE id = $1",
      [questionId]
    );
    if (questionResult.rowCount === 0) {
      return res.status(404).json({ message: "Question not found." });
    }
    await connectionPool.query("DELETE FROM answers WHERE question_id = $1", [
      questionId,
    ]);
    return res.status(200).json({
      message: "All answers for the question have been deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete answers." });
  }
});

export default answerRouter;