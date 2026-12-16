// Helper for calling protected Express routes.
//
// The login session is an httpOnly cookie that JavaScript cannot read. Protected API routes
// need "Authorization: Bearer <token>", so we exchange the cookie for a short-lived JWT at
// /api/users/token and keep that token in memory only (never in localStorage).

let accessToken: string | null = null;

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const getAccessToken = async () => {
  if (accessToken) {
    return accessToken;
  }

  const response = await fetch("/api/users/token");

  if (response.ok) {
    const result = await response.json();
    accessToken = result.data.token as string;
  }

  return accessToken;
};

// Called on logout so the next user never reuses an old token
export const clearAccessToken = () => {
  accessToken = null;
};

const sendRequest = async (path: string, options: RequestInit) => {
  const token = await getAccessToken();
  const headers = new Headers(options.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(`/api${path}`, { ...options, headers });
};

export const apiFetch = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  let response = await sendRequest(path, options);

  // The token lives for 15 minutes. If it expired, get a fresh one and try once more.
  if (response.status === 401) {
    clearAccessToken();
    response = await sendRequest(path, options);
  }

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(response.status, result?.message || "Something went wrong. Please try again.");
  }

  return result.data as T;
};
