import { NextResponse } from "next/server";

export function withDatabaseErrors<Ctx>(handler: (req: Request, ctx: Ctx) => Promise<Response>) {
  return async (req: Request, ctx: Ctx) => {
    try {
      return await handler(req, ctx);
    } catch (error) {
      if (!(error instanceof Error) || !/^Mongo(Network|ServerSelection)/.test(error.name)) throw error;
      console.error("Admin database unavailable", error.name);
      return NextResponse.json({
        error: "Cannot reach MongoDB. Check the server network and Atlas IP access list, then retry.",
      }, { status: 503 });
    }
  };
}
