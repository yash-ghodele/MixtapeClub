import { NextResponse } from "next/server";
import { isFirebaseAdminConfigured } from "@/lib/firebase/admin";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "mixtape-club",
    firebaseConfigured: isFirebaseAdminConfigured(),
    timestamp: new Date().toISOString(),
  });
}
