(function(){
const n=Number(document.body.dataset.id),c=cases[n],q=id=>document.getElementById(id);
document.querySelector("main").innerHTML=`
<div class="intro"><div class="kicker">CASE 0${n+1} &nbsp; / &nbsp; ${c[0]} &nbsp; / &nbsp; Synthetic data</div>
<h1>${c[1]}</h1><h2>${c[2]}</h2><p>${c[3]}</p></div>
<div class="controls"><div id="presets">${['Base case',c[7],c[8]].map((s,k)=>`<button data-s="${k}">${s}</button>`).join('')}</div><button id="csv">Export CSV ↓</button></div>
<div class="workspace"><aside><div class="labelrow"><h2>Assumptions</h2><button id="reset">Reset</button></div>
<form id="inputs">${defs[n].map(([k,l,v])=>`<label>${l}${k==='approved'?'<select id="approved"><option value="0">Pending</option><option value="1">Approved</option></select>':`<input type="number" id="${k}" min="${k==='years'?2:['fx','days'].includes(k)?1:0}" max="${k==='years'?20:k==='days'?31:l.includes('%')?100:1e10}" step="${['years','days','missing','duplicates','rigs'].includes(k)?1:'any'}" value="${v}" required>`}</label>`).join('')}</form></aside>
<section><div id="error" role="alert"></div><div id="output"></div>
<article><h2>Method</h2><p>${c[4]}</p>${n===0?'<p>Net present value (NPV) measures value after deducting the initial investment. The internal rate of return (IRR) is the discount rate that brings NPV to zero. A troy ounce contains 31.1035 grams.</p><p>Depreciation spreads initial and sustaining capital over the mine life. Tax applies only to positive operating profit. The sustaining cost includes mining, processing, overhead, royalties and sustaining capital per recovered ounce. IRR is shown for conventional cash flows within the search range only.</p>':''}<h2>Management follow-up</h2><p>${c[5]}</p></article></section></div>
<div class="end"><a href="../../assets/Maaz_Finance_Mining_Synthetic_Models.xlsx?v=23" download>Excel workbook ↓</a><a href="../../assets/Maaz_Finance_Mining_Project_Case_Studies.pdf?v=23#page=${n+1}">Worked example · PDF</a></div><div class="end"><a href="../../#projects">← All case studies</a><a href="../${slugs[(n+1)%7]}/">Next · ${cases[(n+1)%7][1]} →</a></div>`;
const columns=['y','ore','waste','feed','ounces','revenue','mineCost','plantCost','royalty','ebitda','tax','flow','cumulative'],names=['Year','Ore Mt','Waste Mt','Feed Mt','Gold oz','Revenue','Mining','Plant','Royalty','EBITDA','Tax','FCF','Cumulative'];
let csv=[];
function run(){
 const i=Object.fromEntries(defs[n].map(([k])=>[k,Number(q(k).value)]));
 const err=defs[n].find(([k])=>!q(k).validity.valid);
 let error=err?`Check ${err[1]}. Enter a value from ${q(err[0]).min} to ${q(err[0]).max}${q(err[0]).step==='1'?' in whole numbers':''}.`:n===5&&i.worked>i.days?'Paid days cannot exceed calendar days.':'';
 q("error").textContent=error;q("csv").disabled=!!error;
 if(error){q('output').innerHTML='';return}
 const r=analyse(n,i);
 const annual=r.annual.map(x=>columns.map(k=>+x[k].toFixed(4)));
 q('output').innerHTML=`
 <div class="metrics">${r.rows.slice(0,4).map(([l,v,u])=>`<div class="${['Spending variance','Budget remaining','Margin impact','Project NPV','Release decision'].includes(l)?(v==='Hold'||(l==='Spending variance'?parseFloat(v)>0:parseFloat(v)<0)?'bad':v==='Ready'||parseFloat(v)!==0?'good':''):''}">${l}<strong>${v}</strong><small>${u}</small></div>`).join('')}</div>
 <div class="readout" aria-live="polite"><b>What the numbers mean</b><p>${r.note}</p></div>
 ${chart(n,r)}<article><h2>Supporting figures</h2><table>${r.rows.slice(4).map(([l,v,u])=>`<tr><th>${l}</th><td>${v} ${u}</td></tr>`).join('')}</table>
 ${n===6?'<p>Each pass represents one completed check. Hold means the check is incomplete or blocked.</p>':''}</article>
 ${n===0?`<article><h2>Annual cash flow</h2><p>SAR millions unless indicated. Year 0 outflow of SAR ${fmt(i.capex,2)}m is included in cumulative cash flow.</p><div class="scroll" tabindex="0"><table><tr>${names.map(l=>`<th>${l}</th>`).join('')}</tr>${annual.map(row=>`<tr>${row.map((v,j)=>`<td>${fmt(v,j===0||j===4?0:2)}</td>`).join('')}</tr>`).join('')}</table></div></article>`:''}`;
 csv=[[c[1],'Synthetic scenario'],['Assumptions','Value'],...defs[n].map(([k,l])=>[l,i[k]]),[],['Measure','Result','Unit'],...r.rows,[],[c[6]],...r.bars,[],[r.note],...(n===0?[['Annual cash flows in SAR millions'],names,...annual]:[])];
}
function preset(k){let i={...base(n),...alternatives[n][k-1]};for(let key of Object.keys(i))q(key).value=i[key];document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===k));run()}
q('inputs').oninput=e=>{if(n===6&&e.target.id!=='approved')q('approved').value=0;document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',false));run()};
q('inputs').onsubmit=e=>e.preventDefault();q("reset").onclick=()=>preset(0);document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>preset(+b.dataset.s));
q("csv").onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=slugs[n]+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
preset(0)
})();