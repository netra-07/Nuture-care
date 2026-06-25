import { ApiError } from "../utils/ApiError.js";
import { type NextFunction, type Request, type Response } from "express";
import jwt from "jsonwebtoken";
import { db } from "../../db.js";
import { admins } from "../db/schema.js";
import { and, eq } from "drizzle-orm";
import { asyncHandler } from "../utils/AsyncHandler.js";

export interface jwtPayload {
  username: string;
  password: string;
}

export const adminMiddleware = asyncHandler(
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

    const { username, password } = decodedToken;

    // fetch the hospital and attach it
    const [admin] = await db
      .select()
      .from(admins)
      .where(and(eq(admins.username, username), eq(admins.password, password)));

    if (!admin) {
      throw new ApiError(404, "admin not found on this token");
    }

    req.admin = admin;
    next();
  },
);
