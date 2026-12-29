import { Router } from "express";
import {
  createTask,
  cycleTaskStatus,
  deleteTask,
  getTaskById,
  getTaskStats,
  listTasks,
  updateTask,
} from "../controllers/taskController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

// Every task endpoint requires a valid JWT
router.use(protect);

router.get("/stats", getTaskStats);
router.route("/").get(listTasks).post(createTask);
router.route("/:id").get(getTaskById).put(updateTask).delete(deleteTask);
router.patch("/:id/status", cycleTaskStatus);

export default router;
