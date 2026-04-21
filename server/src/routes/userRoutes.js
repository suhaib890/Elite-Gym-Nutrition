import { Router } from "express";
import { addToPlan, getUser } from "../controllers/userController.js";

const router = Router();

router.get("/:userId", getUser);
router.post("/:userId/plan", addToPlan);

export default router;
