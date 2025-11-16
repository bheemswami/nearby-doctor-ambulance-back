import { ZodObject, ZodError } from "zod";
import { Request, Response, NextFunction } from "express";
import { errorResponse } from "@src/common/ApiResponse";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";

export const validate =
  (schema: ZodObject, target: "body" | "params" | "query" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[target]);
      req[target] = parsed;

      next();
    } catch (err: any) {
      if (err instanceof ZodError) {
        const formattedErrors = err.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        }));
        return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, "Validation failed", formattedErrors);
      }

      return next(err);
    }
  };
