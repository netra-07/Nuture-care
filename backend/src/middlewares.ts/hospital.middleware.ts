import { ApiError } from "../utils/ApiError.js";
import { type NextFunction, type Request, type Response } from "express";
import jwt from "jsonwebtoken";
import { db } from "../../db.js";
import { hospitals } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { asyncHandler } from "../utils/AsyncHandler.js";

export interface jwtPayload {
  hospitalId: string;
}

export const hospitalMiddleware = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    // logger.info("reached to middleware")
    const token =
      req.cookies?.accessToken ||
      req.header("Authorizition")?.replace("bearer ", "");

    if (token === undefined) {
      throw new ApiError(404, "No token found");
    }

    const decodedToken = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET!,
    ) as jwtPayload;

    const { hospitalId } = decodedToken;

    // fetch the hospital and attach it
    const [hospital] = await db
      .select()
      .from(hospitals)
      .where(eq(hospitals.id, hospitalId))
      .limit(1);

    if (!hospital) {
      throw new ApiError(404, "Hospital not found on this token");
    }

    req.hospital = hospital;
    next();
  },
);
