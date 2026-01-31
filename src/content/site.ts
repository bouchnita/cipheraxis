export const homeServices = [
  {
    title: "Web & API Pentesting",
    description:
      "Deep assessment of business logic flaws, OWASP Top 10, and API authorization gaps.",
    icon: "globe",
  },
  {
    title: "Mobile App Security",
    description:
      "Static and dynamic testing for iOS and Android applications, including secure storage review.",
    icon: "smartphone",
  },
  {
    title: "Network Infrastructure",
    description:
      "External, internal, and hybrid network testing focused on lateral movement and misconfigurations.",
    icon: "activity",
  },
  {
    title: "Identity & AD",
    description:
      "Privilege escalation, directory misconfiguration, and domain dominance attack paths.",
    icon: "shield",
  },
  {
    title: "Red Team Operations",
    description:
      "Adversary simulation focused on detection, response, and containment readiness.",
    icon: "crosshair",
  },
  {
    title: "Cloud Security",
    description:
      "AWS, Azure, and GCP configuration reviews with IAM and data exposure analysis.",
    icon: "cloud",
  },
];

export const processSteps = [
  {
    title: "Scoping & Kickoff",
    description: "Define objectives, assets, and rules of engagement in writing.",
  },
  {
    title: "Attack Simulation",
    description: "Manual testing with custom tooling and validated exploitation.",
  },
  {
    title: "Reporting & Triage",
    description: "Actionable findings with remediation guidance and severity context.",
  },
  {
    title: "Retest & Certify",
    description: "Validate fixes and issue attestation for resolved findings.",
  },
];

export const comparisonRows = [
  {
    feature: "Objective",
    pentest: "Find vulnerabilities across the scope",
    redteam: "Simulate a specific threat actor",
    purple: "Collaborative defense improvement",
  },
  {
    feature: "Scope",
    pentest: "Broad & comprehensive",
    redteam: "Objective-focused & narrow",
    purple: "Targeted scenarios",
  },
  {
    feature: "Stealth",
    pentest: "Low (loud)",
    redteam: "High (stealth)",
    purple: "Collaborative",
  },
  {
    feature: "Duration",
    pentest: "1-3 weeks",
    redteam: "4-12 weeks",
    purple: "2-4 weeks",
  },
  {
    feature: "Methodology",
    pentest: "Systematic scanning & exploitation",
    redteam: "Adversarial simulation & evasion",
    purple: "Real-time feedback loop",
  },
];
