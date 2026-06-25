import express from "express";
import {
  getAppointments,
  getChildId,
  login,
} from "../controllers/parent.controller.js";
import { logout } from "../controllers/admin.controller.js";
import { parentMiddleware } from "../middlewares.ts/parent.middleware.js";
import { upload } from "../middlewares.ts/multer.middleware.js";

const router = express.Router();

router.post("/login", upload.none(), login);

router.get("/get-appointments", parentMiddleware, getAppointments);

router.post("/logout", upload.none(), logout);

router.get("/get-childid", upload.none(), parentMiddleware, getChildId);

export default router;
