
const express = require("express");

const prisma = require("../lib/prisma");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// CREATE EVENT
router.post("/", requireAuth, async (req, res) => {
  try {
    const { title, description, date, location } = req.body;

    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      typeof location !== "string" ||
      !title.trim() ||
      !description.trim() ||
      !location.trim() ||
      typeof date !== "string" ||
      !Number.isFinite(Date.parse(date))
    ) {
      return res.status(400).json({
        message: "Provide a valid title, description, date and location"
      });
    }

    const event = await prisma.event.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        date: new Date(date),
        location: location.trim(),
        ownerId: req.user.id
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return res.status(201).json({
      message: "Event created successfully",
      event
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
});

// GET ALL EVENTS
router.get("/", async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: {
        date: "asc"
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return res.json({
      events
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
});

// GET ONE EVENT
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid event ID"
      });
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    return res.json({ event });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
});

// UPDATE EVENT
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid event ID"
      });
    }

    const { title, description, date, location } = req.body;

    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      typeof location !== "string" ||
      !title.trim() ||
      !description.trim() ||
      !location.trim() ||
      typeof date !== "string" ||
      !Number.isFinite(Date.parse(date))
    ) {
      return res.status(400).json({
        message: "Provide valid event information"
      });
    }

    const existingEvent = await prisma.event.findUnique({
      where: { id }
    });

    if (!existingEvent) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    if (
      existingEvent.ownerId !== req.user.id &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        message: "You cannot edit this event"
      });
    }

    const event = await prisma.event.update({
      where: { id },
      data: {
        title: title.trim(),
        description: description.trim(),
        date: new Date(date),
        location: location.trim()
      }
    });

    return res.json({
      message: "Event updated successfully",
      event
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
});

// DELETE EVENT
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid event ID"
      });
    }

    const existingEvent = await prisma.event.findUnique({
      where: { id }
    });

    if (!existingEvent) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    if (
      existingEvent.ownerId !== req.user.id &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        message: "You cannot delete this event"
      });
    }

    await prisma.event.delete({
      where: { id }
    });

    return res.json({
      message: "Event deleted successfully"
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;
