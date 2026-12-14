/*
  EDIT THIS FILE FOR FUTURE CONTENT CHANGES.
  Keep quotation marks around text and keep commas between items.
  Do not rename the field labels on the left side of each colon.
*/

window.PORTFOLIO = {
  name: "Mo Maaz",
  title: "Financial Analyst",
  location: "Riyadh, Saudi Arabia",
  email: "maaz.eesa@yahoo.com",
  linkedin: "https://www.linkedin.com/in/momaaz/",
  profileImage: "assets/mo-maaz-profile.jpg",
  cvFile: "assets/Mo-Maaz-CV.pdf",

  headlineLine1: "Connecting finance,",
  headlineLine2: "operations and data.",

  introduction: "I connect financial planning, mining operations and cost analysis to support clearer management decisions. Explore independently developed demonstrations built with synthetic data.",

  availability: "Open to finance, FP&A and mining cost analysis roles",

  stakeholders: [
    "CFO Office",
    "VP of Mining",
    "Chief Mining Engineer",
    "CHRO / VP HR"
  ],

  careerFocus: [
    "Business Intelligence",
    "Business Analysis",
    "Operations & Performance Analytics",
    "Mining & Production Analytics",
    "Planning, Budgeting & Reporting"
  ],

  metrics: [
    { value: "4+", label: "Years' experience" },
    { value: "3", label: "Industries worked across" },
    { value: "C-Suite", label: "Executive reporting exposure" }
  ],

  tools: [
    "Power BI",
    "SQL",
    "Advanced Excel",
    "Power Query",
    "Data Modelling",
    "Process Automation"
  ],

  about: [
    "My work centres on departmental budgeting, business performance and management reporting. I connect financial, operational and workforce information to help management understand performance, investigate variances, improve planning and make better decisions.",

    "At Saudi Gold Refinery, I currently support the Drilling department's budget, including manpower, spare parts, administration and other operating requirements, alongside cost and performance reporting. I also develop Power BI and advanced Excel reporting solutions, automate recurring management reporting and support financial and operational analysis.",

    "Before joining Saudi Gold Refinery, I worked in business analysis and data leadership, covering KPI modelling, sales and operational reporting, forecasting and reporting automation. I also managed material, inventory and project MIS across more than 13 construction and repair projects.",

    "I hold a Bachelor of Commerce and continue to build my budgeting and performance analysis skills. HR, Exploration and Mining departmental budgets are planned as the next areas of work."
  ],

  expertise: [
    "Departmental budgeting & cost planning",
    "Business performance analysis",
    "Management reporting",
    "Forecasting & scenario support",
    "Business intelligence",
    "Reporting automation"
  ],

  projects: [
    { number: "02", category: "DRILLING · FP&A", title: "Driver-Based Drilling Budget & Forecasting", summary: "An interactive monthly drilling budget and flexible variance demonstration across meters, capacity and unit costs.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Rig availability and utilization change planned output; activity drives the cost bridge.", impact: ["Planned and actual meters","Cost per drilled meter","Flexible budget logic"], tools: ["Budgeting","Variance Analysis"], visual: "finance", url: "projects/drilling-budget/" },
    { number: "03", category: "MINING · MANAGEMENT ACCOUNTING", title: "Mining Cost Control & Management Reporting", summary: "Illustrative analytic cost centres and transparent shared overhead allocation for a new mine site.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Direct mining and processing cost plus allocated site overhead reconcile to the total.", impact: ["Cost per tonne moved","Cost per tonne processed","Allocation check"], tools: ["Cost Accounting","Odoo concept"], visual: "finance", url: "projects/cost-control/" },
    { number: "04", category: "EXECUTIVE · PERFORMANCE", title: "Executive Mining Performance Dashboard", summary: "A decision focused view of gold output and cost variance with a tonnes, grade and recovery bridge.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Operational drivers explain financial impact instead of presenting isolated KPIs.", impact: ["Plan versus actual","Revenue implication","Reconciled production bridge"], tools: ["Management Reporting","KPI Analysis"], visual: "finance", url: "projects/executive-dashboard/" },
    { number: "05", category: "MINING · PRODUCTION PLANNING", title: "Mine Production Planning & Scheduling", summary: "Ore movement, waste, plant capacity and stockpile balances in an adjustable planning case.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Production and plant feed reconcile with opening and closing stockpiles.", impact: ["Capacity constraint","Stockpile balance","Cost per month"], tools: ["Mine Planning","Financial Integration"], visual: "finance", url: "projects/mine-scheduling/" },
    { number: "06", category: "WORKFORCE · FINANCE", title: "Workforce Cost & HR Analytics", summary: "Manpower, paid person days, payroll and catering costs compared with budget.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Aggregate fictional data exposes cost per employee and paid day.", impact: ["Budget variance","Payroll and catering","Defined person-day basis"], tools: ["Workforce Planning","Cost Analysis"], visual: "finance", url: "projects/workforce-cost/" },
    { number: "07", category: "REPORTING · AUTOMATION", title: "AI-Powered Finance & Reporting Automation", summary: "A controlled sample workflow for validation, financial calculation, management review and release.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Missing and duplicate rows hold the release gate until corrected and reviewed.", impact: ["Data quality checks","Variance calculation","Human approval gate"], tools: ["Reporting Automation","Data Controls"], visual: "finance", url: "projects/finance-automation/" },
    { number: "01", category: "FINANCIAL MODELLING · GOLD MINING", title: "Gold Mining Financial Model & Feasibility Analysis", summary: "Interactive synthetic project economics model. Adjust grade, recovery, price, cost and capital assumptions to see cash flow, NPV, IRR and sensitivity change.", challenge: "A mine investment decision needs production and cost assumptions connected to unlevered cash flow, rather than a static headline NPV.", solution: "Built a transparent eight-year illustrative model with scenario controls, annual cash flows, break-even price and exportable synthetic results.", impact: ["Live assumption controls", "Cash flow and sensitivity analysis", "Explicit methodology and reconciliation"], tools: ["Financial Modeling", "Mining Economics", "JavaScript", "Excel methodology"], visual: "finance", url: "projects/gold-mining-model/" },
    {
      number: "01",
      category: "BUSINESS PERFORMANCE · EXECUTIVE REPORTING",
      title: "Executive Performance & Management Reporting",
    
      summary: "Executive dashboards and management reporting solutions that turn operational information into clear KPIs, trends, exceptions and decision-ready performance insights.",
    
      challenge: "Operational information was spread across multiple files and reporting formats, making it difficult for management to review performance consistently and quickly.",
    
      solution: "Built structured Power BI and Excel reporting models using Power Query, KPI logic and automated data preparation to improve visibility and management reporting.",
    
      impact: [
        "Improved executive visibility of performance",
        "Reduced manual reporting effort",
        "Created clearer KPI and exception tracking"
      ],
    
      tools: [
        "Power BI",
        "SQL",
        "Power Query",
        "Advanced Excel",
        "DAX"
      ],
    
      visual: "business"
    },

    {
      number: "02",
      category: "DRILLING · PERFORMANCE ANALYTICS",
      title: "Drilling Performance Dashboard",
    
      summary: "A Power BI dashboard for drilling activity, connecting planned and actual meters, rig productivity, utilization and downtime.",
    
      challenge: "Drilling performance needed to be reviewed across multiple rigs, with clear visibility of planned versus actual meters, utilization, downtime and operational efficiency.",
    
      solution: "Built a structured Power BI dashboard combining rig-level drilling meters, achievement %, drilling hours, hole depth, utilization and downtime analysis into one management view.",
    
      impact: [
        "Improved visibility of rig performance",
        "Highlighted plan-versus-actual drilling gaps",
        "Supported downtime and utilization analysis"
      ],
    
      tools: [
        "Power BI",
        "Advanced Excel",
        "Power Query",
        "Performance Analysis",
        "Drilling KPIs"
      ],
    
      image: "assets/drilling-dashboard.png",
      visual: "mining"
    },

    {
          number: "03",
          category: "FEASIBILITY · BUSINESS PLANNING",
          title: "Feasibility & Business Planning Support",
    
          summary: "Financial and operational modelling support for production assumptions, cost inputs, scenario review, NPV, IRR and sensitivity analysis.",
    
          challenge: "Technical production assumptions, costs, grades, recovery and financial outputs needed to be brought together for structured decision support.",
    
          solution: "Prepared pit-wise production summaries, cost and revenue inputs, grade and recovery assumptions, and analytical support for NPV, IRR and sensitivity review.",
    
          impact: [
            "Improved structure of feasibility inputs",
            "Connected operational assumptions with financial outcomes",
            "Supported management scenario review"
          ],
    
          tools: [
            "Advanced Excel",
            "Financial Analysis",
            "NPV / IRR",
            "Sensitivity Analysis"
          ],
    
          visual: "finance"
        },

    {
      number: "04",
      category: "OPERATIONS · PRODUCTION PERFORMANCE",
      title: "Production Performance & Forecasting",
    
      summary: "An integrated production and performance view connecting mine movement, ore quality, processing constraints and forecast gold output.",
    
      challenge: "Mine plans, actual movement, crusher feed, HL/CIL allocation, grade and recovery needed to be reviewed together rather than in separate spreadsheets.",
    
      solution: "Designed reporting for ore and waste movement, strip ratio, grade, processing feed, recovery, stockpiles and plan-versus-actual performance.",
    
      impact: [
        "Linked mining and processing performance",
        "Improved monthly management review",
        "Supported production forecasting"
      ],
    
      tools: [
        "Power BI",
        "Excel Modelling",
        "Forecasting",
        "Mining KPIs"
      ],
    
      image: "assets/mining-dashboard.png",
      visual: "mining"
    },

    {
      number: "05",
      category: "WORKFORCE · COST & PERFORMANCE REPORTING",
      title: "Workforce & Payroll-Cost Reporting",
    
      summary: "A management reporting solution consolidating attendance and workforce information to improve visibility of payroll-related exceptions, working days and site-level performance.",
    
      challenge: "Attendance records arrived through separate systems and files, creating duplicate employees, unresolved punch corrections, inconsistent site ownership and payroll exceptions.",
    
      solution: "Built a Power Query consolidation process and Power BI reporting model covering attendance status, incomplete punches, leave, sick days, excuses, working days and site-level performance.",
    
      impact: [
        "One management view across 30+ sites",
        "Faster identification of payroll exceptions",
        "Clear visibility of pending HR approvals"
      ],
    
      tools: [
        "Power BI",
        "Power Query",
        "Advanced Excel",
        "JISR",
        "BioTime"
      ],
    
      image: "assets/attendance-dashboard.png",
      visual: "attendance"
    },

    {
          number: "06",
          category: "REPORTING AUTOMATION · HR OPERATIONS",
          title: "Reporting Automation & New-Joiner Workflow",
    
          summary: "A structured reporting and workflow solution connecting recruiter inputs, HR Operations, employee registration and role-based onboarding requests.",
    
          challenge: "Recruitment progress, new-hire information, hiring cost and onboarding requirements were not maintained in one controlled workflow.",
    
          solution: "Designed a structured recruiter input, HR Operations master register and automated routing for IT assets, email accounts and HSE or site-safety items.",
    
          impact: [
            "Plan-versus-actual hiring visibility",
            "Clear recruiter-to-HR handoff",
            "Automated IT and HSE notifications"
          ],
    
          tools: [
            "Microsoft Forms",
            "SharePoint",
            "Power Automate",
            "Power BI"
          ],
    
          visual: "recruitment"
        }
    ],

  capabilities: [
    {
      name: "Budgeting & Variance Analysis",
      skills: "Budget Inputs, Plan vs Actual, Cost Analysis, Variance Review"
    },
    {
      name: "Financial & Business Performance",
      skills: "Financial Analysis, KPI Modelling, Forecasting, Performance Review"
    },
    {
      name: "Management Reporting",
      skills: "Executive Reporting, MIS, Decision Support, Dashboard Design"
    },
    {
      name: "Forecasting & Financial Modelling",
      skills: "Scenario Analysis, NPV, IRR, Sensitivity Analysis"
    },
    {
      name: "Business Intelligence",
      skills: "Power BI, DAX, SQL, Power Query"
    },
    {
      name: "Reporting Automation",
      skills: "Advanced Excel, Power Automate, Microsoft Forms, SharePoint"
    }
  ],

  languages: [
    { name: "English", level: "Professional working" },
    { name: "Hindi", level: "Native" },
    { name: "Urdu", level: "Native" },
    { name: "Arabic", level: "Basic" }
  ],

  education: "Bachelor of Commerce - Aligarh Muslim University",

  experience: [
    {
      dates: "SEP 2024 - PRESENT",
      company: "SAUDI GOLD REFINERY CO. · RIYADH",
      title: "Mine Planning & Production Support Analyst | Business Analytics",

      reporting: "CFO Office · VP of Mining · Chief Mining Engineer · CHRO · VP HR",

      points: [
        "Support the Drilling department's budget across manpower, spare parts, administration and other operating requirements, and prepare cost information for management review.",

        "Develop Power BI and advanced Excel reporting solutions for management KPIs, budget information, plan-versus-actual performance and operational decision support.",

        "Analyse operational and workforce information to improve reporting quality, identify variances and support planning.",

        "Contribute analytical inputs to feasibility and business planning, including production assumptions, cost review, forecasting and sensitivity analysis. HR, Exploration and Mining budgets are planned next."
      ]
    },

    {
      dates: "APR 2023 - AUG 2024",
      company: "NOVAVENTE | HOME OF TECHNOLOGY · MUMBAI",
      title: "Business Analyst & Data Team Lead",

      points: [
        "Led business reporting and analytics across sales performance, KPI tracking, forecasting and incentive reporting.",

        "Managed recurring MIS reporting for multiple clients, maintaining high data accuracy and timely delivery.",

        "Built automated Excel and Power BI reporting models to improve management visibility and reporting efficiency."
      ]
    },

    {
      dates: "JUN 2022 - FEB 2023",
      company: "SHREE BALAJI EXTERIOR · MUMBAI",
      title: "MIS Analyst | Operations & Inventory Analytics",

      points: [
        "Managed material, inventory and project MIS across more than 13 construction and repair projects.",

        "Analysed material consumption and inventory trends to support cost control, procurement planning and resource decisions.",

        "Supported project reporting and coordination through structured operational data."
      ]
    }
  ],

  recommendations: [
    {
      quote: "He consistently translates highly technical geological, drilling, mining, and metallurgical data into concise, decision-ready insights for executive leadership, while preserving technical accuracy and operational context.",

      name: "Nico De Lange",
      title: "Chief Financial Officer · Saudi Gold Refinery",
      context: "Academic and technical recommendation",
      file: "assets/Mo-Maaz-Recommendation-CFO-Public.pdf"
    },

    {
      quote: "His ability to translate operational data into structured engineering-support documentation has added value to our planning and reporting processes.",

      name: "Firdavs Ismatulloev",
      title: "Chief Mining Engineer · Team Lead, Feasibility Study · Saudi Gold Refinery",
      context: "Professional mining recommendation",
      file: "assets/Mo-Maaz-Recommendation-Chief-Mining-Engineer-Public.pdf"
    }
  ],

  contactText: "I'm interested in budgeting, business performance, financial analysis, management reporting and finance-related analytical opportunities."
};
