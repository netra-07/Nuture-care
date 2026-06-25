import express from "express";
import {
  getAllChildren,
  getAllHospitals,
  getAppointments,
  IsAdminToken,
  login,
  logout,
} from "../controllers/admin.controller.js";
import { adminMiddleware } from "../middlewares.ts/admin.middleware.js";
import { upload } from "../middlewares.ts/multer.middleware.js";

const router = express.Router();

router.post("/login", upload.none(), login);

router.get("/get-all-hospitals", adminMiddleware, getAllHospitals);
router.get("/get-all-children/:hospitalId", adminMiddleware, getAllChildren);
router.get("/get-appointments/:childId", adminMiddleware, getAppointments);

router.post("/logout", upload.none(), logout);
router.post("/check-admin", upload.none(), adminMiddleware, IsAdminToken);

export default router;
