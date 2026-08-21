/**
 * Typed client for control-api (https://api.heliora.internal).
 */
export const CONTROL_API_URL = "https://api.heliora.internal";

export interface Device {
  deviceId: string;
  model: string;
  fleetId: string;
  lastSeenAt: number;
}

export async function listDevices(token: string): Promise<Device[]> {
  const res = await fetch(CONTROL_API_URL + "/v1/devices", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`control-api ${res.status}`);
  return (await res.json()).items;
}
