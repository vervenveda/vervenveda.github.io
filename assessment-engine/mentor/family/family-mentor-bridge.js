import { summarizeProgress } from "../core/progress-summarizer.js";

const DEFAULT_ALLOWED = new Set([
  "learning-summary",
  "completed-activities",
  "resource-history",
  "structured-feedback",
  "learner-preferences"
]);

// Local output minimization only; callers must independently authorize learner access.
const GROUP_FIELDS = Object.freeze({
  "learning-summary": ["learnerId", "nickname", "stage", "mostExploredDomains"],
  "completed-activities": ["totalCompleted"],
  "resource-history": ["recentResources"],
  "structured-feedback": ["feedbackCounts"],
  "learner-preferences": []
});

export class FamilyMentorBridge {
  constructor({ approvedSharedFields } = {}) {
    this.allowed = new Set(
      approvedSharedFields === undefined ? [...DEFAULT_ALLOWED] :
      Array.isArray(approvedSharedFields) ? approvedSharedFields.filter(field =>
        typeof field === "string" && Object.hasOwn(GROUP_FIELDS, field)) : []
    );
  }

  buildChildSummary(data = {}) {
    const summary = summarizeProgress(data);
    const shared = {};
    for (const group of this.allowed) {
      for (const field of GROUP_FIELDS[group] || []) shared[field] = summary[field];
    }
    return {
      ...shared,
      generatedAt: summary.generatedAt,
      interpretiveLimits: summary.interpretiveLimits,
      sharingScope: [...this.allowed],
      excludedByDesign: [
        "free-form private child conversation",
        "psychological inference",
        "diagnosis",
        "unstructured feelings transcript"
      ]
    };
  }
}
