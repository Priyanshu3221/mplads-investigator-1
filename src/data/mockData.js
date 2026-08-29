export const PROJECTS_DATA = [
  {
    id: "PROJ-KA-2024-001",
    name: "Construction of Community Hall",
    category: "Community Development",
    cost: "₹48,00,000",
    costRaw: 4800000,
    comparableAvg: "₹28,00,000",
    comparableAvgRaw: 2800000,
    diffPercent: "+71%",
    district: "Mysuru",
    state: "Karnataka",
    mp: "Shri Pratap Simha (Former MP)",
    risk: 94,
    riskLevel: "HIGH RISK",
    reason: "Cost significantly higher than similar projects",
    lat: 12.2958,
    lng: 76.6394,
    sanctionDate: "14 Oct 2023",
    executingAgency: "Karnataka Public Works Dept (PWD)",
    sector: "Infrastructure",
    signals: [
      { name: "Cost Outlier", level: "High", desc: "Project cost exceeds +2.8 std deviations from Karnataka average for 800 sq.m community halls." },
      { name: "Similar Project", level: "Detected", desc: "Identical scope sanctioned in adjacent panchayat within 4 months." },
      { name: "Geographic Pattern", level: "Review", desc: "Clustered high-value sanctions detected in Mysuru South ward." },
      { name: "Data Confidence", level: "Demo", desc: "Benchmark generated from 420 historical state project records." }
    ]
  },
  {
    id: "PROJ-KA-2024-002",
    name: "Road Construction",
    category: "Roads",
    cost: "₹39,00,000",
    costRaw: 3900000,
    comparableAvg: "₹24,50,000",
    comparableAvgRaw: 24500000,
    diffPercent: "+59%",
    district: "Mandya",
    state: "Karnataka",
    mp: "Smt. Sumalatha Ambareesh",
    risk: 87,
    riskLevel: "HIGH RISK",
    reason: "Possible cost outlier",
    lat: 12.5218,
    lng: 76.8951,
    sanctionDate: "22 Nov 2023",
    executingAgency: "Panchayati Raj Engineering Dept (PRED)",
    sector: "Transport & Connectivity",
    signals: [
      { name: "Cost Outlier", level: "High", desc: "Per-kilometer paving cost is 1.6x higher than state PWD standard rates." },
      { name: "Contractor Repetition", level: "High", desc: "Same vendor awarded 4 consecutive road projects without split tender." },
      { name: "Geographic Pattern", level: "Normal", desc: "Linear rural road connection in Mandya Taluk." },
      { name: "Data Confidence", level: "Demo", desc: "Compared against 150 road paving works in Mandya & Mysuru." }
    ]
  },
  {
    id: "PROJ-KA-2024-003",
    name: "Government School Building",
    category: "Education",
    cost: "₹31,00,000",
    costRaw: 3100000,
    comparableAvg: "₹22,00,000",
    comparableAvgRaw: 2200000,
    diffPercent: "+41%",
    district: "Hassan",
    state: "Karnataka",
    mp: "Shri Prajwal Revanna",
    risk: 78,
    riskLevel: "MEDIUM RISK",
    reason: "Similar project detected",
    lat: 13.0068,
    lng: 76.1004,
    sanctionDate: "05 Jan 2024",
    executingAgency: "Karnataka Rural Infrastructure Dev Ltd (KRIDL)",
    sector: "Education & Literacy",
    signals: [
      { name: "Cost Outlier", level: "Moderate", desc: "Cost slightly elevated due to reported additional perimeter wall construction." },
      { name: "Similar Project", level: "Detected", desc: "Matching classroom dimension specs identified in 3 neighboring schools." },
      { name: "Geographic Pattern", level: "Review", desc: "Located within 5km radius of previous year's allocation." },
      { name: "Data Confidence", level: "Demo", desc: "High confidence based on Education Dept standard estimates." }
    ]
  },
  {
    id: "PROJ-KA-2024-004",
    name: "Drainage Development",
    category: "Infrastructure",
    cost: "₹22,00,000",
    costRaw: 2200000,
    comparableAvg: "₹15,00,000",
    comparableAvgRaw: 1500000,
    diffPercent: "+46%",
    district: "Bengaluru Rural",
    state: "Karnataka",
    mp: "Shri D. K. Suresh",
    risk: 67,
    riskLevel: "MEDIUM RISK",
    reason: "Cost outlier",
    lat: 13.2257,
    lng: 77.575,
    sanctionDate: "18 Dec 2023",
    executingAgency: "Zilla Panchayat Engineering Wing",
    sector: "Sanitation & Water",
    signals: [
      { name: "Cost Outlier", level: "Moderate", desc: "Pre-cast concrete pipe rates 30% higher than prevailing market index." },
      { name: "Similar Project", level: "None", desc: "No direct duplicate entries found in current fiscal year." },
      { name: "Geographic Pattern", level: "Normal", desc: "Stormwater drainage system along Nelamangala road." },
      { name: "Data Confidence", level: "Demo", desc: "Sample size: 85 urban-fringe drainage projects." }
    ]
  },
  {
    id: "PROJ-KA-2024-005",
    name: "Primary Health Centre Renovation",
    category: "Community Development",
    cost: "₹52,00,000",
    costRaw: 5200000,
    comparableAvg: "₹28,00,000",
    comparableAvgRaw: 2800000,
    diffPercent: "+85%",
    district: "Mysuru",
    state: "Karnataka",
    mp: "Shri Pratap Simha (Former MP)",
    risk: 91,
    riskLevel: "HIGH RISK",
    reason: "Cost 85% above regional baseline",
    lat: 12.305,
    lng: 76.655,
    sanctionDate: "10 Feb 2024",
    executingAgency: "Karnataka Health Systems Development Project",
    sector: "Healthcare",
    signals: [
      { name: "Cost Outlier", level: "High", desc: "Renovation cost approaches new building construction cost threshold." },
      { name: "Similar Project", level: "Detected", desc: "Scope overlap with state health department capital grant." },
      { name: "Geographic Pattern", level: "Review", desc: "Multiple medical equipment orders placed through single vendor." },
      { name: "Data Confidence", level: "Demo", desc: "Validated against state health infrastructure benchmark." }
    ]
  },
  {
    id: "PROJ-KA-2024-006",
    name: "Public Library Construction",
    category: "Education",
    cost: "₹28,50,000",
    costRaw: 2850000,
    comparableAvg: "₹18,00,000",
    comparableAvgRaw: 1800000,
    diffPercent: "+58%",
    district: "Mandya",
    state: "Karnataka",
    mp: "Smt. Sumalatha Ambareesh",
    risk: 82,
    riskLevel: "HIGH RISK",
    reason: "Unusually high unit cost per sq. meter",
    lat: 12.528,
    lng: 76.902,
    sanctionDate: "03 Nov 2023",
    executingAgency: "Zilla Panchayat Mandya",
    sector: "Education & Literacy",
    signals: [
      { name: "Cost Outlier", level: "High", desc: "High material specification variance detected in estimate breakdown." },
      { name: "Similar Project", level: "Review", desc: "Similar facility sanctioned in 2021 remains incomplete." },
      { name: "Geographic Pattern", level: "Normal", desc: "Central Mandya urban ward location." },
      { name: "Data Confidence", level: "Demo", desc: "Verified with public library department standards." }
    ]
  },
  {
    id: "PROJ-KA-2024-007",
    name: "Drinking Water Borewell Project",
    category: "Infrastructure",
    cost: "₹18,00,000",
    costRaw: 1800000,
    comparableAvg: "₹11,50,000",
    comparableAvgRaw: 1150000,
    diffPercent: "+56%",
    district: "Hassan",
    state: "Karnataka",
    mp: "Shri Prajwal Revanna",
    risk: 71,
    riskLevel: "MEDIUM RISK",
    reason: "High density of repeat allocations",
    lat: 13.015,
    lng: 76.112,
    sanctionDate: "28 Jan 2024",
    executingAgency: "Rural Water Supply & Sanitation (RWSS)",
    sector: "Sanitation & Water",
    signals: [
      { name: "Cost Outlier", level: "Moderate", desc: "Rig drilling and pump installation costs 40% above rural standards." },
      { name: "Geographic Pattern", level: "Review", desc: "7 borewells sanctioned within 1.5 sq km radius in drought-prone block." },
      { name: "Data Confidence", level: "Demo", desc: "RWSS official pricing schedule benchmark used." }
    ]
  },
  {
    id: "PROJ-KA-2024-008",
    name: "Solar Street Light Installation",
    category: "Infrastructure",
    cost: "₹15,00,000",
    costRaw: 1500000,
    comparableAvg: "₹9,80,000",
    comparableAvgRaw: 980000,
    diffPercent: "+53%",
    district: "Bengaluru Rural",
    state: "Karnataka",
    mp: "Shri D. K. Suresh",
    risk: 64,
    riskLevel: "MEDIUM RISK",
    reason: "Procurement price discrepancy",
    lat: 13.21,
    lng: 77.56,
    sanctionDate: "15 Feb 2024",
    executingAgency: "Karnataka Renewable Energy Dev Ltd (KREDL)",
    sector: "Energy & Lighting",
    signals: [
      { name: "Cost Outlier", level: "Moderate", desc: "Per-unit solar LED pole cost (₹30,000) exceeds KREDL rate contract." },
      { name: "Data Confidence", level: "Demo", desc: "Compared against 90 solar lighting installations statewide." }
    ]
  },
  {
    id: "PROJ-KA-2024-009",
    name: "Anganwadi Center Building",
    category: "Education",
    cost: "₹14,00,000",
    costRaw: 1400000,
    comparableAvg: "₹13,50,000",
    comparableAvgRaw: 1350000,
    diffPercent: "+3.7%",
    district: "Mysuru",
    state: "Karnataka",
    mp: "Shri Pratap Simha (Former MP)",
    risk: 42,
    riskLevel: "LOW RISK",
    reason: "Expenditure within standard benchmark",
    lat: 12.28,
    lng: 76.62,
    sanctionDate: "01 Feb 2024",
    executingAgency: "Women & Child Development Dept",
    sector: "Education & Literacy",
    signals: [
      { name: "Cost Outlier", level: "Normal", desc: "Cost aligns cleanly with state model Anganwadi design specifications." },
      { name: "Data Confidence", level: "Demo", desc: "Standard benchmark verified." }
    ]
  },
  {
    id: "PROJ-KA-2024-010",
    name: "Bus Shelter Construction",
    category: "Roads",
    cost: "₹8,50,000",
    costRaw: 850000,
    comparableAvg: "₹8,20,000",
    comparableAvgRaw: 820000,
    diffPercent: "+3.6%",
    district: "Mandya",
    state: "Karnataka",
    mp: "Smt. Sumalatha Ambareesh",
    risk: 35,
    riskLevel: "LOW RISK",
    reason: "Standard unit cost verified",
    lat: 12.51,
    lng: 76.88,
    sanctionDate: "20 Jan 2024",
    executingAgency: "KSRTC Engineering Wing",
    sector: "Transport & Connectivity",
    signals: [
      { name: "Cost Outlier", level: "Normal", desc: "Stainless steel passenger shelter cost matches municipal rate chart." },
      { name: "Data Confidence", level: "Demo", desc: "Baseline established." }
    ]
  }
];

export const SUMMARY_STATS = {
  totalProjects: "1,245",
  flaggedProjects: "87",
  highRiskProjects: "23",
  mediumRiskProjects: "41",
  lowRiskProjects: "23",
  statesCovered: "3",
  totalExpenditure: "₹412.8 Cr",
  anomalousAmount: "₹28.4 Cr",
  lastPipelineRun: "Today, 08:30 AM IST",
  dataSourcesCount: "4 State Expenditure Portals"
};

export const CATEGORY_BREAKDOWN = [
  { category: "Roads", total: 420, flagged: 32, highRisk: 9, avgCost: "₹34.2L" },
  { category: "Education", total: 310, flagged: 21, highRisk: 5, avgCost: "₹24.8L" },
  { category: "Community Development", total: 295, flagged: 22, highRisk: 7, avgCost: "₹42.1L" },
  { category: "Infrastructure", total: 220, flagged: 12, highRisk: 2, avgCost: "₹19.5L" }
];

export const DISTRICT_BREAKDOWN = [
  { district: "Mysuru", state: "Karnataka", total: 340, flagged: 28, highRisk: 9, maxRisk: 94 },
  { district: "Mandya", state: "Karnataka", total: 280, flagged: 22, highRisk: 6, maxRisk: 87 },
  { district: "Hassan", state: "Karnataka", total: 310, flagged: 20, highRisk: 5, maxRisk: 78 },
  { district: "Bengaluru Rural", state: "Karnataka", total: 315, flagged: 17, highRisk: 3, maxRisk: 67 }
];

export const REPORTS_DATA = [
  {
    id: "REP-2024-089",
    project: "Construction of Community Hall (Mysuru)",
    risk: 94,
    riskLevel: "HIGH RISK",
    location: "Mysuru, Karnataka",
    generated: "28 Aug 2026",
    status: "Completed",
    fileSize: "2.4 MB PDF"
  },
  {
    id: "REP-2024-088",
    project: "Mandya Road Construction Cost Outlier",
    risk: 87,
    riskLevel: "HIGH RISK",
    location: "Mandya, Karnataka",
    generated: "25 Aug 2026",
    status: "Completed",
    fileSize: "1.8 MB PDF"
  },
  {
    id: "REP-2024-087",
    project: "Hassan Government School Structural Audit",
    risk: 78,
    riskLevel: "MEDIUM RISK",
    location: "Hassan, Karnataka",
    generated: "21 Aug 2026",
    status: "In Review",
    fileSize: "3.1 MB PDF"
  },
  {
    id: "REP-2024-086",
    project: "Bengaluru Rural Drainage Cluster Analysis",
    risk: 67,
    riskLevel: "MEDIUM RISK",
    location: "Bengaluru Rural, Karnataka",
    generated: "18 Aug 2026",
    status: "Completed",
    fileSize: "1.5 MB PDF"
  }
];
