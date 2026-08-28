import {
  Asset,
  SensorDataPoint,
  AgentRunStep,
  AgentStatus,
  EvidenceSource,
  Incident,
  WorkOrder,
  InspectionChecklistItem,
  KnowledgeDocument,
  AIQueryResponse,
} from './types';

export const INITIAL_ASSETS: Asset[] = [
  {
    id: 'TWR-01',
    name: 'Tower 01',
    location: 'Sector North - Line A',
    type: 'High-Tension Transmission Pylon',
    status: 'Operational',
    health: 94,
    vibration: 2.1,
    vibrationBaseline: 2.0,
    temperature: 42,
    temperatureBaseline: 41,
    stress: 'Normal',
    alignment: 'Nominal',
    lastMaintenanceDays: 24,
    lastMaintenanceDate: '2026-08-04',
    trend: 'stable',
    criticalComponent: 'Primary Insulator Stacks',
    installedDate: '2021-03-15',
  },
  {
    id: 'TWR-02',
    name: 'Tower 02',
    location: 'Sector North - Line A',
    type: 'High-Tension Transmission Pylon',
    status: 'Operational',
    health: 91,
    vibration: 2.4,
    vibrationBaseline: 2.3,
    temperature: 44,
    temperatureBaseline: 43,
    stress: 'Normal',
    alignment: 'Nominal',
    lastMaintenanceDays: 41,
    lastMaintenanceDate: '2026-07-18',
    trend: 'stable',
    criticalComponent: 'Tension Assembly T02',
    installedDate: '2021-03-18',
  },
  {
    id: 'TWR-03',
    name: 'Tower 03',
    location: 'Central Ridge - Ridge B',
    type: 'High-Tension Transmission Pylon',
    status: 'Operational',
    health: 88,
    vibration: 3.1,
    vibrationBaseline: 3.0,
    temperature: 46,
    temperatureBaseline: 45,
    stress: 'Normal',
    alignment: 'Nominal',
    lastMaintenanceDays: 62,
    lastMaintenanceDate: '2026-06-27',
    trend: 'stable',
    criticalComponent: 'Damper Array D09',
    installedDate: '2021-04-02',
  },
  {
    id: 'TWR-04',
    name: 'Tower 04',
    location: 'South Valley - Line C',
    type: 'High-Tension Transmission Pylon',
    status: 'Warning',
    health: 68,
    vibration: 7.8,
    vibrationBaseline: 6.62,
    temperature: 68,
    temperatureBaseline: 52,
    stress: 'Normal',
    alignment: 'Slight deviation',
    lastMaintenanceDays: 94,
    lastMaintenanceDate: '2026-05-26',
    trend: 'increasing',
    criticalComponent: 'Bearing Assembly B17',
    installedDate: '2020-11-10',
  },
  {
    id: 'TWR-05',
    name: 'Tower 05',
    location: 'South Valley - Terminal',
    type: 'High-Tension Substation Feed Pylon',
    status: 'Operational',
    health: 96,
    vibration: 1.8,
    vibrationBaseline: 1.8,
    temperature: 39,
    temperatureBaseline: 39,
    stress: 'Normal',
    alignment: 'Nominal',
    lastMaintenanceDays: 12,
    lastMaintenanceDate: '2026-08-16',
    trend: 'stable',
    criticalComponent: 'Busbar Coupling C01',
    installedDate: '2022-01-20',
  },
];

// 36-hour continuous deterministic telemetry dataset for Tower 04
// Shows steady baseline, then gradual +17.8% deviation starting ~36 hours ago to 7.8 mm/s
export const TOWER_04_36H_TELEMETRY: SensorDataPoint[] = [
  { timestamp: '-36h (10:00)', hourOffset: -36, vibration: 6.62, vibrationBaseline: 6.60, temperature: 52.1, temperatureBaseline: 52.0 },
  { timestamp: '-33h (13:00)', hourOffset: -33, vibration: 6.65, vibrationBaseline: 6.61, temperature: 52.8, temperatureBaseline: 52.0 },
  { timestamp: '-30h (16:00)', hourOffset: -30, vibration: 6.71, vibrationBaseline: 6.60, temperature: 53.4, temperatureBaseline: 52.0 },
  { timestamp: '-27h (19:00)', hourOffset: -27, vibration: 6.80, vibrationBaseline: 6.62, temperature: 54.2, temperatureBaseline: 52.0 },
  { timestamp: '-24h (22:00)', hourOffset: -24, vibration: 6.94, vibrationBaseline: 6.61, temperature: 56.0, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: '-21h (01:00)', hourOffset: -21, vibration: 7.08, vibrationBaseline: 6.60, temperature: 57.5, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: '-18h (04:00)', hourOffset: -18, vibration: 7.22, vibrationBaseline: 6.62, temperature: 59.8, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: '-15h (07:00)', hourOffset: -15, vibration: 7.35, vibrationBaseline: 6.61, temperature: 61.2, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: '-12h (10:00)', hourOffset: -12, vibration: 7.48, vibrationBaseline: 6.60, temperature: 63.0, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: '-9h (13:00)', hourOffset: -9, vibration: 7.59, vibrationBaseline: 6.63, temperature: 64.9, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: '-6h (16:00)', hourOffset: -6, vibration: 7.68, vibrationBaseline: 6.61, temperature: 66.3, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: '-3h (19:00)', hourOffset: -3, vibration: 7.74, vibrationBaseline: 6.60, temperature: 67.4, temperatureBaseline: 52.0, isAnomalyPeriod: true },
  { timestamp: 'Now (10:21)', hourOffset: 0, vibration: 7.80, vibrationBaseline: 6.62, temperature: 68.0, temperatureBaseline: 52.0, isAnomalyPeriod: true },
];

export const INITIAL_INCIDENT: Incident = {
  id: 'INV-2026-0047',
  assetId: 'TWR-04',
  assetName: 'Tower 04',
  component: 'Bearing Assembly B17',
  title: 'Abnormal vibration pattern and concurrent thermal elevation detected',
  detectedAt: '2026-08-28 10:21:43 UTC',
  severity: 'High',
  priority: 'High',
  status: 'AWAITING_ENGINEER_APPROVAL',
  healthScore: 68,
  failureRisk: 'Elevated',
  deterioration: 'Progressive',
  recommendedInspectionWindow: 'Within 24–48 hours',
  probableCauses: [
    { cause: 'Bearing degradation', probability: 78 },
    { cause: 'Alignment deviation', probability: 16 },
    { cause: 'Structural vibration transfer', probability: 6 },
  ],
  inspectionScope: [
    'Bearing condition and race acoustic profile',
    'Radial and axial alignment deviation',
    'Mounting torque and harmonic resonance dampers',
    'Lubrication viscosity and particulate contamination',
  ],
};

export const INITIAL_AGENT_STEPS: AgentRunStep[] = [
  {
    id: 'step-1',
    time: '10:21:43',
    title: 'ANOMALY DETECTED',
    detail: 'Continuous telemetry stream crossed statistical variance threshold on sensor VIB-T04-B17.',
    agentName: 'Monitoring Agent',
    status: 'completed',
    badge: 'Threshold Alert',
  },
  {
    id: 'step-2',
    time: '10:21:44',
    title: 'BASELINE DEVIATION CONFIRMED',
    detail: 'Vibration increased 17.8% over 36h (6.62 → 7.80 mm/s). Temperature rose 16°C above thermal baseline.',
    agentName: 'Monitoring Agent',
    status: 'completed',
    badge: '+17.8% Dev / 36h',
  },
  {
    id: 'step-3',
    time: '10:21:47',
    title: 'HISTORICAL PATTERNS ANALYZED',
    detail: 'Cross-referenced 4,200 operating hours. Detected signature matching micro-spalling in raceway.',
    agentName: 'Investigation Agent',
    status: 'completed',
    badge: 'Pattern Match 91%',
    evidenceRefId: 'ev-01',
  },
  {
    id: 'step-4',
    time: '10:21:51',
    title: 'MAINTENANCE HISTORY RETRIEVED',
    detail: '3 relevant records located. Last scheduled inspection conducted 94 days ago (Report 2026-01-12).',
    agentName: 'Investigation Agent',
    status: 'completed',
    badge: '3 Records Synced',
    evidenceRefId: 'ev-02',
  },
  {
    id: 'step-5',
    time: '10:21:55',
    title: 'ENGINEERING PROCEDURE MATCHED',
    detail: 'Correlated failure mode to Standard Engineering Procedure MP-B17-04 (Bearing Assembly Protocol).',
    agentName: 'Engineering Knowledge Agent',
    status: 'completed',
    badge: 'MP-B17-04 §4.2',
    evidenceRefId: 'ev-03',
  },
  {
    id: 'step-6',
    time: '10:21:58',
    title: 'RISK ASSESSMENT COMPLETE',
    detail: 'Failure Risk: Elevated. Deterioration: Progressive. Generated 4-point scope for physical dispatch.',
    agentName: 'Predictive Maintenance Agent',
    status: 'completed',
    badge: 'Elevated Risk',
  },
  {
    id: 'step-7',
    time: '10:22:02',
    title: 'WORK ORDER PREPARED',
    detail: 'Pre-populated Work Order WO-2026-0047. Routing to Mechanical Maintenance queue upon approval.',
    agentName: 'Maintenance Agent',
    status: 'active',
    badge: 'Awaiting Sign-off',
  },
];

export const AGENTS_STATUS_LIST: AgentStatus[] = [
  {
    name: 'Monitoring Agent',
    role: 'Real-time telemetry ingestion & anomaly detection',
    status: 'completed',
    lastAction: 'Threshold breach confirmed (7.8 mm/s)',
  },
  {
    name: 'Investigation Agent',
    role: 'Signal correlation & historical baseline comparison',
    status: 'completed',
    lastAction: 'Historical pattern match identified (91%)',
  },
  {
    name: 'Engineering Knowledge Agent',
    role: 'RAG retrieval across technical manuals & SOPs',
    status: 'completed',
    lastAction: 'Matched Procedure MP-B17-04 §4.2',
  },
  {
    name: 'Predictive Maintenance Agent',
    role: 'Degradation curve & inspection timeframe synthesis',
    status: 'completed',
    lastAction: 'Risk estimated: Elevated (24–48h window)',
  },
  {
    name: 'Maintenance Agent',
    role: 'Work order dispatch & workflow orchestration',
    status: 'active',
    lastAction: 'Awaiting Engineer Approval for WO-2026-0047',
  },
];

export const TRACEABLE_EVIDENCE: EvidenceSource[] = [
  {
    id: 'ev-01',
    title: 'Historical Behaviour Correlation',
    category: 'Historical behaviour',
    summary: 'Similar vibration pattern observed before previous bearing maintenance in Q1.',
    documentTitle: 'Maintenance Report 2026-01-12',
    documentCode: 'MR-2026-0112',
    section: 'Section 3.1 — Harmonic Analysis & Bearing Wear',
    relevanceScore: 94,
    retrievedPassage:
      'During the January 2026 cycle on Tower 04, a sustained harmonic peak at 2.4x rotational frequency accompanied by a steady 0.3 mm/s/week drift preceded micro-fatigue on the outer raceway of Bearing Assembly B17. Prompt replacement prevented housing distortion.',
    whyItMatters:
      'Establishes precedent that Tower 04 bearing assemblies exhibit early vibration elevation before audible distress, proving high probability of internal bearing wear rather than external structural load.',
    usedByAgent: 'Investigation Agent',
    date: '2026-01-12',
  },
  {
    id: 'ev-02',
    title: 'Correlated Thermal & Vibration Telemetry',
    category: 'Correlated signal',
    summary: 'Bearing temperature is increasing concurrently alongside vibration elevation (+16°C).',
    documentTitle: 'Tower 04 Sensor History & Telemetry Log',
    documentCode: 'TLOG-T04-2026',
    section: 'Channel 4B — Telemetry Correlation Matrix',
    relevanceScore: 89,
    retrievedPassage:
      'Thermal sensor TH-T04-B17 registered 68.0°C against a nominal operating envelope of 48–54°C under current ambient conditions (19°C ambient). Cross-channel Pearson correlation between vibration velocity (mm/s) and bearing housing temperature is r = 0.88.',
    whyItMatters:
      'Concurrent temperature elevation rules out pure sensor calibration drift or transient wind gusts, confirming mechanical friction buildup within the bearing envelope.',
    usedByAgent: 'Investigation Agent',
    date: '2026-08-28',
  },
  {
    id: 'ev-03',
    title: 'Standard Engineering Procedure Compliance',
    category: 'Engineering procedure',
    summary: 'Procedure MP-B17-04 recommends physical bearing and alignment inspection within 48h when vibration exceeds 7.5 mm/s.',
    documentTitle: 'Bearing Maintenance Manual',
    documentCode: 'MP-B17-04',
    section: 'Section 4.2 — Bearing Inspection & Action Thresholds',
    relevanceScore: 91,
    retrievedPassage:
      'For high-load transmission bearing assemblies (Class B17), root-mean-square vibration velocity > 7.5 mm/s sustained over >12 operating hours mandates immediate field physical inspection within 24–48 hours. Scope must encompass axial alignment, mounting torque, raceway condition, and lubricant particulate analysis.',
    whyItMatters:
      'Provides the formal engineering authorization and standard scope for issuing work order WO-2026-0047 to the Mechanical Maintenance division.',
    usedByAgent: 'Engineering Knowledge Agent',
    date: '2025-11-15',
  },
];

export const KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  {
    id: 'doc-01',
    code: 'MP-B17-04',
    title: 'Bearing Maintenance Manual — Class B17 Assemblies',
    type: 'Maintenance Manual',
    version: 'v4.2',
    lastUpdated: '2025-11-15',
    status: 'Active',
    author: 'Chief Mechanical Systems Engineer',
    summary: 'Comprehensive maintenance, inspection thresholds, and replacement protocols for high-tension pylon bearing assemblies.',
    sections: [
      {
        sectionNumber: '4.1',
        heading: 'Normal Operating Baseline & Variance Limits',
        content:
          'Nominal root-mean-square vibration velocity for B17 assemblies is 2.0 to 6.6 mm/s under standard dynamic line tension. Operating temperatures should not exceed 35°C above ambient temperature under 100% nominal electrical load.',
      },
      {
        sectionNumber: '4.2',
        heading: 'Bearing Inspection & Action Thresholds',
        content:
          'For high-load transmission bearing assemblies (Class B17), root-mean-square vibration velocity > 7.5 mm/s sustained over >12 operating hours mandates immediate field physical inspection within 24–48 hours. Scope must encompass axial alignment, mounting torque, raceway condition, and lubricant particulate analysis.',
      },
      {
        sectionNumber: '5.3',
        heading: 'Corrective Action Protocol for Spalling',
        content:
          'If visual or acoustic evidence of raceway spalling is observed during inspection, the technician must document wear depth. If wear exceeds 0.2mm, schedule immediate replacement in the subsequent 72h window; if under 0.2mm, schedule replacement during next planned maintenance cycle.',
      },
    ],
  },
  {
    id: 'doc-02',
    code: 'TEM-04',
    title: 'Tower Equipment Manual — High-Tension Pylon Series',
    type: 'Equipment Manual',
    version: 'v3.1',
    lastUpdated: '2025-08-10',
    status: 'Active',
    author: 'Structural Engineering Directorate',
    summary: 'Structural specifications, load distribution diagrams, and torque specifications for Tower 01 through Tower 05 pylons.',
    sections: [
      {
        sectionNumber: '2.4',
        heading: 'Mechanical Dampers & Harmonic Suppression',
        content:
          'Stockbridge-type dampers are tuned to dissipate 12–35 Hz line flutter. Harmonic transfer from cross-arms into bearing housing B17 is normally mitigated by elastomeric isolator pads torqued to 280 Nm.',
      },
      {
        sectionNumber: '6.1',
        heading: 'Environmental Limits & Thermal Envelopes',
        content:
          'Maximum structural operating temperature is 85°C. Continuous operation with bearing assembly temperature >70°C will rapidly accelerate grease oxidation and shorten L10 life by up to 60%.',
      },
    ],
  },
  {
    id: 'doc-03',
    code: 'SOP-MECH-07',
    title: 'Standard Operating Procedure — Field Inspection & Diagnostic Checklist',
    type: 'Standard Operating Procedure',
    version: 'v2.0',
    lastUpdated: '2026-02-01',
    status: 'Active',
    author: 'Operations & Safety Division',
    summary: 'Safety protocol, diagnostic tooling, and 4-point verification steps for physical field technicians.',
    sections: [
      {
        sectionNumber: '1.0',
        heading: 'Safety Isolation & Lockout-Tagout',
        content:
          'Prior to accessing bearing housing B17 on Tower 04, ensure ground bonding straps are attached and electrical clearances of minimum 4.5m are maintained from line conductors.',
      },
      {
        sectionNumber: '3.2',
        heading: 'Field Diagnostic Checklist Steps',
        content:
          'Technicians must evaluate: (1) Bearing race surface condition, (2) Radial/axial alignment using dial indicator, (3) Mounting bolt torque (spec 280 Nm), and (4) Lubricant grease clarity and thermal degradation.',
      },
    ],
  },
  {
    id: 'doc-04',
    code: 'MR-2026-0112',
    title: 'Previous Maintenance Report — Tower 04 Q1 Overhaul',
    type: 'Maintenance Report',
    version: 'Final',
    lastUpdated: '2026-01-12',
    status: 'Archived',
    author: 'Senior Field Technician M. Vance',
    summary: 'Detailed records of the January 2026 scheduled maintenance on Tower 04 including bearing inspection and grease flush.',
    sections: [
      {
        sectionNumber: '3.1',
        heading: 'Harmonic Analysis & Bearing Wear',
        content:
          'During the January 2026 cycle on Tower 04, a sustained harmonic peak at 2.4x rotational frequency accompanied by a steady 0.3 mm/s/week drift preceded micro-fatigue on the outer raceway of Bearing Assembly B17. Prompt replacement prevented housing distortion.',
      },
      {
        sectionNumber: '4.0',
        heading: 'Post-Maintenance Verification',
        content:
          'Post-replacement baseline vibration settled at 6.60 mm/s at 50°C. Grease flush with Mobilith SHC 220 completed. Next inspection target recommended within 90–120 days.',
      },
    ],
  },
  {
    id: 'doc-05',
    code: 'INC-2026-0019',
    title: 'Historical Incident Report — Tower 02 Vibration Trip',
    type: 'Historical Incident',
    version: 'Final',
    lastUpdated: '2026-03-04',
    status: 'Archived',
    author: 'Incident Review Board',
    summary: 'Root cause analysis of unmitigated bearing wear leading to automated circuit breaker trip on Line A.',
    sections: [
      {
        sectionNumber: '2.1',
        heading: 'Incident Progression',
        content:
          'Vibration exceeded 8.5 mm/s over 48 hours without timely physical inspection, resulting in catastrophic cage failure and emergency line de-energization.',
      },
      {
        sectionNumber: '5.0',
        heading: 'Corrective Recommendation',
        content:
          'Mandate automated AI investigation and early work order generation whenever sustained baseline deviation exceeds +15% over a 36-hour window.',
      },
    ],
  },
];

export const INITIAL_WORK_ORDER: WorkOrder = {
  id: 'WO-2026-0047',
  incidentId: 'INV-2026-0047',
  assetId: 'TWR-04',
  assetName: 'Tower 04',
  component: 'Bearing Assembly B17',
  priority: 'High',
  issue: 'Abnormal vibration (7.8 mm/s, +17.8% over 36h) and concurrent thermal elevation (68°C)',
  inspectionScope: [
    'Bearing condition & raceway acoustic profiling',
    'Radial and axial alignment verification',
    'Mounting bolt torque check (280 Nm)',
    'Lubricant viscosity and thermal degradation audit',
  ],
  department: 'Mechanical Maintenance',
  targetCompletion: 'Within 48 hours (by 2026-08-30 10:00 UTC)',
  procedureCode: 'MP-B17-04',
  procedureName: 'Bearing Inspection & Action Protocol §4.2',
  status: 'Awaiting Technician Assignment',
  createdAt: '2026-08-28 10:22:04 UTC',
};

export const INITIAL_CHECKLIST: InspectionChecklistItem[] = [
  {
    id: 'chk-1',
    label: 'Bearing Race & Acoustic Condition',
    description: 'Inspect outer/inner raceway for micro-spalling, pitting, or acoustic frequency distortion.',
    status: 'not_started',
  },
  {
    id: 'chk-2',
    label: 'Radial & Axial Alignment Check',
    description: 'Verify shaft alignment using precision dial gauge (tolerance < 0.05 mm).',
    status: 'not_started',
  },
  {
    id: 'chk-3',
    label: 'Mounting Bolts & Harmonic Damper Torque',
    description: 'Verify all 8 mounting bolts meet 280 Nm torque specification.',
    status: 'not_started',
  },
  {
    id: 'chk-4',
    label: 'Lubricant Quality & Seal Integrity',
    description: 'Inspect Mobilith SHC 220 grease for thermal discoloration and particulate contamination.',
    status: 'not_started',
  },
];

export const AI_KNOWLEDGE_QUERIES: AIQueryResponse[] = [
  {
    question: 'Why is Tower 04 high risk?',
    answer:
      'Tower 04 is classified as elevated risk because vibration has increased +17.8% over the previous 36 hours (rising to 7.8 mm/s against a 6.62 mm/s baseline) and bearing temperature is rising concurrently to 68°C. This combination matches historical failure patterns for Bearing Assembly B17.',
    telemetryEvidence: [
      { label: 'Current Vibration', value: '7.8 mm/s (+17.8%)' },
      { label: 'Bearing Temperature', value: '68°C (+16°C above baseline)' },
      { label: 'Days Since Maintenance', value: '94 days' },
      { label: 'Health Score', value: '68 / 100' },
    ],
    sources: [
      { title: 'Bearing Maintenance Manual', code: 'MP-B17-04', section: '§4.2 Action Thresholds', relevance: 94 },
      { title: 'Maintenance Report 2026-01-12', code: 'MR-2026-0112', section: '§3.1 Harmonic Analysis', relevance: 91 },
      { title: 'Tower 04 Telemetry Log', code: 'TLOG-T04-2026', section: 'Channel 4B', relevance: 89 },
    ],
    suggestedFollowUps: [
      'What engineering procedure applies to Tower 04?',
      'Which assets require attention today?',
      'Show anomalies from the last seven days.',
    ],
  },
  {
    question: 'Which assets require attention today?',
    answer:
      'Currently, 1 of 5 monitored assets requires immediate engineering attention: Tower 04 (Warning condition, health 68/100) with active Incident INV-2026-0047. Towers 01, 02, 03, and 05 are operating nominally with health scores between 88 and 96.',
    telemetryEvidence: [
      { label: 'Total Assets', value: '5 Monitored' },
      { label: 'Warning Assets', value: '1 (Tower 04)' },
      { label: 'Critical Assets', value: '0' },
      { label: 'Fleet Average Health', value: '87.4 / 100' },
    ],
    sources: [
      { title: 'Infrastructure Fleet Status', code: 'FLEET-OPS-2026', section: 'Active Grid Health', relevance: 98 },
    ],
    suggestedFollowUps: [
      'Why is Tower 04 high risk?',
      'What maintenance is due this week?',
    ],
  },
  {
    question: 'Show anomalies from the last seven days.',
    answer:
      'Over the past 7 days, exactly one anomalous signature was recorded: Anomaly ID INV-2026-0047 detected on 2026-08-28 at 10:21:43 UTC on Tower 04. No electrical trips or insulator arcing anomalies were detected on Lines A, B, or C.',
    telemetryEvidence: [
      { label: 'Detected Anomalies', value: '1 Event' },
      { label: 'Mean Time to Detect (MTTD)', value: '1.2 seconds' },
      { label: 'AI Investigation Status', value: 'Complete' },
    ],
    sources: [
      { title: 'Historical Incident Report', code: 'INC-2026-0019', section: '§5.0 Anomaly Triggers', relevance: 87 },
    ],
    suggestedFollowUps: [
      'Why is Tower 04 high risk?',
      'What procedure is linked to this anomaly?',
    ],
  },
  {
    question: 'What maintenance is due this week?',
    answer:
      'Urgent inspection WO-2026-0047 for Tower 04 is due within 48 hours (Procedure MP-B17-04). Routine scheduled maintenance for Tower 03 is planned for Q3 cycle (currently 62 days since last overhaul).',
    telemetryEvidence: [
      { label: 'Urgent Work Orders', value: 'WO-2026-0047 (Tower 04)' },
      { label: 'Routine Queued', value: 'TWR-03 (62 days)' },
      { label: 'Target Completion', value: '< 48 Hours' },
    ],
    sources: [
      { title: 'Bearing Maintenance Manual', code: 'MP-B17-04', section: '§4.2 Dispatch Rules', relevance: 92 },
    ],
    suggestedFollowUps: [
      'Generate the monthly infrastructure health report.',
      'Why is Tower 04 high risk?',
    ],
  },
  {
    question: 'Generate the monthly infrastructure health report.',
    answer:
      'Monthly Infrastructure Summary: 5 High-Tension assets monitored. Fleet reliability index is 99.4%. 1 active bearing wear anomaly isolated on Tower 04 prior to structural escalation. Mean vibration index across nominal units is 2.35 mm/s.',
    telemetryEvidence: [
      { label: 'Fleet Reliability', value: '99.4%' },
      { label: 'Total Operating Hours', value: '3,600 hrs' },
      { label: 'Open Work Orders', value: '1 (WO-2026-0047)' },
    ],
    sources: [
      { title: 'Infrastructure Operations Log', code: 'OPS-MONTHLY-2026-08', section: 'Executive Summary', relevance: 95 },
    ],
    suggestedFollowUps: [
      'Why is Tower 04 high risk?',
      'Which assets require attention today?',
    ],
  },
];
