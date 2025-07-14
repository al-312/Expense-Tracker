import {Router} from "express";
import {authMiddleware} from "../../middleware/auth.middleware";
import transactionsRoute from "./transactions";

const router = Router();

router.use("/", authMiddleware, transactionsRoute);

export default router;