require("dotenv").config();

const express = require("express");
const cors = require("cors");
const studentRoutes = require("./src/routes/studentRoutes");
const { testConnection } = require("./src/config/db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Student Management REST API is running",
    endpoints: "/api/students"
  });
});

app.use("/api/students", studentRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

async function startServer() {
  try {
    await testConnection();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not start server. Check your MySQL settings.", error.message);
    process.exit(1);
  }
}

startServer();