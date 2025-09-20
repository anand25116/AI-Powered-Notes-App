require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");



const app = express();
console.log("OpenAI API Key:", process.env.OPENAI_API_KEY); // Should not be undefined

// Middleware
app.use(cors());
app.use(express.json());
const aiRoutes = require("./routes/aiRoutes");
app.use("/api/ai", aiRoutes);  // must come after `app.use(express.json())`

// Notes routes
// Test root route
app.get("/", (req, res) => {
  res.send("API is working!");
});

const noteRoutes = require("./routes/noteRoutes");
app.use("/api/notes", noteRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.error(err));
