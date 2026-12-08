(()=>{
const K='myhr.data.v1',$=s=>document.querySelector(s);
const today=()=>new Date().toISOString().slice(0,10),uid=()=>Math.random().toString(36).slice(2,9);
const seed=()=>({emp:[{id:'e1',name:'Ayesha Khan',dept:'Finance',role:'Accountant',salary:90000},{id:'e2',name:'Bilal Ahmed',dept:'IT',role:'Network Admin',salary:120000},{id:'e3',name:'Sara Malik',dept:'HR',role:'HR Officer',salary:85000}],att:[],leave:[],jobs:[{id:'j1',title:'Sales Executive',dept:'Sales'}],cands:[{id:'c1',name:'Hamza Ali',job:'j1',stage:'Applied'}],exp:[],ded:{}});
let D;try{D=JSON.parse(localStorage.getItem(K))}catch(e){}D=D||seed();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=id=>(D.emp.find(e=>e.id==id)||{name:'Unknown'}).name;
const opts=(l,v=x=>x.id,t=x=>x.name)=>l.map(x=>`<option value="${esc(v(x))}">${esc(t(x))}</option>`).join('');
const inp=(n,ph,t='text')=>`<input name="${n}" type="${t}" placeholder="${ph}" aria-label="${ph}" required${t=='number'?' min="0"':''}>`;
const sel=(n,l,lab)=>`<select name="${n}" aria-label="${lab}">${l}</select>`;
const tbl=(h,r)=>`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.length?r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${h.length}" class="muted">Nothing here yet.</td></tr>`}</tbody></table></div>`;
const bt=(a,id,t,c='')=>`<button class="b ${c}" data-act="${a}" data-id="${id}">${t}</button>`;
const STAGES=['Applied','Interview','Offer','Hired'],E=()=>sel('emp',opts(D.emp),'Employee');
const T={employees:'Employee management',attendance:'Attendance',leave:'Leave management',payroll:'Payroll',recruitment:'Recruitment',expenses:'Expenses',reports:'Reports'};
const P={
employees:()=>`<form class="f" data-form="emp">${inp('name','Full name')}${inp('dept','Department')}${inp('role','Role')}${inp('salary','Monthly salary','number')}<button class="b p">Add employee</button></form><input id="q" class="s" placeholder="Search employees" aria-label="Search employees">`+tbl(['Name','Department','Role','Salary (PKR)',''],D.emp.map(e=>[esc(e.name),esc(e.dept),esc(e.role),Number(e.salary).toLocaleString(),bt('del-emp',e.id,'Remove','d')])),
attendance:()=>`<form class="f" data-form="att">${E()}<button class="b p" name="do" value="in">Check in</button><button class="b" name="do" value="out">Check out</button></form><h2>Today</h2>`+tbl(['Employee','Date','In','Out'],D.att.filter(a=>a.date==today()).map(a=>[esc(nm(a.emp)),a.date,a.in||'-',a.out||'-'])),
leave:()=>`<form class="f" data-form="leave">${E()}${sel('type','<option>Annual</option><option>Sick</option><option>Casual</option>','Leave type')}<input name="from" type="date" aria-label="From date" required><input name="to" type="date" aria-label="To date" required><button class="b p">Request leave</button></form>`+tbl(['Employee','Type','From','To','Status',''],D.leave.map(l=>[esc(nm(l.emp)),l.type,l.from,l.to,l.status,l.status=='Pending'?bt('lv-ok',l.id,'Approve','p')+bt('lv-no',l.id,'Reject','d'):''])),
payroll:()=>`<h2>${new Date().toLocaleString('en',{month:'long',year:'numeric'})}</h2>`+tbl(['Employee','Base (PKR)','Deduction (PKR)','Net (PKR)'],D.emp.map(e=>{const d=+D.ded[e.id]||0;return[esc(e.name),Number(e.salary).toLocaleString(),`<input type="number" min="0" value="${d}" data-ded="${e.id}" aria-label="Deduction for ${esc(e.name)}">`,(e.salary-d).toLocaleString()]})),
recruitment:()=>`<form class="f" data-form="job">${inp('title','Job title')}${inp('dept','Department')}<button class="b p">Add opening</button></form>`+tbl(['Opening','Department'],D.jobs.map(j=>[esc(j.title),esc(j.dept)]))+`<h2>Candidates</h2><form class="f" data-form="cand">${inp('name','Candidate name')}${sel('job',opts(D.jobs,j=>j.id,j=>j.title),'Opening')}<button class="b p">Add candidate</button></form>`+tbl(['Candidate','Opening','Stage'],D.cands.map(c=>[esc(c.name),esc((D.jobs.find(j=>j.id==c.job)||{title:'-'}).title),`<select data-stage="${c.id}" aria-label="Stage for ${esc(c.name)}">${STAGES.map(s=>`<option${s==c.stage?' selected':''}>${s}</option>`).join('')}</select>`])),
expenses:()=>`<form class="f" data-form="exp">${E()}${inp('desc','Description')}${inp('amount','Amount (PKR)','number')}<button class="b p">Submit claim</button></form>`+tbl(['Employee','Description','Amount','Status',''],D.exp.map(x=>[esc(nm(x.emp)),esc(x.desc),Number(x.amount).toLocaleString(),x.status,x.status=='Pending'?bt('ex-ok',x.id,'Approve','p')+bt('ex-no',x.id,'Reject','d'):x.status=='Approved'?bt('ex-paid',x.id,'Mark paid'):''])),
reports:()=>{const c=(n,l)=>`<div class="card"><b>${n}</b>${l}</div>`,dep={};D.emp.forEach(e=>dep[e.dept]=(dep[e.dept]||0)+1);return`<div class="cards">${c(D.emp.length,'Employees')}${c(D.att.filter(a=>a.date==today()).length,'Checked in today')}${c(D.leave.filter(l=>l.status=='Pending').length,'Pending leave')}${c(D.jobs.length,'Open positions')}${c(D.exp.filter(x=>x.status=='Pending').length,'Pending expenses')}</div><button class="b p" data-act="csv">Export employees (CSV)</button><h2>Headcount by department</h2>`+tbl(['Department','Employees'],Object.entries(dep).map(([k,v])=>[esc(k),v]))}};
const NAV=[['index.html','Home'],...Object.keys(T).map(k=>[k+'.html',T[k].replace('Employee management','Employees').replace('Leave management','Leave')])];
let first=true;
function count(){document.querySelectorAll('.cards b').forEach(b=>{const n=+b.textContent;if(!n||n>1e6)return;let i=0;const s=Math.max(1,Math.ceil(n/20));b.textContent=0;const t=setInterval(()=>{i=Math.min(n,i+s);b.textContent=i;if(i>=n)clearInterval(t)},35)})}
function render(){const p=document.body.dataset.page;$('#app').className=first?'enter':'';$('#app').innerHTML=`<aside class="side"><a class="logo" href="index.html"><img src="assets/logo.svg" alt="" width="36" height="36"><span class="lt">My<span> HR</span></span></a><nav aria-label="Main">${NAV.map(([h,t])=>`<a href="${h}"${h==p+'.html'?' aria-current="page"':''}>${t}</a>`).join('')}</nav></aside><main><h1>${T[p]}</h1><p class="muted">Sample data, stored only in this browser.</p>${P[p]()}</main>`;if(first&&!matchMedia('(prefers-reduced-motion: reduce)').matches)count();first=false}
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const v=Object.fromEntries(new FormData(f)),k=f.dataset.form,t=today(),now=new Date().toTimeString().slice(0,5);
if(k=='emp')D.emp.push({id:uid(),name:v.name,dept:v.dept,role:v.role,salary:+v.salary});
if(k=='att'&&v.emp){const r=D.att.find(a=>a.emp==v.emp&&a.date==t),a=e.submitter&&e.submitter.value;if(a=='in'&&!r)D.att.push({id:uid(),emp:v.emp,date:t,in:now});if(a=='out'&&r)r.out=now}
if(k=='leave'&&v.emp)D.leave.push({id:uid(),emp:v.emp,type:v.type,from:v.from,to:v.to,status:'Pending'});
if(k=='job')D.jobs.push({id:uid(),title:v.title,dept:v.dept});
if(k=='cand'&&v.job)D.cands.push({id:uid(),name:v.name,job:v.job,stage:'Applied'});
if(k=='exp'&&v.emp)D.exp.push({id:uid(),emp:v.emp,desc:v.desc,amount:+v.amount,status:'Pending'});
save();render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id,S={'lv-ok':'Approved','lv-no':'Rejected','ex-ok':'Approved','ex-no':'Rejected','ex-paid':'Paid'};
if(a=='del-emp')D.emp=D.emp.filter(x=>x.id!=id);
if(a.startsWith('lv'))D.leave.find(x=>x.id==id).status=S[a];
if(a.startsWith('ex'))D.exp.find(x=>x.id==id).status=S[a];
if(a=='csv'){const q=s=>'"'+String(s).replace(/"/g,'""')+'"',r=[['Name','Department','Role','Salary'],...D.emp.map(x=>[x.name,x.dept,x.role,x.salary])].map(x=>x.map(q).join(',')).join('\n'),l=document.createElement('a');l.href=URL.createObjectURL(new Blob([r],{type:'text/csv'}));l.download='employees.csv';l.click();return}
save();render()});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.ded){D.ded[t.dataset.ded]=+t.value||0}else if(t.dataset.stage){D.cands.find(c=>c.id==t.dataset.stage).stage=t.value}else return;save();render()});
document.addEventListener('input',e=>{if(e.target.id!='q')return;const q=e.target.value.toLowerCase();document.querySelectorAll('tbody tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(q))});
render();
})();
