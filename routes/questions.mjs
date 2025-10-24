import { Router } from "express";
import connectionPool from "../utils/db.mjs";
import questionValidation from "../middleware/question.validation.mjs";

const questionRouter = Router();

questionRouter.post("/", questionValidation, async (req, res) => {
  try {
    const newQuestion = req.body;
    if (
      !newQuestion.title ||
      !newQuestion.description ||
      !newQuestion.category
    ) {
      return res.status(400).json({
        message: "Invalid request data.",
      });
    }
    await connectionPool.query(
      "INSERT INTO questions (title, description, category) VALUES ($1, $2, $3)",
      [newQuestion.title, newQuestion.description, newQuestion.category]
    );
    return res.status(201).json({
      message: "Question created successfully.",
    });
  } catch (error) {
    console.error("Database error:", error);
    return res.status(500).json({
      message: "Unable to create question.",
      //   error: error.message,
      //   details: error.detail || "No additional details",
    });
  }
});

questionRouter.get("/", async (req, res) => {
  let result;
  try {
    result = await connectionPool.query("SELECT * FROM questions");
  } catch (error) {
    return res.status(500).json({
      message: "Unable to fetch questions.",
    });
  }
  return res.status(200).json({
    data: result.rows,
  });
});

questionRouter.get("/search", async (req, res) => {
  const title = req.query.title?.trim();
  const category = req.query.category?.trim();

  // เช็คว่าอย่างน้อยมี parameter ตัวหนึ่ง
  if (!title && !category) {
    return res.status(400).json({ message: "Invalid search parameters." });
  }

  try {
    let conditions = [];
    let values = [];

    // สร้างเงื่อนไข dynamic
    if (title) {
      conditions.push(`title ILIKE $${values.length + 1}`);
      values.push(`%${title}%`);
    }

    if (category) {
      conditions.push(`category ILIKE $${values.length + 1}`);
      values.push(`%${category}%`);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    // Debug: ดู query และค่าที่ส่ง
    console.log("SQL:", `SELECT * FROM questions ${whereClause}`);
    console.log("Values:", values);

    const result = await connectionPool.query(
      `SELECT * FROM questions ${whereClause}`,
      values
    );

    return res.status(200).json({ data: result.rows });
  } catch (error) {
    console.error("Search error:", error);
    return res
      .status(500)
      .json({ message: "Unable to fetch questions.", error: error.message });
  }
});

questionRouter.get("/:questionId", async (req, res) => {
  try {
    const questionIdFromClient = req.params.questionId;
    const result = await connectionPool.query(
      "SELECT * FROM questions WHERE id = $1",
      [questionIdFromClient]
    );
    if (!result.rows[0]) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    return res.status(200).json({
      data: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to fetch questions.",
    });
  }
});

questionRouter.put("/:questionId", questionValidation, async (req, res) => {
  try {
    const questionIdFromClient = req.params.questionId;
    const updatedQuestion = req.body;
    if (
      !updatedQuestion.title ||
      !updatedQuestion.description ||
      !updatedQuestion.category
    ) {
      return res.status(400).json({
        message: "Invalid request data.",
      });
    }
    const result = await connectionPool.query(
      "UPDATE questions SET title = $2, description = $3, category = $4 WHERE id = $1",
      [
        questionIdFromClient,
        updatedQuestion.title,
        updatedQuestion.description,
        updatedQuestion.category,
      ]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    return res.status(200).json({
      message: "Question updated successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to fetch questions.",
    });
  }
});

questionRouter.delete("/:questionId", async (req, res) => {
  try {
    const questionIdFromClient = req.params.questionId;
    const result = await connectionPool.query(
      "DELETE FROM questions WHERE id = $1",
      [questionIdFromClient]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    return res.status(200).json({
      message: "Question post has been deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to delete question.",
    });
  }
});

export default questionRouter;