import { EstimateInput } from "@/lib/validators";

export type EstimatePayload = Omit<EstimateInput, "honeypot">;

const baseDays: Record<EstimatePayload["serviceType"], number> = {
  network: 5,
  web: 6,
  "red-team": 12,
  cloud: 4,
};

const orgMultiplier: Record<EstimatePayload["orgSize"], number> = {
  startup: 0.9,
  "mid-market": 1,
  enterprise: 1.3,
};

const envMultiplier: Record<EstimatePayload["environment"], number> = {
  external: 1,
  internal: 1.15,
  hybrid: 1.25,
};

const timelineMultiplier: Record<EstimatePayload["timeline"], number> = {
  flexible: 1,
  standard: 1.1,
  urgent: 1.3,
};

const complianceWeights: Record<string, number> = {
  soc2: 0.5,
  iso27001: 0.6,
  pci: 0.8,
  hipaa: 0.7,
  gdpr: 0.5,
};

export function computeEstimate(input: EstimatePayload) {
  const base = baseDays[input.serviceType];
  const org = orgMultiplier[input.orgSize];
  const env = envMultiplier[input.environment];
  const timeline = timelineMultiplier[input.timeline];

  const assetFactor = Math.max(0, input.assets - 20) / 12;
  const complianceFactor = (input.compliance || []).reduce(
    (sum, item) => sum + (complianceWeights[item] || 0),
    0,
  );

  const flagFactor =
    (input.flags.productionData ? 0.9 : 0) +
    (input.flags.thirdPartyVendors ? 0.6 : 0) +
    (input.flags.sensitiveSystems ? 0.8 : 0);

  const effort = base * org * env * timeline + assetFactor + complianceFactor + flagFactor;
  const min = Math.max(3, Math.round(effort * 0.9));
  const max = Math.max(min + 2, Math.round(effort * 1.25));

  const complexity = max >= 14 ? "High" : max >= 9 ? "Medium" : "Low";
  const engagementTypeSuggestion =
    input.serviceType === "red-team"
      ? "Adversary Simulation"
      : input.timeline === "urgent"
      ? "Focused Rapid Assessment"
      : input.environment === "hybrid"
      ? "Hybrid Attack Surface Review"
      : "Standard Security Assessment";

  return {
    effortDaysRange: [min, max] as [number, number],
    complexity,
    engagementTypeSuggestion,
  };
}
