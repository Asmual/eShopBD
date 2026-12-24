export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://eshopbd-server.onrender.com/api";

interface FetchOptions extends RequestInit {
  token?: string | null;
}

export async function dashboardFetch<T = unknown>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, headers, ...rest } = options;

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...rest,
  });

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(payload?.message || `Request failed with status ${res.status}`);
  }

  return payload as T;
}

export const formatBDT = (amount: number): string =>
  `৳${Math.round(amount).toLocaleString("en-US")}`;
