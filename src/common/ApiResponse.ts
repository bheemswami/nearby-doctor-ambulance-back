import { Request, Response } from "express";

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T | null;
  error: any;
  code: number;
}

// SUCCESS RESPONSE
export const successResponse = <T = any>(
  req: Request,
  res: Response,
  code: number = 200,
  message: string = "Success",
  data: T | null = null
) => {
  return res.status(code).json({
    success: true,
    message,
    data,
    error: null,
    code,
  } as ApiResponse<T>);
};

// ERROR RESPONSE
export const errorResponse = (
  req: Request,
  res: Response,
  code: number = 400,
  message: string = "Error",
  error: any = null
) => {
  return res.status(code).json({
    success: false,
    message,
    data: null,
    error,
    code,
  } as ApiResponse);
};
