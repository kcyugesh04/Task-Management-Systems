const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// ===============================
// PostgreSQL Connection
// ===============================
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "job_portal",
  password: "Yuki@2005",
  port: 5432,
});

// ===============================
// Test Route
// ===============================
app.get("/", (req, res) => {
  res.send("Job Portal Backend Running");
});

// ===============================
// GET all jobs
// ===============================
app.get("/jobs", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM jobs ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// POST a new job
// ===============================
app.post("/jobs", async (req, res) => {
  const { title, description, salary, recruiter_id } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO jobs (title, description, salary, recruiter_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, description, salary, recruiter_id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// APPLY for a job
// ===============================
app.post("/apply", async (req, res) => {
  const { job_id, user_id, resume } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO applications (job_id, user_id, resume) VALUES ($1, $2, $3) RETURNING *",
      [job_id, user_id, resume]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// Start Server
// ===============================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
