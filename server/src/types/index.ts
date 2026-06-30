import { Request } from "express";

export interface AuthPayload {
  userId: string;
}

export interface AuthedRequest extends Request {
  userId?: string;
}
