# Product Requirements Document (PRD)
## Agentic AI for Complaint-to-Root-Cause Analysis in Retail / CPG Quality

---

## 1. Document Metadata

| Field | Value |
|-------|-------|
| **Document Title** | Agentic AI Complaint-to-Root-Cause Analyzer |
| **Version** | 1.0 |
| **Status** | Active Development (Demo Phase) |
| **Owner** | Team 4 - AI/ML Quality Systems |
| **Target Release** | March 30, 2026 (Hackathon Submission) |
| **Last Updated** | March 19, 2026 |

### Participants
- **Product Owner:** Team 4 Lead
- **Engineering Team:** 4 Members (Agent development, orchestration, dashboard)
- **Stakeholders:** Faculty Advisors, CPG Quality Directors, Evaluators
- **Project Status:** On Target

---

## 2. Executive Summary

### Problem Statement
Consumer Packaged Goods (CPG) companies receive thousands of unstructured customer complaints (e.g., "bottle leaked," "tasted off," "packaging swollen") through multiple channels (Amazon, Flipkart, direct support). Currently, quality teams:
- Manually read and categorize complaints (high human effort)
- Attempt to link complaints to batches/suppliers through spreadsheets (slow, error-prone)
- Consult dense SOP documents to decide escalation actions (subjective, inconsistent)
- Take days/weeks to connect customer feedback to production root causes
- Risk letting defective products remain on shelves while decisions are pending

### Proposed Solution
An **Agentic AI system** using LangGraph orchestration that:
- Automatically understands and normalizes complaint text into structured defect categories
- Clusters similar complaints by product, defect type, region, and timeline
- Links complaint clusters to suspected batches and suppliers using deterministic SQL joins
- Consults Quality SOPs (via RAG) to recommend escalation actions with explanations
- Generates explainable, auditable root-cause reports in seconds instead of days

---

## 3. Vision & Strategic Fit

### Vision
Transform CPG quality operations from reactive, manual investigation to proactive, AI-guided root-cause analysis that reduces time-to-containment by 90% and ensures compliance with quality SOPs.

### Strategic Fit
- **For CPG Companies:** Reduces product liability risk, improves consumer trust, enables faster recalls or targeted actions
- **For Quality Teams:** Shifts engineers from data wrangling to strategic decision-making
- **For Students/Team:** Demonstrates mastery of multi-agent AI orchestration, RAG, embeddings, explainability, and enterprise software patterns
- **Market Relevance:** Enterprise platforms (Sparta Systems, BigPanda, SentiSum) charge $500K+/year; this shows how to build an MVP using open-source + LLMs

---

## 4. Goals & Success Metrics

### Primary Goals
1. **Automation:** Reduce manual complaint triage time from 2–3 hours/day to <5 minutes/day
2. **Accuracy:** Link complaints to correct batch/supplier with ≥85% accuracy vs. gold-set labels
3. **Explainability:** Every recommendation includes a clear chain of reasoning (AI transparency requirement)
4. **Compliance:** All escalation recommendations comply with SOP guidelines with zero exceptions

### Success Metrics

| Metric | Target | How We Measure |
|--------|--------|---|
| **Linkage Accuracy** | ≥85% | Test against 10–15 synthetic scenarios with pre-labeled correct batches |
| **False Escalation Rate** | <10% | Cases where AI recommends escalation but human experts disagree |
| **Time-to-Report** | <10 seconds | End-to-end pipeline runtime from complaint input to PDF report export |
| **Explainability Score** | ≥8/10 | Evaluated via LLM-as-a-Judge against a standard transparency rubric |
| **RAG Accuracy** | ≥90% | Automated evaluation using Ragas/TruLens (Context Relevance & Faithfulness) |
| **Cluster Quality** | ≥0.75 silhouette score | Embedding-based clustering coherence |
| **SOP Citation Accuracy** | 100% | Every SOP recommendation must cite an actual section from loaded SOPs |
| **User Satisfaction** (demo) | ≥4/5 | Feedback from quality engineers during live demo |

---

## 5. User Personas & Scenarios

### Persona 1: Quality Assurance Engineer
- **Profile:** 5–10 years experience in manufacturing/quality; skilled with spreadsheets and databases; skeptical of "black box" AI
- **Goal:** Quickly identify if a spike in complaints represents a systemic defect or isolated incidents
- **Pain Point:** Spends 3–4 hours manually reading complaints and cross-referencing batch tables
- **Success:** System gives her a ranked list of suspect batches with explicit reasoning she can audit

### Persona 2: Quality Manager / Head
- **Profile:** Executive responsible for compliance and recall decisions; relies on SOPs and historical patterns
- **Goal:** Make rapid, defensible escalation decisions that align with company policy
- **Pain Point:** Doesn't trust recommendations without seeing the SOP section being applied
- **Success:** System cites exact SOP clauses and provides a clear escalation checklist

### Persona 3: Plant Operations
- **Profile:** Production supervisor; needs to know if a specific batch should be quarantined
- **Goal:** Receive immediate alerts if production issues are detected via complaint patterns
- **Pain Point:** Currently informed 2–3 weeks after production, too late to quarantine
- **Success:** Real-time notification that production batch X has emerging complaint signals

---

## 6. Use Cases & User Stories

### Use Case 1: Complaint Spike Detection
**Scenario:** 25 complaints arrive in one week about "swollen bottles" for Mango Juice 500mL.

**User Story:**
```
As a Quality Engineer,
I want to input a batch of raw customer complaints,
So that the system automatically clusters them and tells me 
if they represent a systemic defect or noise.

Acceptance Criteria:
✓ System clusters the 25 complaints by defect type and date
✓ Confidence score ≥0.8 indicates a real pattern
✓ System links the cluster to Batch M-909 (produced on specific date)
✓ Time to result: <10 seconds
```

### Use Case 2: Batch Genealogy Linkage
**Scenario:** Swelling complaints are traced to a common raw material supplier (Supplier X).

**User Story:**
```
As a Quality Engineer,
I want the system to explain why Batch M-909 is suspect,
So that I can verify the logic before escalating to management.

Acceptance Criteria:
✓ System shows: "Batch M-909 produced Feb 8, distributed to Chennai Feb 12"
✓ "All 25 complaints occurred Feb 10–15 in Chennai"
✓ "Supplier X delivered material on Feb 7 to this batch"
✓ Explainability is audit-ready (citable sources)
```

### Use Case 3: SOP-Compliant Escalation
**Scenario:** System recommends next steps based on company quality rules.

**User Story:**
```
As a Quality Manager,
I want to see which SOP section applies to this complaint cluster,
So that I can make a defensible decision on recall vs. lab testing vs. supplier notification.

Acceptance Criteria:
✓ System cites "Section 3.2: Swelling in beverages >15 complaints in 7 days → Lab Testing + Supplier Alert"
✓ Recommendation is clear: "Lab Test Batch M-909" + "Notify Supplier X"
✓ All escalations are traceable to a specific SOP section
✓ No recommendations outside SOP scope
```

### Use Case 4: PDF Report Generation
**Scenario:** Quality manager needs an exportable document for compliance and legal records.

**User Story:**
```
As a Compliance Officer,
I want a PDF report of the root-cause investigation,
So that I can archive it for audits and regulatory inquiries.

Acceptance Criteria:
✓ PDF includes: Complaint cluster summary, batch linkage logic, SOP citations
✓ Includes timestamp and user who ran the analysis
✓ Can be printed or digitally signed
✓ File size <5MB
```

---

## 7. Functional Requirements

### Agent 1: Complaint Understanding Agent

**Responsibility:** Parse free-text complaints and extract structured defect signals

**Features:**
- PII Scrubbing: Pre-process input text (e.g., via Presidio) to mask names/emails before hitting the LLM
- Input: Raw, scrubbed complaint text (e.g., "The bottle was swollen and tasted sour")
- NER (Named Entity Recognition) to tag defect types: `[off-taste, package-swelling, mold, foreign-object, allergy-reaction, breakage, leakage]`
- Severity classification: `[Low, Medium, High]` based on complaint language
- Output: Enforced structured JSON via Pydantic mapping: `{ sku, defect_type[], severity, complaint_date, region, batch_hint, confidence_score }`
- Human-In-The-Loop (HITL): Extractions with confidence < 0.7 are dynamically routed to a manual review queue in the UI

**Non-Functional Requirements:**
- Latency: <2 seconds per complaint
- Cost: Use few-shot prompting (GPT-4o-mini or Gemini Flash)
- Accuracy: ≥90% alignment with human-tagged defects on 50 test samples

---

### Agent 2: Complaint Clustering Agent

**Responsibility:** Group similar complaints to identify emerging patterns

**Features:**
- Input: Array of normalized complaint JSONs from Agent 1
- Embeddings: Generate sentence embeddings using `sentence-transformers/all-MiniLM-L6-v2`
- Clustering: DBSCAN with epsilon=0.3, min_samples=3
- Filters:
  - Hard filter: Same SKU + same defect category + date window ≤ 30 days
  - Soft filter: Cosine similarity ≥ 0.6 on embeddings
- Output: Cluster objects with: `{ cluster_id, sku, defect_type, complaint_count, date_range, regions[], confidence }`
- Minimum cluster size: 3 complaints to flag as "pattern"

**Non-Functional Requirements:**
- Latency: <5 seconds for 1000 complaints
- Scalability: Should handle up to 100K complaints in a batch (stretch goal)
- Quality: Silhouette score ≥0.75 on test clusters

---

### Agent 3: Root Cause Integration Agent

**Responsibility:** Utilize deterministic SQL Tools to cross-reference complaint clusters with batch genealogy and synthesize an explanation

**Features:**
- Input: Complaint cluster (cluster_id, sku, date_range, region)
- SQL Database Tool (deterministic joins):
  1. Query `batches` table: `sku` matches, `production_date` overlaps with complaint date range
  2. Query `distribution` table: Batch reached the complaint `region`, dispatch date matches
  3. Query `suppliers` table: Which suppliers provided raw materials to this batch?
- Output Linkage with Explanation:
  ```json
  {
    "suspect_batch_id": "M-909",
    "supplier_ids": ["SUP-42"],
    "linkage_explanation": "Batch M-909 was produced on Feb 8, 2026 using materials from Supplier SUP-42 (delivery Feb 7). 
                           Batch was distributed to Chennai on Feb 12. 25 swelling complaints for this SKU occurred in Chennai 
                           between Feb 10–15, 2026, perfectly matching batch availability.",
    "confidence": 0.92,
    "evidence": {
      "batch_record": {...},
      "distribution_record": {...},
      "supplier_record": {...}
    }
  }
  ```
- Ambiguity Handling: If multiple batches match, rank by confidence and flag low-confidence matches for human review

**Non-Functional Requirements:**
- Latency: <3 seconds per cluster (SQLite lookups are fast)
- Accuracy: 100% correctness (deterministic SQL, no LLM generation)
- Explainability: Every linkage must have a human-readable explanation string

---

### Agent 4: SOP-Based Escalation Agent

**Responsibility:** Recommend escalation actions aligned with company SOPs

**Features:**
- Input: Complaint cluster + batch linkage info
- RAG Pipeline:
  1. Chunk mock SOP PDFs and load into ChromaDB vector store
  2. Query SOP retriever with: "swelling defect, 25 complaints, Supplier X"
  3. Retrieve top-3 SOP sections ranked by relevance
- Decision Logic:
  ```
  if complaint_count >= 20 AND severity >= "Medium":
      action = "Lab Testing + Supplier Notification"
      sop_section = "Section 3.2"
  elif complaint_count >= 10 AND severity >= "Medium":
      action = "Supplier Notification + Monitoring"
      sop_section = "Section 2.8"
  else:
      action = "Monitor for 7 days"
      sop_section = "Section 1.5"
  ```
- Output (Enforced via Pydantic Structured Outputs):
  ```json
  {
    "recommended_action": "Lab Testing + Supplier Notification",
    "escalation_level": "High",
    "sop_cite": "Section 3.2: Microbiological defects (swelling) in beverages with >15 complaints within 30 days require immediate lab testing and supplier alert.",
    "action_checklist": [
      "☐ Order lab analysis for Batch M-909",
      "☐ Email Supplier SUP-42 with batch details",
      "☐ Place batch on QA Hold pending lab results",
      "☐ Log incident in QMS"
    ],
    "rationale": "25 swelling complaints linked to single batch within 7 days meets SOP escalation threshold."
  }
  ```
- SOP Citation Accuracy: 100% — must cite actual SOP sections, never hallucinate rules

**Non-Functional Requirements:**
- Latency: <5 seconds (includes RAG retrieval)
- Accuracy: All recommendations must comply with SOP rules (manually validated)
- Cost: Use GPT-4o-mini for explanation generation

---

## 8. Non-Functional Requirements

### Explainability & Auditability
- Every agent decision must be traceable: User can click "Why?" and see the exact data/reasoning
- Shared LangGraph state maintains full investigation history
- PDF reports include agent reasoning chains (formatted for legal/compliance review)

### Security & Compliance
- **PII Handling:** Complaints may contain customer names/emails; mask before storage
- **Role-Based Access Control (RBAC):** Quality Engineers can view clusters; only Managers can trigger escalations
- **Data Encryption:** All batch/supplier data encrypted at rest; API keys in environment variables
- **Compliance Logging:** All actions logged with timestamp, user, and decision output (immutable audit trail)
- **Disclaimer:** UI includes prominent banner: *"This system is a decision-support tool. Final escalation decisions must be made by authorized personnel."*

### Performance
- **End-to-End Latency:** <20 seconds from complaint input to PDF report generation
- **Throughput:** Should handle 100 concurrent complaint submissions (realistic demand in peak season)
- **Uptime:** 99% availability during demo period (local SQLite, no external dependencies)

### Scalability (Out-of-Scope for MVP but Designed For)
- Architecture supports migration from SQLite to PostgreSQL without code changes
- Vector embeddings pre-computed and cached; can scale to 1M+ complaints
- LLM API calls can be batched for cost optimization

### Data Privacy
- Synthetic data only; no real customer complaints
- SOP documents are anonymized (Section 3.2 not linked to actual company)
- Batch/supplier names are generic (e.g., "Batch M-909", "Supplier X")

---

## 9. Technical Architecture

### System Components

```
Input: Raw Complaint
         ↓
[LangGraph Orchestrator / StateGraph]
    ├── Agent 1: NLU + NER
    │   └─→ Output: Structured Complaint JSON
    ├── Agent 2: Clustering
    │   └─→ Output: Complaint Clusters
    ├── Agent 3: Batch Linking (SQL)
    │   └─→ Output: Suspect Batches + Linkage Explanation
    └── Agent 4: SOP-Based Escalation (RAG)
        └─→ Output: Escalation Recommendation + Checklist
         ↓
[Streamlit Dashboard]
    ├── Human-In-The-Loop (HITL) Queue (Review low confidence extractions)
    ├── Interactive SOP Citations (Expandable RAG sources)
    ├── Cluster Visualization (heatmap)
    ├── Suspect Batch List (ranked)
    ├── AI Reasoning Feed (chat-like timeline)
    └── PDF Report Export Button
         ↓
Output: PDF Report + Escalation Checklist
```

### Technology Stack

| Component | Technology | Justification |
|-----------|-----------|---|
| **Orchestration** | LangGraph (StateGraph) | Multi-agent coordination with conditional routing |
| **LLM** | GPT-4o-mini / Gemini Flash | Cost-effective, sufficient for few-shot prompting |
| **Embeddings** | sentence-transformers/all-MiniLM-L6-v2 | Free, fast, good semantic quality for complaints |
| **Vector Store** | ChromaDB | Zero setup, local persistence, LangChain integration |
| **Batch DB** | SQLite + pandas | Simple schema, deterministic SQL joins, no external dependencies |
| **RAG Framework** | LangChain Retriever | Standard pattern, integrates with LangGraph |
| **Dashboard** | Streamlit | Rapid MVP development, good for data viz + chat UI |
| **Report Gen** | fpdf2 | Simple API, generates professional PDFs |
| **Language** | Python 3.9+ | Team expertise (ECE capstone projects, InsurAI) |
| **Version Control** | GitHub | Collaborative development |

---

## 10. Data Model

### Investigations Table (Persistence)
```sql
CREATE TABLE investigations (
  investigation_id TEXT PRIMARY KEY,
  cluster_id TEXT,
  suspect_batch_id TEXT,
  recommended_action TEXT,
  llm_reasoning_chain TEXT,  -- Retains the agent's thought process
  approved_by TEXT,          -- For human sign-off
  created_at TIMESTAMP
);
```

### Synthetic Complaint Table
```sql
CREATE TABLE complaints (
  complaint_id TEXT PRIMARY KEY,
  raw_text TEXT,  -- "The bottle was swollen..."
  sku TEXT,
  complaint_date DATE,
  region TEXT,
  customer_name TEXT,  -- masked for privacy
  -- Agent 1 Outputs:
  defect_type TEXT,  -- off-taste, leakage, etc.
  severity TEXT,  -- Low, Medium, High
  confidence REAL,
  -- Agent 2 Outputs:
  cluster_id TEXT FOREIGN KEY,
  created_at TIMESTAMP
);
```

### Synthetic Batch Table
```sql
CREATE TABLE batches (
  batch_id TEXT PRIMARY KEY,
  sku TEXT,
  production_date DATE,
  expiry_date DATE,
  facility_id TEXT,
  production_quantity INT
);
```

### Synthetic Distribution Table
```sql
CREATE TABLE distribution (
  distribution_id TEXT PRIMARY KEY,
  batch_id TEXT FOREIGN KEY,
  region TEXT,
  dispatch_date DATE,
  quantity INT
);
```

### Synthetic Supplier Table
```sql
CREATE TABLE suppliers (
  supplier_id TEXT PRIMARY KEY,
  supplier_name TEXT,
  material_type TEXT,  -- plastic, cap, flavor concentrate, etc.
  batch_id TEXT FOREIGN KEY,  -- which batches they supplied to
  delivery_date DATE
);
```

---

## 11. Deliverables

### Milestone 1: Agents & Backend (by March 25)
- [ ] Agent 1 (NLU): Extracts defect types from complaints (unit tested)
- [ ] Agent 2 (Clustering): Groups complaints by similarity (silhouette score ≥0.75)
- [ ] Agent 3 (Batch Linking): SQL joins produce correct batch linkages
- [ ] Agent 4 (Escalation): RAG retrieves SOP sections, generates recommendations
- [ ] LangGraph orchestration connects all agents in sequence
- [ ] Synthetic data generation script (100+ test complaints, 50+ batches, 20+ suppliers)

### Milestone 2: UI & Integration (by March 28)
- [ ] Streamlit dashboard with cluster visualization
- [ ] Chat-like timeline showing agent reasoning
- [ ] PDF report export with full investigation chain
- [ ] Responsive design (desktop + tablet friendly)

### Milestone 3: Documentation & Demo (by March 30)
- [ ] Multi-agent architecture diagram (Mermaid/Draw.io)
- [ ] 10–15 test scenarios with expected outputs
- [ ] README with setup instructions and usage examples
- [ ] Live demo walkthrough (video + presentation)
- [ ] Evaluation notes (accuracy metrics, timing logs, explainability rubric scores)

---

## 12. Out-of-Scope (Not Included in MVP)

- ❌ Real customer data or real CPG complaints (synthetic only)
- ❌ Multi-language support (English only)
- ❌ Real batch genealogy from factory ERP systems (SQLite mock only)
- ❌ Recall execution (recommendation only, no automatic notifications)
- ❌ Historical trend analysis (first version handles single complaint batch)
- ❌ Mobile app (web-based dashboard only)
- ❌ Integration with Amazon/Flipkart APIs (manual complaint import only)
- ❌ Advanced ML model training (zero fine-tuning; prompting + RAG only)

---

## 13. Risks & Mitigation

| Risk | Impact | Likelihood | Mitigation |
|------|--------|-----------|-----------|
| LLM hallucination in Agent 1 | Defects mislabeled | Medium | Use few-shot prompts with 10+ examples per defect type; flag low-confidence (<0.7) |
| DBSCAN sensitivity to parameters | Poor clustering | Medium | Run hyperparameter tuning on synthetic data; document chosen epsilon/min_samples |
| RAG returns wrong SOP section | Incorrect escalation | Low | Manually verify top-3 SOP chunks for 20 test queries; use exact string matching for critical rules |
| SQLite slow with large batch tables | Dashboard lag | Low | Pre-index batch_id, sku, production_date; use SQLite EXPLAIN QUERY PLAN |
| Team bandwidth (4 people, 11 days) | Incomplete deliverables | Medium | Break work into tight milestones; use Streamlit for rapid UI (faster than React) |
| GPT-4o-mini rate limiting | API errors during demo | Low | Test with 100+ queries before submission; use local Ollama as fallback |

---

## 14. Success Criteria & Definition of Done

### Definition of Done for Entire Project
✓ All 4 agents functional and integrated into LangGraph orchestrator
✓ Streamlit dashboard displays cluster visualization, batch rankings, and escalation recommendations
✓ PDF report exports with full investigation chain (timestamps, reasoning, SOP citations)
✓ 10–15 synthetic test scenarios run end-to-end with <20 second latency
✓ Explainability rubric manually scored ≥8/10 by team members
✓ Linkage accuracy ≥85% vs. pre-labeled gold set
✓ README + setup instructions allow another person to run the system in <30 minutes
✓ No TODO comments or placeholder code in final submission
✓ Live demo completes without errors

### Evaluation Rubric (For Judges)

| Criteria | Weight | Scoring |
|----------|--------|---------|
| **Problem Understanding** | 15% | Do you clearly explain why manual complaint triage is slow? |
| **Multi-Agent Architecture** | 25% | Are 4+ distinct agents with clear responsibilities? Does LangGraph orchestration work? |
| **Technical Execution** | 20% | Code quality, performance, no crashes; explainability implementation |
| **Business Value** | 15% | How compelling is the ROI? (time saved, accuracy gained, risk reduced) |
| **Presentation & Demo** | 15% | Is the demo smooth? Can you defend your design choices? |
| **Innovation & Completeness** | 10% | Do you go beyond the brief? (e.g., advanced RAG, confidence scoring, human-in-the-loop gates) |

---

## 15. Appendix: Glossary

| Term | Definition |
|------|-----------|
| **Root Cause Analysis (RCA)** | Process of identifying the underlying reason(s) why a product defect occurred |
| **Batch Genealogy** | Historical record tracing which suppliers/materials/dates went into each production batch |
| **SOP** | Standard Operating Procedure; documented rules for how to respond to specific situations |
| **Voice of Customer (VoC)** | Unstructured customer feedback (complaints, reviews, support tickets) |
| **Embeddings** | Numerical vectors representing semantic meaning of text; used for similarity comparison |
| **DBSCAN** | Clustering algorithm that groups points by density without pre-specifying cluster count |
| **RAG** | Retrieval-Augmented Generation; combining vector retrieval with LLM prompting to cite external documents |
| **LangGraph** | Framework for building multi-agent systems with conditional state routing |
| **Hallucination** | LLM generating plausible-sounding but false information |
| **NER** | Named Entity Recognition; identifying and tagging specific entities (defect types, dates, locations) in text |

---

## Approval Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| **Team Lead** | [Name] | March 19, 2026 | ______ |
| **Faculty Advisor** | [Name] | TBD | ______ |
| **Project Sponsor** | [Name] | TBD | ______ |

---

**End of PRD**