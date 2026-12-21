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

  headlineLine1: "Financial Analyst",
  headlineLine2: "FP&A and mining finance",
  introduction: "At Saudi Gold Refinery, I build budgets and forecasts, investigate cost variances and support mine feasibility studies. I use Excel and Power BI to show management how changes in production affect costs and cash flow.",

  metrics: [
    { value: "4+", label: "Years' experience" },
    { value: "3", label: "Industries worked across" },
    { value: "C-Suite", label: "Executive reporting exposure" }
  ],

  tools: [
    "Power BI",
    "Power Automate",
    "Advanced Excel",
    "Power Query",
    "Data Modelling",
    "Process Automation"
  ],

  about: [
    "A drilling team can spend less than budget and still pay more per metre. When I review performance, I compare actual output with the plan, then look at rig availability, labour and spare parts to understand what changed.",
    "I work with finance and mining teams on production schedules, cost assumptions and sensitivity analysis. I also analyse payroll and workforce costs and automate recurring reports with Power Query and Power Automate.",
    "Before moving into mining finance, I led a data team in Mumbai and worked on sales forecasting, incentive reporting and inventory control across construction projects."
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
    { number: "01", example: ["7,716 oz","200,000 t × 1.5 g/t × 80% recovery ÷ 31.1035 g/oz","Recovered gold, rounded to whole ounces."], category: "FINANCIAL MODELLING · GOLD MINING", title: "Gold Mining Financial Model & Feasibility Analysis", summary: "Interactive synthetic project economics model. Adjust grade, recovery, price, cost and capital assumptions to see cash flow, NPV, IRR and sensitivity change.", challenge: "How sensitive is the investment case to gold price, recovery and capital costs?", solution: "Built a transparent eight-year illustrative model with scenario controls, annual cash flows, break-even price and exportable synthetic results.", impact: ["Live assumption controls", "Cash flow and sensitivity analysis", "Explicit methodology and reconciliation"], tools: ["Financial Modelling", "Mining Economics", "JavaScript", "Excel methodology"], visual: "finance", url: "projects/gold-mining-model/" },
    { number: "02", example: ["+10% per metre","Budget · SAR 100,000 for 1,000 m · Actual · SAR 88,000 for 800 m","Spend fell 12%, but unit cost rose from SAR 100 to SAR 110."], category: "DRILLING · FP&A", title: "Driver-Based Drilling Budget & Forecasting", summary: "An interactive monthly drilling budget and flexible variance demonstration across metres, capacity and unit costs.", challenge: "Did drilling costs change because of metres drilled or cost per metre?", solution: "Rig availability and utilization change planned output; activity drives the cost bridge.", impact: ["Planned and actual metres","Cost per drilled metre","Flexible budget logic"], tools: ["Budgeting","Variance Analysis"], visual: "finance", url: "projects/drilling-budget/" },
    { number: "03", example: ["SAR 36,000","SAR 60,000 of shared costs × 60% mining allocation","Processing absorbs the remaining SAR 24,000."], category: "MINING · MANAGEMENT ACCOUNTING", title: "Mining Cost Control & Management Reporting", summary: "Illustrative analytic cost centres and transparent shared overhead allocation for a new mine site.", challenge: "How much site overhead belongs to mining and how much to processing?", solution: "Direct mining and processing cost plus allocated site overhead reconcile to the total.", impact: ["Cost per tonne moved","Cost per tonne processed","Allocation check"], tools: ["Cost Accounting","Odoo concept"], visual: "finance", url: "projects/cost-control/" },
    { number: "04", example: ["−10% gold output","Grade falls from 2.0 to 1.8 g/t","With tonnes and recovery unchanged, grade explains the full shortfall."], category: "EXECUTIVE · PERFORMANCE", title: "Executive Mining Performance Dashboard", summary: "Compare gold output and costs with plan, then trace the production gap to tonnes, grade and recovery.", challenge: "Which explains the gold production gap — tonnes, grade or recovery?", solution: "Reconcile each production effect to the total change in ounces and estimate the revenue impact.", impact: ["Plan versus actual","Revenue implication","Reconciled production bridge"], tools: ["Management Reporting","KPI Analysis"], visual: "finance", url: "projects/executive-dashboard/" },
    { number: "05", example: ["3,000 t closing","5,000 t opening + 18,000 t mined − 20,000 t processed","Plant feed draws 2,000 t from stockpiles."], category: "MINING · PRODUCTION PLANNING", title: "Mine Production Planning & Scheduling", summary: "Ore movement, waste, plant capacity and stockpile balances in an adjustable planning case.", challenge: "Can the plant meet its feed target without running down the stockpile?", solution: "Production and plant feed reconcile with opening and closing stockpiles.", impact: ["Capacity constraint","Stockpile balance","Cost per month"], tools: ["Mine Planning","Financial Integration"], visual: "finance", url: "projects/mine-scheduling/" },
    { number: "06", example: ["SAR 150 per day","SAR 300,000 payroll ÷ 2,000 paid person-days","At the same rate, 100 extra paid days add SAR 15,000."], category: "WORKFORCE · FINANCE", title: "Workforce Cost & HR Analytics", summary: "Manpower, paid person days, payroll and catering costs compared with budget.", challenge: "How do staffing levels and paid days affect payroll and catering costs?", solution: "Calculate cost per employee and per paid day using the same workforce assumptions.", impact: ["Budget variance","Payroll and catering","Defined person-day basis"], tools: ["Workforce Planning","Cost Analysis"], visual: "finance", url: "projects/workforce-cost/" },
    { number: "07", example: ["Report on hold","12 submissions · 11 unique records","Resolve the duplicate and check for missing entries before approval."], category: "REPORTING · AUTOMATION", title: "Controlled Finance & Reporting Automation", summary: "A controlled sample workflow for validation, financial calculation, management review and release.", challenge: "What happens if a monthly submission is missing or counted twice?", solution: "Flag incomplete or duplicate records and require review before releasing the report.", impact: ["Data quality checks","Variance calculation","Human approval gate"], tools: ["Reporting Automation","Data Controls"], visual: "finance", url: "projects/finance-automation/" },

  ],

  capabilities: [
    { name: "Financial Planning & Analysis", skills: "Budgeting, Forecasting, Variance Analysis, Financial Modelling" },
    { name: "Cost & Management Accounting", skills: "Cost Analysis, Unit Economics, Cost Control, Management Reporting" },
    { name: "Mining & Operational Finance", skills: "Feasibility Support, Mine Planning, Production Drivers, Mining Economics" },
    { name: "Financial Performance", skills: "Scenario Analysis, NPV, IRR, Sensitivity Analysis" },
    { name: "Business Intelligence", skills: "Power BI, Advanced Excel, Power Query, DAX" },
    { name: "Reporting Automation", skills: "Power Automate, Microsoft Forms, Data Validation, Review Controls" }
  ],

  languages: [
    { name: "English", level: "Professional working" },
    { name: "Hindi", level: "Native" },
    { name: "Urdu", level: "Native" },
    { name: "Arabic", level: "Basic" }
  ],

  education: "Bachelor of Commerce (Honours) · Aligarh Muslim University · July 2023 – July 2026 · First Division",

  experience: [
    {
      dates: "SEP 2024 - PRESENT",
      company: "SAUDI GOLD REFINERY CO. · RIYADH",
      title: "Financial Analyst | Mining Finance & Cost Analysis",

      reporting: "CFO Office · VP of Mining · Chief Mining Engineer · CHRO · VP HR",

      points: [
        "Prepare drilling budgets covering manpower, spare parts and administration. Compare actual costs with budget and investigate variances.",

        "Build Excel and Power BI reports for the CFO’s office and operational leaders, tracking production and costs against plan.",

        "Analyse headcount and payroll costs to support workforce planning.",

        "Support mine scheduling and feasibility studies through production forecasts, operating cost reviews and sensitivity analysis."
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

  contactText: "For conversations about FP&A, mining finance or management reporting, reach me by email or on LinkedIn."
};






