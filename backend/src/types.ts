import type { CookieOptions } from "express";

declare global {
  namespace Express {
    interface Request {
      hospital?: hospitalInterface;
      parent?: parentInterface;
      admin?: adminInterface
    }
  }
}

interface hospitalInterface {
  id: string;
  name: string;
  city: string;
  state: string;
  phone: string;
  email: string;
  licenseNumber: string;
  password: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export const options: CookieOptions = {
  httpOnly: true,
  secure: true,
};

interface parentInterface {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

interface adminInterface {
  id: string;
  username: string;
  password: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}
