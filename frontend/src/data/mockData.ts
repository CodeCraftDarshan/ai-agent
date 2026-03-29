// ============================================================
// Types
// ============================================================

export interface Complaint {
  complaint_id: string;
  raw_text: string;
  sku: string;
  product_name: string;
  complaint_date: string;
  region: string;
  customer_name: string;
  defect_type: string;
  severity: 'Low' | 'Medium' | 'High';
  confidence: number;
  cluster_id: string | null;
}

export interface Cluster {
  cluster_id: string;
  sku: string;
  product_name: string;
  defect_type: string;
  complaint_count: number;
  date_range: { start: string; end: string };
  regions: string[];
  confidence: number;
  status: 'Active' | 'Resolved' | 'Monitoring';
}

export interface Batch {
  batch_id: string;
  sku: string;
  product_name: string;
  production_date: string;
  expiry_date: string;
  facility_id: string;
  production_quantity: number;
  supplier_id: string;
  supplier_name: string;
  region: string;
  dispatch_date: string;
  confidence: number;
  linkage_explanation: string;
}

export interface AgentStep {
  id: string;
  agent: 'Agent 1: NLU' | 'Agent 2: Clustering' | 'Agent 3: Batch Linking' | 'Agent 4: Escalation';
  title: string;
  description: string;
  findings: string[];
  confidence: number;
  timestamp: string;
  status: 'completed' | 'processing' | 'pending';
  data?: Record<string, unknown>;
}

export interface Escalation {
  recommended_action: string;
  escalation_level: 'Low' | 'Medium' | 'High' | 'Critical';
  sop_cite: string;
  sop_section: string;
  action_checklist: string[];
  rationale: string;
  cluster_id: string;
  batch_id: string;
}

// ============================================================
// Defect types
// ============================================================
export const DEFECT_TYPES = [
  'off-taste',
  'package-swelling',
  'mold',
  'foreign-object',
  'allergy-reaction',
  'breakage',
  'leakage',
] as const;

export const REGIONS = ['Chennai', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata'] as const;

// ============================================================
// Complaints (30+)
// ============================================================
export const complaints: Complaint[] = [
  // Cluster 1 — Mango Juice swelling (Chennai)
  { complaint_id: 'C-001', raw_text: 'The bottle was swollen and the juice tasted sour when I opened it', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-10', region: 'Chennai', customer_name: 'R***a K.', defect_type: 'package-swelling', severity: 'High', confidence: 0.95, cluster_id: 'CLT-001' },
  { complaint_id: 'C-002', raw_text: 'Bottle looked bloated on arrival, afraid to drink it', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-10', region: 'Chennai', customer_name: 'S***h P.', defect_type: 'package-swelling', severity: 'High', confidence: 0.93, cluster_id: 'CLT-001' },
  { complaint_id: 'C-003', raw_text: 'Package was puffed up, clearly something wrong inside', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-11', region: 'Chennai', customer_name: 'A***l M.', defect_type: 'package-swelling', severity: 'High', confidence: 0.91, cluster_id: 'CLT-001' },
  { complaint_id: 'C-004', raw_text: 'Swollen bottle, juice smelled fermented', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-11', region: 'Chennai', customer_name: 'V***i R.', defect_type: 'package-swelling', severity: 'High', confidence: 0.94, cluster_id: 'CLT-001' },
  { complaint_id: 'C-005', raw_text: 'Received puffy mango juice bottle, looks unsafe', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-12', region: 'Chennai', customer_name: 'D***a S.', defect_type: 'package-swelling', severity: 'High', confidence: 0.92, cluster_id: 'CLT-001' },
  { complaint_id: 'C-006', raw_text: 'Bottle cap popped off, juice was fizzy and tasted off', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-12', region: 'Chennai', customer_name: 'M***a T.', defect_type: 'package-swelling', severity: 'High', confidence: 0.96, cluster_id: 'CLT-001' },
  { complaint_id: 'C-007', raw_text: 'Swelling in the bottle, did not consume, requesting refund', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-13', region: 'Chennai', customer_name: 'K***n B.', defect_type: 'package-swelling', severity: 'High', confidence: 0.90, cluster_id: 'CLT-001' },
  { complaint_id: 'C-008', raw_text: 'Mango juice bottle was expanded/bloated, threw it away', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-13', region: 'Chennai', customer_name: 'P***a G.', defect_type: 'package-swelling', severity: 'Medium', confidence: 0.88, cluster_id: 'CLT-001' },
  { complaint_id: 'C-009', raw_text: 'Bottle deformed and swollen, very concerning', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-14', region: 'Chennai', customer_name: 'N***i L.', defect_type: 'package-swelling', severity: 'High', confidence: 0.93, cluster_id: 'CLT-001' },
  { complaint_id: 'C-010', raw_text: 'Puffy packaging on mango juice, expiry seems fine though', sku: 'MJ-500', product_name: 'Mango Juice 500mL', complaint_date: '2026-02-14', region: 'Chennai', customer_name: 'T***a W.', defect_type: 'package-swelling', severity: 'Medium', confidence: 0.87, cluster_id: 'CLT-001' },

  // Cluster 2 — Off-taste in Apple Juice (Mumbai)
  { complaint_id: 'C-011', raw_text: 'Apple juice tasted metallic and had a weird aftertaste', sku: 'AJ-1L', product_name: 'Apple Juice 1L', complaint_date: '2026-02-15', region: 'Mumbai', customer_name: 'J***n D.', defect_type: 'off-taste', severity: 'Medium', confidence: 0.88, cluster_id: 'CLT-002' },
  { complaint_id: 'C-012', raw_text: 'Something off about the taste, almost chemical-like', sku: 'AJ-1L', product_name: 'Apple Juice 1L', complaint_date: '2026-02-15', region: 'Mumbai', customer_name: 'F***a H.', defect_type: 'off-taste', severity: 'Medium', confidence: 0.85, cluster_id: 'CLT-002' },
  { complaint_id: 'C-013', raw_text: 'Apple juice does not taste normal, bitter undertone', sku: 'AJ-1L', product_name: 'Apple Juice 1L', complaint_date: '2026-02-16', region: 'Mumbai', customer_name: 'R***t K.', defect_type: 'off-taste', severity: 'Medium', confidence: 0.90, cluster_id: 'CLT-002' },
  { complaint_id: 'C-014', raw_text: 'Very weird taste, my kids refused to drink it', sku: 'AJ-1L', product_name: 'Apple Juice 1L', complaint_date: '2026-02-17', region: 'Mumbai', customer_name: 'S***a P.', defect_type: 'off-taste', severity: 'High', confidence: 0.92, cluster_id: 'CLT-002' },
  { complaint_id: 'C-015', raw_text: 'Unusual flavor in apple juice, tasted rancid', sku: 'AJ-1L', product_name: 'Apple Juice 1L', complaint_date: '2026-02-18', region: 'Mumbai', customer_name: 'L***a N.', defect_type: 'off-taste', severity: 'High', confidence: 0.89, cluster_id: 'CLT-002' },

  // Cluster 3 — Leakage in Water Bottles (Delhi)
  { complaint_id: 'C-016', raw_text: 'Water bottle was leaking from the cap when delivered', sku: 'WB-750', product_name: 'Spring Water 750mL', complaint_date: '2026-02-18', region: 'Delhi', customer_name: 'A***d Q.', defect_type: 'leakage', severity: 'Low', confidence: 0.91, cluster_id: 'CLT-003' },
  { complaint_id: 'C-017', raw_text: 'Cap was loose and water leaked all over my bag', sku: 'WB-750', product_name: 'Spring Water 750mL', complaint_date: '2026-02-19', region: 'Delhi', customer_name: 'H***a J.', defect_type: 'leakage', severity: 'Medium', confidence: 0.87, cluster_id: 'CLT-003' },
  { complaint_id: 'C-018', raw_text: 'Packaging seal broken, water spilled in the package', sku: 'WB-750', product_name: 'Spring Water 750mL', complaint_date: '2026-02-19', region: 'Delhi', customer_name: 'Z***n B.', defect_type: 'leakage', severity: 'Low', confidence: 0.84, cluster_id: 'CLT-003' },
  { complaint_id: 'C-019', raw_text: 'Multiple bottles in my pack were leaking', sku: 'WB-750', product_name: 'Spring Water 750mL', complaint_date: '2026-02-20', region: 'Delhi', customer_name: 'I***a F.', defect_type: 'leakage', severity: 'Medium', confidence: 0.90, cluster_id: 'CLT-003' },

  // Cluster 4 — Mold in Yogurt (Bangalore)
  { complaint_id: 'C-020', raw_text: 'Found green mold inside the yogurt cup', sku: 'YG-200', product_name: 'Greek Yogurt 200g', complaint_date: '2026-02-20', region: 'Bangalore', customer_name: 'W***m C.', defect_type: 'mold', severity: 'High', confidence: 0.97, cluster_id: 'CLT-004' },
  { complaint_id: 'C-021', raw_text: 'There was visible fungus/mold on the yogurt surface', sku: 'YG-200', product_name: 'Greek Yogurt 200g', complaint_date: '2026-02-21', region: 'Bangalore', customer_name: 'E***a V.', defect_type: 'mold', severity: 'High', confidence: 0.95, cluster_id: 'CLT-004' },
  { complaint_id: 'C-022', raw_text: 'Moldy yogurt, expiry date was still weeks away!', sku: 'YG-200', product_name: 'Greek Yogurt 200g', complaint_date: '2026-02-21', region: 'Bangalore', customer_name: 'B***n R.', defect_type: 'mold', severity: 'High', confidence: 0.96, cluster_id: 'CLT-004' },

  // Cluster 5 — Foreign object in Chips (Hyderabad)
  { complaint_id: 'C-023', raw_text: 'Found a hard plastic piece inside my chips packet', sku: 'CP-150', product_name: 'Classic Chips 150g', complaint_date: '2026-02-22', region: 'Hyderabad', customer_name: 'G***a S.', defect_type: 'foreign-object', severity: 'High', confidence: 0.98, cluster_id: 'CLT-005' },
  { complaint_id: 'C-024', raw_text: 'Metal fragment found in chips bag, very dangerous', sku: 'CP-150', product_name: 'Classic Chips 150g', complaint_date: '2026-02-23', region: 'Hyderabad', customer_name: 'O***r T.', defect_type: 'foreign-object', severity: 'High', confidence: 0.97, cluster_id: 'CLT-005' },
  { complaint_id: 'C-025', raw_text: 'Some kind of wire or metal thing in my chips packet', sku: 'CP-150', product_name: 'Classic Chips 150g', complaint_date: '2026-02-23', region: 'Hyderabad', customer_name: 'U***a K.', defect_type: 'foreign-object', severity: 'High', confidence: 0.96, cluster_id: 'CLT-005' },

  // Unclustered / minor complaints
  { complaint_id: 'C-026', raw_text: 'Juice box was slightly dented but tasted fine', sku: 'OJ-250', product_name: 'Orange Juice 250mL', complaint_date: '2026-02-24', region: 'Kolkata', customer_name: 'C***e L.', defect_type: 'breakage', severity: 'Low', confidence: 0.72, cluster_id: null },
  { complaint_id: 'C-027', raw_text: 'Label says no nuts but my child had allergy reaction', sku: 'CB-100', product_name: 'Chocolate Bar 100g', complaint_date: '2026-02-25', region: 'Delhi', customer_name: 'Y***a M.', defect_type: 'allergy-reaction', severity: 'High', confidence: 0.94, cluster_id: null },
  { complaint_id: 'C-028', raw_text: 'The milk packet was leaking slightly from the corner', sku: 'ML-500', product_name: 'Full Cream Milk 500mL', complaint_date: '2026-02-25', region: 'Mumbai', customer_name: 'X***n P.', defect_type: 'leakage', severity: 'Low', confidence: 0.80, cluster_id: null },
  { complaint_id: 'C-029', raw_text: 'Bread had a weird moldy smell even though it looked ok', sku: 'BR-400', product_name: 'Whole Wheat Bread 400g', complaint_date: '2026-02-26', region: 'Chennai', customer_name: 'Q***a R.', defect_type: 'mold', severity: 'Medium', confidence: 0.76, cluster_id: null },
  { complaint_id: 'C-030', raw_text: 'Biscuit pack arrived completely crushed and broken', sku: 'BC-200', product_name: 'Cream Biscuits 200g', complaint_date: '2026-02-26', region: 'Bangalore', customer_name: 'J***e S.', defect_type: 'breakage', severity: 'Low', confidence: 0.82, cluster_id: null },
];

// ============================================================
// Clusters
// ============================================================
export const clusters: Cluster[] = [
  { cluster_id: 'CLT-001', sku: 'MJ-500', product_name: 'Mango Juice 500mL', defect_type: 'package-swelling', complaint_count: 10, date_range: { start: '2026-02-10', end: '2026-02-14' }, regions: ['Chennai'], confidence: 0.93, status: 'Active' },
  { cluster_id: 'CLT-002', sku: 'AJ-1L', product_name: 'Apple Juice 1L', defect_type: 'off-taste', complaint_count: 5, date_range: { start: '2026-02-15', end: '2026-02-18' }, regions: ['Mumbai'], confidence: 0.89, status: 'Active' },
  { cluster_id: 'CLT-003', sku: 'WB-750', product_name: 'Spring Water 750mL', defect_type: 'leakage', complaint_count: 4, date_range: { start: '2026-02-18', end: '2026-02-20' }, regions: ['Delhi'], confidence: 0.88, status: 'Monitoring' },
  { cluster_id: 'CLT-004', sku: 'YG-200', product_name: 'Greek Yogurt 200g', defect_type: 'mold', complaint_count: 3, date_range: { start: '2026-02-20', end: '2026-02-21' }, regions: ['Bangalore'], confidence: 0.96, status: 'Active' },
  { cluster_id: 'CLT-005', sku: 'CP-150', product_name: 'Classic Chips 150g', defect_type: 'foreign-object', complaint_count: 3, date_range: { start: '2026-02-22', end: '2026-02-23' }, regions: ['Hyderabad'], confidence: 0.97, status: 'Active' },
];

// ============================================================
// Suspect Batches
// ============================================================
export const batches: Batch[] = [
  { batch_id: 'M-909', sku: 'MJ-500', product_name: 'Mango Juice 500mL', production_date: '2026-02-08', expiry_date: '2026-08-08', facility_id: 'FAC-CHN-01', production_quantity: 5000, supplier_id: 'SUP-42', supplier_name: 'FreshPack Materials', region: 'Chennai', dispatch_date: '2026-02-09', confidence: 0.95, linkage_explanation: 'Batch M-909 was produced on Feb 8, 2026 using materials from Supplier SUP-42 (delivery Feb 7). Batch was distributed to Chennai on Feb 9. 10 swelling complaints for MJ-500 occurred in Chennai between Feb 10–14, 2026, perfectly matching batch availability window.' },
  { batch_id: 'M-912', sku: 'MJ-500', product_name: 'Mango Juice 500mL', production_date: '2026-02-06', expiry_date: '2026-08-06', facility_id: 'FAC-CHN-01', production_quantity: 3000, supplier_id: 'SUP-42', supplier_name: 'FreshPack Materials', region: 'Chennai', dispatch_date: '2026-02-07', confidence: 0.72, linkage_explanation: 'Batch M-912 was produced on Feb 6 and dispatched to Chennai on Feb 7. While the timeline partially overlaps with the complaint window, this batch had an earlier production date and lower volume. Secondary suspect.' },
  { batch_id: 'A-445', sku: 'AJ-1L', product_name: 'Apple Juice 1L', production_date: '2026-02-12', expiry_date: '2026-08-12', facility_id: 'FAC-MUM-02', production_quantity: 8000, supplier_id: 'SUP-18', supplier_name: 'OrchardSource Co.', region: 'Mumbai', dispatch_date: '2026-02-13', confidence: 0.91, linkage_explanation: 'Batch A-445 was produced on Feb 12, 2026 using apple concentrate from Supplier SUP-18. Dispatched to Mumbai on Feb 13. 5 off-taste complaints in Mumbai between Feb 15–18 match this batch distribution.' },
  { batch_id: 'W-201', sku: 'WB-750', product_name: 'Spring Water 750mL', production_date: '2026-02-15', expiry_date: '2027-02-15', facility_id: 'FAC-DEL-01', production_quantity: 20000, supplier_id: 'SUP-07', supplier_name: 'PureCap Industries', region: 'Delhi', dispatch_date: '2026-02-16', confidence: 0.85, linkage_explanation: 'Batch W-201 produced Feb 15 with caps from Supplier SUP-07 (new cap design batch). Dispatched to Delhi Feb 16. 4 leakage complaints in Delhi between Feb 18–20 suggest cap sealing issue.' },
  { batch_id: 'Y-088', sku: 'YG-200', product_name: 'Greek Yogurt 200g', production_date: '2026-02-17', expiry_date: '2026-03-17', facility_id: 'FAC-BLR-01', production_quantity: 2000, supplier_id: 'SUP-31', supplier_name: 'DairyCulture Ltd.', region: 'Bangalore', dispatch_date: '2026-02-18', confidence: 0.94, linkage_explanation: 'Batch Y-088 produced Feb 17 using starter culture from Supplier SUP-31. Cold chain logs show temperature excursion during transport (Feb 18). 3 mold complaints in Bangalore between Feb 20–21.' },
  { batch_id: 'P-556', sku: 'CP-150', product_name: 'Classic Chips 150g', production_date: '2026-02-19', expiry_date: '2026-08-19', facility_id: 'FAC-HYD-01', production_quantity: 15000, supplier_id: 'SUP-55', supplier_name: 'CrunchLine Equipment', region: 'Hyderabad', dispatch_date: '2026-02-20', confidence: 0.97, linkage_explanation: 'Batch P-556 produced Feb 19 at Hyderabad facility. Supplier SUP-55 performed conveyor belt maintenance on Feb 18 — metal fragment contamination likely from equipment. 3 foreign-object complaints in Hyderabad between Feb 22–23.' },
];

// ============================================================
// Agent Reasoning Steps (for the Mango Juice demo scenario)
// ============================================================
export const agentSteps: AgentStep[] = [
  {
    id: 'step-1',
    agent: 'Agent 1: NLU',
    title: 'Complaint Understanding & Classification',
    description: 'Parsed 10 raw complaint texts and extracted structured defect signals using NER and severity classification.',
    findings: [
      'Identified primary defect type: package-swelling (10/10 complaints)',
      'Average confidence score: 0.93',
      'Severity breakdown: 8 High, 2 Medium',
      'All complaints reference SKU MJ-500 (Mango Juice 500mL)',
      'Region: Chennai | Date range: Feb 10–14, 2026',
    ],
    confidence: 0.93,
    timestamp: '2026-02-15T09:00:01Z',
    status: 'completed',
  },
  {
    id: 'step-2',
    agent: 'Agent 2: Clustering',
    title: 'Complaint Pattern Detection',
    description: 'Generated sentence embeddings and ran DBSCAN clustering to identify complaint patterns.',
    findings: [
      'Cluster CLT-001 formed with 10 complaints (cos similarity ≥ 0.87)',
      'Silhouette score: 0.82 (above 0.75 threshold)',
      'Pattern detected: Systemic defect, NOT isolated incidents',
      'Hard filter match: Same SKU + same defect + 5-day window',
      'Cluster confidence: 0.93',
    ],
    confidence: 0.93,
    timestamp: '2026-02-15T09:00:04Z',
    status: 'completed',
  },
  {
    id: 'step-3',
    agent: 'Agent 3: Batch Linking',
    title: 'Batch Genealogy & Supplier Tracing',
    description: 'Cross-referenced complaint cluster with batch/distribution/supplier tables via deterministic SQL joins.',
    findings: [
      'Primary suspect: Batch M-909 (produced Feb 8, dispatched Feb 9)',
      'Supplier: SUP-42 (FreshPack Materials) — delivered materials Feb 7',
      'Distribution: Chennai region, reaches stores by Feb 10',
      'Timeline alignment: 100% — complaints started Feb 10, exactly 1 day after store arrival',
      'Secondary suspect: Batch M-912 (lower confidence 0.72)',
    ],
    confidence: 0.95,
    timestamp: '2026-02-15T09:00:06Z',
    status: 'completed',
  },
  {
    id: 'step-4',
    agent: 'Agent 4: Escalation',
    title: 'SOP-Based Escalation Recommendation',
    description: 'Retrieved relevant SOP sections via RAG and generated escalation recommendation.',
    findings: [
      'SOP Section 3.2: "Microbiological defects (swelling) in beverages with >15 complaints within 30 days require immediate lab testing and supplier alert"',
      'Threshold met: 10 complaints in 5 days (rate exceeds SOP threshold)',
      'Recommended: Lab Testing + Supplier Notification',
      'Escalation level: HIGH',
      'Generated action checklist with 4 items',
    ],
    confidence: 0.96,
    timestamp: '2026-02-15T09:00:09Z',
    status: 'completed',
  },
];

// ============================================================
// Escalation Recommendation
// ============================================================
export const escalation: Escalation = {
  recommended_action: 'Lab Testing + Supplier Notification',
  escalation_level: 'High',
  sop_cite: 'Section 3.2: Microbiological defects (swelling) in beverages with >15 complaints within 30 days require immediate lab testing and supplier alert.',
  sop_section: 'Section 3.2',
  action_checklist: [
    'Order lab analysis for Batch M-909',
    'Email Supplier SUP-42 (FreshPack Materials) with batch details',
    'Place Batch M-909 on QA Hold pending lab results',
    'Log incident in Quality Management System (QMS)',
    'Notify regional distribution team to halt further dispatch',
    'Schedule follow-up review within 48 hours',
  ],
  rationale: '10 swelling complaints linked to a single batch (M-909) within a 5-day window, with 80% classified as High severity. The complaint rate of 2/day exceeds the SOP escalation threshold. Supplier SUP-42 material delivery on Feb 7 is the earliest common factor. Immediate lab testing is required to confirm microbiological contamination before any recall decision.',
  cluster_id: 'CLT-001',
  batch_id: 'M-909',
};

// ============================================================
// Heatmap Data (defect_type × region)
// ============================================================
export const heatmapData = REGIONS.map(region => {
  const row: Record<string, string | number> = { region };
  DEFECT_TYPES.forEach(defect => {
    row[defect] = complaints.filter(c => c.region === region && c.defect_type === defect).length;
  });
  return row;
});

// ============================================================
// Dashboard stats
// ============================================================
export const dashboardStats = {
  totalComplaints: complaints.length,
  activeClusters: clusters.filter(c => c.status === 'Active').length,
  suspectBatches: batches.length,
  pendingEscalations: 3,
  avgConfidence: 0.91,
  highSeverityCount: complaints.filter(c => c.severity === 'High').length,
};
