export const profile = {
  name: "Kyle Chen",
  title: "Data Analyst / Data Engineer / Data Scientist",
  summary:
    "Current UW MSIM student with 4 years of data analytics and engineering experience across e-commerce, audit automation, and CRM analytics. I specialize in building reproducible data pipelines, transforming messy business problems into structured analytical workflows, and communicating insights to non-technical stakeholders.",
  email: "kylejobkyle@gmail.com",
  github: "https://github.com/kylec-88",
  linkedin: "https://www.linkedin.com/in/chenghaochenkyle",
};

export const education = [
  {
    school: "University of Washington",
    degree: "M.S. in Information Management",
    gpa: "3.85 / 4.00",
    detail: [
      "Specialize in Data Science",
    ]
  },
  {
    school: "University of Washington",
    degree: "B.A. in Data Science",
    gpa: "3.74 / 4.00",
    detail: [
      "Annual Dean's List - 2019-2020"
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming & Querying",
    skills: [
      "PostgreSQL", 
      "MSSQL", 
      "Presto",
      "Python",
      "R",
      "Java",
    ],
  },
  {
    title: "Data Engineering",
    skills: [
      "ETL Pipelines",
      "Data Warehousing",
      "Relational Databases",
      "Hive",
      "Apache Spark",
      "Airflow",
      "Data Modeling",
    ],
  },
  {
    title: "Analytics & Machine Learning",
    skills: [
      "Exploratory Data Analysis",
      "Hypothesis Testing",
      "Regression",
      "Causal Inference",
      "Machine Learning",
      "Data Manipulation",
    ],
  },
  {
    title: "Visualization & Workflow",
    skills: [
      "Power BI",
      "Tableau",
      "Dashboard Design",
      "Web Scraping",
      "Git",
      "Jira",
      "Excel VBA",
    ],
  },
];

export const experiences = [
  {
    slug: "shopee",
    company: "Shopee",
    role: "Operations BI - Data Analyst",
    short:
      "Built analytical pipelines and reporting workflows for operations teams (counterfeit detection, compliance monitoring, and listing review prioritization).",
  },
  {
    slug: "deloitte",
    company: "Deloitte",
    role: "IT Data - Data Analyst",
    short:
      "Automated audit data workflows using SQL-based ETL pipelines, reducing manual processing time and improving output consistency.",
  },
  {
    slug: "shin-kong",
    company: "Shin Kong Mitsukoshi",
    role: "CRM - Data Analyst",
    short:
      "Analyzed customer behavior and supported CRM reporting for retail business operations.",
  },
];

export const caseStudies = {
  shopee: {
    title: "Counterfeit Listing Detection Pipeline",
    company: "Shopee",
    role: "Operations BI / Data Analyst",
    problem:
      "Counterfeit marketplace listings are difficult to detect because suspicious behavior is not always obvious from product titles, shop information, or item descriptions alone.",
    myRole:
      "I designed an analytical workflow using Presto/Trino SQL over Hive/HDFS data tables and collaborated with data scientists and engineers to help listing operations teams prioritize suspicious listings for review.",
    tools: ["SQL", "Python", "Regex", "Presto / Trino", "Hive", "Scheduled Reports"],
    approach: [
      "Created rule-based detection logic using brand keywords, SKU patterns, price gaps, and suspicious listing attributes.",
      "Collaborated with engineers to collect official product price references and compare them against marketplace listing prices.",
      "Worked alongside data scientists who explored NLP-based models, including LSTM-style text models, to scan shop and item descriptions for suspicious language patterns.",
      "Incorporated visual-risk signals from image-based modeling, including CNN-style approaches used to detect suspicious or stock-like seller profile images.",
      "Built reproducible review-ready outputs that helped listing agents prioritize high-risk listings more efficiently.",
    ],
    output:
      "The pipeline produced review-ready datasets and reporting outputs that combined rule-based signals, pricing signals, text-based risk patterns, and visual-risk indicators to help operations teams identify suspicious listings in a more structured way.",
    impact:
      "Improved the reproducibility of counterfeit detection and helped listing agents prioritize review workflows, contributing to a 15% lift in counterfeit-item detection through structured risk scoring, pricing signals, and cross-functional model support.",
    diagramTitle: "Counterfeit Detection Pipeline",
    diagram: "images/shopee-counterfeit-pipeline.png",
    diagramDescription:
      "This pipeline combined rule-based detection, pricing signals, text-risk modeling, image-risk modeling, Google Sheets review outputs, and monitoring dashboards for counterfeit volume and upstream data freshness.",
  },
  deloitte: {
    title: "Audit ETL Workflow Automation",
    company: "Deloitte",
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