  
import { pgTable, text, integer, uuid, timestamp, date, pgEnum, boolean } from "drizzle-orm/pg-core";

export const admins = pgTable("admins",{
  id : uuid("id").primaryKey().defaultRandom(),
  username : text("username").notNull(),
  password : text("password").notNull(),
   createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()),
})

export const hospitals = pgTable("hospitals", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  licenseNumber: text("licenseNumber").notNull(),
  password: text("password").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()),
});

export const parents = pgTable("parents", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  password: text("password").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()),
});

export const genderEnum = pgEnum("gender", ["male", "female"]);

export const children = pgTable("children", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  dob: date("dob",{mode : "string"}).notNull(),
  gender: genderEnum("gender").notNull(),
  parentId: uuid("parentId").references(() => parents.id).notNull(),
  hospitalId: uuid("hospitalId").references(() => hospitals.id).notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date())
});

export const nutritionEnum = pgEnum("nutrition", ["normal", "undernourished", "overweight"]);
export const healthRiskLevelEnum = pgEnum("healthRiskLevel", ["normal", "moderate", "high"]);

export const appointments = pgTable("appointments", {
  id: uuid("id").primaryKey().defaultRandom(),
  visitNumber: integer("visitNumber").notNull(),
  childId: uuid("childId").references(() => children.id).notNull(),
  hospitalId: uuid("hospitalId").references(() => hospitals.id).notNull(),
  weight: integer("weight").notNull(),
  height: integer("height").notNull(),
  headCircumference: integer("headCircumference").notNull(),
  bmi: integer("bmi").notNull(),
  nutritionStatus: nutritionEnum("nutritionStatus").notNull(),
  canSit: boolean("canSit").notNull(),
  canWalk: boolean("canWalk").notNull(),
  canSpeakWords: boolean("canSpeakWords").notNull(),
  respondToSound: boolean("respondToSound").notNull(),
  recentFever: boolean("recentFever").notNull(),
  frequentInfections: boolean("frequentInfections").notNull(),
  hospitalizedRecently: boolean("hospitalizedRecently").notNull(),
  healthRiskLevel: healthRiskLevelEnum("healthRiskLevel").notNull(),
  notes: text("notes").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date())
});