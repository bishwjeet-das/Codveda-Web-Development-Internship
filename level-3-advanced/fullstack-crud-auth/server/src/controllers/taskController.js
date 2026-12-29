import Task from "../models/Task.js";

const VALID_STATUSES = ["todo", "in-progress", "done"];
const VALID_PRIORITIES = ["low", "medium", "high"];
const STATUS_CYCLE = { todo: "in-progress", "in-progress": "done", done: "todo" };

function buildSort(sortKey) {
  switch (sortKey) {
    case "oldest":
      return { createdAt: 1 };
    case "due-date":
      return { dueDate: 1, createdAt: -1 };
    case "priority":
      // Sort high -> medium -> low by computing order via query helper later
      return { priority: 1, createdAt: -1 };
    default:
      return { createdAt: -1 };
  }
}

// GET /api/tasks
export async function listTasks(req, res, next) {
  try {
    const filter = { owner: req.user._id };

    if (req.query.status && VALID_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }

    if (req.query.priority && VALID_PRIORITIES.includes(req.query.priority)) {
      filter.priority = req.query.priority;
    }

    if (req.query.category && req.query.category.trim()) {
      filter.category = req.query.category.trim();
    }

    if (req.query.search && req.query.search.trim()) {
      const safe = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(safe, "i");
      filter.$or = [{ title: regex }, { description: regex }, { category: regex }];
    }

    let tasks = await Task.find(filter).sort(buildSort(req.query.sort));

    if (req.query.sort === "priority") {
      const weight = { high: 0, medium: 1, low: 2 };
      tasks = [...tasks].sort(
        (a, b) => (weight[a.priority] ?? 3) - (weight[b.priority] ?? 3)
      );
    }

    res.json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/tasks/stats
export async function getTaskStats(req, res, next) {
  try {
    const tasks = await Task.find({ owner: req.user._id }).select("status priority dueDate");
    const now = Date.now();

    const stats = tasks.reduce(
      (acc, task) => {
        acc.total += 1;
        if (task.status === "todo") acc.todo += 1;
        else if (task.status === "in-progress") acc.inProgress += 1;
        else if (task.status === "done") acc.done += 1;

        if (task.priority === "high" && task.status !== "done") acc.highPriority += 1;
        if (task.dueDate && task.status !== "done" && task.dueDate.getTime() < now) {
          acc.overdue += 1;
        }
        return acc;
      },
      { total: 0, todo: 0, inProgress: 0, done: 0, highPriority: 0, overdue: 0 }
    );

    res.json({
      success: true,
      stats,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/tasks/:id
export async function getTaskById(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
}

// POST /api/tasks
export async function createTask(req, res, next) {
  try {
    const { title, description, status, priority, category, dueDate } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required.",
      });
    }

    const task = await Task.create({
      owner: req.user._id,
      title: String(title).trim(),
      description: description ? String(description).trim() : "",
      status: VALID_STATUSES.includes(status) ? status : "todo",
      priority: VALID_PRIORITIES.includes(priority) ? priority : "medium",
      category: category && String(category).trim() ? String(category).trim() : "General",
      dueDate: dueDate ? new Date(dueDate) : null,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully.",
      task,
    });
  } catch (err) {
    next(err);
  }
}

// PUT /api/tasks/:id
export async function updateTask(req, res, next) {
  try {
    const updates = {};
    const { title, description, status, priority, category, dueDate } = req.body;

    if (title !== undefined) updates.title = String(title).trim();
    if (description !== undefined) updates.description = String(description).trim();
    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid task status." });
      }
      updates.status = status;
    }
    if (priority !== undefined) {
      if (!VALID_PRIORITIES.includes(priority)) {
        return res.status(400).json({ success: false, message: "Invalid task priority." });
      }
      updates.priority = priority;
    }
    if (category !== undefined) {
      updates.category = String(category).trim() || "General";
    }
    if (dueDate !== undefined) {
      updates.dueDate = dueDate ? new Date(dueDate) : null;
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    res.json({
      success: true,
      message: "Task updated successfully.",
      task,
    });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/tasks/:id/status
export async function cycleTaskStatus(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    const requested = req.body?.status;
    task.status = VALID_STATUSES.includes(requested)
      ? requested
      : STATUS_CYCLE[task.status] || "todo";

    await task.save();

    res.json({
      success: true,
      message: "Task status updated.",
      task,
    });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/tasks/:id
export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    res.json({
      success: true,
      message: "Task deleted successfully.",
      deletedId: task._id,
    });
  } catch (err) {
    next(err);
  }
}
