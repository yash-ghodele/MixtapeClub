import { getClientAuth } from "@/lib/firebase/client";

export async function adminFetch<T = unknown>(
  url: string,
  init: RequestInit = {}
): Promise<{ data?: T; error?: string; status: number }> {
  const auth = getClientAuth();
  const user = auth?.currentUser;
  if (!user) {
    return { error: "Not signed in", status: 401 };
  }

  const token = await user.getIdToken();
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init.headers || {}),
    },
  });

  if (res.headers.get("content-type")?.includes("text/csv")) {
    const text = await res.text();
    return { data: text as unknown as T, status: res.status };
  }

  const json = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    return { error: json.error || "Request failed", status: res.status };
  }
  return { data: json, status: res.status };
}
