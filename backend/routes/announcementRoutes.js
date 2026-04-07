import express from "express";
import Announcement from "../models/Announcement.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { checkRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ Admin posts an announcement
router.post("/", authMiddleware, checkRole(["admin"]), async (req, res) => {
  try {
    const { title, message } = req.body;
    if (!title || !message) return res.status(400).json({ msg: "Title and message are required" });

    const newAnnouncement = new Announcement({
      title,
      message,
      postedBy: req.user.id
    });

    await newAnnouncement.save();
    res.status(201).json(newAnnouncement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Employees (and Admins) get all announcements
router.get("/", authMiddleware, async (req, res) => {
  try {
    const list = await Announcement.find().sort({ date: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
