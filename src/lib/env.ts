/** Server-side env helpers (values must exist in .env.production on Amplify — see AMPLIFY_DEPLOY.md). */

export function trimEnv(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function getCrmApiUrl(): string | undefined {
  return trimEnv(process.env.CRM_API_URL);
}
