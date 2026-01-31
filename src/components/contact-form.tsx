"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  Check,
  FileText,
  Mail,
  Briefcase,
  User,
} from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validators";

const serviceOptions = [
  { value: "pentest-web", label: "Web & API Pentest" },
  { value: "pentest-network", label: "Network Pentest" },
  { value: "mobile", label: "Mobile App Security" },
  { value: "red-team", label: "Red Team Engagement" },
  { value: "cloud", label: "Cloud Security Review" },
  { value: "other", label: "Other / Advisory" },
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      serviceInterest: "",
      scope: "",
      ndaRequired: false,
      honeypot: "",
    },
  });

  const onSubmit = async (values: ContactInput) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        {...register("honeypot")}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900 dark:text-white">
          Full Name
          <div className="relative group">
            <User className="absolute left-3 top-3 h-5 w-5 text-text-muted group-focus-within:text-primary" />
            <input
              className="w-full rounded-lg border border-border-dark bg-input-dark py-3 pl-10 pr-4 text-slate-900 placeholder-slate-400 shadow-inner outline-none transition focus:border-primary focus:ring-1 focus:ring-primary dark:text-white dark:placeholder-text-muted"
              placeholder="Enter your full name"
              {...register("name")}
            />
          </div>
          {errors.name ? (
            <span className="text-xs text-red-400">{errors.name.message}</span>
          ) : null}
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900 dark:text-white">
          Company Name
          <div className="relative group">
            <Building2 className="absolute left-3 top-3 h-5 w-5 text-text-muted group-focus-within:text-primary" />
            <input
              className="w-full rounded-lg border border-border-dark bg-input-dark py-3 pl-10 pr-4 text-slate-900 placeholder-slate-400 shadow-inner outline-none transition focus:border-primary focus:ring-1 focus:ring-primary dark:text-white dark:placeholder-text-muted"
              placeholder="Enter company name"
              {...register("company")}
            />
          </div>
          {errors.company ? (
            <span className="text-xs text-red-400">{errors.company.message}</span>
          ) : null}
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900 dark:text-white">
          Work Email Address
          <div className="relative group">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-text-muted group-focus-within:text-primary" />
            <input
              className="w-full rounded-lg border border-border-dark bg-input-dark py-3 pl-10 pr-4 text-slate-900 placeholder-slate-400 shadow-inner outline-none transition focus:border-primary focus:ring-1 focus:ring-primary dark:text-white dark:placeholder-text-muted"
              placeholder="name@company.com"
              type="email"
              {...register("email")}
            />
          </div>
          {errors.email ? (
            <span className="text-xs text-red-400">{errors.email.message}</span>
          ) : null}
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900 dark:text-white">
          Service Interest
          <div className="relative group">
            <Briefcase className="absolute left-3 top-3 h-5 w-5 text-text-muted group-focus-within:text-primary" />
            <select
              className="w-full appearance-none rounded-lg border border-border-dark bg-input-dark py-3 pl-10 pr-10 text-slate-900 shadow-inner outline-none transition focus:border-primary focus:ring-1 focus:ring-primary dark:text-white"
              {...register("serviceInterest")}
            >
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          {errors.serviceInterest ? (
            <span className="text-xs text-red-400">
              {errors.serviceInterest.message}
            </span>
          ) : null}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-900 dark:text-white">
        Project Scope / Summary
        <div className="relative group">
          <FileText className="absolute left-3 top-3 h-5 w-5 text-text-muted group-focus-within:text-primary" />
          <textarea
            className="min-h-[140px] w-full resize-y rounded-lg border border-border-dark bg-input-dark py-3 pl-10 pr-4 text-slate-900 placeholder-slate-400 shadow-inner outline-none transition focus:border-primary focus:ring-1 focus:ring-primary dark:text-white dark:placeholder-text-muted"
            placeholder="Briefly describe objectives, constraints, or timeline..."
            {...register("scope")}
          />
        </div>
        {errors.scope ? (
          <span className="text-xs text-red-400">{errors.scope.message}</span>
        ) : null}
      </label>

      <label className="flex items-center gap-3 text-sm text-slate-900 dark:text-white">
        <span className="relative flex h-5 w-5 items-center justify-center">
          <input
            type="checkbox"
            className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-border-dark bg-input-dark checked:border-primary checked:bg-primary"
            {...register("ndaRequired")}
          />
          <Check className="pointer-events-none absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100" />
        </span>
        NDA required before details are shared.
      </label>

      <p className="text-xs text-text-muted">
        All engagements require written authorization and a documented rules of
        engagement before testing begins.
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-12 w-full items-center justify-center rounded-lg bg-primary text-sm font-bold text-background-dark transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Submitting..." : "Request Consultation"}
      </button>

      {status === "success" ? (
        <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-200">
          Thanks. We received your request and will respond within 1-2 business
          days.
        </div>
      ) : null}
      {status === "error" ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          Something went wrong. Please try again.
        </div>
      ) : null}
    </form>
  );
}
