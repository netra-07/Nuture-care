import express from "express";
import { type Request, type Response } from "express";
import { ApiResponse } from "../utils/ApiResponse.js";

const router = express.Router();

router.get("/beat", (_: Request, res: Response) => {
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Backend's heart is beating... "));
});

export default router;
