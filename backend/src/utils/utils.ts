import bcrypt from "bcrypt";
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";

export const hashPassword = async (password: string) => {
  return await bcrypt.hash(password, 10);
};

export const isPasswordCorrect = async (
  unhashedPass: string,
  hashedPassword: string,
) => {
  return await bcrypt.compare(unhashedPass, hashedPassword);
};

export const generateAccessToken = (username: string) => {
  const options: SignOptions = {
    expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRY) || "1d",
  };

  const payload: JwtPayload = {
    username,
  };

  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET as string, options);
};

export const generateAccessTokenAdmin = (
  username: string,
  password: string,
) => {
  const options: SignOptions = {
    expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRY) || "1d",
  };

  const payload: JwtPayload = {
    username,
    password,
  };

  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET as string, options);
};

export const generateAccessTokenHospital = (hospitalId: string) => {
  const options: SignOptions = {
    expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRY) || "1d",
  };

  const payload: JwtPayload = {
    hospitalId,
  };

  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET as string, options);
};

export const generateAccessTokenParent = (parentId: string) => {
  const options: SignOptions = {
    expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRY) || "1d",
  };

  const payload: JwtPayload = {
    parentId,
  };

  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET as string, options);
};
