import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/security/auth-guard";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret");
  const isSecretValid =
    Boolean(process.env.REVALIDATE_SECRET) &&
    secret === process.env.REVALIDATE_SECRET;

  if (!isSecretValid) {
    const authResult = await verifyAdminRequest(req, ["admin", "editor"]);
    if (!authResult.actor) {
      return NextResponse.json(
        { error: authResult.error || "Unauthorized" },
        { status: authResult.status || 401 }
      );
    }
  }

  let paths = ["/", "/experiences", "/artists", "/culture", "/collective"];
  try {
    const body = (await req.json()) as { paths?: string[] };
    if (Array.isArray(body?.paths) && body.paths.length > 0) {
      paths = body.paths.filter((p) => typeof p === "string" && p.startsWith("/"));
    }
  } catch {
    // Use default paths if no JSON body supplied
  }

  for (const path of paths) {
    revalidatePath(path);
  }

  return NextResponse.json({ revalidated: true, paths });
}
