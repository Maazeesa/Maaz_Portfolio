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

  headlineLine1: "Understanding the business",
  headlineLine2: "behind the numbers.",

  introduction: "I’m Mo Maaz, a Financial Analyst in Riyadh. I work with finance and operations teams to build multi-year plans, test investment decisions and explain how changes in production affect costs and cash flow.",

  availability: "Open to FP&A, commercial finance and business performance roles",

  stakeholders: [
    "CFO Office",
    "VP of Mining",
    "Chief Mining Engineer",
    "CHRO / VP HR"
  ],

  careerFocus: [
    "Financial Planning & Analysis",
    "Financial Modeling",
    "Budgeting & Cost Control",
    "Mining & Operational Analysis",
    "Business Intelligence"
  ],

  metrics: [
    {value:"42 months", label:"Planning horizon"},
    {value:"3", label:"Projects in the production plan"},
    {value:"2", label:"Feasibility studies supported"}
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
    "At Saudi Gold Refinery, I’ve worked across production planning, payroll and finance. That experience shapes how I approach a budget. I start with the work a team needs to deliver and the people, equipment and time it will take.",
    "I helped develop a 42-month production plan covering three mining projects and contributed to two feasibility studies. I worked with technical and finance colleagues to test how changes in output, costs and gold prices affect expected cash flow and project value.",
    "I also built tools for field teams to record daily activity. Linking those records to financial reports lets me investigate why costs changed and explain which assumptions management should revisit."
  ],

  expertise: [
    "Integrated budgeting and forecasting",
    "Business performance analysis",
    "Management reporting",
    "Investment and scenario analysis",
    "Business intelligence",
    "Reporting automation"
  ],

  projects: [
    { number: "01", category: "FINANCIAL MODELLING · GOLD MINING", title: "Gold Mining Financial Model & Feasibility Analysis", summary: "Interactive synthetic project economics model. Adjust grade, recovery, price, cost and capital assumptions to see cash flow, NPV, IRR and sensitivity change.", challenge: "A mine investment decision needs production and cost assumptions connected to unlevered cash flow, rather than a static headline NPV.", solution: "Built a transparent eight-year illustrative model with scenario controls, annual cash flows, break-even price and exportable synthetic results.", impact: ["Live assumption controls", "Cash flow and sensitivity analysis", "Explicit methodology and reconciliation"], tools: ["Financial Modeling", "Mining Economics", "JavaScript", "Excel methodology"], visual: "finance", url: "projects/gold-mining-model/" },
    { number: "02", category: "DRILLING · FP&A", title: "Driver-Based Drilling Budget & Forecasting", summary: "An interactive monthly drilling budget and flexible variance demonstration across meters, capacity and unit costs.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Rig availability and utilization change planned output; activity drives the cost bridge.", impact: ["Planned and actual meters","Cost per drilled meter","Flexible budget logic"], tools: ["Budgeting","Variance Analysis"], visual: "finance", url: "projects/drilling-budget/" },
    { number: "03", category: "MINING · MANAGEMENT ACCOUNTING", title: "Mining Cost Control & Management Reporting", summary: "Illustrative analytic cost centres and transparent shared overhead allocation for a new mine site.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Direct mining and processing cost plus allocated site overhead reconcile to the total.", impact: ["Cost per tonne moved","Cost per tonne processed","Allocation check"], tools: ["Cost Accounting","Odoo concept"], visual: "finance", url: "projects/cost-control/" },
    { number: "04", category: "EXECUTIVE · PERFORMANCE", title: "Executive Mining Performance Dashboard", summary: "A decision focused view of gold output and cost variance with a tonnes, grade and recovery bridge.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Operational drivers explain financial impact instead of presenting isolated KPIs.", impact: ["Plan versus actual","Revenue implication","Reconciled production bridge"], tools: ["Management Reporting","KPI Analysis"], visual: "finance", url: "projects/executive-dashboard/" },
    { number: "05", category: "MINING · PRODUCTION PLANNING", title: "Mine Production Planning & Scheduling", summary: "Ore movement, waste, plant capacity and stockpile balances in an adjustable planning case.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Production and plant feed reconcile with opening and closing stockpiles.", impact: ["Capacity constraint","Stockpile balance","Cost per month"], tools: ["Mine Planning","Financial Integration"], visual: "finance", url: "projects/mine-scheduling/" },
    { number: "06", category: "WORKFORCE · FINANCE", title: "Workforce Cost & HR Analytics", summary: "Manpower, paid person days, payroll and catering costs compared with budget.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Aggregate fictional data exposes cost per employee and paid day.", impact: ["Budget variance","Payroll and catering","Defined person-day basis"], tools: ["Workforce Planning","Cost Analysis"], visual: "finance", url: "projects/workforce-cost/" },
    { number: "07", category: "REPORTING · AUTOMATION", title: "Controlled Finance & Reporting Automation", summary: "A controlled sample workflow for validation, financial calculation, management review and release.", challenge: "Management needs a reliable link between operational inputs and financial decisions using validated data.", solution: "Missing and duplicate rows hold the release gate until corrected and reviewed.", impact: ["Data quality checks","Variance calculation","Human approval gate"], tools: ["Reporting Automation","Data Controls"], visual: "finance", url: "projects/finance-automation/" },

  ],

  capabilities: [
    { name: "Financial Planning & Analysis", skills: "Budgeting, Forecasting, Variance Analysis, Financial Modeling" },
    { name: "Cost & Management Accounting", skills: "Cost Analysis, Unit Economics, Cost Control, Management Reporting" },
    { name: "Operational Finance", skills: "Feasibility Support, Mine Planning, Production Drivers, Mining Economics" },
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

  education: "B.Com (Honours), First Division · Aligarh Muslim University, 2026 | Diploma in Computer Finance Accounting",

  experience: [
    {
      dates: "SEP 2024 - PRESENT",
      company: "SAUDI GOLD REFINERY CO. · RIYADH",
      title: "Financial Analyst",
      reporting: "Financial planning · Operations · Business performance",
      points: [
        "Contribute to budgets across exploration, drilling, mining, processing and workforce planning. Translate production schedules into equipment, staffing and cost requirements.",
        "Compare actual spending and committed costs with plan, separating changes in activity from changes in the cost of delivering each unit of work.",
        "Supported multi-year production planning and two project feasibility studies, including cash flow modelling and sensitivity analysis for net present value and internal rate of return.",
        "Built data collection and reporting workflows using Microsoft Forms, Power Automate, Excel and Power BI to connect site activity with management reporting.",
        "Analysed payroll and headcount trends to help finance and HR assess workforce costs."
      ]
    },

    {
      dates: "APR 2023 - AUG 2024",
      company: "NOVAVENTE | HOME OF TECHNOLOGY · MUMBAI",
      title: "Business Analyst & Data Team Lead",

      points: [
        "Led business reporting and analytics across sales performance, KPI tracking, forecasting and incentive reporting.",

        "Managed recurring MIS reporting for multiple clients, maintaining high data accuracy and timely delivery.",

        "Built Excel and Power BI models that improved forecast accuracy by 15% and reporting efficiency by 20%."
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

  contactText: "I’m based in Riyadh and open to FP&A, commercial finance and business performance roles across industries."
};






