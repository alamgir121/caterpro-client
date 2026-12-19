import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";
import toast from "react-hot-toast";

export const authClient = createAuthClient({baseURL: process.env.BETTER_AUTH_URL, plugins: [jwtClient(), inferAdditionalFields({ user: { role: { type: "string", input: false } } })] });

export async function api(path, { method = "GET", body, secure, signal } = {}) {
  const notify = method !== "GET" && path !== "/assistant";
  try {
    const headers = { "Content-Type": "application/json" };
    if (secure) headers.Authorization = `Bearer ${(await authClient.token()).data?.token}`;
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, { method, headers, body: body && JSON.stringify(body), signal });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || "Request failed. Try again.");
    if (notify && !data.url) toast.success("Done successfully");
    return data;
  } catch (err) {
    if (notify) toast.error(err.message);
    throw err;
  }
}