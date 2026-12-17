// Helpers for calling the Express API.
//
// apiFetch is for protected routes. The login session is an httpOnly cookie that JavaScript
// cannot read, and protected API routes need "Authorization: Bearer <token>". So we exchange
// the cookie for a short-lived JWT at /api/users/token and keep that token in memory only
// (never in localStorage).

let accessToken: string | null = null;

// One problem with one field, as the server sends it in "errorSources" (for example a wrong phone number)
export type FieldError = {
  path: string;
  message: string;
};

export class ApiError extends Error {
  // 0 means the request never reached the server
  status: number;
  fieldErrors: FieldError[];

  constructor(status: number, message: string, fieldErrors: FieldError[] = []) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const readResult = async (response: Response) => {
  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      result?.message || "Something went wrong. Please try again.",
      result?.errorSources,
    );
  }

  return result;
};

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

  const result = await readResult(response);

  return result.data as T;
};

// For the public routes (batches and crops). No token is asked for, so a visitor who is not
// logged in does not cause a failed request. It returns the whole answer, because the batch
// list has its page numbers next to "batches" and not inside "data".
export const publicFetch = async <T>(path: string): Promise<T> => {
  // fetch() itself only fails when the request could not be sent at all
  const response = await fetch(`/api${path}`).catch(() => {
    throw new ApiError(0, "Could not reach KrishiHaat. Please check your internet connection.");
  });

  return (await readResult(response)) as T;
};
