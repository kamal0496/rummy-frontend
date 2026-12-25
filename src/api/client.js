export class ApiError extends Error {
  constructor({ status, message, fieldErrors = {} }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;           // 0 means the request never reached the server
    this.fieldErrors = fieldErrors; // { 'name': 'must not be blank', ... } from validation errors
  }
}

export async function request(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err; // caller cancelled on purpose
    throw new ApiError({
      status: 0,
      message: 'Cannot reach the server. Check your connection and try again.',
    });
  }

  if (response.ok) {
    return response.status === 204 ? null : response.json();
  }
  throw await toApiError(response);
}

// Turns the backend's error body (RFC 7807 ProblemDetail) into one predictable shape
async function toApiError(response) {
  let problem = null;
  try {
    problem = await response.json();
  } catch {
    // empty or non-JSON body, for example a proxy error when the backend is down
  }

  let message = problem?.detail;
  if (!message) {
    message =
      response.status >= 500
        ? 'The server is not responding. Please try again.'
        : `Request failed (${response.status})`;
  }

  return new ApiError({
    status: response.status,
    message,
    fieldErrors: problem?.errors ?? {},
  });
}