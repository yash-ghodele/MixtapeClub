export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<{ success: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  // In local dev without Turnstile configured, allow submission cleanly while logging notice.
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return {
        success: false,
        error: "Bot verification is not configured on the server",
      };
    }
    return { success: true };
  }

  if (!token) {
    return { success: false, error: "Please complete the verification check" };
  }

  try {
    const formData = new URLSearchParams();
    formData.set("secret", secret);
    formData.set("response", token);
    if (remoteIp) formData.set("remoteip", remoteIp);

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      }
    );

    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return { success: false, error: "Verification failed. Please try again." };
    }
    return { success: true };
  } catch {
    return { success: false, error: "Unable to verify request at the moment" };
  }
}
