"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Cloud,
  Crosshair,
  Globe,
  Network,
  ShieldCheck,
  Timer,
} from "lucide-react";
import { estimateSchema, type EstimateInput } from "@/lib/validators";

const serviceOptions = [
  {
    value: "network",
    label: "Network Pentest",
    description: "External & internal infrastructure assessment.",
    icon: Network,
  },
  {
    value: "web",
    label: "Web App Pentest",
    description: "OWASP Top 10 testing for apps and APIs.",
    icon: Globe,
  },
  {
    value: "red-team",
    label: "Red Teaming",
    description: "Full-scope adversary simulation.",
    icon: Crosshair,
  },
  {
    value: "cloud",
    label: "Cloud Security",
    description: "Configuration review for AWS, Azure, or GCP.",
    icon: Cloud,
  },
] as const;

const orgOptions = [
  { value: "startup", label: "Startup", hint: "Under 50 employees" },
  { value: "mid-market", label: "Mid-Market", hint: "50 - 500 employees" },
  { value: "enterprise", label: "Enterprise", hint: "500+ employees" },
];

const envOptions = [
  { value: "external", label: "External", hint: "Internet facing" },
  { value: "internal", label: "Internal", hint: "On-prem / VPN" },
  { value: "hybrid", label: "Hybrid", hint: "Mixed environment" },
];

const timelineOptions = [
  { value: "flexible", label: "Flexible" },
  { value: "standard", label: "Standard" },
  { value: "urgent", label: "Urgent" },
];

const complianceOptions = [
  { value: "soc2", label: "SOC 2" },
  { value: "iso27001", label: "ISO 27001" },
  { value: "pci", label: "PCI DSS" },
  { value: "hipaa", label: "HIPAA" },
  { value: "gdpr", label: "GDPR" },
];

export default function PricingEstimator() {
  const [result, setResult] = useState<
    { effortDaysRange: [number, number]; complexity: string; engagementTypeSuggestion: string } | null
  >(null);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<EstimateInput>({
    resolver: zodResolver(estimateSchema),
    defaultValues: {
      serviceType: "network",
      orgSize: "mid-market",
      environment: "hybrid",
      assets: 25,
      timeline: "standard",
      compliance: [],
      flags: {
        productionData: false,
        thirdPartyVendors: false,
        sensitiveSystems: false,
      },
      email: "",
      honeypot: "",
    },
  });

  const assets = watch("assets");
  const serviceType = watch("serviceType");

  const onSubmit = async (values: EstimateInput) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const payload = await response.json();
      setResult(payload.result);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form
      className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
      onSubmit={handleSubmit(onSubmit)}
    >
      <input type="text" className="hidden" {...register("honeypot")} />

      <div className="glass-panel rounded-2xl p-6 lg:col-span-8 lg:p-8">
        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
              1
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Select Service Type
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {serviceOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = serviceType === option.value;
              return (
                <label
                  key={option.value}
                  className={`relative flex cursor-pointer rounded-xl border p-5 transition-all hover:border-primary/50 ${
                    isSelected
                      ? "border-primary bg-white/80 shadow-[0_0_20px_rgba(13,185,242,0.08)] dark:border-primary/80 dark:bg-[#152329]/40"
                      : "border-slate-200 bg-white/80 dark:border-[#315a68] dark:bg-[#152329]/40"
                  }`}
                  onClick={() =>
                    setValue("serviceType", option.value, { shouldValidate: true })
                  }
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="peer sr-only"
                    {...register("serviceType")}
                  />
                  <div className="flex w-full flex-col gap-3">
                    <div className="flex items-start justify-between">
                      <div className="rounded-lg bg-slate-200/60 p-2 text-primary dark:bg-[#315a68]/20">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div
  className={`ml-auto h-4 w-4 shrink-0 rounded-full border transition ${
    isSelected
      ? "border-primary bg-primary"
      : "border-[#5c7a85] dark:border-[#315a68]"
  }`}
/>

                    </div>
                    <div>
                      <span className="mb-1 block text-lg font-semibold text-slate-900 dark:text-white">
                        {option.label}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-text-dim">
                        {option.description}
                      </span>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
          {errors.serviceType ? (
            <p className="text-xs text-red-400">{errors.serviceType.message}</p>
          ) : null}
        </section>

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#315a68]/50 to-transparent" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                2
              </span>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Organization Size
              </h2>
            </div>
            <div className="space-y-3">
              {orgOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center rounded-lg border border-slate-200 bg-white/80 p-3.5 transition-all hover:bg-slate-100 dark:border-[#315a68] dark:bg-[#152329]/30 dark:hover:bg-[#1f2f35]"
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="peer sr-only"
                    {...register("orgSize")}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      {option.label}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-text-dim">
                      {option.hint}
                    </span>
                  </div>
                  <div className="ml-auto h-4 w-4 rounded-full border border-[#5c7a85] peer-checked:border-primary peer-checked:bg-primary" />
                </label>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                3
              </span>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Target Environment
              </h2>
            </div>
            <div className="space-y-3">
              {envOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center rounded-lg border border-slate-200 bg-white/80 p-3.5 transition-all hover:bg-slate-100 dark:border-[#315a68] dark:bg-[#152329]/30 dark:hover:bg-[#1f2f35]"
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="peer sr-only"
                    {...register("environment")}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      {option.label}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-text-dim">
                      {option.hint}
                    </span>
                  </div>
                  <div className="ml-auto h-4 w-4 rounded-full border border-[#5c7a85] peer-checked:border-primary peer-checked:bg-primary" />
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#315a68]/50 to-transparent" />

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                4
              </span>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Scope Complexity
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-3 py-1">
              <span className="font-mono text-xl font-bold text-primary">
                {assets}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary/70">
                Assets
              </span>
            </div>
          </div>
          <input
            type="range"
            min={1}
            max={200}
            className="range-thumb h-2 w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-200 dark:border-[#315a68] dark:bg-[#1f2f35]"
            {...register("assets", { valueAsNumber: true })}
          />
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-[#5c7a85]">
            <span>1 Asset</span>
            <span>100 Assets</span>
            <span>200+ Assets</span>
          </div>
        </section>

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#315a68]/50 to-transparent" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                5
              </span>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Timeline
              </h2>
            </div>
            <div className="space-y-3">
              {timelineOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white/80 p-3.5 transition-all hover:bg-slate-100 dark:border-[#315a68] dark:bg-[#152329]/30 dark:hover:bg-[#1f2f35]"
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="peer sr-only"
                    {...register("timeline")}
                  />
                  <Timer className="h-4 w-4 text-slate-500 peer-checked:text-primary dark:text-text-dim" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {option.label}
                  </span>
                  <div className="ml-auto h-4 w-4 rounded-full border border-[#5c7a85] peer-checked:border-primary peer-checked:bg-primary" />
                </label>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                6
              </span>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Compliance Focus
              </h2>
            </div>
            <div className="space-y-3">
              {complianceOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white/80 p-3.5 transition-all hover:bg-slate-100 dark:border-[#315a68] dark:bg-[#152329]/30 dark:hover:bg-[#1f2f35]"
                >
                  <input
                    type="checkbox"
                    value={option.value}
                    className="h-4 w-4 rounded border border-slate-300 bg-white text-primary dark:border-[#5c7a85] dark:bg-[#101e22]"
                    {...register("compliance")}
                  />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#315a68]/50 to-transparent" />

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
              7
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Environment Flags
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white/80 p-3.5 transition-all hover:bg-slate-100 dark:border-[#315a68] dark:bg-[#152329]/30 dark:hover:bg-[#1f2f35]">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border border-slate-300 bg-white text-primary dark:border-[#5c7a85] dark:bg-[#101e22]"
                {...register("flags.productionData")}
              />
              <span className="text-sm font-medium text-slate-900 dark:text-white">
                Production data
              </span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white/80 p-3.5 transition-all hover:bg-slate-100 dark:border-[#315a68] dark:bg-[#152329]/30 dark:hover:bg-[#1f2f35]">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border border-slate-300 bg-white text-primary dark:border-[#5c7a85] dark:bg-[#101e22]"
                {...register("flags.thirdPartyVendors")}
              />
              <span className="text-sm font-medium text-slate-900 dark:text-white">
                Third-party vendors
              </span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white/80 p-3.5 transition-all hover:bg-slate-100 dark:border-[#315a68] dark:bg-[#152329]/30 dark:hover:bg-[#1f2f35]">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border border-slate-300 bg-white text-primary dark:border-[#5c7a85] dark:bg-[#101e22]"
                {...register("flags.sensitiveSystems")}
              />
              <span className="text-sm font-medium text-slate-900 dark:text-white">
                Sensitive systems
              </span>
            </label>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-4">
          <label className="text-sm font-medium text-slate-900 dark:text-white">
            Email for follow-up (optional)
            <input
              type="email"
              className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 dark:border-[#315a68] dark:bg-[#101e22] dark:text-white"
              placeholder="security@company.com"
              {...register("email")}
            />
          </label>
        </div>

        {Object.keys(errors).length > 0 ? (
          <p className="text-xs text-red-400">Please review the form fields.</p>
        ) : null}
      </div>

      <aside className="glass-panel relative flex flex-col gap-6 rounded-2xl p-6 lg:col-span-4 lg:sticky lg:top-24 lg:p-8">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-text-dim">
            Estimated Effort
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white">
              {result ? result.effortDaysRange[0] : 6}
            </h3>
            <span className="text-xl text-slate-500 dark:text-[#5c7a85]">-</span>
            <h3 className="text-3xl font-bold text-slate-700 dark:text-[#d0e0e6]">
              {result ? result.effortDaysRange[1] : 10}
            </h3>
            <span className="text-sm text-slate-500 dark:text-[#5c7a85]">days</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">
            <ShieldCheck className="h-4 w-4" />
            {result ? result.engagementTypeSuggestion : "Standard Security Assessment"}
          </div>
        </div>

        <div className="h-px w-full bg-white/10" />

        <div className="space-y-3 text-sm text-slate-700 dark:text-[#d0e0e6]">
          <p className="font-medium text-slate-900 dark:text-white">Complexity</p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>{result ? result.complexity : "Medium"}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-text-dim">
            Estimates are non-binding and require a signed scope and rules of engagement.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-primary py-3 text-sm font-bold text-background-dark transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Calculating..." : "Generate Estimate"}
        </button>

        {status === "success" ? (
          <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-xs text-green-200">
            Estimate generated. Check your inbox if you provided an email.
          </div>
        ) : null}
        {status === "error" ? (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-200">
            Unable to generate estimate right now.
          </div>
        ) : null}
      </aside>
    </form>
  );
}
