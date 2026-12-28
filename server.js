require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err.message));

const Project = mongoose.model("Project", new mongoose.Schema({
  title: String,
  description: String,
  tech: String
}));

const Message = mongoose.model("Message", new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  date: { type: Date, default: Date.now }
}));

async function seedProjects() {
  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.insertMany([
      { title: "Accessible Portfolio Website", description: "3-page portfolio with semantic HTML and accessibility features", tech: "HTML, CSS" },
      { title: "Full-Stack Portfolio", description: "Portfolio with Node.js backend and MongoDB database", tech: "HTML, CSS, JavaScript, Node.js, Express, MongoDB" }
    ]);
    console.log("Sample projects added");
  }
}
seedProjects();

app.get("/api/projects", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

app.post("/api/contact", async (req, res) => {
  const msg = new Message(req.body);
  await msg.save();
  res.json({ success: true, message: "Message saved to database" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});