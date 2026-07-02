export type IssueCategory =
  | "Road"
  | "Water"
  | "Electricity"
  | "Healthcare"
  | "Education"
  | "Sanitation"
  | "Transport"
  | "Other";

export type UrgencyLevel = "Low" | "Medium" | "High" | "Critical";

export interface CitizenSubmission {
  id: string;
  originalText?: string;
  language: string;
  translatedText: string;
  issue: string;
  category: IssueCategory;
  urgency: UrgencyLevel;
  severity: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  summary: string;
  confidence: number;
  clusterId?: string;
  recommendedAction?: string;
  timestamp: string;
  status: "Pending" | "Clustered" | "Resolved";
  userId?: string;
  images?: string[];
  audioUrl?: string;
}

export interface IssueCluster {
  id: string;
  title: string;
  category: IssueCategory;
  description: string;
  submissionsCount: number;
  submissionIds: string[];
  urgencyScore: number;
  location: string;
  coordinates?: { lat: number; lng: number };
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
  updatedAt: string;
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  type: string;
  priorityScore: number;
  reason: string;
  evidence: string[];
  datasetsUsed: string[];
  confidence: number;
  expectedBeneficiaries: number;
  estimatedCost: number;
  clusterIds: string[];
  status: "Proposed" | "Approved" | "Rejected";
}
