import { db } from "../../db.js";
import { appointments, children, hospitals, parents } from "../db/schema.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { type Request, type Response } from "express";
import {
  generateAccessTokenHospital,
  hashPassword,
  isPasswordCorrect,
} from "../utils/utils.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { eq, sql } from "drizzle-orm";
import { options } from "../types.js";

interface signupInterface {
  name: string;
  city: string;
  state: string;
  phone: string;
  email: string;
  licenseNumber: string;
  password: string;
}

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const {
    city,
    email,
    licenseNumber,
    name,
    password,
    phone,
    state,
  }: signupInterface = req.body;

  if (
    !city ||
    !email ||
    !licenseNumber ||
    !name ||
    !password ||
    !phone ||
    !state
  ) {
    throw new ApiError(404, "Hospital details not found");
  }

  const [alreadyExist] = await db
    .select({
      email: hospitals.email,
    })
    .from(hospitals)
    .where(eq(hospitals.email, sql<string>`${email}`));

  if (alreadyExist && alreadyExist.email) {
    throw new ApiError(403, "already exist");
  }

  // const hashedPassword = await hashPassword(password);

  const [newHospital] = await db
    .insert(hospitals)
    .values({
      city,
      email,
      licenseNumber,
      name,
      password,
      phone,
      state,
    })
    .returning();

  return res
    .status(200)
    .json(new ApiResponse(200, newHospital, "Hospital added successfully"));
});

interface loginInterface {
  email: string;
  password: string;
}

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body as loginInterface;

  if (!email || !password) {
    throw new ApiError(404, "email or pass not found ");
  }

  const [hospital] = await db
    .select()
    .from(hospitals)
    .where(eq(hospitals.email, sql`${email}`));

  if (!hospital) {
    throw new ApiError(403, "Not registered");
  }

  if (hospital.password != password) {
    throw new ApiError(404, "Incorrect pass");
  }

  // const isPassCorrect = await isPasswordCorrect(password, hospital.password);

  // if (!isPassCorrect) {
  //   throw new ApiError(405, "Incorrect password ");
  // }

  const accessToken = generateAccessTokenHospital(hospital.id);

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .json(new ApiResponse(200, { accessToken }, "hospital signed in"));
});

interface addAppointmentInterface {
  visitNumber: number;
  childId: string;
  hospitalId: string;
  weight: number;
  height: number;
  headCircumference: number;
  bmi: number;
  nutritionStatus: "normal" | "undernourished" | "overweight";
  canSit: boolean;
  canWalk: boolean;
  canSpeakWords: boolean;
  respondToSound: boolean;
  recentFever: boolean;
  frequentInfections: boolean;
  hospitalizedRecently: boolean;
  healthRiskLevel: "normal" | "moderate" | "high";
  notes: string;
}

export const addAppointment = asyncHandler(
  async (req: Request, res: Response) => {
    const record = req.body as addAppointmentInterface;

    const requiredFields = [
      "bmi",
      "canSit",
      "canSpeakWords",
      "canWalk",
      "childId",
      "frequentInfections",
      "headCircumference",
      "healthRiskLevel",
      "height",
      "hospitalId",
      "hospitalizedRecently",
      "notes",
      "nutritionStatus",
      "recentFever",
      "respondToSound",
      "visitNumber",
      "weight",
    ];

    if (requiredFields.some((field) => req.body[field] == null)) {
      throw new ApiError(404, "some field not found");
    }

    const [newAppointment] = await db
      .insert(appointments)
      .values(record)
      .returning();

    return res
      .status(200)
      .json(new ApiResponse(200, newAppointment, "new Appointment created"));
  },
);

interface childInterface {
  dob: string;
  gender: "male" | "female";
  hospitalId: string;
}

interface parentInterface {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export const addParent = asyncHandler(async (req: Request, res: Response) => {
  const { email, name, password, phone } = req.body as parentInterface;

  if (!email || !name || !password || !phone) {
    throw new ApiError(404, "Not found");
  }

  // const hashedPassword = await hashPassword(password);

  const [parent] = await db
    .insert(parents)
    .values({ email, password, name, phone })
    .returning();

  return res.status(200).json(new ApiResponse(200, parent, "parent registerd"));
});

interface addChildInterface {
  childInput: childInterface;
  parentId: string;
}

export const addNewChild = asyncHandler(async (req: Request, res: Response) => {
  const { childInput, parentId } = req.body as addChildInterface;

  if (!childInput || !parentId) {
    throw new ApiError(404, "not found");
  }

  const [parent] = await db
    .select({
      id: parents.id,
      name: parents.name,
    })
    .from(parents)
    .where(eq(parents.id, parentId))
    .limit(1);

  if (!parent) {
    throw new ApiError(404, "parent not found");
  }

  const { dob, gender, hospitalId } = childInput;

  const [child] = await db
    .insert(children)
    .values({
      dob,
      gender,
      hospitalId,
      parentId,
      name: `child_of_${parent.name}`,
    })
    .returning();

  return res.status(200).json(new ApiResponse(200, child, "child created"));
});
