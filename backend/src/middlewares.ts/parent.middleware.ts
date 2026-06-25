  
 import { ApiError } from "../utils/ApiError.js";
import { type NextFunction, type Request, type Response } from "express";
import jwt from "jsonwebtoken";
import { db } from "../../db.js";
import { parents } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { asyncHandler } from "../utils/AsyncHandler.js";

export interface jwtPayload {
  parentId: string;
}

export const parentMiddleware = asyncHandler(
  async (req: Request, _: Response, next: NextFunction) => {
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

    const { parentId } = decodedToken;

    // fetch the parent and attach it
    const [parent] = await db
      .select()
      .from(parents)
      .where(eq(parents.id, parentId))
      .limit(1);

    if (!parent) {
      throw new ApiError(404, "parent not found on this token");
    }

    req.parent = parent;
    next();
  },
);