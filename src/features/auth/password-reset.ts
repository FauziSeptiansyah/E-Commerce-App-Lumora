import { ApiError, apiSend } from "@/data/api";

/** Lupa kata sandi lewat kode 6 digit di email: POST /v1/auth/forgot-password lalu /v1/auth/reset-password. */
export const requestReset = (email: string) => apiSend("POST", "auth/forgot-password", { body: { email: email.trim().toLowerCase() } });

export const resetPassword = (email: string, code: string, newPassword: string) =>
  apiSend("POST", "auth/reset-password", { body: { email: email.trim().toLowerCase(), code, newPassword } });

/** Kunci teks i18n untuk galat dari kedua endpoint di atas. */
export function resetErrorKey(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 503) return "auth.emailUnavailable" as const;
    if (error.status === 429) return "auth.tooMany" as const;
    if (error.status === 422 && error.message.includes("kode")) return "auth.codeInvalid" as const;
    if (error.status === 0) return "auth.offline" as const;
  }
  return "auth.resetFailed" as const;
}
