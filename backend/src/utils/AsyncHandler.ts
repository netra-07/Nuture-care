import { type  NextFunction,type Request, type Response } from "express";
import { ApiError } from "./ApiError.js";

export function asyncHandler(fn: Function) {

  return (req: Request, res: Response, next: NextFunction) => {
    
    Promise.resolve(fn(req, res, next)).catch((error) => {
      if (!(error instanceof ApiError)) {
        return res.status(500).json({
          message: "Unexpected Error",
        });
      } else {
        return res.status(error.statusCode).json({
          message: error.message,
          success: error.success,
          data: null,
        });
      }
    });
  };
}