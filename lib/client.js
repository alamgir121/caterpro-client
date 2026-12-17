import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";
export const authClient = createAuthClient({ plugins: [jwtClient(), inferAdditionalFields({ user: { role: { type: "string", input: false } } })] });

export async function api(path, { method = "GET", body, secure } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (secure) headers.Authorization = `Bearer ${(await authClient.token()).data?.token}`;
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, { method, headers, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed. Try again.");
  return data;
}
