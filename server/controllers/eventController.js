const Event = require("../models/Event");

const createEvent = async (req, res) => {
  try {
    let body = req.body;
    // Handle payloads sent via navigator.sendBeacon, which are often text/plain strings
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch (e) {
        return res.status(400).json({ error: "Invalid JSON in request body" });
      }
    }

    const { sessionId, eventType, pageUrl, timestamp, clickX, clickY, viewportWidth, viewportHeight } = body;

    if (!sessionId || !eventType || !pageUrl) {
      return res.status(400).json({ error: "Missing required fields: sessionId, eventType, pageUrl" });
    }

    const event = await Event.create({
      sessionId,
      eventType,
      pageUrl,
      timestamp: timestamp || Date.now(),
      clickX: clickX || null,
      clickY: clickY || null,
      viewportWidth: viewportWidth || null,
      viewportHeight: viewportHeight || null,
    });

    res.status(201).json({ success: true, event });
  } catch (err) {
    console.error("Error creating event:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Retrieve all user sessions grouped by sessionId with aggregated event metrics
const getSessions = async (req, res) => {
  try {
    const sessions = await Event.aggregate([
      {
        // Group by unique sessionId and compute session stats inline
        $group: {
          _id: "$sessionId",
          totalEvents: { $sum: 1 },
          pageViews: {
            $sum: { $cond: [{ $eq: ["$eventType", "page_view"] }, 1, 0] },
          },
          clicks: {
            $sum: { $cond: [{ $eq: ["$eventType", "click"] }, 1, 0] },
          },
          firstEvent: { $min: "$timestamp" },
          lastEvent: { $max: "$timestamp" },
        },
      },
      // Sort by the latest user activity time descending
      { $sort: { lastEvent: -1 } },
    ]);

    res.json(sessions);
  } catch (err) {
    console.error("Error fetching sessions:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getSessionEvents = async (req, res) => {
  try {
    const { id } = req.params;
    const events = await Event.find({ sessionId: id }).sort({ timestamp: 1 });

    if (!events.length) {
      return res.status(404).json({ error: "No events found for this session" });
    }

    res.json(events);
  } catch (err) {
    console.error("Error fetching session events:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getHeatmapData = async (req, res) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({ error: "Missing required query param: url" });
    }

    const clicks = await Event.find({
      pageUrl: url,
      eventType: "click",
    }).select("clickX clickY viewportWidth viewportHeight timestamp sessionId");

    res.json(clicks);
  } catch (err) {
    console.error("Error fetching heatmap data:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getTrackedPages = async (req, res) => {
  try {
    const pages = await Event.distinct("pageUrl", { eventType: "click" });
    res.json(pages);
  } catch (err) {
    console.error("Error fetching tracked pages:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  createEvent,
  getSessions,
  getSessionEvents,
  getHeatmapData,
  getTrackedPages,
};
