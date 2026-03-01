import jwt from "jsonwebtoken";
import { env } from "../config/env";

type JwtPayload = {
  userId: number;
  email: string;
};

export const signToken = (payload: JwtPayload): string => {
  const options: jwt.SignOptions = {};
  options.expiresIn = env.jwtExpiresIn as NonNullable<jwt.SignOptions["expiresIn"]>;
  return jwt.sign(payload, env.jwtSecret, options);
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.jwtSecret) as JwtPayload;
};
