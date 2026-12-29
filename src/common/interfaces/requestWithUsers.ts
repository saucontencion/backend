import { Request } from "express";

export interface RequestWithUser extends Request {
  sub: string;
  userId: number;
  role: string;
}
