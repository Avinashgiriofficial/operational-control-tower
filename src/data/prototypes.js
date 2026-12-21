// Generated from prototypes.json — single source of truth (zero company names)
window.CONTROL_TOWER_DATA = {
  "meta": {
    "brandName": "Operational Control Tower",
    "monogram": "OCT",
    "owner": {
      "name": "Portfolio Owner",
      "role": "Operations Systems & Applied AI Builder",
      "email": "contact@example.com",
      "location": "Remote / Global",
      "links": [
        {
          "label": "GitHub",
          "href": "#contact",
          "icon": "github"
        },
        {
          "label": "LinkedIn",
          "href": "#contact",
          "icon": "linkedin"
        },
        {
          "label": "Architecture Brief",
          "href": "#architecture",
          "icon": "layers"
        }
      ]
    },
    "hero": {
      "badge": "Anonymized Operational Bottleneck Atlas",
      "headline": "Every recurring bottleneck, unified into one control tower.",
      "subheadline": "Manual spreadsheets, silent SLA breaches, fake delivery scans, delayed refunds, and fragmented compliance checks across dozens of operations teams \u2014 mapped into one anonymized system of repeatable detection, reasoning, and resolution.",
      "primaryCta": "Explore Systems",
      "secondaryCta": "View Methodology"
    },
    "methodology": [
      {
        "stage": "01",
        "title": "Signal Ingestion & Audit",
        "subtitle": "Capture raw friction before it escalates",
        "detail": "Aggregate shipment scans, support tickets, packing slips, invoices, KYC uploads, and telemetry logs into one normalized queue with timestamped provenance.",
        "outputs": [
          "Normalized CSV/API feeds",
          "Timestamped event ledger",
          "Duplicate & gap flags"
        ]
      },
      {
        "stage": "02",
        "title": "Deterministic Rules & Scoring",
        "subtitle": "Separate real exceptions from noise",
        "detail": "Apply transparent SLA clocks, variance thresholds, discrepancy checks, and risk-scoring rules so teams never hunt through healthy orders or clean accounts.",
        "outputs": [
          "Breach risk scores",
          "Exception priority tiers",
          "Audit-ready rule logs"
        ]
      },
      {
        "stage": "03",
        "title": "AI Reasoning & Drafting",
        "subtitle": "Compress hours of triage into seconds",
        "detail": "Pair structured evidence with vision OCR, classification, or drafting copilots to verify claims, summarize root causes, and prepare human-reviewed responses.",
        "outputs": [
          "Evidence packets",
          "Multilingual drafts",
          "Root-cause summaries"
        ]
      },
      {
        "stage": "04",
        "title": "Closed-Loop Action & Tracking",
        "subtitle": "Enforce SLAs until resolution is confirmed",
        "detail": "Route actions to WhatsApp, support desks, ERP exports, or escalation queues with visible accountability clocks and post-resolution tracking.",
        "outputs": [
          "Escalation workflows",
          "SLA countdown trackers",
          "Verified closure records"
        ]
      }
    ],
    "techTicker": [
      "FastAPI",
      "Python",
      "Pandas",
      "SQLite",
      "DuckDB",
      "Scikit-learn",
      "Vision OCR",
      "TypeScript",
      "HTML5 / CSS3",
      "JavaScript",
      "Webhooks",
      "WhatsApp Workflows",
      "ERP Sync",
      "SLA Engines",
      "Vercel CDN",
      "Three.js"
    ]
  },
  "systems": [
    {
      "id": "sys-3pl-prep-recon",
      "name": "3PL Fulfillment Operations",
      "systemTitle": "FBA Prep & Packing-Slip Discrepancy Tracker",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Python",
        "Packing-Slip Reconciler",
        "Vercel"
      ],
      "problem": {
        "summary": "Inbound pallet mismatches and manual packing-slip checks create delayed prep and merchant disputes.",
        "signals": [
          "Manual unit-count comparisons across inbound shipments",
          "Delayed visibility into missing or damaged SKUs",
          "Merchant escalations triggered by unverified receiving counts"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Ingest manifests",
          "detail": "Normalize purchase orders and inbound packing slips into a shared schema."
        },
        {
          "phase": "02",
          "title": "Flag variances",
          "detail": "Compare received quantities against expected counts to surface short/over receipts."
        },
        {
          "phase": "03",
          "title": "Attach evidence",
          "detail": "Bundle discrepancy notes and photo checklists into a single dispute packet."
        },
        {
          "phase": "04",
          "title": "Route resolution",
          "detail": "Push exception alerts to warehouse leads before outbound prep stalls."
        }
      ],
      "resolution": {
        "summary": "Automated packing-slip reconciliation cuts receiving blind spots and standardizes exception packets.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Inbound PO manifests",
          "Scanned packing slips",
          "Warehouse receiving logs"
        ],
        "rulesEngine": [
          "SKU quantity delta check",
          "Damaged-unit threshold flags",
          "Prep SLA timer"
        ],
        "aiLayer": [
          "Discrepancy note drafting",
          "Exception severity grouping"
        ],
        "actionLayer": [
          "Merchant summary packet",
          "Floor lead escalation queue",
          "Audit export CSV"
        ]
      }
    },
    {
      "id": "sys-claim-evidence-copilot",
      "name": "Shipping Aggregator Claims",
      "systemTitle": "Claim Evidence Compiler & First-Mile SLA Escalator",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "Serverless Python",
      "coldStartNote": false,
      "stack": [
        "Python Stdlib",
        "Serverless API",
        "HTML / JS",
        "Vercel"
      ],
      "problem": {
        "summary": "Carrier claims stall when weight, invoice, and handover proof are scattered across threads.",
        "signals": [
          "Missed claim windows caused by incomplete evidence bundles",
          "Repeated first-mile pickup escalations tracked in ad-hoc chats",
          "Zero cold-start tolerance for lightweight support dashboards"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Collect claim inputs",
          "detail": "Pull shipment IDs, invoice values, and pickup timestamps into one checklist."
        },
        {
          "phase": "02",
          "title": "Validate completeness",
          "detail": "Block submission until required documentary proofs are attached."
        },
        {
          "phase": "03",
          "title": "Compile carrier packet",
          "detail": "Generate structured claim narratives ready for carrier portals."
        },
        {
          "phase": "04",
          "title": "Escalate SLA misses",
          "detail": "Trigger first-mile follow-ups before dispute deadlines expire."
        }
      ],
      "resolution": {
        "summary": "A zero-dependency claim compiler enforces completeness checks and protects tight filing windows.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "AWB claim requests",
          "Invoice PDFs",
          "Pickup scan timestamps"
        ],
        "rulesEngine": [
          "Filing window countdown",
          "Mandatory document gate",
          "Carrier SLA matrix"
        ],
        "aiLayer": [
          "Evidence packet summary",
          "Escalation email drafting"
        ],
        "actionLayer": [
          "Ready-to-submit claim file",
          "First-mile escalation log",
          "Status tracker UI"
        ]
      }
    },
    {
      "id": "sys-3pl-client-sla",
      "name": "Multi-Client 3PL Desk",
      "systemTitle": "3PL Client SLA & Ticket-Escalation Engine",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "SLA Rules Engine",
        "Vercel"
      ],
      "problem": {
        "summary": "Slow reply times and hidden pick/pack delays erode client retention across multi-brand fulfillment accounts.",
        "signals": [
          "Weeks-long lag on unresolved negative feedback and escalations",
          "Invisible receiving delays between dock arrival and put-away",
          "Support teams lacking unified SLA countdowns per client tier"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Normalize ticket queue",
          "detail": "Consolidate receiving, pick/pack, and billing tickets by account tier."
        },
        {
          "phase": "02",
          "title": "Apply SLA clocks",
          "detail": "Flag aging tickets and warehouse bottlenecks before breaches occur."
        },
        {
          "phase": "03",
          "title": "Draft triage replies",
          "detail": "Equip account leads with context-rich response templates."
        },
        {
          "phase": "04",
          "title": "Track recovery",
          "detail": "Monitor reply coverage and unresolved backlog weekly."
        }
      ],
      "resolution": {
        "summary": "Centralizes pick/pack exceptions and ticket countdowns so high-risk accounts receive timely escalation.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Client support tickets",
          "Dock receiving timestamps",
          "Pick/pack scan logs"
        ],
        "rulesEngine": [
          "Tiered SLA clock engine",
          "Backlog ageing buckets",
          "Escalation trigger rules"
        ],
        "aiLayer": [
          "Root-cause categorization",
          "Status update drafting"
        ],
        "actionLayer": [
          "Account manager alert feed",
          "Client reply queue",
          "Weekly SLA digest"
        ]
      }
    },
    {
      "id": "sys-cross-border-ddp",
      "name": "Cross-Border Shipping Desk",
      "systemTitle": "Shopify DDP Pre-Qualification & Scan Sentinel",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Rule Engine",
        "HS Tariff Logic",
        "Vercel"
      ],
      "problem": {
        "summary": "Missing HS codes, customs holds, and oscillating carrier scans cause costly cross-border parcel returns.",
        "signals": [
          "Incomplete DDP tariff data caught only after carrier handover",
          "Back-and-forth hub scan loops escaping manual tracking checks",
          "Dwell-time stalls on fulfillment-center inbound appointments"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Pre-flight validate",
          "detail": "Inspect orders for valid HS codes, declared values, and destination eligibility."
        },
        {
          "phase": "02",
          "title": "Detect scan oscillation",
          "detail": "Flag parcels bouncing repeatedly between sorting hubs."
        },
        {
          "phase": "03",
          "title": "Route dwell exceptions",
          "detail": "Prioritize stuck inbound shipments by carrier delay risk."
        },
        {
          "phase": "04",
          "title": "Remediate pre-label",
          "detail": "Prompt ops to fix customs metadata before printing labels."
        }
      ],
      "resolution": {
        "summary": "Pre-label tariff validation and scan-loop detection intercept cross-border holds before dispatch.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Order export payloads",
          "Carrier tracking webhooks",
          "HS tariff reference table"
        ],
        "rulesEngine": [
          "DDP pre-flight validator",
          "Scan-oscillation detector",
          "FBA dwell-time clock"
        ],
        "aiLayer": [
          "HS code remediation hint",
          "Exception note generator"
        ],
        "actionLayer": [
          "Hold-before-label gate",
          "Carrier inquiry queue",
          "Operations dashboard"
        ]
      }
    },
    {
      "id": "sys-weight-dispute-recon",
      "name": "Parcel Weight Reconciliation",
      "systemTitle": "Hub-Scanner Vision & Weight-Dispute Copilot",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Vision Verification",
        "Pytest"
      ],
      "problem": {
        "summary": "Unverified 500g\u20131.5kg volumetric discrepancies trigger merchant disputes and overwhelm account managers.",
        "signals": [
          "Opaque weight-mismatch adjustments without visual proof",
          "Tight 7-day dispute windows missed during manual spreadsheet checks",
          "Heavy reconciliation workload concentrated on key account managers"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Ingest scanner events",
          "detail": "Pair declared merchant weights with hub volumetric scanner logs."
        },
        {
          "phase": "02",
          "title": "Rank variance risk",
          "detail": "Filter out noise and isolate high-delta shipments nearing deadline."
        },
        {
          "phase": "03",
          "title": "Verify visual proof",
          "detail": "Attach hub scan captures and automated mismatch annotations."
        },
        {
          "phase": "04",
          "title": "Reconcile account",
          "detail": "Deliver transparent evidence briefs to sellers and billing teams."
        }
      ],
      "resolution": {
        "summary": "Automates discrepancy triage and evidence pairing inside the 7-day dispute window.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "AWB weight declarations",
          "Hub volumetric scans",
          "Dispute window logs"
        ],
        "rulesEngine": [
          "500g\u20131.5kg delta filter",
          "7-day deadline prioritizer",
          "Auto-close low variance"
        ],
        "aiLayer": [
          "Scanner image verification",
          "KAM summary drafting"
        ],
        "actionLayer": [
          "Seller evidence portal",
          "Billing adjustment queue",
          "Audit trail export"
        ]
      }
    },
    {
      "id": "sys-weight-corridor-sla",
      "name": "D2C Aggregator Corridor Ops",
      "systemTitle": "Weight-Dispute & Corridor SLA Sentinel",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": true,
      "stack": [
        "Python",
        "Analytics",
        "Render",
        "HTML / CSS / JS"
      ],
      "problem": {
        "summary": "Chronic corridor SLA drops and weight disputes create handoff gaps between ops and account managers.",
        "signals": [
          "Delayed detection of underperforming courier lanes",
          "Repeated billing disagreements with limited shared context",
          "Fragmented sync between hub ops and merchant-facing teams"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Profile lane performance",
          "detail": "Track transit variance and RTO ratios across active pin-code corridors."
        },
        {
          "phase": "02",
          "title": "Surface SLA drops",
          "detail": "Alert ops when a courier lane breaches rolling reliability thresholds."
        },
        {
          "phase": "03",
          "title": "Sync dispute context",
          "detail": "Share structured shipment evidence between ops and account leads."
        },
        {
          "phase": "04",
          "title": "Recommend rerouting",
          "detail": "Shift volume toward healthier carriers on degraded lanes."
        }
      ],
      "resolution": {
        "summary": "Unifies lane SLA visibility and weight-dispute tracking into one shared ops-to-KAM brief.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Shipment scan history",
          "Corridor pin-code maps",
          "Billing dispute records"
        ],
        "rulesEngine": [
          "Lane breach detector",
          "Weight variance scoring",
          "Sync gap monitor"
        ],
        "aiLayer": [
          "Executive follow-up briefs",
          "Merchant reply drafting"
        ],
        "actionLayer": [
          "Lane reroute checklist",
          "KAM handoff view",
          "ROI summary view"
        ]
      }
    },
    {
      "id": "sys-first-mile-pickup",
      "name": "First-Mile Courier Operations",
      "systemTitle": "First-Mile Pickup Guard & Reliability Monitor",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": true,
      "stack": [
        "Python",
        "FastAPI",
        "Analytics",
        "Render"
      ],
      "problem": {
        "summary": "Repeated missed pickups persist even after merchants reschedule, damaging dispatch reliability and trust.",
        "signals": [
          "Chronic first-mile pickup misses across repeat seller hubs",
          "Manual rescheduling loops with no automated escalation trigger",
          "Delayed SLA breach visibility until merchants cancel"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Track pickup attempts",
          "detail": "Log scheduled slots, rider check-ins, and reschedule reasons."
        },
        {
          "phase": "02",
          "title": "Score repeat-miss risk",
          "detail": "Flag sellers facing consecutive failed pickup windows."
        },
        {
          "phase": "03",
          "title": "Draft escalation brief",
          "detail": "Compile rider and manifest history for hub supervisor action."
        },
        {
          "phase": "04",
          "title": "Verify completion",
          "detail": "Track confirmed handover scans to close the exception loop."
        }
      ],
      "resolution": {
        "summary": "Catches repeat pickup misses early and routes targeted escalations before merchants churn.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Pickup manifest feeds",
          "Reschedule request logs",
          "Courier scan updates"
        ],
        "rulesEngine": [
          "Consecutive-miss detector",
          "SLA breach timer",
          "Hub risk scoring"
        ],
        "aiLayer": [
          "Escalation note writer",
          "Merchant reassurance copy"
        ],
        "actionLayer": [
          "Supervisor dispatch alert",
          "Seller recovery log",
          "Reliability tracker"
        ]
      }
    },
    {
      "id": "sys-ndr-call-auditor",
      "name": "Last-Mile NDR Verification",
      "systemTitle": "Failed-Delivery Call Auditor & Hub Reattempt Desk",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Call-Log Analytics",
        "Pytest"
      ],
      "problem": {
        "summary": "Unverified failed-delivery remarks trigger unnecessary return-to-origin shipments and preventable loss.",
        "signals": [
          "Fake courier remarks such as 'customer unavailable' without call proof",
          "Slow buyer outreach leaving parcels stranded in local hubs",
          "No pin-code level view of chronic delivery-failure hotspots"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Cross-check call logs",
          "detail": "Verify whether a courier call actually occurred before marking NDR."
        },
        {
          "phase": "02",
          "title": "Map trouble pin codes",
          "detail": "Cluster repeat fake remarks by courier hub and delivery zone."
        },
        {
          "phase": "03",
          "title": "Trigger buyer confirm",
          "detail": "Verify preferred reattempt time directly with the recipient."
        },
        {
          "phase": "04",
          "title": "Push hub reattempt",
          "detail": "Send verified delivery slots straight to the destination hub."
        }
      ],
      "resolution": {
        "summary": "Replaces blind NDR remarks with call-verified reattempts and hub-level accountability maps.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "NDR webhook events",
          "Courier call-log records",
          "Buyer confirmation replies"
        ],
        "rulesEngine": [
          "Fake-remark cross-check",
          "Pin-code hotspot index",
          "RTO risk cutoff"
        ],
        "aiLayer": [
          "Buyer message synthesis",
          "Hub dispute summary"
        ],
        "actionLayer": [
          "Direct reattempt queue",
          "Hub escalation feed",
          "Protected-value tracker"
        ]
      }
    },
    {
      "id": "sys-cold-chain-telemetry",
      "name": "Healthcare Cold-Chain Logistics",
      "systemTitle": "Cold-Chain Lane Blocker & Telemetry Control Tower",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Webhook Telemetry",
        "ROI Simulator"
      ],
      "problem": {
        "summary": "Temperature-sensitive shipments risk spoilage when cold-chain lanes stall without live hub telemetry.",
        "signals": [
          "Sensitive pin codes lacking pre-dispatch lane checks",
          "Multi-tier carrier handoffs hiding stalled hub-to-hub movement",
          "Delayed senior escalation when urgent orders go silent"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Block unsafe lanes",
          "detail": "Validate pin-code cold-chain readiness before order dispatch."
        },
        {
          "phase": "02",
          "title": "Monitor live telemetry",
          "detail": "Track Tier-1 hub-to-hub feeds and Tier-2 stalled-parcel webhooks."
        },
        {
          "phase": "03",
          "title": "Escalate urgent stalls",
          "detail": "Auto-route high-priority exceptions to senior ops leads."
        },
        {
          "phase": "04",
          "title": "Model operational ROI",
          "detail": "Let stakeholders test pilot, base, and scale routing assumptions."
        }
      ],
      "resolution": {
        "summary": "Combines pre-dispatch lane blocking with real-time webhook visibility for sensitive parcels.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Pin-code capability matrix",
          "Hub-to-hub telemetry",
          "3PL stall webhooks"
        ],
        "rulesEngine": [
          "Cold-chain lane blocker",
          "Dwell-time alert rules",
          "Tiered priority routing"
        ],
        "aiLayer": [
          "Senior escalation briefs",
          "Customer update drafts"
        ],
        "actionLayer": [
          "Dispatch hold gate",
          "WhatsApp alert flow",
          "ROI slider workbench"
        ]
      }
    },
    {
      "id": "sys-dark-store-freshness",
      "name": "Quick-Commerce Perishables",
      "systemTitle": "Dark-Store Freshness Radar & Batch Lot Triage",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "SQLite",
        "Pillow"
      ],
      "problem": {
        "summary": "Post-plant spoilage and manual chat-based lot tracing waste inventory across multi-partner dark stores.",
        "signals": [
          "Short shelf-life inventory expiring silently across partner hubs",
          "Manual photo inspection and batch tracing inside chat groups",
          "Fragmented stock freshness data across quick-commerce channels"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Ingest batch receipts",
          "detail": "Log plant dispatch dates, lot numbers, and store arrival times."
        },
        {
          "phase": "02",
          "title": "Score expiry risk",
          "detail": "Flag dark stores nearing freshness cutoffs for markdown or transfer."
        },
        {
          "phase": "03",
          "title": "Trace photo reports",
          "detail": "Tie incoming damage photos back to exact originating lots."
        },
        {
          "phase": "04",
          "title": "Notify partners",
          "detail": "Issue structured batch pull or replenishment alerts."
        }
      ],
      "resolution": {
        "summary": "Unifies freshness countdowns and lot tracing across quick-commerce dark-store partners.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Batch dispatch logs",
          "Dark-store expiry feeds",
          "Chat photo reports"
        ],
        "rulesEngine": [
          "Shelf-life countdown",
          "Channel spoilage alerts",
          "Lot-match join rules"
        ],
        "aiLayer": [
          "Damage image triage",
          "Batch RCA summarization"
        ],
        "actionLayer": [
          "Replenishment triggers",
          "Lot recall list",
          "Ops freshness radar"
        ]
      }
    },
    {
      "id": "sys-recycling-yield-epr",
      "name": "B2B Recycling Supply Chain",
      "systemTitle": "Weighbridge Yield, Shrinkage & EPR Traceability",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "Vision Inspection"
      ],
      "problem": {
        "summary": "Manual moisture deductions and paper weighbridge slips distort procurement yield and EPR batch audits.",
        "signals": [
          "Inconsistent moisture and contamination shrinkage calculations",
          "Slow traceability linking inbound bales to final compliance batches",
          "Manual verification of weighbridge slips across pre-processing hubs"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Capture weighbridge data",
          "detail": "Extract gross/tare weights and bale photos from hub check-ins."
        },
        {
          "phase": "02",
          "title": "Compute net yield",
          "detail": "Apply standardized moisture and contamination deduction formulas."
        },
        {
          "phase": "03",
          "title": "Link EPR lineage",
          "detail": "Maintain an auditable batch chain from intake to processed output."
        },
        {
          "phase": "04",
          "title": "Approve payouts",
          "detail": "Generate transparent supplier settlement breakdowns."
        }
      ],
      "resolution": {
        "summary": "Standardizes shrinkage math and EPR traceability from hub intake to supplier payout.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Weighbridge slips",
          "Bale intake photos",
          "Hub moisture readings"
        ],
        "rulesEngine": [
          "Deduction formula engine",
          "EPR lineage graph",
          "Variance alerts"
        ],
        "aiLayer": [
          "Slip OCR extraction",
          "Contamination visual check"
        ],
        "actionLayer": [
          "Settlement ledger",
          "Compliance audit pack",
          "Hub yield dashboard"
        ]
      }
    },
    {
      "id": "sys-freight-kyb-radar",
      "name": "Freight Marketplace Onboarding",
      "systemTitle": "KYB Onboarding Triage & Payment Risk Radar",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Risk Rules Engine",
        "Vercel"
      ],
      "problem": {
        "summary": "Multi-week carrier onboarding queues and late payment-risk checks stall marketplace liquidity.",
        "signals": [
          "4+ week verification backlogs on new freight member applications",
          "Missing insurance and operating-authority docs caught late",
          "Elevated fraud and default exposure without pre-approval scoring"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Intake applicant docs",
          "detail": "Gather company registry, insurance, and bank details in one form."
        },
        {
          "phase": "02",
          "title": "Score onboarding risk",
          "detail": "Classify low-risk fast-track applications from deep-review cases."
        },
        {
          "phase": "03",
          "title": "Draft review memo",
          "detail": "Summarize red flags and missing certificates for compliance leads."
        },
        {
          "phase": "04",
          "title": "Monitor post-go-live",
          "detail": "Flag abnormal payout or invoice velocity after approval."
        }
      ],
      "resolution": {
        "summary": "Tiers carrier KYB checks so clean applicants fast-track while risky profiles get deep review.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "KYB applicant uploads",
          "Insurance certificates",
          "Payment behavior logs"
        ],
        "rulesEngine": [
          "Fast-track risk tiering",
          "Doc-expiry checks",
          "Velocity anomaly rules"
        ],
        "aiLayer": [
          "Risk memo generation",
          "Applicant query drafts"
        ],
        "actionLayer": [
          "Compliance queue",
          "Approval gate",
          "Fraud watchlist"
        ]
      }
    },
    {
      "id": "sys-factory-rollout-rca",
      "name": "Industrial IoT Deployments",
      "systemTitle": "Multi-Site Rollout Tracker & Voice-to-RCA",
      "category": "Logistics & Supply Chain",
      "accentToken": "cyan",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "SQLite",
        "Pandas",
        "Multilingual Voice RCA"
      ],
      "problem": {
        "summary": "Hardware installations stall across distributed factory sites when readiness checks and field notes stay siloed.",
        "signals": [
          "Missing BOM or spare-part checks blocking go-live milestones",
          "Field technicians filing unstructured local-language voice notes",
          "Slow root-cause aggregation across regional manufacturing plants"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Unify readiness gates",
          "detail": "Track BOM availability, site wiring, and calibration across 5 gates."
        },
        {
          "phase": "02",
          "title": "Capture field voice notes",
          "detail": "Accept local-language technician audio from plant floors."
        },
        {
          "phase": "03",
          "title": "Convert to RCA",
          "detail": "Transcribe and structure issues into English root-cause tickets."
        },
        {
          "phase": "04",
          "title": "Clear blockers",
          "detail": "Escalate overdue gates to procurement and engineering leads."
        }
      ],
      "resolution": {
        "summary": "Connects 5-gate site readiness with multilingual voice-to-RCA reporting to prevent rollout stalls.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "BOM & spare-part lists",
          "5-gate checklists",
          "Technician voice notes"
        ],
        "rulesEngine": [
          "Gate dependency checks",
          "Rollout stall detector",
          "Region SLA rollups"
        ],
        "aiLayer": [
          "Multilingual transcription",
          "Structured RCA builder"
        ],
        "actionLayer": [
          "Blocker escalation board",
          "Factory readiness view",
          "Ops digest"
        ]
      }
    },
    {
      "id": "sys-apparel-order-triage",
      "name": "D2C Ethnic Apparel Ops",
      "systemTitle": "Order-Exception Radar & Support Triage Tower",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "Pandas",
        "Scikit-learn",
        "OpenPyXL"
      ],
      "problem": {
        "summary": "Daily order exports hide delayed dispatches and courier stalls until frustrated buyers flood support.",
        "signals": [
          "Spreadsheet triage of storefront and courier exports every morning",
          "Stalled shipments discovered only after customers raise tickets",
          "High repeat volume of 'Where is my order?' inquiries"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Ingest daily exports",
          "detail": "Combine storefront order CSVs with courier scan spreadsheets."
        },
        {
          "phase": "02",
          "title": "Detect exceptions",
          "detail": "Score aging, stuck, and failed-attempt shipments automatically."
        },
        {
          "phase": "03",
          "title": "Triage tickets",
          "detail": "Draft order-specific support replies tied to live exception status."
        },
        {
          "phase": "04",
          "title": "Close proactively",
          "detail": "Reach affected buyers before complaints escalate publicly."
        }
      ],
      "resolution": {
        "summary": "Turns raw daily CSVs into a prioritized exception radar paired with drafted support replies.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Storefront CSV exports",
          "Courier tracking sheets",
          "Support ticket feeds"
        ],
        "rulesEngine": [
          "Exception scoring model",
          "Dispatch aging timers",
          "Priority bucketing"
        ],
        "aiLayer": [
          "Ticket intent tagging",
          "Reply drafting copilot"
        ],
        "actionLayer": [
          "Ops exception radar",
          "Agent reply queue",
          "Cleaned Excel export"
        ]
      }
    },
    {
      "id": "sys-price-erosion-vision",
      "name": "Consumer Goods Marketplace Ops",
      "systemTitle": "Price Erosion, Batch Returns & Lid Vision Check",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "DuckDB",
        "Pandas",
        "Pillow"
      ],
      "problem": {
        "summary": "Unauthorized marketplace discounting and defective batch returns silently compress product margins.",
        "signals": [
          "Rogue sellers undercutting target retail pricing undetected",
          "Recurring defect spikes linked to specific production batches",
          "Manual photo inspection of damaged component returns over chat"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Track price gaps",
          "detail": "Compare marketplace listings against target price floors."
        },
        {
          "phase": "02",
          "title": "Cluster batch defects",
          "detail": "Roll return reasons up to manufacturing batch IDs."
        },
        {
          "phase": "03",
          "title": "Inspect return photos",
          "detail": "Use vision checks to verify seal/lid damage consistency."
        },
        {
          "phase": "04",
          "title": "Issue corrective actions",
          "detail": "Flag rogue listings and hold suspect batches quickly."
        }
      ],
      "resolution": {
        "summary": "Protects brand margin by uniting price-floor monitoring, batch forensics, and photo triage.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Marketplace price snapshots",
          "Batch return exports",
          "Customer photo uploads"
        ],
        "rulesEngine": [
          "Price-floor violation rules",
          "Batch spike detector",
          "SKU margin alerts"
        ],
        "aiLayer": [
          "Component vision inspection",
          "Defect clustering notes"
        ],
        "actionLayer": [
          "Takedown brief",
          "QA batch hold",
          "Executive margin view"
        ]
      }
    },
    {
      "id": "sys-streetwear-qc-vision",
      "name": "High-Volume Apparel Manufacturing",
      "systemTitle": "Micro-Batch QC & AI Unboxing Vision Center",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "Vision Inspection"
      ],
      "problem": {
        "summary": "High monthly unit volume amplifies small stitching or sizing errors into costly return surges.",
        "signals": [
          "Manual review of unboxing defect evidence slowing refunds",
          "Slow feedback loop from customer returns back to factory lines",
          "Inconsistent QC visibility across micro-batch production runs"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Ingest return reasons",
          "detail": "Tag incoming claims by SKU, batch, size, and defect type."
        },
        {
          "phase": "02",
          "title": "Verify unboxing media",
          "detail": "Accelerate authentic claim validation using visual checks."
        },
        {
          "phase": "03",
          "title": "Pinpoint factory batch",
          "detail": "Isolate micro-batches showing abnormal defect velocity."
        },
        {
          "phase": "04",
          "title": "Feed back to floor",
          "detail": "Send concise corrective specs to production supervisors."
        }
      ],
      "resolution": {
        "summary": "Closes the loop between high-volume return unboxing evidence and factory micro-batch QC.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Return claim tickets",
          "Unboxing photos/frames",
          "Production batch logs"
        ],
        "rulesEngine": [
          "Batch defect rate alerts",
          "Claim authenticity rules",
          "SKU sizing drift"
        ],
        "aiLayer": [
          "Unboxing vision triage",
          "QC summary generation"
        ],
        "actionLayer": [
          "Factory corrective alert",
          "Fast-track refund queue",
          "Defect trend board"
        ]
      }
    },
    {
      "id": "sys-returns-delay-analyzer",
      "name": "Home Goods Returns Desk",
      "systemTitle": "Self-Serve Returns & Carrier-Delay Analyzer",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Delay Analytics",
        "Vercel"
      ],
      "problem": {
        "summary": "Slow return processing and invisible transit lags drive avoidable 'where is my refund?' tickets.",
        "signals": [
          "Customers lacking self-serve visibility into return parcel progress",
          "Delayed detection of carrier-side stalls on bulky items",
          "Support teams spending cycles on repetitive status lookups"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Map return milestones",
          "detail": "Normalize carrier pickup, transit, inspection, and refund stages."
        },
        {
          "phase": "02",
          "title": "Flag delayed lanes",
          "detail": "Highlight return corridors exceeding expected transit bands."
        },
        {
          "phase": "03",
          "title": "Enable self-serve view",
          "detail": "Show clear milestone status and plain-English ETA updates."
        },
        {
          "phase": "04",
          "title": "Prioritize refund holds",
          "detail": "Route overdue inspections straight to warehouse leads."
        }
      ],
      "resolution": {
        "summary": "Surfaces carrier-side return delays early and reduces blind status-check ticket volume.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Return portal events",
          "Reverse-carrier scans",
          "Warehouse inspection logs"
        ],
        "rulesEngine": [
          "Transit-band thresholds",
          "Refund aging alerts",
          "Delay attribution rules"
        ],
        "aiLayer": [
          "Plain-English status copy",
          "Carrier dispute summary"
        ],
        "actionLayer": [
          "Self-serve tracker UI",
          "Warehouse priority list",
          "Delay report export"
        ]
      }
    },
    {
      "id": "sys-container-eta-shield",
      "name": "Made-to-Order Furniture Ops",
      "systemTitle": "Predictive Container-to-Door ETA & Refund Shield",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Predictive ETA Rules",
        "Vercel"
      ],
      "problem": {
        "summary": "Multi-month sea-container delays trigger surprise cancellations and refund spikes near the 90-day mark.",
        "signals": [
          "Static checkout promises drifting far from live port arrivals",
          "Late discovery of container congestion after customers ask to cancel",
          "High refund exposure on long-lead backordered SKUs"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Link orders to containers",
          "detail": "Associate every backorder directly with its inbound vessel manifest."
        },
        {
          "phase": "02",
          "title": "Recalculate door ETAs",
          "detail": "Add port-to-warehouse buffers dynamically when vessels slip."
        },
        {
          "phase": "03",
          "title": "Flag 90-day risk",
          "detail": "Identify buyers nearing cancellation or chargeback windows."
        },
        {
          "phase": "04",
          "title": "Trigger proactive care",
          "detail": "Offer updated timelines or alternatives before refunds happen."
        }
      ],
      "resolution": {
        "summary": "Ties sea-container schedules straight to customer ETAs to protect high-value long-lead orders.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Vessel/container schedules",
          "Backorder allocations",
          "Port clearance notices"
        ],
        "rulesEngine": [
          "Dynamic buffer ETA math",
          "90-day refund risk clock",
          "Slip-impact matcher"
        ],
        "aiLayer": [
          "Customer update drafting",
          "Retention offer notes"
        ],
        "actionLayer": [
          "Proactive outreach queue",
          "Refund-risk dashboard",
          "CS playbook view"
        ]
      }
    },
    {
      "id": "sys-return-ticket-shield",
      "name": "Fast-Fashion Post-Purchase Ops",
      "systemTitle": "Return Pickup SLA Tracker & Ticket Closure Guard",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "SLA Guard",
        "Pytest",
        "Vercel"
      ],
      "problem": {
        "summary": "20+ day return pickup backlogs and premature ticket auto-closures break customer trust.",
        "signals": [
          "Unpicked return/exchange orders lingering past 20 days",
          "Support tickets auto-closing before refunds actually settle",
          "Bouncing email aliases stranding buyer follow-ups"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Monitor pickup ageing",
          "detail": "Track every approved return from request date to physical scan."
        },
        {
          "phase": "02",
          "title": "Block premature closure",
          "detail": "Prevent tickets from closing unless refund or replacement confirms."
        },
        {
          "phase": "03",
          "title": "Catch delivery bounces",
          "detail": "Flag failed customer replies so agents switch channels quickly."
        },
        {
          "phase": "04",
          "title": "Escalate aged returns",
          "detail": "Surface critical overdue pickups in a daily ops queue."
        }
      ],
      "resolution": {
        "summary": "Enforces pickup SLAs and stops tickets from closing before the customer's issue is actually resolved.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Return requests",
          "Reverse-pickup scans",
          "Ticket status events"
        ],
        "rulesEngine": [
          "Pickup SLA aging clock",
          "Closure-guard rule gate",
          "Email bounce detector"
        ],
        "aiLayer": [
          "Delay apology drafts",
          "Escalation brief writer"
        ],
        "actionLayer": [
          "Aged-pickup worklist",
          "Reopened ticket queue",
          "Refund verification log"
        ]
      }
    },
    {
      "id": "sys-quality-exchange-suite",
      "name": "Ethnic Apparel Merchandising",
      "systemTitle": "Vendor Return-Spike Detector & Instant Exchange",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Analytics",
        "WhatsApp Flow"
      ],
      "problem": {
        "summary": "Undetected fabric or stitching defects trigger repeat returns while slow refund flows lose buyers.",
        "signals": [
          "Vendor SKU defects spotted only after bulk returns pile up",
          "High refund leakage from buyers who would accept a quick exchange",
          "Unstructured reason tags hiding true quality root causes"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Group return reasons",
          "detail": "Bucket defects by fabric mismatch, stitching, and color variance."
        },
        {
          "phase": "02",
          "title": "Flag vendor spikes",
          "detail": "Alert merchandising when a supplier SKU crosses return thresholds."
        },
        {
          "phase": "03",
          "title": "Offer instant exchange",
          "detail": "Guide eligible buyers through fast WhatsApp size/item swaps."
        },
        {
          "phase": "04",
          "title": "Track retention",
          "detail": "Measure revenue kept through exchanges vs cash refunds."
        }
      ],
      "resolution": {
        "summary": "Pairs early supplier quality alerts with frictionless exchange flows to retain revenue.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "SKU return feeds",
          "Vendor catalog mapping",
          "Buyer exchange choices"
        ],
        "rulesEngine": [
          "Return-spike threshold",
          "Vendor quality scorecard",
          "Exchange eligibility"
        ],
        "aiLayer": [
          "Defect reason clustering",
          "WhatsApp prompt drafting"
        ],
        "actionLayer": [
          "Vendor audit alert",
          "Instant exchange flow",
          "Merchandising report"
        ]
      }
    },
    {
      "id": "sys-delivery-refund-shield",
      "name": "Menswear Post-Purchase Shield",
      "systemTitle": "False-Delivery Verification & Refund SLA Shield",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "WhatsApp Check",
        "Pytest",
        "Vercel"
      ],
      "problem": {
        "summary": "False courier 'Delivered' scans and delayed return refunds drive avoidable escalations and chargebacks.",
        "signals": [
          "Parcels marked delivered without reaching the actual customer",
          "Slow post-return refund release windows creating support spikes",
          "Manual follow-ups between buyer chat and courier portal"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Verify delivery receipt",
          "detail": "Send an instant confirmation check on suspicious delivered scans."
        },
        {
          "phase": "02",
          "title": "Log non-receipt proof",
          "detail": "Open courier disputes automatically when buyers report non-delivery."
        },
        {
          "phase": "03",
          "title": "Track refund clocks",
          "detail": "Monitor approved returns against refund settlement SLAs."
        },
        {
          "phase": "04",
          "title": "Resolve bottlenecks",
          "detail": "Escalate stalled refunds before payment disputes arise."
        }
      ],
      "resolution": {
        "summary": "Catches false delivery scans early and keeps post-return refunds strictly on schedule.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Delivered scan webhooks",
          "Buyer check replies",
          "Refund ledger statuses"
        ],
        "rulesEngine": [
          "Dispute trigger rules",
          "Refund SLA countdown",
          "Courier flag ranking"
        ],
        "aiLayer": [
          "Buyer message synthesis",
          "Courier claim drafting"
        ],
        "actionLayer": [
          "WhatsApp check trigger",
          "Refund release queue",
          "Carrier scorecard"
        ]
      }
    },
    {
      "id": "sys-cod-rto-copilot",
      "name": "D2C Food & Beverage Ops",
      "systemTitle": "COD RTO Shield, Reorder Cohorts & Profit Tracker",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "OpenPyXL"
      ],
      "problem": {
        "summary": "High cash-on-delivery returns, invisible repeat cohorts, and blended ad metrics mask true profitability.",
        "signals": [
          "Risky COD orders dispatched without pre-ship verification",
          "Limited visibility into 30\u201360 day reorder retention",
          "Channel ad spend evaluated without return-adjusted margin"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Score COD risk",
          "detail": "Flag high-risk pending orders using address and order-history rules."
        },
        {
          "phase": "02",
          "title": "Track reorder cohorts",
          "detail": "Measure repeat purchase lift across 30- and 60-day windows."
        },
        {
          "phase": "03",
          "title": "Compute net margin",
          "detail": "Tie ad spend and RTO drag back to real channel profitability."
        },
        {
          "phase": "04",
          "title": "Prioritize outreach",
          "detail": "Confirm risky orders before handing them to couriers."
        }
      ],
      "resolution": {
        "summary": "Combines pre-ship COD risk scoring with cohort retention and return-adjusted profit tracking.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Pending COD orders",
          "Customer order history",
          "Channel ad spend sheets"
        ],
        "rulesEngine": [
          "COD risk scoring",
          "30/60-day cohort math",
          "Net-profit attribution"
        ],
        "aiLayer": [
          "Confirmation prompt copy",
          "Channel insight summary"
        ],
        "actionLayer": [
          "Pre-ship hold queue",
          "Cohort dashboard",
          "Excel profit export"
        ]
      }
    },
    {
      "id": "sys-jewellery-grn-copilot",
      "name": "Fine Jewellery Operations",
      "systemTitle": "GRN Reconciler & Post-Purchase Support Copilot",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "GRN Reconciliation",
        "Vercel"
      ],
      "problem": {
        "summary": "Small-SKU goods-received discrepancies and high-touch support messages strain lean jewellery ops teams.",
        "signals": [
          "Manual reconciliation of delicate, high-value SKU counts at intake",
          "Frequent sizing, purity, and gifting inquiries slowing response queues",
          "Fragmented handover between warehouse GRN notes and support"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Match PO to GRN",
          "detail": "Check received item counts and specs against purchase orders."
        },
        {
          "phase": "02",
          "title": "Highlight shortages",
          "detail": "Isolate missing or damaged SKUs for immediate vendor follow-up."
        },
        {
          "phase": "03",
          "title": "Draft buyer updates",
          "detail": "Prepare warm, accurate responses for common post-order questions."
        },
        {
          "phase": "04",
          "title": "Close stock gaps",
          "detail": "Sync verified counts back into inventory availability."
        }
      ],
      "resolution": {
        "summary": "Eliminates manual GRN guesswork and speeds up high-trust customer communication.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Supplier POs",
          "Warehouse GRN logs",
          "Customer chat queries"
        ],
        "rulesEngine": [
          "Exact-count matching",
          "Shortage variance flags",
          "SLA reply timers"
        ],
        "aiLayer": [
          "Customer reply drafting",
          "Vendor dispute notes"
        ],
        "actionLayer": [
          "Vendor reconciliation sheet",
          "Support desk queue",
          "Inventory sync list"
        ]
      }
    },
    {
      "id": "sys-omnichannel-artisan-tower",
      "name": "Omnichannel Accessories Brand",
      "systemTitle": "WMS, Artisan Network & Store Ops Control Tower",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "Pytest"
      ],
      "problem": {
        "summary": "Rapid growth across artisan suppliers, central warehousing, and mall stores strains stock and SLA sync.",
        "signals": [
          "Stock imbalances between online fulfillment and flagship retail stores",
          "Complex lead-time tracking across hundreds of distributed suppliers",
          "Delayed exception reporting as order velocity scales steeply"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Consolidate nodes",
          "detail": "Unify WMS stock, supplier output, and retail store velocity."
        },
        {
          "phase": "02",
          "title": "Spot stockouts",
          "detail": "Flag fast-moving SKUs trending low ahead of peak demand."
        },
        {
          "phase": "03",
          "title": "Track artisan SLAs",
          "detail": "Monitor batch completion against planned dispatch dates."
        },
        {
          "phase": "04",
          "title": "Rebalance inventory",
          "detail": "Recommend transfers between warehouse and flagship locations."
        }
      ],
      "resolution": {
        "summary": "Gives fast-scaling omnichannel teams one control view spanning suppliers, WMS, and stores.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "WMS stock feeds",
          "Supplier batch logs",
          "Store POS velocity"
        ],
        "rulesEngine": [
          "Stockout risk alerts",
          "Artisan SLA tracker",
          "Allocation rules"
        ],
        "aiLayer": [
          "Rebalance summaries",
          "Ops exception briefs"
        ],
        "actionLayer": [
          "Transfer task queue",
          "Supplier follow-ups",
          "Executive ops view"
        ]
      }
    },
    {
      "id": "sys-b2b-order-exception",
      "name": "B2B Industrial Marketplace",
      "systemTitle": "Automated Order-Exception & Escalation Triage",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Analytics Rules"
      ],
      "problem": {
        "summary": "Stalled industrial shipments and overdue delivery dates get buried inside massive daily order sheets.",
        "signals": [
          "48h+ courier scan stalls missed during manual spreadsheet reviews",
          "Overdue expected delivery dates surfacing only via buyer escalations",
          "Disconnected handoff between exception detection and vendor outreach"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Ingest daily shipments",
          "detail": "Parse structured order and carrier export files automatically."
        },
        {
          "phase": "02",
          "title": "Run stall rules",
          "detail": "Flag shipments with >48h silent tracking or passed EDDs."
        },
        {
          "phase": "03",
          "title": "Rank urgency",
          "detail": "Sort exceptions by delay duration and order priority."
        },
        {
          "phase": "04",
          "title": "Route escalation",
          "detail": "Assign owner actions before buyers call support."
        }
      ],
      "resolution": {
        "summary": "Deterministic stall rules convert raw shipment dumps into prioritized daily escalation queues.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Daily shipment CSVs",
          "Carrier scan timestamps",
          "Expected delivery dates"
        ],
        "rulesEngine": [
          "48h scan-stall filter",
          "EDD breach detector",
          "Urgency sorting"
        ],
        "aiLayer": [
          "Buyer update drafts",
          "Escalation digest"
        ],
        "actionLayer": [
          "Ops triage queue",
          "Vendor chase list",
          "Phase-1 tracker"
        ]
      }
    },
    {
      "id": "sys-hygiene-stock-ocr",
      "name": "B2B Hygiene Manufacturing",
      "systemTitle": "Stock, SLA & Vision OCR Control Tower",
      "category": "Commerce & Marketplace Ops",
      "accentToken": "emerald",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "DuckDB",
        "Vision OCR"
      ],
      "problem": {
        "summary": "Paper dispatch invoices and fragmented stock trackers slow fulfillment SLA checks across B2B accounts.",
        "signals": [
          "Manual data entry from scanned invoices and packing docs",
          "Lack of real-time visibility into low-stock manufacturing runs",
          "Delayed SLA exception tracking for institutional buyers"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Extract doc fields",
          "detail": "Run vision OCR with offline fallback to digitize dispatch paperwork."
        },
        {
          "phase": "02",
          "title": "Update stock view",
          "detail": "Merge digitized entries with live inventory and SLA datasets."
        },
        {
          "phase": "03",
          "title": "Detect bottlenecks",
          "detail": "Highlight low-stock SKUs and aging fulfillment orders."
        },
        {
          "phase": "04",
          "title": "Approve & export",
          "detail": "Let ops verify extracted records before committing downstream."
        }
      ],
      "resolution": {
        "summary": "Pairs fast invoice OCR with DuckDB analytics to eliminate manual keying and SLA blind spots.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Scanned invoices",
          "Inventory spreadsheets",
          "Order SLA feeds"
        ],
        "rulesEngine": [
          "DuckDB stock alerts",
          "SLA breach rules",
          "OCR validation checks"
        ],
        "aiLayer": [
          "Vision OCR extraction",
          "Anomaly explanations"
        ],
        "actionLayer": [
          "Review & commit UI",
          "Restock trigger list",
          "SLA dashboard"
        ]
      }
    },
    {
      "id": "sys-lockout-kyc-triage",
      "name": "Micro-Investing & Wealth App",
      "systemTitle": "Account-Lockout Anomaly & KYC Recovery Workbench",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Anomaly Rules",
        "Vercel"
      ],
      "problem": {
        "summary": "Unexpected account lockouts and slow KYC recovery queues strand legitimate investors and erode trust.",
        "signals": [
          "Automated lockouts freezing clean accounts with no fast-path review",
          "Slow manual identity re-verification delaying account access",
          "High escalation volume driven by opaque lockout reasons"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Classify lockout event",
          "detail": "Separate genuine fraud risks from benign device/session anomalies."
        },
        {
          "phase": "02",
          "title": "Check KYC completeness",
          "detail": "Verify uploaded identity proofs against checklist rules."
        },
        {
          "phase": "03",
          "title": "Prioritize recovery",
          "detail": "Fast-track verified low-risk accounts for rapid restoration."
        },
        {
          "phase": "04",
          "title": "Communicate clearly",
          "detail": "Send plain-English recovery steps without exposing sensitive rules."
        }
      ],
      "resolution": {
        "summary": "Separates true fraud from false-positive lockouts so legitimate users recover access fast.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Lockout trigger logs",
          "KYC doc submissions",
          "Support recovery tickets"
        ],
        "rulesEngine": [
          "False-positive scoring",
          "Doc checklist gate",
          "SLA recovery timer"
        ],
        "aiLayer": [
          "Case summary brief",
          "Plain-English guidance"
        ],
        "actionLayer": [
          "Fast-track unlock queue",
          "Risk escalation lane",
          "Recovery tracker"
        ]
      }
    },
    {
      "id": "sys-legal-doc-sla",
      "name": "B2B LegalTech & Compliance",
      "systemTitle": "Document Pre-Checker & Filing SLA Tracker",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Pre-Check Rules",
        "Vercel"
      ],
      "problem": {
        "summary": "Incomplete identity/utility docs and unmonitored filing deadlines cause costly compliance rejections.",
        "signals": [
          "Name, ID, and address mismatches caught only after submission",
          "Multi-step registration filings slipping past promised SLAs",
          "Repeated back-and-forth with clients over missing paperwork"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Pre-check uploads",
          "detail": "Validate ID, tax, and utility documents before filing starts."
        },
        {
          "phase": "02",
          "title": "Flag mismatches",
          "detail": "Highlight missing fields or conflicting names immediately."
        },
        {
          "phase": "03",
          "title": "Track filing clocks",
          "detail": "Monitor every case stage against internal SLA milestones."
        },
        {
          "phase": "04",
          "title": "Escalate delays",
          "detail": "Alert compliance leads before statutory deadlines drift."
        }
      ],
      "resolution": {
        "summary": "Catches filing errors pre-submission and puts visible SLA clocks on every compliance stage.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Client PDF uploads",
          "Filing stage statuses",
          "Compliance checklists"
        ],
        "rulesEngine": [
          "Pre-submission gate",
          "Field mismatch checks",
          "Filing SLA timers"
        ],
        "aiLayer": [
          "Fix-it instruction copy",
          "Case readiness memo"
        ],
        "actionLayer": [
          "Client resubmission ask",
          "SLA alert queue",
          "Audit status board"
        ]
      }
    },
    {
      "id": "sys-cbs-legacy-migration",
      "name": "Cooperative Banking Platform",
      "systemTitle": "Legacy CBS Migration & Compliance Copilot",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": true,
      "stack": [
        "Python",
        "Pandas",
        "Pydantic",
        "Render"
      ],
      "problem": {
        "summary": "Migrating legacy banking records into modern core-banking rails risks schema errors and compliance gaps.",
        "signals": [
          "Inconsistent legacy field formats breaking target CBS imports",
          "Manual validation slowing cutover readiness across branches",
          "Strict regulatory compliance requirements demanding zero silent drift"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Parse legacy extracts",
          "detail": "Load core banking tables into strict Pydantic/Pandas schemas."
        },
        {
          "phase": "02",
          "title": "Run validation rules",
          "detail": "Catch malformed IDs, orphan records, and balance mismatches."
        },
        {
          "phase": "03",
          "title": "Generate fix guidance",
          "detail": "Map each schema error to an exact remediation action."
        },
        {
          "phase": "04",
          "title": "Certify cutover",
          "detail": "Produce signed-off readiness reports before live migration."
        }
      ],
      "resolution": {
        "summary": "Automates schema validation and error mapping to de-risk legacy-to-modern bank migrations.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Legacy CBS dumps",
          "Target schema specs",
          "Regulatory rule sets"
        ],
        "rulesEngine": [
          "Pydantic schema guard",
          "Balance tie-out checks",
          "Compliance gates"
        ],
        "aiLayer": [
          "Remediation explainer",
          "Migration audit brief"
        ],
        "actionLayer": [
          "Clean import batch",
          "Error fix queue",
          "Cutover sign-off pack"
        ]
      }
    },
    {
      "id": "sys-pro-sla-drift",
      "name": "Tax & Accounting Marketplace",
      "systemTitle": "Pro SLA Drift Monitor & Deadline Escalation Copilot",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "SLA Drift Rules",
        "Vercel"
      ],
      "problem": {
        "summary": "Contractor slowdowns or disappearances near hard tax deadlines put client filings at critical risk.",
        "signals": [
          "Unresponsive assigned professionals during peak filing windows",
          "No early warning before statutory deadline drift hits critical state",
          "Chaotic manual handoffs when engagements must be reassigned"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Track engagement pulse",
          "detail": "Monitor check-ins, message lag, and milestone progress."
        },
        {
          "phase": "02",
          "title": "Detect SLA drift",
          "detail": "Flag stalled filings well ahead of statutory deadlines."
        },
        {
          "phase": "03",
          "title": "Prepare handoff pack",
          "detail": "Summarize work completed and pending docs for instant reassignment."
        },
        {
          "phase": "04",
          "title": "Protect deadline",
          "detail": "Route backup specialists and keep clients informed proactively."
        }
      ],
      "resolution": {
        "summary": "Detects unresponsive engagements early and automates clean handoff briefs before deadlines slip.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Engagement timestamps",
          "Messaging lag logs",
          "Filing calendar dates"
        ],
        "rulesEngine": [
          "Drift risk scoring",
          "Deadline proximity gates",
          "Reassign triggers"
        ],
        "aiLayer": [
          "Handoff context summary",
          "Client reassurance draft"
        ],
        "actionLayer": [
          "Backup pro routing",
          "Ops escalation board",
          "Deadline radar"
        ]
      }
    },
    {
      "id": "sys-guarantor-sla-desk",
      "name": "Tenancy Guarantor Platform",
      "systemTitle": "Guarantor SLA & Claim Triage Workbench",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Completeness Scoring",
        "Vercel"
      ],
      "problem": {
        "summary": "Incomplete claim documents and end-of-contract cancellation friction slow 48-hour SLA resolution.",
        "signals": [
          "Back-and-forth delays caused by partial tenancy documentation",
          "Active rent claims competing with routine cancellation requests",
          "Manual clock tracking across student and professional leases"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Score doc completeness",
          "detail": "Grade incoming applications and claims before agent pickup."
        },
        {
          "phase": "02",
          "title": "Start 48h SLA clock",
          "detail": "Surface urgent rent claims and cancellations clearly."
        },
        {
          "phase": "03",
          "title": "Draft doc requests",
          "detail": "Tell applicants exactly what is missing in plain language."
        },
        {
          "phase": "04",
          "title": "Close cleanly",
          "detail": "Track resolution confirmation and end-of-contract settlements."
        }
      ],
      "resolution": {
        "summary": "Scores document readiness up front and drives urgent claims against a visible 48-hour SLA clock.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Application PDFs",
          "Claim submissions",
          "Cancellation requests"
        ],
        "rulesEngine": [
          "Completeness scorer",
          "48-hour SLA clock",
          "Priority triage rules"
        ],
        "aiLayer": [
          "Missing-doc messaging",
          "Claim summary notes"
        ],
        "actionLayer": [
          "Agent triage queue",
          "Deadline watchlist",
          "Resolution log"
        ]
      }
    },
    {
      "id": "sys-churn-bug-clusters",
      "name": "Legal Billing SaaS",
      "systemTitle": "Churn-Risk & Revenue-Weighted Bug Clustering",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Bug Clustering Logic",
        "Vercel"
      ],
      "problem": {
        "summary": "Recurring multi-user billing bugs hide inside noisy ticket backlogs until high-value firms churn.",
        "signals": [
          "Support tickets treated equally without revenue-at-risk weighting",
          "Duplicate bug reports obscuring systemic product friction",
          "Public review sentiment lagging behind internal engineering visibility"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Join tickets & feedback",
          "detail": "Merge support threads with public review themes and account tiers."
        },
        {
          "phase": "02",
          "title": "Cluster root bugs",
          "detail": "Group duplicate complaints into distinct product issue clusters."
        },
        {
          "phase": "03",
          "title": "Weight by revenue risk",
          "detail": "Rank bugs by affected seat value and renewal proximity."
        },
        {
          "phase": "04",
          "title": "Brief engineering",
          "detail": "Deliver prioritized impact packets to product and CS teams."
        }
      ],
      "resolution": {
        "summary": "Connects ticket noise to revenue-weighted bug clusters so teams fix churn drivers first.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Support ticket logs",
          "Public review signals",
          "Account tier metadata"
        ],
        "rulesEngine": [
          "Revenue-risk weighting",
          "Renewal window flags",
          "Volume spike detector"
        ],
        "aiLayer": [
          "Bug cluster grouping",
          "CS recovery drafting"
        ],
        "actionLayer": [
          "Engineering priority board",
          "At-risk account queue",
          "Trend digest"
        ]
      }
    },
    {
      "id": "sys-server-load-copilot",
      "name": "Web Hosting Infrastructure",
      "systemTitle": "Server Load Spike Alert & First-Response Suite",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Triage Rules",
        "Vercel"
      ],
      "problem": {
        "summary": "Shared-server CPU/RAM spikes and repetitive DNS/SSL/billing tickets overwhelm lean hosting support.",
        "signals": [
          "Slow detection of shared-node resource contention impacting tenants",
          "High volume of routine DNS, SSL, and billing questions",
          "Reactive ticket responses issued after downtime hits reviews"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Watch node metrics",
          "detail": "Flag CPU, RAM, and I/O anomalies across shared server clusters."
        },
        {
          "phase": "02",
          "title": "Classify ticket intent",
          "detail": "Auto-bucket routine DNS, SSL, billing, and outage tickets."
        },
        {
          "phase": "03",
          "title": "Draft first response",
          "detail": "Prepare accurate diagnostic replies tied to live node health."
        },
        {
          "phase": "04",
          "title": "Escalate true outages",
          "detail": "Route systemic spikes straight to sysadmins immediately."
        }
      ],
      "resolution": {
        "summary": "Pairs proactive server spike alerts with instant first-response drafting for common hosting tickets.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "CPU/RAM node metrics",
          "Support ticket feeds",
          "SSL/DNS status checks"
        ],
        "rulesEngine": [
          "Spike threshold alerts",
          "Ticket intent router",
          "Outage severity rules"
        ],
        "aiLayer": [
          "First-response drafting",
          "Incident summary copy"
        ],
        "actionLayer": [
          "Sysadmin alert feed",
          "Agent reply queue",
          "Health overview"
        ]
      }
    },
    {
      "id": "sys-inventory-bi-sla",
      "name": "Manufacturing ERP SaaS",
      "systemTitle": "Inventory BI & Support SLA Triage Workbench",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Inventory Analytics",
        "Vercel"
      ],
      "problem": {
        "summary": "Complex SKU stockouts and slow onboarding/support tickets frustrate growing manufacturing teams.",
        "signals": [
          "Slow triage of technical inventory and sync support tickets",
          "Manual cross-checking of reorder signals across dozens of SKUs",
          "Delayed first response during peak production cycles"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Aggregate SKU health",
          "detail": "Highlight stockout risks, slow movers, and reorder gaps."
        },
        {
          "phase": "02",
          "title": "Prioritize ticket queue",
          "detail": "Score incoming support issues by operational blocker severity."
        },
        {
          "phase": "03",
          "title": "Draft guided replies",
          "detail": "Speed up first responses with workflow-specific templates."
        },
        {
          "phase": "04",
          "title": "Track SLA recovery",
          "detail": "Monitor weekly hours reclaimed and response velocity."
        }
      ],
      "resolution": {
        "summary": "Unifies live inventory health checks with faster, priority-aware support ticket triage.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "SKU stock datasets",
          "Support ticket queue",
          "Order velocity logs"
        ],
        "rulesEngine": [
          "Reorder-point rules",
          "Blocker severity score",
          "SLA aging clocks"
        ],
        "aiLayer": [
          "Troubleshooting drafts",
          "Health summary notes"
        ],
        "actionLayer": [
          "Inventory action list",
          "Priority ticket desk",
          "Executive KPI view"
        ]
      }
    },
    {
      "id": "sys-field-ops-qb-recon",
      "name": "Field-Service Software Platform",
      "systemTitle": "Field-Ops BI & Accounting Reconciliation Workbench",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "CSV Schema Lock",
        "Vercel"
      ],
      "problem": {
        "summary": "Bloated historical data and inconsistent spreadsheet exports break field-job accounting reconciliation.",
        "signals": [
          "Multi-year archived jobs muddying active dispatch reporting",
          "Inconsistent CSV columns failing accounting import checks",
          "Manual cleanup required across HVAC, plumbing, and electrical trades"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Separate active data",
          "detail": "Isolate live dispatch records from historical archive years."
        },
        {
          "phase": "02",
          "title": "Enforce schema lock",
          "detail": "Validate column order, data types, and tax codes before export."
        },
        {
          "phase": "03",
          "title": "Flag sync mismatches",
          "detail": "Highlight invoice deltas before accounting reconciliation."
        },
        {
          "phase": "04",
          "title": "Export clean CSV",
          "detail": "Generate locked, import-ready files with one click."
        }
      ],
      "resolution": {
        "summary": "Clears reporting bloat and enforces locked export schemas for smooth accounting sync.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Dispatch job records",
          "Archived history sets",
          "Accounting invoice feeds"
        ],
        "rulesEngine": [
          "Active/archive splitter",
          "Locked schema validator",
          "Delta checks"
        ],
        "aiLayer": [
          "Mismatch explainer",
          "Cleanup guide drafts"
        ],
        "actionLayer": [
          "One-click clean CSV",
          "Reconciliation view",
          "Trade-level filters"
        ]
      }
    },
    {
      "id": "sys-fleet-fairness-sentinel",
      "name": "Urban Car-Share Platform",
      "systemTitle": "Pre-Charge Fleet Fairness & Telematics Sentinel",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Telematics Rules Engine",
        "Vercel"
      ],
      "problem": {
        "summary": "Automated penalty charges and OCR licence misreads trigger unfair fines and preventable disputes.",
        "signals": [
          "False fuel or zero-impact late fees billed without audit",
          "Driver-licence OCR misreads blocking valid onboarding users",
          "Inner-metro GPS drift falsely penalizing parked vehicles"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Audit pre-charge",
          "detail": "Run deterministic fairness checks before fees hit customer cards."
        },
        {
          "phase": "02",
          "title": "Cross-check GPS drift",
          "detail": "Suppress pod-return penalties caused by urban GPS jitter."
        },
        {
          "phase": "03",
          "title": "Verify OCR reads",
          "detail": "Flag low-confidence licence age/date reads for quick human check."
        },
        {
          "phase": "04",
          "title": "Log fair outcome",
          "detail": "Document waivers and true violations with clear audit trails."
        }
      ],
      "resolution": {
        "summary": "Audits trips and onboarding OCR before charging, preventing false fines and support disputes.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Trip telematics logs",
          "Fuel & return sensors",
          "Licence OCR payloads"
        ],
        "rulesEngine": [
          "Pre-charge fairness gate",
          "GPS drift tolerance",
          "Grace-window rules"
        ],
        "aiLayer": [
          "OCR confidence review",
          "Waiver note drafting"
        ],
        "actionLayer": [
          "Hold-charge queue",
          "Human review inbox",
          "Fairness audit log"
        ]
      }
    },
    {
      "id": "sys-travel-agent-refunds",
      "name": "Group Travel & Consolidator Ops",
      "systemTitle": "Agent Scorecard & Refund Ageing Operations Suite",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "SQLite"
      ],
      "problem": {
        "summary": "A lean ops team managing hundreds of offline travel agents faces refund ageing and settlement lag.",
        "signals": [
          "Refund requests aging across fragmented agent communication threads",
          "No unified reliability scorecard across offline consolidator partners",
          "Scaling pressure as flyer volume outpaces manual ops headcount"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Track agent refunds",
          "detail": "Log every cancellation, airline claim, and payout aging bucket."
        },
        {
          "phase": "02",
          "title": "Score partner reliability",
          "detail": "Rank offline agents by response time and settlement accuracy."
        },
        {
          "phase": "03",
          "title": "Flag overdue claims",
          "detail": "Escalate aged refunds automatically before flyer churn."
        },
        {
          "phase": "04",
          "title": "Sync ledger status",
          "detail": "Provide lean ops leads with a live daily action board."
        }
      ],
      "resolution": {
        "summary": "Tracks hundreds of offline partners and aged refunds from one lean internal command view.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Booking & cancel logs",
          "Agent thread statuses",
          "Refund ledger exports"
        ],
        "rulesEngine": [
          "Ageing bucket engine",
          "Partner scorecard math",
          "Escalation triggers"
        ],
        "aiLayer": [
          "Follow-up drafting",
          "Exception summaries"
        ],
        "actionLayer": [
          "Overdue refund queue",
          "Partner performance view",
          "Ops daily brief"
        ]
      }
    },
    {
      "id": "sys-hospitality-ipo-ops",
      "name": "Multi-Site Hospitality Group",
      "systemTitle": "Scale-Ready Operations & Automated Triage Suite",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "Static CDN",
      "coldStartNote": false,
      "stack": [
        "HTML / CSS / JS",
        "Ops Triage Suite",
        "Vercel"
      ],
      "problem": {
        "summary": "Rapid multi-city property expansion multiplies maintenance, billing, and resident-support bottlenecks.",
        "signals": [
          "Inconsistent issue triage across dozens of distributed properties",
          "Governance and audit-readiness pressure ahead of institutional scale",
          "Slow visibility into recurring operational headaches per site"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Standardize intake",
          "detail": "Route resident and property tickets through uniform categories."
        },
        {
          "phase": "02",
          "title": "Track site SLAs",
          "detail": "Highlight overdue fixes and recurring issues across cities."
        },
        {
          "phase": "03",
          "title": "Automate triage",
          "detail": "Assign severity and owner routing without manual sorting."
        },
        {
          "phase": "04",
          "title": "Report readiness",
          "detail": "Package executive ops health metrics for leadership review."
        }
      ],
      "resolution": {
        "summary": "Standardizes multi-site issue triage and SLA visibility to support rapid city expansion.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Resident issue tickets",
          "Property audit logs",
          "City ops trackers"
        ],
        "rulesEngine": [
          "Severity routing rules",
          "City SLA scorecards",
          "Recurrence alerts"
        ],
        "aiLayer": [
          "Ticket summarization",
          "Executive brief writer"
        ],
        "actionLayer": [
          "Site manager queue",
          "Leadership ops view",
          "Audit readiness pack"
        ]
      }
    },
    {
      "id": "sys-clinic-fleet-rag",
      "name": "Connected Health Kiosk Network",
      "systemTitle": "Predictive Fleet Ops & Multilingual Field RAG",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "SQLite",
        "Field RAG"
      ],
      "problem": {
        "summary": "Thousands of distributed health kiosks experience unpredictable downtime and slow field troubleshooting.",
        "signals": [
          "Reactive dispatch after kiosks go offline in remote regions",
          "Technicians struggling with dense, single-language repair manuals",
          "Scattered telemetry hiding repeat hardware failure patterns"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Monitor fleet health",
          "detail": "Ingest kiosk uptime, sensor logs, and fault codes continuously."
        },
        {
          "phase": "02",
          "title": "Predict maintenance",
          "detail": "Flag high-risk units showing early failure signatures."
        },
        {
          "phase": "03",
          "title": "Assist field techs",
          "detail": "Provide multilingual RAG repair guidance from manuals."
        },
        {
          "phase": "04",
          "title": "Verify restoration",
          "detail": "Track ticket closure alongside restored uptime telemetry."
        }
      ],
      "resolution": {
        "summary": "Combines predictive downtime alerts with multilingual repair lookup for distributed field teams.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Device heartbeat logs",
          "Hardware fault codes",
          "Repair SOP manuals"
        ],
        "rulesEngine": [
          "Failure-pattern rules",
          "Uptime SLA alerts",
          "Dispatch priority"
        ],
        "aiLayer": [
          "Multilingual Field RAG",
          "Diagnostic checklists"
        ],
        "actionLayer": [
          "Field tech mobile guide",
          "Maintenance queue",
          "Fleet health board"
        ]
      }
    },
    {
      "id": "sys-sales-funnel-sentinel",
      "name": "SME Sales-CRM SaaS",
      "systemTitle": "AI Funnel, Routing-Bug Sentinel & Onboarding Studio",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "Analytics"
      ],
      "problem": {
        "summary": "Lead-routing bugs and constrained support bandwidth slow SME onboarding and erode review sentiment.",
        "signals": [
          "Fast growth outpacing lean engineering and support capacity",
          "Silent lead-routing errors hurting customer sales funnels",
          "Manual triage of onboarding friction across small-business accounts"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Audit routing flows",
          "detail": "Detect dropped, duplicated, or misassigned leads automatically."
        },
        {
          "phase": "02",
          "title": "Score onboarding lag",
          "detail": "Flag new SME accounts stalling before first campaign launch."
        },
        {
          "phase": "03",
          "title": "Prioritize bug fixes",
          "detail": "Rank routing defects by customer funnel impact."
        },
        {
          "phase": "04",
          "title": "Guide setup",
          "detail": "Accelerate SME activation with guided troubleshooting steps."
        }
      ],
      "resolution": {
        "summary": "Surfaces silent routing bugs and onboarding stalls early so lean teams scale cleanly.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "Lead-routing event logs",
          "Onboarding milestones",
          "Support tickets"
        ],
        "rulesEngine": [
          "Dropped-lead detector",
          "Activation stall timer",
          "Impact ranking"
        ],
        "aiLayer": [
          "Setup assistant drafts",
          "Bug triage summary"
        ],
        "actionLayer": [
          "Engineering alert feed",
          "CSM outreach queue",
          "Funnel health view"
        ]
      }
    },
    {
      "id": "sys-studio-gpu-radar",
      "name": "Media AI Localization Studio",
      "systemTitle": "GPU Scene Cost & Revision-Loop Radar",
      "category": "Fintech, Compliance & SaaS Ops",
      "accentToken": "amber",
      "status": "pilot",
      "host": "FastAPI + Python",
      "coldStartNote": false,
      "stack": [
        "Python",
        "FastAPI",
        "Pandas",
        "SQLite"
      ],
      "problem": {
        "summary": "Unmonitored GPU render cycles and endless scene revisions quietly blow up production budgets.",
        "signals": [
          "High compute spend on shots stuck in repeat revision loops",
          "Delayed margin visibility until post-delivery reconciliation",
          "No scene-level alerting for abnormal render-cost spikes"
        ],
        "impactLabel": "Pending Validation"
      },
      "steps": [
        {
          "phase": "01",
          "title": "Log render telemetry",
          "detail": "Track GPU minutes, retries, and revision counts per scene."
        },
        {
          "phase": "02",
          "title": "Flag loop outliers",
          "detail": "Alert producers when a shot crosses retry or budget limits."
        },
        {
          "phase": "03",
          "title": "Attribute root cause",
          "detail": "Separate technical artifacts from creative change requests."
        },
        {
          "phase": "04",
          "title": "Optimize delivery",
          "detail": "Reallocate compute and tighten review sign-offs early."
        }
      ],
      "resolution": {
        "summary": "Gives studio producers real-time visibility into per-scene GPU spend and revision bottlenecks.",
        "outcomeLabel": "Pending Validation"
      },
      "architecture": {
        "ingestion": [
          "GPU render job logs",
          "Revision ticket counts",
          "Project budget caps"
        ],
        "rulesEngine": [
          "Cost-spike thresholds",
          "Loop-count alerts",
          "Budget burn tracker"
        ],
        "aiLayer": [
          "Retry cause summary",
          "Producer digest"
        ],
        "actionLayer": [
          "Shot hold/review gate",
          "Cost radar dashboard",
          "Delivery ledger"
        ]
      }
    }
  ]
};
