import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

function validId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

router.get("/", async (req, res, next) => {
  try {
    const filter = { owner: req.userId };
    if (req.query.completed === "true") filter.isCompleted = true;
    if (req.query.completed === "false") filter.isCompleted = false;
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, tasks });
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description = "", dueDate = null } = req.body;
    if (!title?.trim()) return res.status(400).json({ success: false, message: "Task title is required." });
    if (title.trim().length > 100) return res.status(400).json({ success: false, message: "Title cannot exceed 100 characters." });
    const task = await Task.create({ owner: req.userId, title: title.trim(), description, dueDate: dueDate || null });
    res.status(201).json({ success: true, task });
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid task ID." });
    const task = await Task.findOne({ _id: req.params.id, owner: req.userId });
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, task });
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid task ID." });
    const { title, description = "", dueDate = null, isCompleted = false } = req.body;
    if (!title?.trim()) return res.status(400).json({ success: false, message: "Task title is required." });
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
      { title: title.trim(), description, dueDate: dueDate || null, isCompleted },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, task });
  } catch (error) { next(error); }
});

router.patch("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid task ID." });
    const allowed = ["title", "description", "dueDate", "isCompleted"];
    const updates = {};
    for (const key of allowed) if (key in req.body) updates[key] = req.body[key];
    if (updates.title !== undefined) {
      if (!String(updates.title).trim()) return res.status(400).json({ success: false, message: "Task title cannot be empty." });
      updates.title = String(updates.title).trim();
    }
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId }, updates, { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, task });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid task ID." });
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.status(204).end();
  } catch (error) { next(error); }
});

export default router;
