import Note from "../models/Note.js";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { generateSummary } from "../services/aiService.js";

export const createNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Note cannot be empty" });
    }

    if (text.length > 500) {
      return res.status(400).json({ error: "Note must be under 500 characters" });
    }

    const noteId = uuidv4();

    const generatedPassword = Math.random()
      .toString(36)
      .slice(-8);

    const hashedPassword = await bcrypt.hash(generatedPassword, 10);

    await Note.create({
      noteId,
      text,
      password: hashedPassword,
    });

    res.status(201).json({
      shareableUrl: `${process.env.BASE_URL}/note/${noteId}`,
      password: generatedPassword,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

export const unlockNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ error: "Password is required" });
    }

    const note = await Note.findOne({ noteId: id });

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    const isMatch = await bcrypt.compare(password, note.password);

    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }

    res.json({ text: note.text });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

export const summarizeNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findOne({ noteId: id });

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    const summary = await generateSummary(note.text);

    if (!summary) {
      return res.status(500).json({ error: "AI returned empty response" });
    }

    res.json({ summary });

  } catch (error) {
  console.error("AI ERROR:", error);
  res.status(500).json({ 
    error: "Failed to generate summary",
    details: error.message 
  });
  }
};


