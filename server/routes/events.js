const express = require("express");
const router = express.Router();

const {
  createEvent,
  getSessions,
  getSessionEvents,
  getHeatmapData,
  getTrackedPages,
} = require("../controllers/eventController");

router.post("/events", createEvent);

router.get("/sessions", getSessions);
router.get("/sessions/:id", getSessionEvents);

router.get("/heatmap", getHeatmapData);
router.get("/heatmap/pages", getTrackedPages);

module.exports = router;
