const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 CONNECT DB (replace with your URL)
mongoose.connect("mongodb://localhost:27017/notes")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// 🧱 Schema
const noteSchema = new mongoose.Schema({

  text: String
});

const Note = mongoose.model("Note", noteSchema);

// GET notes
app.get("/api/notes", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// ADD note
app.post("/api/notes", async (req, res) => {
  const newNote = new Note({ text: req.body.note });
  await newNote.save();
  res.json({ success: true });
});

app.listen(5000, () => console.log("Server running on 5000"));