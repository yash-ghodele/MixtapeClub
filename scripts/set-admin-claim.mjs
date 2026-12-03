/**
 * Bootstrap script to assign RBAC custom claims (`admin`, `editor`, `scanner`) to a Firebase user.
 * Usage:
 *   node scripts/set-admin-claim.mjs <user-email> admin
 */
import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const [, , email, role = "admin"] = process.argv;
if (!email || !["admin", "editor", "scanner"].includes(role)) {
  console.error("Usage: node scripts/set-admin-claim.mjs <email> <admin|editor|scanner>");
  process.exit(1);
}

const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
  console.error("Missing FIREBASE_ADMIN_* environment variables.");
  process.exit(1);
}

initializeApp({
  credential: cert({ projectId, clientEmail, privateKey }),
});

const auth = getAuth();
const user = await auth.getUserByEmail(email);
await auth.setCustomUserClaims(user.uid, { role });
console.log(`Assigned role="${role}" to ${user.email} (${user.uid})`);
