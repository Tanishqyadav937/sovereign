# 🛡️ Sovereign AI — On-Premise Agentic AI Workbench

> **Problem Statement:** 26117 — MRPL (Mangalore Refinery and Petrochemicals Limited)
> **Theme:** Smart Automation
> **Category:** Software

**Sovereign AI** is an advanced **on-premise, air-gapped Agentic AI Workbench** designed for industrial and refinery environments where sensitive data must remain completely inside the organization's infrastructure.

The platform combines **multi-model AI routing, Agentic AI, RAG, OCR/Vision, secure code execution, human-in-the-loop approval, and cryptographically verifiable sovereignty** into a single enterprise-grade system.

The core principle is simple:

> **Sensitive industrial data should be processed by AI without ever leaving the organization's infrastructure.**

---

## 🚀 Key Highlights

* 🔒 **Zero External Calls** — designed for completely air-gapped environments
* 🤖 **Multi-Model AI Routing** — automatically selects the best local model for each task
* 🧠 **Agentic AI Orchestration** — planning, execution, observation, verification, and retry loops
* 📚 **Local RAG Knowledge Base** — grounded responses from internal organizational documents
* 👁️ **Multimodal AI** — OCR, scanned documents, handwritten notes, P&IDs, diagrams, and images
* 🧮 **Secure Code & Calculation Sandbox** — isolated Python execution with no network access
* ✅ **Human-in-the-Loop** — mandatory approval for sensitive/high-risk deliverables
* 🔍 **Auditable Agent Trace** — every model, tool, and task execution can be inspected
* 🛡️ **RBAC & Document Classification** — retrieval is restricted according to user clearance
* 📜 **Tamper-Evident Audit Ledger** — hash-chained records for model/tool/file activity
* 📄 **Enterprise Deliverables** — DOCX, PPTX, XLSX, reports, and code patches
* 🔄 **Model-Agnostic Architecture** — models can be added/swapped through configuration

---

# 🏗️ System Architecture

```text
                         ┌──────────────────────────────┐
                         │          USER / CLIENT       │
                         │      Web UI / Desktop UI     │
                         └──────────────┬───────────────┘
                                        │
                                        ▼
                         ┌──────────────────────────────┐
                         │     API / ORCHESTRATION      │
                         │ FastAPI + WebSocket + Auth   │
                         │      LDAP / Keycloak / RBAC  │
                         └──────────────┬───────────────┘
                                        │
                                        ▼
                  ┌─────────────────────────────────────────────┐
                  │          AGENT ORCHESTRATION CORE            │
                  │                                             │
                  │  • Task Planner / Reasoner                  │
                  │  • Capability-Based Model Router            │
                  │  • Tool Dispatcher                          │
                  │  • Memory & State Manager                   │
                  │  • Critic / Verification Loop               │
                  │  • Human-in-the-Loop Checkpoints            │
                  └──────────┬─────────┬──────────┬─────────────┘
                             │         │          │
              ┌──────────────┘         │          └───────────────┐
              ▼                        ▼                          ▼
     ┌────────────────┐       ┌────────────────┐        ┌────────────────┐
     │  MODEL SERVING │       │   RAG / KB     │        │ MULTIMODAL AI  │
     │                │       │                │        │                │
     │ Qwen / GPT-OSS │       │ Qdrant/Milvus  │        │ OCR / VLM      │
     │ vLLM / TGI     │       │ Embeddings     │        │ Documents      │
     └────────────────┘       └────────────────┘        │ P&IDs / Images │
                                                        └────────────────┘
                             │
                             ▼
                    ┌─────────────────────┐
                    │  SECURE SANDBOX     │
                    │                     │
                    │ Python / Pandas     │
                    │ NumPy / OpenPyXL    │
                    │ gVisor / Firecracker│
                    │ No Network Access   │
                    └─────────────────────┘

              ┌──────────────────────────────────────────────┐
              │     SOVEREIGNTY & OBSERVABILITY LAYER        │
              │                                              │
              │  Egress Monitor • Audit Logs • Hash Chain   │
              │  Prometheus • Grafana • Model/Tool Ledger    │
              └──────────────────────────────────────────────┘

                         AIR-GAPPED PERIMETER
                    NO EXTERNAL CLOUD API CALLS
```

---

# 🧠 Core Design Philosophy

Sovereign AI is built around three non-negotiable principles.

### 1. Zero Egress

The system is designed to be **physically and cryptographically incapable of making unauthorized external calls**.

Network-level isolation, firewall rules, sandbox restrictions, and continuous monitoring work together to enforce this requirement.

### 2. Model Agnostic

The architecture never hard-codes a specific LLM.

Models are exposed through capability contracts and registry configuration, allowing different open-weight models to be added or replaced without redesigning the orchestration layer.

### 3. Agent Native

Sovereign AI is not simply a chatbot with tools.

The system supports:

```text
Planning
   ↓
Task Decomposition
   ↓
Model / Tool Selection
   ↓
Execution
   ↓
Observation
   ↓
Verification
   ↓
Retry / Completion
   ↓
Human Approval
   ↓
Final Deliverable
```

---

# 🤖 Multi-Model AI Routing

Sovereign AI automatically selects a suitable local model according to the requested task.

## Routing Process

### Stage 1 — Intent Classification

The system determines:

* `task_type`
* `modality`
* `complexity`
* `sensitivity_tag`

Example task types:

```text
code
document_qa
summarization
vision/ocr
calculation
drafting
planning
general_chat
```

### Stage 2 — Capability-Based Routing

| Task                   | Model Class            | Reason                     |
| ---------------------- | ---------------------- | -------------------------- |
| Code generation        | Qwen Coder             | Code-specialized reasoning |
| OCR / scanned PDF      | Qwen-VL                | Vision understanding       |
| Long document analysis | Qwen3-32B / GPT-OSS    | Long-context reasoning     |
| Agent planning         | Largest resident model | Stronger planning          |
| Calculations           | Coder + Sandbox        | Programmatic verification  |
| Simple queries         | Small resident model   | Lower latency              |

The router also supports fallback models when the preferred model is unavailable.

---

# 🧩 Supported Model Architecture

The design supports pluggable open-weight models such as:

* Qwen3
* Qwen2.5-Coder
* Qwen2.5-VL
* GPT-OSS-120B
* Llama-4
* Other compatible future local models

Example model registry:

```yaml
model_id: qwen3-32b-instruct
family: qwen3

weights_path: /models/qwen3-32b-awq

quantization: awq-int4

capabilities:
  - long_context_reasoning
  - document_summarization
  - approval_note_drafting

context_window: 128000
vram_footprint_gb: 22

served_via: vllm
priority: 2
```

Models can be registered through configuration without modifying the core orchestration code.

---

# 🔄 Agent Orchestration

The Agent Core uses a **DAG-based planning and execution architecture**.

Instead of treating a complex task as a single prompt, it decomposes the request into multiple sub-tasks.

```text
                         USER TASK
                             │
                             ▼
                         PLANNER
                             │
                             ▼
                   ┌─────────┴─────────┐
                   │                   │
                   ▼                   ▼
              SUB-TASK A          SUB-TASK B
                   │                   │
                   ▼                   ▼
                ROUTER              ROUTER
                   │                   │
                   ▼                   ▼
               EXECUTOR             EXECUTOR
                   │                   │
                   ▼                   ▼
               OBSERVER             OBSERVER
                   │                   │
                   └─────────┬─────────┘
                             ▼
                           CRITIC
                             │
                    ┌────────┴────────┐
                    │                 │
                  Retry            Complete
                    │
                    ▼
              HUMAN CHECKPOINT
                    │
                    ▼
                 AGGREGATOR
                    │
                    ▼
              FINAL DELIVERABLE
```

Each task maintains inspectable state including:

* Task status
* Model used
* Tool calls
* Output
* Verification result

This state powers the **Live Agent Trace** shown in the interface.

---

# 📚 Local RAG Knowledge Base

The platform provides a completely local Retrieval-Augmented Generation pipeline.

Supported organizational information can include:

* SOPs
* Technical manuals
* Inspection reports
* P&IDs
* Past correspondence
* Board minutes
* PDFs
* DOCX
* XLSX
* Email archives
* CAD drawing exports

## RAG Pipeline

```text
Internal Documents
       ↓
Document Ingestion
       ↓
Format-Aware Parsing
       ↓
OCR / Vision Processing
       ↓
Table-Aware Chunking
       ↓
Local Embedding Model
       ↓
Qdrant / Milvus
       ↓
Hybrid Retrieval
       ↓
Metadata Filtering
       ↓
Cross-Encoder Re-ranking
       ↓
Grounded LLM Response
```

The system can use:

* BGE-M3
* Nomic-Embed
* Qdrant
* Milvus
* BM25
* Dense retrieval
* Metadata filtering
* Local cross-encoder re-ranking

---

# 🔐 Access-Scoped RAG

Security is applied **before retrieved information reaches the LLM**.

Documents can have classifications such as:

```text
Public
Internal
Confidential
Board-only
```

The user's RBAC clearance determines which chunks are eligible for retrieval.

This prevents unauthorized information from being surfaced even when it is semantically relevant to a query.

---

# 👁️ Multimodal AI & OCR

Sovereign AI can process:

* Scanned PDFs
* Photographs
* Handwritten notes
* Technical diagrams
* P&IDs
* Charts
* Equipment drawings

## Multimodal Pipeline

```text
Scanned PDF / Image / P&ID
          ↓
Pre-processing
          ↓
OCR / Vision Model
          ↓
Structured Extraction
          ↓
Confidence Scoring
          ↓
Human Review if Required
          ↓
RAG / Agent Context
```

Potential components include:

* PaddleOCR
* Tesseract-LSTM
* Qwen2.5-VL
* TrOCR
* OpenCV

The system can produce structured information such as:

```json
{
  "extracted_text": "...",
  "entities": [],
  "tags": [],
  "confidence_per_field": {},
  "source_bbox": []
}
```

Low-confidence fields can be flagged for human verification instead of being silently guessed.

---

# 🧮 Secure Code Execution

Agents can generate and execute Python for tasks such as:

* Data analysis
* Engineering calculations
* Spreadsheet processing
* Statistical analysis
* Verification
* Numerical projections

Execution occurs inside an isolated sandbox.

### Security Controls

* gVisor / Firecracker
* Ephemeral containers
* Restricted filesystem
* No network namespace
* Seccomp restrictions
* Audited tool calls

Example:

```text
Agent
  ↓
Generate Python
  ↓
Sandbox
  ↓
Execute
  ↓
stdout / test results
  ↓
Critic verification
  ↓
Final result
```

The system is designed so that calculation reliability comes from **actual code execution**, rather than trusting the LLM to perform arithmetic internally.

---

# 👨‍💼 Human-in-the-Loop Approval

Industrial AI systems require controlled autonomy.

High-risk tasks can be configured to require explicit human approval.

Examples:

* Approval notes
* Board presentations
* Safety-related calculations
* Code execution against real files
* Low-confidence OCR extraction

Possible actions:

```text
APPROVE
EDIT
REJECT
```

The system pauses at the checkpoint until the human decision is provided.

---

# 📄 Deliverable Generation

Sovereign AI converts agent outputs into structured enterprise deliverables.

| Deliverable            | Technology               |
| ---------------------- | ------------------------ |
| Approval Note / Report | python-docx              |
| Board Presentation     | python-pptx              |
| Calculations           | openpyxl                 |
| Code                   | Diff / PR-style patch    |
| Inspection Summary     | Structured Word document |

Generated documents can include:

* Organization templates
* Findings tables
* Recommendations
* RAG citations
* Source references
* Calculation details

---

# 🛡️ Sovereignty Proof

The system is designed to **demonstrate**, rather than merely claim, that it is air-gapped.

## 1. Network Isolation

No default WAN route.

Outbound traffic is blocked through firewall rules.

```text
External Traffic
      ↓
    DROP
```

## 2. Live Egress Monitoring

A monitoring layer can show attempted outbound connections through a Grafana dashboard.

The expected demo state is:

```text
External DNS Calls:       0
External TCP Connections: 0
External API Calls:       0
```

## 3. Tamper-Evident Audit Ledger

Model calls, tool calls, and file access are recorded in a local append-only log.

Each record contains the hash of the previous record:

```text
Entry 1
   ↓ hash
Entry 2
   ↓ hash
Entry 3
   ↓ hash
Entry 4
```

This creates a verifiable audit chain.

## 4. Physical Air-Gap Demonstration

For a demonstration, the WAN interface can be physically disconnected while the system continues operating locally.

## 5. Model Integrity

Model weights can be verified using SHA-256 checksums against a signed manifest.

---

# 🔎 Security & Governance

Sovereign AI includes multiple security controls:

### RBAC

Users only access information permitted by their clearance.

### Classification

Documents and outputs can inherit security classifications.

### Human Approval

Sensitive deliverables require explicit sign-off.

### PII Redaction

An optional local NER-based scrubber can redact personal information before documents enter the RAG index.

### Reproducibility

Generated deliverables can be linked to:

* Model version
* Prompt
* Retrieved chunks
* Tool calls
* Execution results

### Air-Gapped Updates

Models and patches can be transferred through manually vetted media or a one-way data diode with checksum verification.

---

# 🏭 Example Industrial Workflow

## CDU-II Catalyst Replacement Approval

A sample workflow demonstrated by the interface is:

```text
User Request
     ↓
Intent & Safety Classification
     ↓
Local RAG Retrieval
     ↓
Scanned PDF Analysis
     ↓
VLM OCR Verification
     ↓
Engineering Calculation
     ↓
Reasoning / Synthesis
     ↓
Technical Findings
     ↓
Human Approval Gate
     ↓
Executive Approval Note
```

Example findings can include:

* Catalyst bed pressure differential
* Yield degradation
* Catalyst coking
* Recommended catalyst replacement
* Supporting inspection reports
* Safety-limit references

The important point is that the system performs the analysis **inside the organization's infrastructure**.

---

# 🖥️ Agent Execution Trace

The UI provides a transparent view of the agent's execution DAG.

Example:

```text
✓ Intent & Safety Classification
        ↓
✓ RAG Retrieval & Vector Search
        ↓
✓ VLM OCR Verification
        ↓
✓ Air-Gapped Sandbox Math Verification
        ↓
⏳ Human-in-the-Loop Approval Gate
```

Each node can expose:

* Model used
* Execution time
* Tool used
* Retrieved information
* Verification result
* Current status

This makes the AI workflow auditable instead of hiding everything behind a single chatbot response.

---

# 🧰 Technology Stack

| Layer                     | Technology                                           |
| ------------------------- | ---------------------------------------------------- |
| Model Serving             | vLLM / TGI                                           |
| Models                    | Qwen3 / Qwen2.5-Coder / Qwen2.5-VL / GPT-OSS / Llama |
| Agent Orchestration       | Custom DAG Executor / LangGraph-style                |
| API                       | FastAPI                                              |
| Streaming                 | WebSockets                                           |
| Vector Database           | Qdrant / Milvus                                      |
| Embeddings                | BGE-M3 / Nomic-Embed                                 |
| OCR                       | PaddleOCR / Tesseract                                |
| Vision                    | Qwen2.5-VL                                           |
| Sandbox                   | gVisor / Firecracker                                 |
| Security                  | seccomp / iptables / nftables                        |
| Authentication            | Keycloak / LDAP                                      |
| Monitoring                | Prometheus / Grafana                                 |
| Documents                 | python-docx / python-pptx / openpyxl                 |
| Spreadsheet Verification  | LibreOffice Headless                                 |
| Demo Infrastructure       | Docker Compose                                       |
| Production Infrastructure | Kubernetes                                           |
| GPU Infrastructure        | NVIDIA GPU Operator                                  |

---

# 🧪 Demo Scenarios

## 1. Multi-Model Routing

Submit two different requests:

```text
Code Generation
        ↓
Qwen Coder

Document Summarization
        ↓
Qwen3 / GPT-OSS
```

The UI displays the routing decision.

---

## 2. End-to-End Agentic Workflow

```text
Scanned Inspection Report
        ↓
OCR / VLM
        ↓
Key Findings
        ↓
RAG Grounding
        ↓
Approval Note
        ↓
Human Approval
        ↓
DOCX
```

---

## 3. Coding Sandbox

Ask the agent to:

> Parse an inspection dataset and calculate a summary statistic.

The UI demonstrates:

* Generated code
* Sandbox execution
* stdout
* Tests
* Network isolation

---

## 4. Multimodal Task

Provide:

* P&ID
* Handwritten note
* Scanned document

The system performs structured extraction and highlights low-confidence fields for review.

---

## 5. Sovereignty Proof

Display the live monitoring dashboard showing:

```text
External Connections: 0
External DNS Requests: 0
External API Calls: 0
```

Optionally disconnect the WAN interface physically and continue running the system.

---

# 🌟 What Makes Sovereign AI Advanced?

### Capability-Contract Model Registry

Models are selected based on capabilities rather than hard-coded `if/else` logic.

### DAG-Based Agent Planning

Complex workflows can contain parallel sub-tasks instead of a simple linear chain.

### Second-Model Verification

High-stakes outputs can be checked by another local model before human approval.

### Confidence-Gated Multimodal AI

OCR/VLM outputs contain confidence information and can require human verification.

### Access-Scoped RAG

Security classification is enforced during retrieval rather than only at the UI.

### Tamper-Evident Audit Ledger

Model and tool activity can be verified through a hash-chained audit trail.

### Elastic Model Loading

Models can be swapped or loaded on demand, allowing the architecture to operate on a single GPU for demonstrations while supporting larger multi-GPU deployments.

---

# 📁 Suggested Project Structure

```text
sovereign-ai/
│
├── backend/
│   ├── api/
│   ├── agents/
│   ├── router/
│   ├── models/
│   ├── rag/
│   ├── ocr/
│   ├── sandbox/
│   ├── security/
│   ├── audit/
│   └── deliverables/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── agent-trace/
│   └── dashboard/
│
├── model_registry/
│   ├── qwen3-32b.yaml
│   ├── qwen-coder.yaml
│   └── qwen-vl.yaml
│
├── router_rules.yaml
├── docker-compose.yml
├── docs/
└── README.md
```

---

# 🔐 Security Principle

Sovereign AI follows a **defense-in-depth** approach:

```text
Physical Air-Gap
      ↓
Network Namespace Isolation
      ↓
Firewall DROP Rules
      ↓
Sandbox Isolation
      ↓
Seccomp Restrictions
      ↓
RBAC
      ↓
Access-Scoped RAG
      ↓
Human Approval
      ↓
Tamper-Evident Audit
```

No single security mechanism is treated as sufficient by itself.

---

# 🎯 Project Vision

Sovereign AI aims to provide organizations with a **private, auditable and locally controlled AI workforce** capable of handling complex industrial workflows without depending on external AI APIs.

Instead of sending sensitive information to:

```text
OpenAI
Claude
Gemini
External Cloud APIs
```

the system keeps:

```text
Models
Documents
Embeddings
Vector Database
Agent Execution
OCR
Calculations
Audit Logs
```

inside the organization's controlled infrastructure.

---

# 🏆 Core Value Proposition

> **Your data. Your models. Your infrastructure. Your control.**

Sovereign AI transforms local open-weight models into a secure industrial Agentic AI system capable of **reasoning, retrieving, seeing, calculating, verifying, generating deliverables, and asking humans for approval — all without external API dependency.**

---

## 📌 Problem Statement

**PS Code:** 26117
**Organization:** MRPL — Mangalore Refinery and Petrochemicals Limited
**Theme:** Smart Automation
**Category:** Software

---

## 📜 License

This project is developed as part of the solution for the above problem statement.

Refer to the repository's license file for applicable usage and distribution terms.
