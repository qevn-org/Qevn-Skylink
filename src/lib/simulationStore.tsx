'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Asset,
  Incident,
  IncidentState,
  WorkOrder,
  AgentRunStep,
  AgentStatus,
  EvidenceSource,
  InspectionChecklistItem,
  InspectionSubmission,
  KnowledgeDocument,
} from './types';
import {
  INITIAL_ASSETS,
  INITIAL_INCIDENT,
  INITIAL_AGENT_STEPS,
  AGENTS_STATUS_LIST,
  TRACEABLE_EVIDENCE,
  KNOWLEDGE_DOCUMENTS,
  INITIAL_WORK_ORDER,
  INITIAL_CHECKLIST,
} from './simulationData';

interface SimulationContextType {
  incidentState: IncidentState;
  assets: Asset[];
  incident: Incident;
  agentSteps: AgentRunStep[];
  agentsStatus: AgentStatus[];
  evidenceList: EvidenceSource[];
  knowledgeDocs: KnowledgeDocument[];
  workOrder: WorkOrder;
  checklist: InspectionChecklistItem[];
  inspectionSubmission: InspectionSubmission | null;
  selectedEvidenceForDrawer: EvidenceSource | null;
  selectedDocForDrawer: KnowledgeDocument | null;
  isAskAIOpen: boolean;
  isEngineeringModalOpen: boolean;
  isSimulatingLive: boolean;
  liveSimulationStep: number;
  
  // Actions
  simulateAnomalyLive: () => void;
  resetDemo: () => void;
  resetToNormal: () => void;
  jumpToState: (state: IncidentState) => void;
  approveRecommendation: (comment?: string) => void;
  requestFurtherInvestigation: () => void;
  addEngineerComment: (comment: string) => void;
  assignTechnician: (techName?: string) => void;
  startInspection: () => void;
  updateChecklistItem: (id: string, status: 'pass' | 'attention_required', notes?: string) => void;
  submitInspection: (finding: string, action: string, followUp?: string) => void;
  openEvidenceDrawer: (evidenceIdOrItem: string | EvidenceSource) => void;
  openDocDrawer: (docIdOrItem: string | KnowledgeDocument) => void;
  closeRAGDrawer: () => void;
  setIsAskAIOpen: (open: boolean) => void;
  setIsEngineeringModalOpen: (open: boolean) => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [incidentState, setIncidentState] = useState<IncidentState>('AWAITING_ENGINEER_APPROVAL');
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [incident, setIncident] = useState<Incident>(INITIAL_INCIDENT);
  const [agentSteps, setAgentSteps] = useState<AgentRunStep[]>(INITIAL_AGENT_STEPS);
  const [agentsStatus, setAgentsStatus] = useState<AgentStatus[]>(AGENTS_STATUS_LIST);
  const [evidenceList] = useState<EvidenceSource[]>(TRACEABLE_EVIDENCE);
  const [knowledgeDocs] = useState<KnowledgeDocument[]>(KNOWLEDGE_DOCUMENTS);
  const [workOrder, setWorkOrder] = useState<WorkOrder>(INITIAL_WORK_ORDER);
  const [checklist, setChecklist] = useState<InspectionChecklistItem[]>(INITIAL_CHECKLIST);
  const [inspectionSubmission, setInspectionSubmission] = useState<InspectionSubmission | null>(null);
  
  const [selectedEvidenceForDrawer, setSelectedEvidenceForDrawer] = useState<EvidenceSource | null>(null);
  const [selectedDocForDrawer, setSelectedDocForDrawer] = useState<KnowledgeDocument | null>(null);
  const [isAskAIOpen, setIsAskAIOpen] = useState<boolean>(false);
  const [isEngineeringModalOpen, setIsEngineeringModalOpen] = useState<boolean>(false);
  
  const [isSimulatingLive, setIsSimulatingLive] = useState<boolean>(false);
  const [liveSimulationStep, setLiveSimulationStep] = useState<number>(0);

  // Synchronize asset status based on state
  useEffect(() => {
    setAssets((prev) =>
      prev.map((asset) => {
        if (asset.id === 'TWR-04') {
          if (incidentState === 'NORMAL') {
            return {
              ...asset,
              status: 'Operational',
              health: 95,
              vibration: 2.2,
              temperature: 44,
              trend: 'stable',
              alignment: 'Nominal',
            };
          } else if (incidentState === 'RESOLVED' || incidentState === 'INSPECTION_COMPLETED') {
            return {
              ...asset,
              status: 'Operational',
              health: 92,
              vibration: 2.3,
              temperature: 46,
              trend: 'stable',
              lastMaintenanceDays: 0,
              lastMaintenanceDate: '2026-08-28',
              alignment: 'Nominal',
            };
          } else {
            return {
              ...asset,
              status: 'Warning',
              health: 68,
              vibration: 7.8,
              temperature: 68,
              trend: 'increasing',
              alignment: 'Slight deviation',
            };
          }
        }
        return asset;
      })
    );

    setIncident((prev) => ({
      ...prev,
      status: incidentState,
    }));
  }, [incidentState]);

  // Live simulation ticker for running anomaly from step 0
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSimulatingLive) {
      if (liveSimulationStep === 0) {
        // Step 0: Normal to Anomaly Detected
        setIncidentState('ANOMALY_DETECTED');
        setAgentSteps(INITIAL_AGENT_STEPS.slice(0, 2));
        setAgentsStatus([
          { name: 'Monitoring Agent', role: 'Real-time telemetry ingestion', status: 'active', lastAction: 'Detecting vibration spike on TWR-04' },
          { name: 'Investigation Agent', role: 'Signal correlation', status: 'pending' },
          { name: 'Engineering Knowledge Agent', role: 'RAG retrieval', status: 'pending' },
          { name: 'Predictive Maintenance Agent', role: 'Degradation curve', status: 'pending' },
          { name: 'Maintenance Agent', role: 'Workflow orchestration', status: 'pending' },
        ]);
        timer = setTimeout(() => setLiveSimulationStep(1), 1800);
      } else if (liveSimulationStep === 1) {
        // Step 1: Investigation Agent runs
        setIncidentState('INVESTIGATION_RUNNING');
        setAgentSteps(INITIAL_AGENT_STEPS.slice(0, 4));
        setAgentsStatus([
          { name: 'Monitoring Agent', role: 'Real-time telemetry ingestion', status: 'completed', lastAction: 'Confirmed baseline breach +17.8%' },
          { name: 'Investigation Agent', role: 'Signal correlation', status: 'active', lastAction: 'Analyzing 4,200h operating history...' },
          { name: 'Engineering Knowledge Agent', role: 'RAG retrieval', status: 'pending' },
          { name: 'Predictive Maintenance Agent', role: 'Degradation curve', status: 'pending' },
          { name: 'Maintenance Agent', role: 'Workflow orchestration', status: 'pending' },
        ]);
        timer = setTimeout(() => setLiveSimulationStep(2), 2200);
      } else if (liveSimulationStep === 2) {
        // Step 2: Knowledge Agent & Predictive Agent run
        setAgentSteps(INITIAL_AGENT_STEPS.slice(0, 6));
        setAgentsStatus([
          { name: 'Monitoring Agent', role: 'Real-time telemetry ingestion', status: 'completed', lastAction: 'Confirmed baseline breach +17.8%' },
          { name: 'Investigation Agent', role: 'Signal correlation', status: 'completed', lastAction: 'Historical pattern matched (91%)' },
          { name: 'Engineering Knowledge Agent', role: 'RAG retrieval', status: 'completed', lastAction: 'Matched Procedure MP-B17-04 §4.2' },
          { name: 'Predictive Maintenance Agent', role: 'Degradation curve', status: 'active', lastAction: 'Synthesizing 24–48h window...' },
          { name: 'Maintenance Agent', role: 'Workflow orchestration', status: 'pending' },
        ]);
        timer = setTimeout(() => setLiveSimulationStep(3), 2000);
      } else if (liveSimulationStep === 3) {
        // Step 3: Assessment Ready -> Awaiting Engineer Approval
        setIncidentState('AWAITING_ENGINEER_APPROVAL');
        setAgentSteps(INITIAL_AGENT_STEPS);
        setAgentsStatus(AGENTS_STATUS_LIST);
        setIsSimulatingLive(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isSimulatingLive, liveSimulationStep]);

  const simulateAnomalyLive = () => {
    // Reset to normal first then begin live stepping
    setIncidentState('NORMAL');
    setLiveSimulationStep(0);
    setIsSimulatingLive(true);
  };

  const resetToNormal = () => {
    setIsSimulatingLive(false);
    setIncidentState('NORMAL');
    setAgentSteps([]);
    setAgentsStatus([
      { name: 'Monitoring Agent', role: 'Real-time telemetry ingestion', status: 'active', lastAction: 'Streaming 5 nominal nodes' },
      { name: 'Investigation Agent', role: 'Signal correlation', status: 'pending' },
      { name: 'Engineering Knowledge Agent', role: 'RAG retrieval', status: 'pending' },
      { name: 'Predictive Maintenance Agent', role: 'Degradation curve', status: 'pending' },
      { name: 'Maintenance Agent', role: 'Workflow orchestration', status: 'pending' },
    ]);
  };

  const resetDemo = () => {
    setIsSimulatingLive(false);
    setLiveSimulationStep(0);
    setIncidentState('AWAITING_ENGINEER_APPROVAL');
    setAssets(INITIAL_ASSETS);
    setIncident(INITIAL_INCIDENT);
    setAgentSteps(INITIAL_AGENT_STEPS);
    setAgentsStatus(AGENTS_STATUS_LIST);
    setWorkOrder(INITIAL_WORK_ORDER);
    setChecklist(INITIAL_CHECKLIST);
    setInspectionSubmission(null);
    setSelectedEvidenceForDrawer(null);
    setSelectedDocForDrawer(null);
    setIsEngineeringModalOpen(false);
  };

  const jumpToState = (targetState: IncidentState) => {
    setIsSimulatingLive(false);
    setIncidentState(targetState);
    if (targetState === 'NORMAL') {
      resetToNormal();
    } else if (targetState === 'APPROVED' || targetState === 'WORK_ORDER_CREATED') {
      setWorkOrder((prev) => ({ ...prev, status: 'Awaiting Technician Assignment' }));
    } else if (targetState === 'TECHNICIAN_ASSIGNED') {
      setWorkOrder((prev) => ({
        ...prev,
        status: 'Technician Assigned',
        assignedTechnician: 'Sarah Lin (Lead Mechanical Specialist)',
      }));
    } else if (targetState === 'INSPECTION_IN_PROGRESS') {
      setWorkOrder((prev) => ({
        ...prev,
        status: 'Inspection In Progress',
        assignedTechnician: 'Sarah Lin (Lead Mechanical Specialist)',
      }));
    } else if (targetState === 'INSPECTION_COMPLETED' || targetState === 'RESOLVED') {
      setWorkOrder((prev) => ({
        ...prev,
        status: 'Inspection Completed',
        assignedTechnician: 'Sarah Lin (Lead Mechanical Specialist)',
        completedAt: '2026-08-28 11:45:00 UTC',
      }));
      setChecklist([
        { id: 'chk-1', label: 'Bearing Race & Acoustic Condition', description: 'Minor raceway surface wear observed (under 0.12mm depth).', status: 'attention_required' },
        { id: 'chk-2', label: 'Radial & Axial Alignment Check', description: '0.03mm radial runout measured (within allowable 0.05mm spec).', status: 'pass' },
        { id: 'chk-3', label: 'Mounting Bolts & Harmonic Damper Torque', description: 'All 8 bolts verified at 280 Nm spec.', status: 'pass' },
        { id: 'chk-4', label: 'Lubricant Quality & Seal Integrity', description: 'Minor grease thermal discoloration. Seals intact.', status: 'pass' },
      ]);
      setInspectionSubmission({
        technicianName: 'Sarah Lin (Lead Mechanical Specialist - Badge #M409)',
        completedAt: '2026-08-28 11:45:00 UTC',
        checklist: [
          { id: 'chk-1', label: 'Bearing Race & Acoustic Condition', description: 'Minor raceway surface wear observed.', status: 'attention_required' },
          { id: 'chk-2', label: 'Radial & Axial Alignment Check', description: 'Radial runout 0.03mm.', status: 'pass' },
          { id: 'chk-3', label: 'Mounting Bolts & Harmonic Damper Torque', description: 'Torque verified 280 Nm.', status: 'pass' },
          { id: 'chk-4', label: 'Lubricant Quality & Seal Integrity', description: 'Grease replaced with Mobilith SHC 220.', status: 'pass' },
        ],
        findings: 'Minor bearing wear observed on outer raceway. Alignment within acceptable tolerance (< 0.03 mm). Lubricant replenishment performed.',
        correctiveAction: 'Schedule bearing replacement during next planned maintenance window (Q4 scheduled overhaul). Continuous vibration monitoring resumed.',
        scheduledFollowUp: '2026-11-15 (Q4 Turnaround)',
      });
    }
  };

  const approveRecommendation = (comment?: string) => {
    setIncident((prev) => ({
      ...prev,
      engineerApprovedBy: 'Alexandre Mercer (Chief Operations Engineer)',
      engineerApprovedAt: '2026-08-28 10:24:12 UTC',
      engineerComment: comment || 'Verified vibration telemetry correlation and MP-B17-04 procedure requirements. Work order authorized.',
      status: 'WORK_ORDER_CREATED',
    }));
    setIncidentState('WORK_ORDER_CREATED');
    setWorkOrder((prev) => ({
      ...prev,
      status: 'Awaiting Technician Assignment',
      createdAt: '2026-08-28 10:24:15 UTC',
    }));
    setAgentsStatus((prev) =>
      prev.map((a) =>
        a.name === 'Maintenance Agent'
          ? { ...a, status: 'completed', lastAction: 'Work Order WO-2026-0047 dispatched to Mechanical Maintenance' }
          : a
      )
    );
    setIsEngineeringModalOpen(false);
  };

  const requestFurtherInvestigation = () => {
    setIsEngineeringModalOpen(false);
  };

  const addEngineerComment = (comment: string) => {
    setIncident((prev) => ({
      ...prev,
      engineerComment: comment,
    }));
  };

  const assignTechnician = (techName = 'Sarah Lin (Lead Mechanical Specialist)') => {
    setIncidentState('TECHNICIAN_ASSIGNED');
    setWorkOrder((prev) => ({
      ...prev,
      status: 'Technician Assigned',
      assignedTechnician: techName,
    }));
  };

  const startInspection = () => {
    setIncidentState('INSPECTION_IN_PROGRESS');
    setWorkOrder((prev) => ({
      ...prev,
      status: 'Inspection In Progress',
      assignedTechnician: prev.assignedTechnician || 'Sarah Lin (Lead Mechanical Specialist)',
    }));
  };

  const updateChecklistItem = (id: string, status: 'pass' | 'attention_required', notes?: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status, notes: notes ?? item.notes } : item))
    );
  };

  const submitInspection = (finding: string, action: string, followUp?: string) => {
    const submission: InspectionSubmission = {
      technicianName: workOrder.assignedTechnician || 'Sarah Lin (Lead Mechanical Specialist - Badge #M409)',
      completedAt: '2026-08-28 11:45:00 UTC',
      checklist: [...checklist],
      findings: finding,
      correctiveAction: action,
      scheduledFollowUp: followUp || '2026-11-15 (Q4 Turnaround)',
    };
    setInspectionSubmission(submission);
    setIncidentState('RESOLVED');
    setWorkOrder((prev) => ({
      ...prev,
      status: 'Inspection Completed',
      completedAt: '2026-08-28 11:45:00 UTC',
    }));
  };

  const openEvidenceDrawer = (evidenceIdOrItem: string | EvidenceSource) => {
    if (typeof evidenceIdOrItem === 'string') {
      const item = evidenceList.find((e) => e.id === evidenceIdOrItem);
      if (item) setSelectedEvidenceForDrawer(item);
    } else {
      setSelectedEvidenceForDrawer(evidenceIdOrItem);
    }
    setSelectedDocForDrawer(null);
  };

  const openDocDrawer = (docIdOrItem: string | KnowledgeDocument) => {
    if (typeof docIdOrItem === 'string') {
      const doc = knowledgeDocs.find((d) => d.id === docIdOrItem || d.code === docIdOrItem);
      if (doc) setSelectedDocForDrawer(doc);
    } else {
      setSelectedDocForDrawer(docIdOrItem);
    }
    setSelectedEvidenceForDrawer(null);
  };

  const closeRAGDrawer = () => {
    setSelectedEvidenceForDrawer(null);
    setSelectedDocForDrawer(null);
  };

  return (
    <SimulationContext.Provider
      value={{
        incidentState,
        assets,
        incident,
        agentSteps,
        agentsStatus,
        evidenceList,
        knowledgeDocs,
        workOrder,
        checklist,
        inspectionSubmission,
        selectedEvidenceForDrawer,
        selectedDocForDrawer,
        isAskAIOpen,
        isEngineeringModalOpen,
        isSimulatingLive,
        liveSimulationStep,
        simulateAnomalyLive,
        resetDemo,
        resetToNormal,
        jumpToState,
        approveRecommendation,
        requestFurtherInvestigation,
        addEngineerComment,
        assignTechnician,
        startInspection,
        updateChecklistItem,
        submitInspection,
        openEvidenceDrawer,
        openDocDrawer,
        closeRAGDrawer,
        setIsAskAIOpen,
        setIsEngineeringModalOpen,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
