import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase/admin";
import type { AuthenticatedActor } from "@/lib/security/auth-guard";

export async function writeAuditLog(params: {
  actor: AuthenticatedActor;
  action: string;
  targetCollection: string;
  targetId: string;
  summary: string;
}) {
  const db = getAdminDb();
  if (!db) return;

  await db.collection("audit_logs").add({
    actorUid: params.actor.uid,
    actorEmail: params.actor.email,
    actorRole: params.actor.role,
    action: params.action,
    targetCollection: params.targetCollection,
    targetId: params.targetId,
    summary: params.summary,
    createdAt: FieldValue.serverTimestamp(),
  });
}
