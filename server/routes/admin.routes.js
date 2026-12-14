
const express = require("express");
const prisma = require("../lib/prisma");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Protect every route below
router.use(requireAuth, requireRole("ADMIN"));

// GET ADMIN DASHBOARD STATISTICS
router.get("/stats", async (req, res) => {
  try {
    const [users, students, admins, events] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.user.count({ where: { role: "ADMIN" } }),
      prisma.event.count()
    ]);

    res.json({
      users,
      students,
      admins,
      events
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET ALL USERS
router.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true
      },
      orderBy: { createdAt: "desc" }
    });

    res.json({ users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE USER ROLE
router.patch("/users/:id/role", async (req, res) => {
  try {
    const userId = Number(req.params.id);
    const { role } = req.body;

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    if (!["ADMIN", "STUDENT"].includes(role)) {
      return res.status(400).json({
        message: "Invalid role"
      });
    }

    if (userId === req.user.id) {
      return res.status(403).json({
        message: "You cannot change your own role"
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    res.json({
      message: "User role updated successfully",
      user: updatedUser
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// DELETE USER
router.delete("/users/:id", async (req, res) => {
  try {
    const userId = Number(req.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    if (userId === req.user.id) {
      return res.status(403).json({
        message: "You cannot delete your own account"
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await prisma.user.delete({
      where: { id: userId }
    });

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error(error);

    if (error.code === "P2003") {
      return res.status(409).json({
        message: "Cannot delete this user because related records exist"
      });
    }

    res.status(500).json({ message: "Server error" });
  }
});


// GET ALL EVENTS
router.get("/events", async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: {
        date: "asc"
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.json({ events });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE ANY EVENT
router.put("/events/:id", async (req, res) => {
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

    const event = await prisma.event.update({
      where: { id },
      data: {
        title: title.trim(),
        description: description.trim(),
        date: new Date(date),
        location: location.trim()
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

    res.json({
      message: "Event updated successfully",
      event
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE ANY EVENT
router.delete("/events/:id", async (req, res) => {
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

    await prisma.event.delete({
      where: { id }
    });

    res.json({
      message: "Event deleted successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
