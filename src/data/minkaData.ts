import { PipelineVariationMode } from '../components/WorkflowVariationsCanvas';

export interface EthicsPrinciple {
  title: string;
  body: string;
}

export const ETHICS_AND_APPROACH: EthicsPrinciple[] = [
  {
    title: 'Human-Centered Automation',
    body: 'Systems should relieve repetitive administrative strain so people can focus on judgment, client care, and meaningful work without trading away quality, accessibility, or human accountability.',
  },
  {
    title: 'Proportionate Technology',
    body: 'Tools should match the job: handling rules and calculations with lightweight code rather than unnecessary model calls, running scheduled batch cycles instead of idle servers, and shutting down unused cloud capacity.',
  },
  {
    title: 'Governance & Privacy by Design',
    body: 'Data protection belongs inside the workflow from day one, keeping credentials out of automated tooling, testing failure modes openly, and tracing published figures back to primary sources.',
  },
];

export interface ProjectFitPillar {
  title: string;
  body: string;
}

export const PROJECT_FIT_PILLARS: ProjectFitPillar[] = [
  {
    title: 'Regulated & High-Accountability Teams',
    body: 'Organisations where accuracy, auditability, and regulatory obligations carry real weight across financial services, accounting, operations, research, or multi-market publishing.',
  },
  {
    title: 'Operations Outgrowing Manual Tooling',
    body: 'Growing businesses where core workflows still depend on fragile spreadsheets, manual re-entry across disconnected software, or slow administrative handoffs.',
  },
  {
    title: 'Businesses Adopting Automation Responsibly',
    body: 'Organisations moving beyond ad-hoc tools toward reliable, structured pipelines with clear access boundaries, automated quality checks, and human oversight.',
  },
];

export interface MergedCapabilityWorkflow {
  id: string;
  num: string;
  mode: PipelineVariationMode;
  shortTab: string;
  title: string;
  domain: string;
  friction: string;
  redesign: string;
  deliverables: string[];
  hasHeritageTiers?: boolean;
}

export const MERGED_CAPABILITY_WORKFLOWS: MergedCapabilityWorkflow[] = [
  {
    id: 'governed-ai-data',
    num: '01',
    mode: 'ai-research',
    shortTab: 'Data & Automation',
    title: 'Automating data, research, and publishing workflows without errors, wasted compute, or unchecked releases',
    domain: 'Digital Operations, Data Pipelines & Automated Systems',
    friction:
      'Teams want automation and AI to handle repetitive monitoring, drafting, or multi-site updates, yet cannot risk inaccurate figures, exposed credentials, always-on cloud waste, or unreviewed changes going live.',
    redesign:
      'I design right-sized pipelines: scheduled runs gather primary inputs, automated checks catch incomplete data, deterministic logic handles calculations, and version control holds unexpected shifts for human approval.',
    deliverables: [
      'Website design, editorial systems & multi-market digital operations',
      'Automated data and research pipelines with built-in accuracy checks',
      'Clear workflow governance, version control & human sign-off before release',
      'Performance tracking, search analytics & lean, cost-conscious operations',
    ],
  },
  {
    id: 'compliance-governance',
    num: '02',
    mode: 'compliance-radar',
    shortTab: 'Compliance & Audits',
    title: 'Turning routine obligations, risk registers, and regulatory changes into living operational systems',
    domain: 'Compliance Management, Audits, Risk Registers & Licensing',
    friction:
      'Licensing requirements, risk registers, incident logs, and regulatory updates often sit in static folders until an audit approaches, creating friction and inconsistent follow-through across the team.',
    redesign:
      'I build structured compliance operations: tracking routine obligations on a live schedule, maintaining audit-ready risk registers and logs, project-managing regulatory updates, and translating licensing rules into clear daily workflows.',
    deliverables: [
      'Regulatory transitions, licensing frameworks & recurring obligation calendars',
      'Living risk registers, incident logs & audit-readiness controls',
      'Project management for regulatory updates & cross-team policy rollouts',
      'Plain-English policy design, client disclosures & clear onboarding experiences',
    ],
  },
  {
    id: 'empirical-research',
    num: '03',
    mode: 'empirical-research',
    shortTab: 'Research & Synthesis',
    title: 'Applying rigorous research methodology to turn scattered records into verified, source-cited outputs',
    domain: 'Empirical Research, Verification & Bespoke Archives',
    friction:
      'Important commercial, policy, or archival decisions often rely on unverified secondary summaries or disconnected documents where nobody can trace where a figure or claim actually came from.',
    redesign:
      'I design structured research and verification workflows that gather primary evidence, filter out noisy or unreliable sources, preserve clear citation trails, and synthesise findings into executive briefs, datasets, or private archival portals.',
    deliverables: [
      'Primary-source research design, empirical testing & evidence verification',
      'Quantitative, economic & longitudinal cohort analysis',
      'Visual storytelling, executive briefs, structured datasets & reporting',
      'Bespoke editorial websites & source-cited heritage archives with privacy controls',
    ],
    hasHeritageTiers: true,
  },
  {
    id: 'cross-system-ops',
    num: '04',
    mode: 'cross-system-ops',
    shortTab: 'Cross-System Ops',
    title: 'Making the most of modern technology in a way tailored to how your business actually works',
    domain: 'Systems Architecture, Tool Integration & Operational Controls',
    friction:
      'Many teams pay for capable modern software and automation tools yet still end up with fragmented handoffs, overlapping subscriptions, or off-the-shelf setups that fight how the business actually operates.',
    redesign:
      'I tailor the technology to the business rather than forcing the business into a rigid template. That means knowing when to connect and get more out of what you already have, when to build something custom, and when not to reinvent the wheel.',
    deliverables: [
      'End-to-end operational audits & cross-platform workflow architecture',
      'Tailored integrations across your existing CRM, finance, API & automation stack',
      'Brand-aligned client touchpoints & intuitive internal team workflows',
      'Pragmatic build-vs-buy decisions that avoid unnecessary software bloat',
    ],
  },
];

export interface GenealogyTier {
  id: string;
  tierNumber: string;
  name: string;
  researchLevel: string;
  dataAccess: string;
  features: string;
}

export const GENEALOGY_TIERS: GenealogyTier[] = [
  {
    id: 'foundation',
    tierNumber: 'Tier 01',
    name: 'Lineage Archive',
    researchLevel: 'Client-supplied records & structured data cleanup',
    dataAccess: 'Private family credential & living-relative redaction',
    features: 'Interactive four-generation lineage graph, digitised heirloom gallery, and family chapters',
  },
  {
    id: 'chronicle',
    tierNumber: 'Tier 02',
    name: 'Verified Chronicle',
    researchLevel: 'Primary-source archival research & citation audit',
    dataAccess: 'Role-based branch permissions (steward, contributor, reader)',
    features: 'Geographic migration timelines, dual scan-and-transcript reader, and oral-history intake',
  },
  {
    id: 'stewardship',
    tierNumber: 'Tier 03',
    name: 'Living Heritage Vault',
    researchLevel: 'Cross-border archival investigation & ongoing curation',
    dataAccess: 'Full searchable document vault, granular permissions & archive export ownership',
    features: 'Bespoke domain deployment, full-text searchable archive, and multi-generational updates',
  },
];

export interface ResumePosition {
  id: string;
  indexLabel: string;
  period: string;
  roleTitle: string;
  sectorContext: string;
  location: string;
  shortNavLabel: string;
  summary: string;
  accomplishments: string[];
}

export const RESUME_POSITIONS: ResumePosition[] = [
  {
    id: 'senior-strategist',
    indexLabel: '01',
    period: 'Aug 2023 to Present',
    roleTitle: 'Digital Operations & Process Architecture Lead',
    sectorContext: 'Independent Practice · Multi-Market Research & Publishing Systems',
    location: 'Melbourne, Australia',
    shortNavLabel: 'Digital Operations',
    summary:
      'Directing digital operations, process architecture, and multi-market web and research projects, combining structured automation with accuracy checks and human review so finished work stays fast and reliable.',
    accomplishments: [
      'Oversee an international portfolio of regional websites and digital projects from planning and data verification through to live release and ongoing performance tracking.',
      'Design and run automated research, data, and content update workflows with built-in quality checks before anything goes live.',
      'Direct technical and AI-assisted production workflows using version control, scoped permissions, and documented decision logs so every change is traceable.',
      'Lead search and cohort analytics, cloud cost management, and quality review across contributors.',
    ],
  },
  {
    id: 'financial-ops-compliance',
    indexLabel: '02',
    period: 'Oct 2020 to Jun 2023',
    roleTitle: 'Business Operations Manager & Projects / Compliance Manager',
    sectorContext: 'Regulated Financial Advice & Lending Sector',
    location: 'Arrowtown, New Zealand',
    shortNavLabel: 'Financial Compliance & Ops',
    summary:
      'Engaged on an initial three-month regulatory brief to navigate New Zealand’s new financial advice regime; delivered transitional readiness and was promoted twice to lead full licensing and firm-wide operations.',
    accomplishments: [
      'Interpreted new Financial Advice Provider (FAP) standards from scratch, authored business and disclosure policies, and delivered full regulatory licensing and ongoing compliance.',
      'Redesigned end-to-end operations from client onboarding to engagement closeout across Office 365, CRM, and Zapier, cutting turnaround costs and offshore administrative reliance.',
      'Automated commission tracking and financial reconciliation to eliminate discrepancies and recover lost revenue, alongside executive financial reporting, recruitment, and training.',
    ],
  },
  {
    id: 'technical-writing-analytics',
    indexLabel: '03',
    period: 'Oct 2019 to Oct 2021',
    roleTitle: 'Technical Writer & Search Analytics Strategist',
    sectorContext: 'Digital Publishing & Information Architecture',
    location: 'Remote · New Zealand',
    shortNavLabel: 'Technical Writing & Analytics',
    summary:
      'Developed structured content frameworks, search performance measurement workflows, and plain-English technical documentation.',
    accomplishments: [
      'Combined search analytics, clear information hierarchy, and editorial standards to make technical subject matter accurate and easy to navigate.',
    ],
  },
  {
    id: 'web-digital-systems',
    indexLabel: '04',
    period: 'Jan 2018 to Oct 2019',
    roleTitle: 'Communications & Digital Systems Manager',
    sectorContext: 'Private Consulting & Digital Strategy',
    location: 'Queenstown, New Zealand',
    shortNavLabel: 'Web & Client Systems',
    summary:
      'Directed website design and launch, client database management, targeted digital campaigns, and client proposals and budgets.',
    accomplishments: [
      'Designed and launched web properties across Adobe Suite and CMS platforms, managed segmented client databases and email/search campaigns, and prepared detailed client proposals, budgets, and reports.',
    ],
  },
];

export interface EducationAndAward {
  year: string;
  title: string;
  institution: string;
  note?: string;
}

export const EDUCATION_AND_HONORS: EducationAndAward[] = [
  {
    year: '2014 to 2019',
    title: 'Bachelor of Business (Economics and Finance)',
    institution: 'RMIT University',
    note: 'Golden Key International Honour Society Invitee (awarded annually to the top 15% of the academic cohort)',
  },
  {
    year: '2013 to 2014',
    title: 'Advanced Diploma of Business (Public Relations)',
    institution: 'RMIT University',
  },
  {
    year: '2023',
    title: 'NZ Adviser Elite Women',
    institution: 'New Zealand Financial Sector Recognition',
    note: 'Recognised for female leadership across professional achievement, operational innovation, and community contribution',
  },
];

export interface ProfessionalReference {
  id: string;
  author: string;
  credentials: string;
  affiliation: string;
  relationship: string;
  statement: string;
}

export const PROFESSIONAL_REFERENCES: ProfessionalReference[] = [
  {
    id: 'drew-eckman',
    author: 'Drew Eckman',
    credentials: 'Senior Private Banker, Family Office',
    affiliation: 'Bank of New Zealand',
    relationship: 'Advisory Colleague in Regulated Financial Services',
    statement:
      'Tegan was initially brought on in a limited consultancy role and quickly moved to full-time leadership as the depth of her technical and operational capability became clear. She delivered major gains in efficiency through automation, system integration, and process redesign, recovered lost revenue through improved financial tracking and record-keeping, and ensured compliance through significant regulatory change in the New Zealand financial advice framework. Where most people can identify that a process is broken, Tegan has the technical capability and drive to re-architect it.',
  },
  {
    id: 'sarah-sinclair',
    author: 'Associate Professor Sarah Sinclair',
    credentials: 'Associate Professor, Economics',
    affiliation: 'RMIT University',
    relationship: 'Academic Mentor, Bachelor of Business (Economics & Finance)',
    statement:
      'Tegan’s engagement in her Economics and Finance coursework at RMIT University was exceptional. She distinguished herself as a rigorous, self-directed researcher with a curious and analytical approach to complex material, engaging deeply with academic staff and peers and demonstrating a clear commitment to applying her analytical training where it creates substantive real-world impact.',
  },
];

export interface EssayItem {
  id: string;
  category: string;
  title: string;
  thesis: string;
  status: string;
}

export const SUBSTACK_ESSAYS: EssayItem[] = [
  {
    id: 'research-core-subject',
    category: 'Epistemology & Education',
    title: 'Research Literacy as Foundational Education',
    thesis:
      'Why methodology, source evaluation, incentive tracing, and bias detection belong in the core school curriculum rather than being left until university, as automated tools make critical reading essential.',
    status: 'Forthcoming on Substack',
  },
  {
    id: 'health-economics-mx-aus',
    category: 'Comparative Health Economics',
    title: 'Healthcare Financing and Access Across Mexico and Australia',
    thesis:
      'Comparing public-private funding models, out-of-pocket burden, preventive care incentives, and administrative delivery across two distinct health systems.',
    status: 'In Research',
  },
  {
    id: 'populations-demographics',
    category: 'Demographics & Policy',
    title: 'Demographic Shifts and Long-Horizon Infrastructure',
    thesis:
      'How ageing curves, migration corridors, and changing dependency ratios alter the economic assumptions beneath labour automation and public service design.',
    status: 'In Research',
  },
  {
    id: 'disability-systems',
    category: 'Governance & Social Policy',
    title: 'Administrative Burden in Disability Support Systems',
    thesis:
      'Examining how public and private support frameworks confuse procedural hurdles with accountability, and how better systems design can protect both compliance and human dignity.',
    status: 'In Research',
  },
];
