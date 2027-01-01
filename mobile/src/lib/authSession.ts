const DEAD_SESSION_CODES = new Set([
  'session_not_found',
  'session_expired',
  'refresh_token_not_found',
  'refresh_token_already_used',
  'bad_jwt',
]);

/** True when Auth has no usable session, including a signed-out getUser() call. */
export function isSignedOutAuthError(error: {
  status?: number;
  code?: string | null;
  name?: string;
  message?: string;
} | null | undefined) {
  if (!error) return false;
  if (error.name === 'AuthSessionMissingError') return true;
  if (error.message === 'Auth session missing!') return true;
  if (error.status === 401) return true;
  return error.code != null && DEAD_SESSION_CODES.has(error.code);
}
