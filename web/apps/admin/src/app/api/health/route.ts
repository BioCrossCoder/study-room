import { StatusCodes } from "http-status-codes";

export function GET() {
  return new Response(null, { status: StatusCodes.OK });
}
