import { NextRequest } from "next/server";
import { getAdminAuth } from "@/lib/firebase/admin";
import type { AdminRole } from "@/types/forms";

export interface AuthenticatedActor {
  uid: string;
  email: string;
  role: AdminRole;
}

/**
 * Verifies the Firebase ID Token sent via `Authorization: Bearer <token>`
 * and checks that the user holds one of the permitted RBAC custom claims.
 */
export async function verifyAdminRequest(
  req: NextRequest,
  allowedRoles: AdminRole[] = ["admin", "editor"]
): Promise<{ actor?: AuthenticatedActor; error?: string; status?: number }> {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return { error: "Missing authorization token", status: 401 };
  }

  const adminAuth = getAdminAuth();
  if (!adminAuth) {
    return {
      error: "Firebase Admin SDK is not configured on the server",
      status: 503,
    };
  }

  const token = authHeader.slice("Bearer ".length).trim();
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const role = decoded.role as AdminRole | undefined;
    if (!role || !allowedRoles.includes(role)) {
      return { error: "Insufficient permissions", status: 403 };
    }
    return {
      actor: {
        uid: decoded.uid,
        email: decoded.email || "unknown",
        role,
      },
    };
  } catch {
    return { error: "Invalid or expired session token", status: 401 };
  }
}
