(function(){
const p=window.PORTFOLIO
const url=n=>`projects/${slugs[n]}/`
const label=(no,title)=>`<div class="label">${no} &nbsp; / &nbsp; ${title}</div>`
const links=[['about','About'],['recommendations','Recommendations'],['experience','Experience'],['projects','Case studies'],['skills','Skills'],['contact','Contact']]
const action=`<a class="btn" href="${p.cvFile}?v=23" download>Download CV ↓</a>`
const feature=(n,title,result,copy)=>`<a class="feature" href="${url(n)}">${label('0'+(n+1),cases[n][0])}<h3>${title}</h3><strong>${result}</strong><p>${copy}</p><b>Explore model →</b></a>`
document.querySelector('#portfolio').innerHTML=`
<header><div class="wrap"><a class="logo" href="#top">MO MAAZ</a><button id="menu" aria-expanded="false" aria-controls="nav">Menu ☰</button><nav id="nav">${links.map(([id,t])=>`<a href="#${id}">${t}</a>`).join('')}</nav><a class="mail" href="mailto:${p.email}">Email me ↗</a></div></header>
<main id="top">
<section class="dark hero"><div class="wrap">
<div class="portrait"><img src="${p.profileImage}" alt="Mo Maaz"><div><strong>Mo Maaz</strong>Financial Analyst<br>Riyadh, Saudi Arabia</div></div>
<div class="pitch"><div class="label">FP&amp;A &nbsp; / &nbsp; Business performance</div>
<h1>Understanding the business <em>behind the numbers.</em></h1>
<p>I help finance and operations teams turn production plans into budgets, evaluate investments and explain why costs and cash flow differ from expectations.</p>
<div class="actions"><a class="btn" href="#experience">My experience ↓</a>${action}<a href="#projects">Case studies →</a></div></div>
<div class="facts">${[['4+ years','Across finance and analytics'],['Multi-year','Planning and forecasting'],['Investment analysis','Project feasibility and returns'],['Business partnering','Finance, operations and HR']].map(([h,t])=>`<div><b>${h}</b>${t}</div>`).join('')}</div>
</div></section>
<section id="about"><div class="wrap split"><div>${label('01','Professional profile')}<h2>Financial planning grounded in operations</h2><div class="tags">${['Budgeting','Forecasting','Cost control','Investment analysis','Management reporting'].map(v=>`<span>${v}</span>`).join('')}</div></div>
<div><p class="lead">A project can finish the month under budget and still cost more per unit than planned. I look at what the team delivered before calling the difference a saving.</p>
<p>At Saudi Gold Refinery, I’ve worked across production planning, payroll and finance. I build tools that capture daily activity at site level and use those records alongside financial data to investigate changes in cost and productivity.</p>
<p>My earlier work in sales forecasting and construction inventory taught me to ask the same question across industries. Which operating decision would change the financial result?</p></div></div></section>
<section id="recommendations" class="tint"><div class="wrap">${label('02','Professional recommendations')}<h2>Recommendations from senior leadership</h2>
<div class="pair">${p.recommendations.map(r=>`<article class="letter"><h3>${r.name}</h3><b>${r.title}</b><blockquote>“${r.quote}”</blockquote><a target="_blank" rel="noopener" href="${r.file}">View recommendation letter ↗</a></article>`).join('')}</div></div></section>
<section id="experience"><div class="wrap">${label('03','Experience')}<h2>Professional experience</h2>
${p.experience.map((j,i)=>`<article class="job"><div><small>${j.dates.replace(' - ',' – ')}</small><h3>${j.title}</h3><b>${j.company}</b>${i?'':'<p>Joined in management reporting and mine planning. My responsibilities later included payroll and financial analysis.</p>'}</div><ul>${j.points.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('')}</div></section>
<section id="projects" class="dark"><div class="wrap">${label('04','Case studies')}<h2>Financial decisions in practice</h2>
<p>Seven interactive examples use fictional data. Change an assumption to see what happens to the forecast. The figures below show the base case.</p>
<div class="trio">${feature(0,'When does a project break even?','USD 1,832 / oz','The gold price needed to recover the investment at a 10% discount rate.')}${feature(1,'Did lower spending mean savings?','SAR 80,600','Spending above the allowance for actual output, despite coming in under the original budget.')}${feature(3,'What reduced operating margin?','SAR 7.99 million','The estimated drop in margin. Lower plant throughput explains most of the production shortfall.')}</div>
<details><summary>Explore all seven case studies</summary>${cases.map((c,n)=>`<a href="${url(n)}"><span>0${n+1} &nbsp; ${c[1]}</span> →</a>`).join('')}</details>
<div class="actions"><a class="btn" href="assets/Maaz_Finance_Mining_Project_Case_Studies.pdf?v=23">Worked examples · PDF ↓</a><a class="btn" download href="assets/Maaz_Finance_Mining_Synthetic_Models.xlsx?v=23">Financial models · Excel ↓</a></div></div></section>
<section><div class="wrap">${label('05','Analytical approach')}<h2>How I evaluate a business decision</h2><div class="steps">${[['Define the decision','Agree on the target, time period and constraints with the people doing the work.'],['Check the data','Reconcile activity records with costs and check missing or duplicated entries.'],['Test alternatives','Separate volume and price effects, then compare the cost and cash impact of each option.'],['Review the outcome','Present the trade-offs, document the assumptions and compare actual results with the forecast.']].map(([t,d],i)=>`<div><small>0${i+1}</small><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="tint" id="skills"><div class="wrap split"><div>${label('06','Capabilities')}<h2>Finance and analytical skills</h2>
${[['Financial planning','Operating budgets, scenario modelling, forecasting and variance analysis'],['Investment appraisal','Cash flow modelling, net present value, internal rate of return and sensitivity analysis'],['Operational finance','Unit costs, productivity, capacity and workforce analysis'],['Reporting and automation','Advanced Excel, Power BI, Power Query, DAX, Microsoft Forms and Power Automate']].map(([t,d])=>`<div class="skill"><b>${t}</b><br>${d}</div>`).join('')}</div>
<div><div class="box"><h3>Education</h3><p><b>Bachelor of Commerce (Honours)</b><br>Aligarh Muslim University · 2026<br>First Division</p><p>Diploma in Computer Finance Accounting</p></div><div class="box"><h3>Languages</h3><p>English · Professional working proficiency<br>Hindi and Urdu · Native<br>Arabic · Basic</p></div></div></div></section>
<section class="dark" id="contact"><div class="wrap">${label('07','Contact')}<h2>Let’s talk about your finance team</h2><p>${p.contactText}</p><div class="actions"><a href="mailto:${p.email}">${p.email}</a><a href="${p.linkedin}">LinkedIn ↗</a>${action}</div></div></section></main>`
const btn=document.querySelector('#menu'),nav=document.querySelector('nav')
function toggle(on){nav.classList.toggle('open',on);btn.setAttribute('aria-expanded',on);btn.innerText=on?'Close ×':'Menu ☰'}
btn.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==btn)toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);btn.focus()}})
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
})()