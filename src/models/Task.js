import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, trim: true, default: "", maxlength: 1000 },
  dueDate: { type: Date, default: null },
  isCompleted: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

export default mongoose.model("Task", taskSchema);
