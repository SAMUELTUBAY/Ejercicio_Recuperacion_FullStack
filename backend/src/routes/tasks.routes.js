import { Router } from "express";
import { listTasks, createTask, completeTask, deleteTask } from "../controllers/tasks.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", authMiddleware, listTasks);
router.post("/", authMiddleware, createTask);
router.put("/:id/complete", authMiddleware, completeTask);
router.delete("/:id", authMiddleware, deleteTask);

export default router;