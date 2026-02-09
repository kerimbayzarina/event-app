const express = require("express");
const router = express.Router();
const { authMiddleware, authorize } = require("../middleware/authMiddleware");
const { createEvent, getEvents, updateEvent, deleteEvent } = require("../controllers/eventController");

router.get("/", getEvents);
router.post("/", authMiddleware, authorize(["admin"]), createEvent);
router.put("/:id", authMiddleware, authorize(["admin"]), updateEvent);
router.delete("/:id", authMiddleware, authorize(["admin"]), deleteEvent);

module.exports = router;
