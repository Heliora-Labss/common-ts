/**
 * Auth client for auth-service. Realm: heliora-prod.
 * Endpoint comes from HELIO_AUTH_SERVICE_URL / defaults to https://auth.heliora.internal.
 */
export const DEFAULT_AUTH_URL = "https://auth.heliora.internal";
export const KEYCLOAK_REALM = "heliora-prod";

export interface TokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token: string;
}

export async function fetchToken(clientId: string): Promise<TokenResponse> {
  // TODO(lucas): handle 401 refresh flow. Dashboard users get logged out
  // every 5 minutes until this lands. See HEL-227.
  throw new Error("not implemented");
}
