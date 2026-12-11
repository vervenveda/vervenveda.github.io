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

// Project structured data only. Resource identifiers must come from the supplied
// public resource registry; a syntactically valid identifier alone is not authority.
const FEEDBACK_LABELS = new Set(["completed", "helpful", "not-helpful", "too-easy", "too-hard", "try-again"]);
const STAGES = new Set(["preschool", "kindergarten", "elementary", "middle", "high", "higher-learning", "adult"]);
const token = value => typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$/.test(value);
const count = value => typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.min(Number.MAX_SAFE_INTEGER, Math.floor(value)) : 0;
const object = value => value && typeof value === "object" && !Array.isArray(value) ? value : {};
function project(data, registry) {
  data = object(data);
  const learner = object(data.learner);
  const resources = Array.isArray(registry?.all?.()) ? registry.all() : [];
  const publicResources = resources.filter(item => item?.recommendable === true && token(item.id));
  const ids = new Set(publicResources.map(item => item.id));
  const domains = new Set(publicResources.flatMap(item => Array.isArray(item.domains) ? item.domains.filter(token) : []));
  const completed = Object.values(object(data.completed)).map(value => count(typeof value === "number" ? value : object(value).count));
  const feedback = Object.values(object(data.feedback)).map(value => typeof value === "string" ? value : object(value).label).filter(label => FEEDBACK_LABELS.has(label));
  const history = (Array.isArray(data.recentResources) ? data.recentResources : []).map(value => typeof value === "string" ? value : object(value).resourceId ?? object(value).id).filter(id => ids.has(id)).slice(0, 10);
  return {
    learner: {
      learnerId: token(learner.learnerId) ? learner.learnerId : "",
      nickname: typeof learner.nickname === "string" ? learner.nickname.trim().slice(0, 32) : "",
      stage: STAGES.has(learner.stage) ? learner.stage : ""
    },
    completed,
    domainCounts: Object.fromEntries(Object.entries(object(data.domainCounts)).filter(([key]) => domains.has(key)).map(([key,value]) => [key,count(value)])),
    feedback,
    recentResources: history
  };
}

export class FamilyMentorBridge {
  constructor({ approvedSharedFields, registry } = {}) {
    this.registry = registry;
    this.allowed = new Set(
      approvedSharedFields === undefined ? [...DEFAULT_ALLOWED] :
      Array.isArray(approvedSharedFields) ? approvedSharedFields.filter(field =>
        typeof field === "string" && Object.hasOwn(GROUP_FIELDS, field)) : []
    );
  }

  buildChildSummary(data = {}) {
    const summary = summarizeProgress(project(data, this.registry));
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
