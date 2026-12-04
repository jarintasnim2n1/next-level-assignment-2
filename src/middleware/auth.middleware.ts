import type { RequestHandler } from "express";
import type { JwtPayload } from "jsonwebtoken";
import { jwtHelpers } from "../utils/jwtHelper";

const verifyToken: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    const error = new Error("Access Denied! Token not found!");
    error.statusCode = 401;
    return next(error);
  }
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : header;
  try {
    req.user = jwtHelpers.verifyToken(token) as JwtPayload;
  } catch {
    const error = new Error("Invalid or expired token.");
    error.statusCode = 401;
    return next(error);
  }
  next();
};

const authorizedRoles = (...roles: string[]): RequestHandler => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      const error = new Error("Forbidden: You don't have access");
      error.statusCode = 403;
      return next(error);
    }
    next();
  };
};

export const authMiddleware = { verifyToken, authorizedRoles };