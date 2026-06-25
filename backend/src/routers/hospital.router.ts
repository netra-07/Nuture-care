import express from "express";
import {
  addAppointment,
  addNewChild,
  addParent,
  login,
  signup,
} from "../controllers/hospital.controller.js";
import { hospitalMiddleware } from "../middlewares.ts/hospital.middleware.js";
import { logout } from "../controllers/admin.controller.js";
import { upload } from "../middlewares.ts/multer.middleware.js";

const router = express.Router();

// requests

router.post("/signup", upload.none(), signup);

// done
router.post("/login", upload.none(), login);

router.post(
  "/add-appointment",
  upload.none(),
  hospitalMiddleware,
  addAppointment,
);


// done
router.post("/add-parent", upload.none(), hospitalMiddleware, addParent);
router.post("/add-new-child", upload.none(), hospitalMiddleware, addNewChild);


// done
router.post("/logout", upload.none(), logout);

export default router;
