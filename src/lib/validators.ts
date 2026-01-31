import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(120),
  company: z.string().min(2, "Company is required").max(120),
  email: z.string().email("Enter a valid email"),
  serviceInterest: z.string().min(1, "Select a service"),
  scope: z.string().min(10, "Provide a brief scope").max(2000),
  ndaRequired: z.boolean(),
  honeypot: z.string().max(0).optional(),
});

export const estimateSchema = z.object({
  serviceType: z.enum(["network", "web", "red-team", "cloud"]),
  orgSize: z.enum(["startup", "mid-market", "enterprise"]),
  environment: z.enum(["external", "internal", "hybrid"]),
  assets: z.number().min(1).max(200),
  timeline: z.enum(["flexible", "standard", "urgent"]),
  compliance: z.array(z.enum(["soc2", "iso27001", "pci", "hipaa", "gdpr"])),
  flags: z.object({
    productionData: z.boolean(),
    thirdPartyVendors: z.boolean(),
    sensitiveSystems: z.boolean(),
  }),
  email: z.string().email().optional(),
  honeypot: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type EstimateInput = z.infer<typeof estimateSchema>;
