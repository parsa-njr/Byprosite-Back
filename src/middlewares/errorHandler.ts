// middlewares/errorHandler.ts
import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/customErrors";

const errorHandler = (error: unknown, req: Request, res: Response, next: NextFunction) => {
  console.error(error); // لاگ کامل برای debug

  // Default
  let statusCode = 500;
  let message = "Internal server error";

  // اگر error از نوع AppError یا subclass ها باشه
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } 
  // اگر error یک Error استاندارد باشه
  else if (error instanceof Error) {
    message = error.message;
  } 
  // اگر error یک object با name و message باشه (مثلاً از کلاس‌های JS که از AppError ارث نمی‌برن)
  else if (error && typeof error === "object" && "name" in error && "message" in error) {
    const nameMap: { [key: string]: number } = {
      ValidationError: 400,
      NotFoundError: 404,
      AuthenticationError: 401,
      ForbiddenError: 403,
      ConflictError: 409,
      UnprocessableEntityError: 422,
    };

    // استفاده از status code پیش‌فرض اگر name موجود باشه
    if (nameMap[(error as any).name]) statusCode = nameMap[(error as any).name];
    message = (error as any).message;
  }

  res.status(statusCode).json({ success: false, message });
};

export default errorHandler;
