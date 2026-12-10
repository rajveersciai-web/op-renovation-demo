import os
import logging
from typing import List, Dict, Any, Optional
from sqlalchemy import create_engine, Column, Integer, String, Text, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

# Database Configuration
DATABASE_URL = os.getenv("DATABASE_URL")
if DATABASE_URL:
    DATABASE_URL = DATABASE_URL.strip()
    # Fix potential trailing artifact 'a' seen in some env exports
    if DATABASE_URL.endswith("requirea"):
        DATABASE_URL = DATABASE_URL[:-1]
    # Ensure SQLAlchemy uses psycopg2 driver for postgresql://
    if DATABASE_URL.startswith("postgresql://"):
        DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg2://", 1)

# Automatic SQLite fallback if DATABASE_URL is unset
if not DATABASE_URL:
    DATABASE_URL = "sqlite:///./spatial_studio.db"

# SQLAlchemy setup
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Schema: knowledge_chunks (id, tenant_id, title, category, content, provenance_score)
class KnowledgeChunk(Base):
    __tablename__ = "knowledge_chunks"
    id = Column(Integer, primary_key=True, index=True)
    tenant_id = Column(String, index=True, nullable=False)
    title = Column(String, nullable=False)
    category = Column(String, nullable=False)
    content = Column(Text, nullable=False)
    provenance_score = Column(Float, nullable=False)

def init_db() -> None:
    """Initialize database tables and seed with Azodha and FunnelKit core data."""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # Seed 10 Azodha healthcare AI records for tenant_id = "azodha_core"
        azodha_exists = db.query(KnowledgeChunk).filter(KnowledgeChunk.tenant_id == "azodha_core").first()
        if not azodha_exists:
            seed_chunks = [
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Azodha Care2U: Elderly Care AI Assistant",
                    category="Product",
                    content="Care2U is Azodha's premier healthcare AI assistant specializing in elderly care, providing real-time health monitoring and automated emergency alerts.",
                    provenance_score=0.95
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Expand Health: Hospital Efficiency Platform",
                    category="Product",
                    content="Expand Health utilizes predictive analytics to optimize hospital bed management and staffing ratios, significantly improving operational throughput.",
                    provenance_score=0.92
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Azodha FY24-25 Revenue & Growth",
                    category="Financials",
                    content="Azodha reported ₹2.26 Cr in revenue for FY24-25, representing a robust +73.38% YoY growth compared to the previous fiscal year.",
                    provenance_score=0.98
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Market Comparison: Outperforming Biofourmis & Innovaccer",
                    category="Market Intelligence",
                    content="With +73.38% YoY revenue growth, Azodha is outperforming key sector peers like Biofourmis and Innovaccer in the specialized healthcare AI market.",
                    provenance_score=0.91
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="HIPAA and FHIR R4 Compliance Standards",
                    category="Compliance",
                    content="Azodha systems are fully HIPAA compliant and utilize FHIR R4 protocols for secure, standardized healthcare data exchange across all platforms.",
                    provenance_score=0.99
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Provenance Guardrails: 0.25 Confidence Threshold",
                    category="Security",
                    content="Azodha enforces a strict 0.25 provenance score guardrail, ensuring that every AI-generated medical insight is backed by verified clinical data.",
                    provenance_score=0.94
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Real-time Patient Monitoring Systems",
                    category="Technology",
                    content="Azodha's proprietary monitoring systems process patient telemetry in real-time to detect early signs of clinical deterioration with high precision.",
                    provenance_score=0.88
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Predictive Diagnostics & AI Modeling",
                    category="Innovation",
                    content="Leveraging advanced ML models, Azodha provides predictive diagnostics that alert clinicians to potential health risks before they become critical.",
                    provenance_score=0.93
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Scalable Healthcare Data Infrastructure",
                    category="Infrastructure",
                    content="Built for enterprise scale, Azodha's data infrastructure supports massive concurrent healthcare transactions while maintaining data integrity.",
                    provenance_score=0.96
                ),
                KnowledgeChunk(
                    tenant_id="azodha_core",
                    title="Azodha Core: Future of Healthcare AI",
                    category="Vision",
                    content="Azodha Core represents the unified mission to integrate AI into every facet of patient care, from diagnostics to long-term chronic management.",
                    provenance_score=0.90
                )
            ]
            db.add_all(seed_chunks)
            db.commit()

        # Seed 10 FunnelKit & Sublium intelligence records for tenant_id = "funnelkit_core"
        funnelkit_exists = db.query(KnowledgeChunk).filter(KnowledgeChunk.tenant_id == "funnelkit_core").first()
        if not funnelkit_exists:
            funnelkit_seed_chunks = [
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="FunnelKit + Sublium WooCommerce Ecosystem Overview",
                    category="Product & Ecosystem",
                    content="FunnelKit and Sublium (Wisetr Technology Pvt Ltd) power over 40,000 active WooCommerce stores globally. Headquartered in New Delhi, India, the company was founded in 2011 by Daman Jeet Singh, Aman Saxena, Manas Saxena, and Tavleen Kaur, and is backed by Syed Balkhi's WPBeginner Growth Fund / Awesome Motive.",
                    provenance_score=0.98
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="Verified MCA FY24–25 Financial Performance & Growth",
                    category="Financials",
                    content="Verified Ministry of Corporate Affairs (MCA) financial filings for FY24–25 show Wisetr Technology Pvt Ltd achieved ₹18.8 Crore (~$2.2M USD) in revenue, representing robust +60% YoY growth driven by high adoption of FunnelKit and Sublium suites.",
                    provenance_score=0.99
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="Sublium Subscriptions vs Legacy Competitors",
                    category="Product Comparison",
                    content="Sublium Subscriptions Pro offers enterprise-grade recurring billing at $99.50/year, outperforming WooCommerce Subscriptions at $279/year plus add-ons, and Recharge at $99/month plus 1.25% + 19¢ per transaction.",
                    provenance_score=0.95
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="Three-Year Cumulative Cost Savings ($54,238 Saved)",
                    category="ROI & Financial Impact",
                    content="At $300K annual GMV, merchants using Sublium Subscriptions save $54,238 over 3 years compared to legacy subscription platforms, thanks to zero extra transaction fees and streamlined native WooCommerce architecture.",
                    provenance_score=0.97
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="MCP Tool Orchestration & Autonomous Agent Workflows",
                    category="Technology & AI",
                    content="Advanced Model Context Protocol (MCP) tool orchestration enables autonomous AI agents to execute WooCommerce checkout optimizations, cart recovery workflows, upsell/downsell funnels, and CRM synchronizations with sub-second latency.",
                    provenance_score=0.94
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="WooCommerce Checkout & CRM Lifecycle Automation",
                    category="Workflow Automation",
                    content="AI-driven checkout and CRM agents automate customer segmentation, one-click checkout upsells, dynamic discount applications, and post-purchase lifecycle email sequences directly within the WooCommerce ecosystem.",
                    provenance_score=0.92
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="RAGAS & DeepEval Guardrails (0.25 Fail-Closed Gate)",
                    category="Security & Guardrails",
                    content="Rigorous evaluation via RAGAS and DeepEval frameworks enforces a strict 0.25 confidence threshold / fail-closed gate, ensuring zero hallucinated responses or incorrect financial and checkout calculations across AI assistant interactions.",
                    provenance_score=0.96
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="Token Cost Compression & Semantic Caching",
                    category="Infrastructure & Efficiency",
                    content="Implementation of semantic caching, prompt distillation, and hybrid chunk retrieval achieves 78% token cost compression across large-scale LLM interactions and multi-agent customer support workflows.",
                    provenance_score=0.93
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="Enterprise Security & Multi-Tenant Data Isolation",
                    category="Security",
                    content="Robust multi-tenant architecture with Row-Level Security (RLS) ensures complete data isolation between tenants (funnelkit_core, azodha_core, etc.) adhering to strict enterprise data privacy and compliance standards.",
                    provenance_score=0.99
                ),
                KnowledgeChunk(
                    tenant_id="funnelkit_core",
                    title="Vision: Autonomous eCommerce & Sustainable Growth",
                    category="Vision & Strategy",
                    content="FunnelKit and Sublium's unifying vision is to empower merchants with autonomous AI tools that maximize customer lifetime value (LTV), eliminate platform bloat, and drive sustainable direct-to-consumer revenue growth.",
                    provenance_score=0.91
                )
            ]
            db.add_all(funnelkit_seed_chunks)
            db.commit()

        # Seed 10 Operation Renovation intelligence records for tenant_id = "op_renovation_core"
        op_renovation_exists = db.query(KnowledgeChunk).filter(KnowledgeChunk.tenant_id == "op_renovation_core").first()
        if not op_renovation_exists:
            op_renovation_seed_chunks = [
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="Veteran & Canadian Armed Forces Home-Renovation Platform",
                    category="Mission & Architecture",
                    content="Operation Renovation is an Edmonton, AB nonprofit dedicated to renovating homes for Canadian Armed Forces (CAF) families and veterans. Built on a robust PostgreSQL and Python/FastAPI relational schema, the platform manages comprehensive intake, contractor dispatch, and immutable grant/donor audit trails.",
                    provenance_score=0.99
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="Intake & Eligibility Verification Workflow",
                    category="Workflow Automation",
                    content="Automated intake screening processes military service records, accessibility and mobility requirements for wounded veterans, and financial need assessments, ensuring seamless vetting and prioritized project scheduling through the FastAPI backend.",
                    provenance_score=0.96
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="Contractor Dispatch & Subcontractor Management Engine",
                    category="Operations",
                    content="Geospatial contractor dispatch engine matches certified trade professionals across Alberta with veteran home renovation sites, rigorously tracking licensing, WCB insurance compliance, safety certifications, and historical performance ratings.",
                    provenance_score=0.95
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="Grant, Donor & Philanthropic Audit Trail Tracking",
                    category="Compliance & Finance",
                    content="Immutable financial logging and compliance reporting modules ensure 100% transparency and traceability for government grants, corporate sponsorships, and philanthropic trust funds supporting veteran housing initiatives.",
                    provenance_score=0.98
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="Milestone Escrow & 10%–40%–35%–10%–5% Tranche Validation",
                    category="Financial Controls",
                    content="Automated milestone escrow enforces strict 10%–40%–35%–10%–5% staged tranche validation. Funds are locked in escrow and released progressively only upon independent inspector sign-off and verified milestone completion.",
                    provenance_score=0.97
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="Mandatory Change-Order Controls & Scope Guardrails",
                    category="Risk Management",
                    content="Strict change-order scope guardrails prevent unbilled scope creep by requiring multi-party digital sign-off from homeowners, general contractors, and project managers before any design or material cost modification is approved.",
                    provenance_score=0.96
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="10% Subcontractor Retention Lock & Quality Guarantee",
                    category="Quality Assurance",
                    content="A mandatory 10% subcontractor retention lock is withheld from progress payments and held in escrow until final post-renovation deficiency inspections, client sign-off, and warranty documentation are fully verified.",
                    provenance_score=0.95
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="Tech-Enabled Renovation Global & Regional Benchmarks",
                    category="Market Intelligence",
                    content="Comparative industry benchmarks establish performance standards against leading tech-enabled renovation platforms: Livspace ($170M+ rev / $450M+ raised), HomeLane ($100M+ raised), OfficeBanao ($3.76M raised), and Reno ($4.0M raised).",
                    provenance_score=0.94
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="PostgreSQL Query Optimization, Indexing & Relational Tuning",
                    category="Database Architecture",
                    content="Advanced B-tree and GIN indexing on PostgreSQL relational tables optimize query execution, achieving sub-20ms response times for complex multi-table audit logs, contractor dispatch matching, and milestone tracking.",
                    provenance_score=0.98
                ),
                KnowledgeChunk(
                    tenant_id="op_renovation_core",
                    title="14ms Hybrid Cache & 0.25 Fail-Closed Validation Gate",
                    category="Performance & Security",
                    content="High-performance 14ms hybrid caching layer combined with a strict 0.25 provenance score fail-closed validation gate guarantees uncompromising data integrity, eliminating hallucinations across all AI-assisted platform queries.",
                    provenance_score=0.99
                )
            ]
            db.add_all(op_renovation_seed_chunks)
            db.commit()
    except Exception as e:
        print(f"Error initializing database: {e}")
        db.rollback()
    finally:
        db.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    """Retrieve knowledge chunks for a specific tenant with structure compatible with main.py."""
    db = SessionLocal()
    try:
        chunks = db.query(KnowledgeChunk).filter(KnowledgeChunk.tenant_id == tenant_id.lower().strip()).all()
        results = []
        for c in chunks:
            # Maintain compatibility with main.py expectations while using the new schema
            results.append({
                "chunk_id": c.id,
                "tenant_id": c.tenant_id,
                "title": c.title,
                "content": c.content,
                "category": c.category,
                "provenance_score": c.provenance_score,
                "embedding": [],  # Fallback for main.py evaluate_hybrid_retrieval
                "metadata": {     # Fallback for main.py metadata access
                    "category": c.category,
                    "provenance_score": c.provenance_score
                }
            })
        return results
    finally:
        db.close()
