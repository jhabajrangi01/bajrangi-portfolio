export const profileInfo = {
  name: "Bajrangi Kumar Jha",
  role: "Data Analyst",
  location: "Noida, Uttar Pradesh",
  email: "jhabajrangi2002@gmail.com",
  phone: "+91-7987266769",
  github: "https://github.com/jhabajrangi01",
  linkedin: "https://www.linkedin.com/in/bajrangi-kumar-jha-48aa4325a/",
  headline: "Hi, I'm Bajrangi Kumar Jha",
  subtitle:
    "Data Analyst turning raw datasets into interactive Power BI dashboards, SQL queries, and practical business insights.",
  avatarUrl: "/profile.jpg"
};

export const metrics = [
  { value: "3+", label: "End-to-End BI Projects" },
  { value: "20,000+", label: "UPI Records Analyzed" },
  { value: "15+", label: "Indian Cities Mapped" },
  { value: "4", label: "Industry Certifications" }
];

export const projects = [
  {
    id: "upi-analytics",
    title: "UPI Transaction Analytics Dashboard",
    period: "July 2026 – August 2026",
    category: "Power BI",
    tools: ["Power BI", "DAX", "Power Query", "SQL", "Python"],
    summary:
      "Analyzed 20,000 UPI transaction records from 2024 to track monthly volume, remaining balances, and success rates across major Indian metros.",
    highlights: [
      "Cleaned and structured 20,000+ transaction records using SQL, Python, and Power Query.",
      "Built a 2-page interactive Power BI report with 10 synced slicers and bookmark buttons to switch between line and column views.",
      "Created a city-wise monthly matrix comparing transaction amounts and remaining balances across Delhi, Mumbai, Bangalore, and Hyderabad."
    ],
    githubUrl: "https://github.com/jhabajrangi01/UPI-Transaction-Analysis-PowerBI"
  },
  {
    id: "quickcart-360",
    title: "QuickCart 360: Sales Analytics",
    period: "June 2026 – July 2026",
    category: "SQL & BI",
    tools: ["SQL", "Python", "Power BI", "DAX", "Data Modeling"],
    summary:
      "End-to-end retail analytics dashboard built to evaluate regional performance, profit margins, and product-level demand.",
    highlights: [
      "Performed data profiling, null handling, and transformation in Power Query for analysis-ready tables.",
      "Wrote custom DAX measures and KPIs tracking Total Sales, Profit, Quantity Sold, and Product Performance.",
      "Designed drill-down visuals helping identify high-margin categories and underperforming regions."
    ],
    githubUrl: "https://github.com/jhabajrangi01/quickcart-360-powerbi-dashboard"
  },
  {
    id: "sales-clv",
    title: "Sales Data & CLV Analysis",
    period: "May 2026 – June 2026",
    category: "Python & SQL",
    tools: ["Python", "SQL", "Power BI", "DAX", "EDA"],
    summary:
      "Interactive 4-page dashboard analyzing 3,510+ transactions across 15+ cities, 30 products, and 5 promotion categories.",
    highlights: [
      "Used Python and SQL for exploratory data analysis (EDA) and data preparation prior to dashboard modeling.",
      "Built 4 dedicated report views covering Sales, Customer Behavior, Orders, and Product trends.",
      "Tracked core metrics including Revenue, Profit, Order volume, and Customer Lifetime Value (CLV)."
    ],
    githubUrl: "https://github.com/jhabajrangi01/Sales-Data-Analysis-PowerBI"
  }
];

export const skillGroups = [
  {
    title: "Database & Querying",
    items: ["SQL", "MySQL", "Joins", "Aggregations", "Window Functions"]
  },
  {
    title: "Programming & Data Prep",
    items: ["Python", "Pandas", "NumPy", "Data Cleaning", "Exploratory Data Analysis (EDA)"]
  },
  {
    title: "BI & Visualization",
    items: ["Power BI", "DAX", "Power Query", "MS Excel (Pivot Tables, Formulas)", "KPI Reporting"]
  },
  {
    title: "Tools & Workflow",
    items: ["Git", "GitHub", "Descriptive Statistics", "Data Transformation"]
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Galgotia's College of Engineering and Technology, Greater Noida",
    year: "2024 – 2026",
    score: "CGPA: 7.5 / 10"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "CM College Darbhanga, Bihar",
    year: "2020 – 2023",
    score: "CGPA: 8.00 / 10"
  }
];

export const certifications = [
  "Complete Data Analyst Bootcamp From Basics To Advanced — Udemy (2026)",
  "Deloitte Data Analytics Job Simulation — Forage (2026)",
  "Microsoft Power BI — Skill Course (2026)",
  "Microsoft Excel — Skill Course (2026)"
];