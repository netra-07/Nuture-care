import { and, eq, getTableColumns, sql } from "drizzle-orm";
import { db } from "../../db.js";
import {
  admins,
  appointments,
  children,
  hospitals,
  parents,
} from "../db/schema.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { type Request, type Response } from "express";
import { generateAccessTokenAdmin } from "../utils/utils.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import z from "zod";
import { options } from "../types.js";

interface login {
  username: string;
  password: string;
}

export const login = asyncHandler(async (req: Request, res: Response) => {
  console.log(req.body);

  const { username, password } = req.body as login;

  console.log({ username });
  console.log({ password });

  if (!username || !password) {
    throw new ApiError(400, "usename of pass not found");
  }

  console.log("requesting to db");
  console.log(db);

  const [admin] = await db
    .select()
    .from(admins)
    .where(and(eq(admins.username, username), eq(admins.password, password)));

  if (!admin) {
    throw new ApiError(404, "Invalid password or username");
  }

  console.log(admin);

  const adminToken = generateAccessTokenAdmin(username, password);

  return res
    .status(200)
    .cookie("accessToken", adminToken, options)
    .json(new ApiResponse(200, { accessToken: adminToken }, "admin logged in"));
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  return res
    .status(200)
    .clearCookie("accessToken", options)
    .json(new ApiResponse(200, {}, "logged out"));
});

export const getAllHospitals = asyncHandler(
  async (_: Request, res: Response) => {
    const hosps = await db
      .select({
        name: hospitals.name,
        city: hospitals.city,
        state: hospitals.state,
        phone: hospitals.phone,
        licenseNumber: hospitals.licenseNumber,
        id: hospitals.id,
      })
      .from(hospitals);

    return res
      .status(200)
      .json(new ApiResponse(200, hosps, "hospitals fetched"));
  },
);

const childparams = z.object({
  hospitalId: z.string().uuid(),
});

export const getAllChildren = asyncHandler(
  async (req: Request, res: Response) => {
    // TODO : make this type safe
    const { hospitalId } = req.params as z.infer<typeof childparams>;

    console.log(hospitalId);

    if (!hospitalId) {
      throw new ApiError(404, "id not found");
    }

    const childs = await db
      .select({
        id: children.id,
        name: children.name,
        parentName: parents.name,
        dob: children.dob,
        gender: children.gender,
      })
      .from(children)
      .where(eq(children.hospitalId, sql<string>`${hospitalId}`))
      .innerJoin(parents, eq(parents.id, children.parentId));

    console.log(childs);

    return res.status(200).json(new ApiResponse(200, childs, "childs fetched"));
  },
);

const appointmentParams = z.object({
  childId: z.string().uuid(),
});

export const getAppointments = asyncHandler(
  async (req: Request, res: Response) => {
    const { childId } = req.params as z.infer<typeof appointmentParams>;

    if (!childId) {
      throw new ApiError(404, "id not found");
    }

    const appos = await db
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
      .from(appointments)
      .where(eq(appointments.childId, sql<string>`${childId}`))
      .orderBy(appointments.visitNumber);

    return res.status(200).json(new ApiResponse(200, appos, "parent fetched"));
  },
);

export const IsAdminToken = asyncHandler(async (_: Request, res: Response) => {
  return res
    .status(200)
    .json(new ApiResponse(200, { isAdmin: true }, "This is admin token"));
});
