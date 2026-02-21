import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  noteId: {
    type: String,
    required: true,
    unique: true,
  },
  text: {
    type: String,
    required: true,
    maxlength: 500,
  },
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model("Note", noteSchema);
