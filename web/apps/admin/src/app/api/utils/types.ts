import { StatusCodes } from "http-status-codes";

export type ApiError = {
  error: unknown;
  status: StatusCodes;
};
