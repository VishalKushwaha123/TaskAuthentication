import express from "express";
import { registerController,loginController,refreshTokenController } from "../controllers/controllers.js";

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/refresh-token", refreshTokenController);

export default router;