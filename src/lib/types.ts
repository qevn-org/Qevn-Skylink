export type IncidentState =
  | 'NORMAL'
  | 'ANOMALY_DETECTED'
  | 'INVESTIGATION_RUNNING'
  | 'ASSESSMENT_READY'
  | 'AWAITING_ENGINEER_APPROVAL'
  | 'APPROVED'
  | 'WORK_ORDER_CREATED'
  | 'TECHNICIAN_ASSIGNED'
  | 'INSPECTION_IN_PROGRESS'
  | 'INSPECTION_COMPLETED'
  | 'RESOLVED';

export type AssetStatus = 'Operational' | 'Warning' | 'Critical' | 'Maintenance';

export interface Asset {
  id: string;
  name: string;
  location: string;
  type: string;
  status: AssetStatus;
  health: number; // 0-100
  vibration: number; // mm/s
  vibrationBaseline: number; // mm/s
  temperature: number; // °C
  temperatureBaseline: number; // °C
  stress: 'Normal' | 'Elevated' | 'Critical';
  alignment: 'Nominal' | 'Slight deviation' | 'Misaligned';
  lastMaintenanceDays: number;
  lastMaintenanceDate: string;
  trend: 'stable' | 'increasing' | 'decreasing';
  criticalComponent: string;
  installedDate: string;
}

export interface SensorDataPoint {
  timestamp: string; // ISO or label (e.g. "-36h", "-24h", "Now")
  hourOffset: number; // -36 to 0
  vibration: number; // mm/s
  vibrationBaseline: number; // mm/s
  temperature: number; // °C
  temperatureBaseline: number; // °C
  isAnomalyPeriod?: boolean;
}

export interface AgentRunStep {
  id: string;
  time: string;
  title: string;
  detail: string;
  agentName: 'Monitoring Agent' | 'Investigation Agent' | 'Engineering Knowledge Agent' | 'Predictive Maintenance Agent' | 'Maintenance Agent';
  status: 'completed' | 'active' | 'pending';
  badge?: string;
  evidenceRefId?: string;
}

export interface AgentStatus {
  name: string;
  role: string;
  status: 'completed' | 'active' | 'pending';
  lastAction?: string;
}

export interface EvidenceSource {
  id: string;
  title: string;
  category: 'Historical behaviour' | 'Correlated signal' | 'Engineering procedure';
  summary: string;
  documentTitle: string;
  documentCode: string;
  section: string;
  relevanceScore: number;
  retrievedPassage: string;
  whyItMatters: string;
  usedByAgent: string;
  date?: string;
}

export interface ProbableCause {
  cause: string;
  probability: number; // 0-100 percentage
}

export interface Incident {
  id: string;
  assetId: string;
  assetName: string;
  component: string;
  title: string;
  detectedAt: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  priority: 'Low' | 'Medium' | 'High';
  status: IncidentState;
  healthScore: number;
  failureRisk: 'Low' | 'Moderate' | 'Elevated' | 'Critical';
  deterioration: 'Stable' | 'Slow' | 'Progressive' | 'Rapid';
  recommendedInspectionWindow: string;
  probableCauses: ProbableCause[];
  inspectionScope: string[];
  engineerApprovedBy?: string;
  engineerApprovedAt?: string;
  engineerComment?: string;
}

export interface WorkOrder {
  id: string;
  incidentId: string;
  assetId: string;
  assetName: string;
  component: string;
  priority: 'Low' | 'Medium' | 'High';
  issue: string;
  inspectionScope: string[];
  department: string;
  targetCompletion: string;
  procedureCode: string;
  procedureName: string;
  status: 'Awaiting Technician Assignment' | 'Technician Assigned' | 'Inspection In Progress' | 'Inspection Completed';
  assignedTechnician?: string;
  createdAt: string;
  completedAt?: string;
}

export interface InspectionChecklistItem {
  id: string;
  label: string;
  description: string;
  status: 'not_started' | 'pass' | 'attention_required';
  notes?: string;
}

export interface InspectionSubmission {
  technicianName: string;
  completedAt: string;
  checklist: InspectionChecklistItem[];
  findings: string;
  correctiveAction: string;
  scheduledFollowUp?: string;
}

export interface KnowledgeDocument {
  id: string;
  code: string;
  title: string;
  type: 'Maintenance Manual' | 'Equipment Manual' | 'Standard Operating Procedure' | 'Maintenance Report' | 'Historical Incident';
  version: string;
  lastUpdated: string;
  status: 'Active' | 'Archived' | 'Draft';
  author: string;
  summary: string;
  sections: {
    sectionNumber: string;
    heading: string;
    content: string;
  }[];
}

export interface AIQueryResponse {
  question: string;
  answer: string;
  telemetryEvidence?: { label: string; value: string }[];
  sources: { title: string; code: string; section: string; relevance: number }[];
  suggestedFollowUps?: string[];
}
