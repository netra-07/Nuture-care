import { db } from "../../db.js";
import { appointments, children, hospitals, parents } from "../db/schema.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { type Request, type Response } from "express";
import {
  generateAccessTokenParent,
  isPasswordCorrect,
} from "../utils/utils.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { eq, getTableColumns, sql } from "drizzle-orm";
import { options } from "../types.js";

interface loginInterface {
  email: string;
  password: string;
}

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body as loginInterface;

  if (!email || !password) {
    throw new ApiError(404, "email or pass not found ");
  }

  const [parent] = await db
    .select()
    .from(parents)
    .where(eq(parents.email, sql`${email}`));

  if (!parent) {
    throw new ApiError(403, "Not registered");
  }

  if (parent.password != password) {
    throw new ApiError(400, "Incorrect pass");
  }

  // const isPassCorrect = await isPasswordCorrect(password, parent.password);

  // if (!isPassCorrect) {
  //   throw new ApiError(405, "Incorrect password ");
  // }

  const accessToken = generateAccessTokenParent(parent.id);

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .json(new ApiResponse(200, { accessToken }, "Parent signed in"));
});

export const getAppointments = asyncHandler(
  async (req: Request, res: Response) => {
    const parentId = req.parent?.id;

    if (!parentId) {
      throw new ApiError(404, "parent id not found");
    }

    const allappointments = await db
      .select({
        visitNumber: appointments.visitNumber,
        weight: appointments.weight,
        height: appointments.height,
        headCircumference: appointments.headCircumference,
        bmi: appointments.bmi,
        nutritionStatus: appointments.nutritionStatus,
        canSit: appointments.canSit,
        canWalk: appointments.canWalk,
        canSpeakWords: appointments.canSpeakWords,
        respondToSound: appointments.respondToSound,
        recentFever: appointments.recentFever,
        frequentInfections: appointments.frequentInfections,
        hospitalizedRecently: appointments.hospitalizedRecently,
        healthRiskLevel: appointments.healthRiskLevel,
        notes: appointments.notes,
        createdAt: appointments.createdAt,
      })
      .from(children)
      .where(eq(children.parentId, parentId))
      .innerJoin(appointments, eq(appointments.childId, children.id))
      .orderBy(appointments.visitNumber);

    return res
      .status(200)
      .json(
        new ApiResponse(200, allappointments, "Child's appointments found"),
      );
  },
);

export const getChildId = asyncHandler(async (req: Request, res: Response) => {
  const parentId = req.parent?.id;

  if (!parentId) {
    throw new ApiError(404, "parent id not found");
  }

  const [parent] = await db
    .select({
      childId: children.id,
    })
    .from(children)
    .where(eq(children.parentId, parentId));

  return res.status(200).json(new ApiResponse(200,{childId : parent?.childId},"child id"))
});
