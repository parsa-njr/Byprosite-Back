import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { AuthenticationError, ForbiddenError } from "../errors/customErrors";

interface AuthenticatedRequest extends Request {
  user?: any;
}

interface AuthOptions {
  allowedLevels?: string[];
  optional?: boolean;
}

export const authMiddleware = (options: AuthOptions = {}) => {
  const { allowedLevels = [], optional = false } = options;

  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const authHeader = req.headers["authorization"];

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        if (optional) {
          req.user = null;
          return next();
        }
        throw new AuthenticationError("توکن وجود ندارد");
      }

      const token = authHeader.split(" ")[1];

      if (!process.env.JWT_SECRET || !process.env.ISSUER) {
        throw new Error("JWT_SECRET یا ISSUER تعریف نشده است");
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET, {
        algorithms: ["HS256"],
        issuer: process.env.ISSUER,
        audience: process.env.ISSUER,
      }) as any;

      const userId = parseInt(
        decoded[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
        ],
        10
      );
      const userName =
        decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
      const rawRole =
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      const roles = rawRole
        ? Array.isArray(rawRole)
          ? rawRole
          : [rawRole]
        : [];
      const userVerificationLevel =
        decoded["UserVirificationLevel"]?.toString() || "";

      if (!userId) {
        if (optional) {
          req.user = null;
          return next();
        }
        throw new AuthenticationError("توکن نامعتبر است");
      }

      req.user = {
        id: userId,
        username: userName,
        roles,
        userVerificationLevel,
      };


      // مقایسه string با allowedLevels
      if (
        allowedLevels.length > 0 &&
        !allowedLevels.includes(userVerificationLevel)
      ) {
        if (optional) return next();
        throw new ForbiddenError("سطح دسترسی کاربر کافی نیست");
      }

      next();
    } catch (err) {
      if (optional) {
        req.user = null;
        return next();
      }
      next(err);
    }
  };
};
