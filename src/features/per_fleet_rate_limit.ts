/**
 * per-fleet-rate-limit — branch-only module (HEL-614).
 */
export interface Record { score: number; [k: string]: unknown }

export const DEFAULT_THRESHOLD = 0.5;

export function applyPerFleetRateLimit(payload: Record): Record {
  return { ...payload, processedBy: "per-fleet-rate-limit" };
}

export class PerFleetRateLimitPolicy {
  constructor(private threshold = DEFAULT_THRESHOLD) {}

  applies(record: Record): boolean {
    return record.score >= this.threshold;
  }
}

# review follow-up: addressed naming nits
