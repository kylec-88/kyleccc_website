export const profile = {
  name: "Kyle Chen",
  title: "Data Engineer / Data Scientist",
  summary:
    "UW MSIM student with 4 years of analytics and data engineering experience across e-commerce, audit automation, and CRM analytics. I specialize in building reproducible data pipelines, transforming messy business problems into structured analytical workflows, and communicating insights to non-technical stakeholders.",
  email: "kylejobkyle@gmail.com",
  github: "https://github.com/kylec-88",
  linkedin: "https://www.linkedin.com/in/chenghaochenkyle",
};

export const education = [
  {
    school: "University of Washington",
    degree: "Master of Science in Information Management",
    detail: "Specialization: Data Science",
  },
  {
    school: "University of Washington",
    degree: "B.A. in Data Science",
    detail: "GPA: 3.74 / 4.00 · Dean's List",
  },
];

export const skillGroups = [
  {
    title: "Data Engineering",
    skills: ["SQL", "ETL", "Data Pipelines", "Hive", "HDFS", "Spark SQL", "Presto / Trino"],
  },
  {
    title: "Data Science & Analytics",
    skills: ["Python", "pandas", "scikit-learn", "A/B Testing", "Statistical Analysis", "Data Cleaning"],
  },
  {
    title: "Visualization & Reporting",
    skills: ["Tableau", "Power BI", "Dashboard Design", "Business Reporting"],
  },
  {
    title: "Workflow & Collaboration",
    skills: ["Cross-functional Communication", "Documentation", "Stakeholder Reporting", "Process Automation"],
  },
];

export const experiences = [
  {
    slug: "shopee",
    company: "Shopee",
    role: "Operations BI / Data Analyst",
    short:
      "Built analytical pipelines and reporting workflows for marketplace operations, counterfeit detection, compliance monitoring, and listing review prioritization.",
  },
  {
    slug: "deloitte",
    company: "Deloitte",
    role: "Data Engineer / Data Analyst",
    short:
      "Automated audit data workflows using SQL-based ETL pipelines, reducing manual processing time and improving output consistency.",
  },
  {
    slug: "shin-kong",
    company: "Shin Kong Mitsukoshi",
    role: "CRM Data Analyst",
    short:
      "Analyzed customer behavior and supported CRM reporting for retail business operations.",
  },
];

export const caseStudies = {
  shopee: {
    title: "Counterfeit Listing Detection Pipeline",
    company: "Shopee Taiwan",
    role: "Operations BI / Data Analyst",
    problem:
      "Counterfeit marketplace listings are difficult to detect because suspicious behavior is not always obvious from product titles, seller information, or item descriptions alone.",
    myRole:
      "I designed an analytical workflow that helped listing operations teams prioritize suspicious listings for review and takedown decisions.",
    tools: ["SQL", "Python", "Regex", "Presto / Trino", "Hive", "Scheduled Reports"],
    approach: [
      "Created rule-based detection logic using brand keywords, SKU patterns, and suspicious listing attributes.",
      "Collaborated with engineers to collect official product price references.",
      "Compared official prices with marketplace listing prices to generate suspiciousness signals.",
      "Built reproducible outputs that helped listing agents review high-risk listings more efficiently.",
    ],
    output:
      "The pipeline produced review-ready datasets and reporting outputs that helped operations teams identify suspicious listings in a more structured way.",
    impact:
      "Improved the reproducibility of counterfeit detection and gave listing agents a clearer prioritization framework for review workflows.",
    visualizationNote:
      "Future version: add an anonymized suspicious listing score distribution and category-level risk dashboard.",
  },
  deloitte: {
    title: "Audit ETL Workflow Automation",
    company: "Deloitte Taiwan",
    role: "Data Engineer / Data Analyst",
    problem:
      "Audit teams relied on manual data processing steps, which created repetitive work, slower turnaround time, and inconsistent outputs.",
    myRole:
      "I helped build SQL-based automation workflows that standardized data transformation, validation, and report generation.",
    tools: ["MSSQL", "Stored Procedures", "ETL", "Data Validation", "Excel Reporting"],
    approach: [
      "Centralized repeated audit data transformation steps into reusable SQL procedures.",
      "Added validation checks to reduce manual review errors.",
      "Standardized output formats so auditors could use consistent reporting templates.",
      "Reduced the need for repeated manual data preparation.",
    ],
    output:
      "The process became more repeatable, easier to maintain, and easier for auditors to use across similar workflows.",
    impact:
      "Reduced manual workload by approximately 88% and improved reporting consistency.",
    visualizationNote:
      "Future version: add a before/after processing-time chart and ETL workflow diagram.",
  },
  "shin-kong": {
    title: "CRM Customer Analytics Support",
    company: "Shin Kong Mitsukoshi",
    role: "CRM Data Analyst",
    problem:
      "Retail CRM teams needed clearer customer behavior analysis to support campaign planning and business reporting.",
    myRole:
      "I supported customer analytics and CRM reporting by analyzing customer behavior and preparing business-facing outputs.",
    tools: ["SQL", "Excel", "CRM Analytics", "Customer Segmentation"],
    approach: [
      "Analyzed customer behavior patterns across available CRM data.",
      "Supported recurring reporting for business and CRM stakeholders.",
      "Prepared outputs that helped teams understand customer activity and campaign performance.",
    ],
    output:
      "Delivered CRM analysis and reporting materials for retail business operations.",
    impact:
      "Helped business teams better understand customer behavior and campaign performance.",
    visualizationNote:
      "Future version: add an anonymized customer segmentation or campaign performance chart.",
  },
};