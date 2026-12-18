(function(){
"use strict";
/* ---------- constants (2026 tax year) ---------- */
const LIMS={
  2011:{std:5800,exempt:3700,noQbi:true,ssRate:.042,br:[[8500,.10],[34500,.15],[83600,.25],[174400,.28],[379150,.33],[Infinity,.35]],
    k401:16500,c50:5500,c60:5500,total:49000,ssBase:106800,hsaSelf:3050,hsaFam:6150,hsaCatch:1000},
  2012:{std:5950,exempt:3800,noQbi:true,ssRate:.042,br:[[8700,.10],[35350,.15],[85650,.25],[178650,.28],[388350,.33],[Infinity,.35]],
    k401:17000,c50:5500,c60:5500,total:50000,ssBase:110100,hsaSelf:3100,hsaFam:6250,hsaCatch:1000},
  2013:{std:6100,exempt:3900,noQbi:true,br:[[8925,.10],[36250,.15],[87850,.25],[183250,.28],[398350,.33],[400000,.35],[Infinity,.396]],
    k401:17500,c50:5500,c60:5500,total:51000,ssBase:113700,hsaSelf:3250,hsaFam:6450,hsaCatch:1000},
  2014:{std:6200,exempt:3950,noQbi:true,br:[[9075,.10],[36900,.15],[89350,.25],[186350,.28],[405100,.33],[406750,.35],[Infinity,.396]],
    k401:17500,c50:5500,c60:5500,total:52000,ssBase:117000,hsaSelf:3300,hsaFam:6550,hsaCatch:1000},
  2015:{std:6300,exempt:4000,noQbi:true,br:[[9225,.10],[37450,.15],[90750,.25],[189300,.28],[411500,.33],[413200,.35],[Infinity,.396]],
    k401:18000,c50:6000,c60:6000,total:53000,ssBase:118500,hsaSelf:3350,hsaFam:6650,hsaCatch:1000},
  2016:{std:6300,exempt:4050,noQbi:true,br:[[9275,.10],[37650,.15],[91150,.25],[190150,.28],[413350,.33],[415050,.35],[Infinity,.396]],
    k401:18000,c50:6000,c60:6000,total:53000,ssBase:118500,hsaSelf:3350,hsaFam:6750,hsaCatch:1000},
  2017:{std:6350,exempt:4050,noQbi:true,br:[[9325,.10],[37950,.15],[91900,.25],[191650,.28],[416700,.33],[418400,.35],[Infinity,.396]],
    k401:18000,c50:6000,c60:6000,total:54000,ssBase:127200,hsaSelf:3400,hsaFam:6750,hsaCatch:1000},
  2018:{std:12000,br:[[9525,.10],[38700,.12],[82500,.22],[157500,.24],[200000,.32],[500000,.35],[Infinity,.37]],
    k401:18500,c50:6000,c60:6000,total:55000,ssBase:128400,hsaSelf:3450,hsaFam:6900,hsaCatch:1000},
  2019:{std:12200,br:[[9700,.10],[39475,.12],[84200,.22],[160725,.24],[204100,.32],[510300,.35],[Infinity,.37]],
    k401:19000,c50:6000,c60:6000,total:56000,ssBase:132900,hsaSelf:3500,hsaFam:7000,hsaCatch:1000},
  2020:{std:12400,br:[[9875,.10],[40125,.12],[85525,.22],[163300,.24],[207350,.32],[518400,.35],[Infinity,.37]],
    k401:19500,c50:6500,c60:6500,total:57000,ssBase:137700,hsaSelf:3550,hsaFam:7100,hsaCatch:1000},
  2021:{std:12550,br:[[9950,.10],[40525,.12],[86375,.22],[164925,.24],[209425,.32],[523600,.35],[Infinity,.37]],
    k401:19500,c50:6500,c60:6500,total:58000,ssBase:142800,hsaSelf:3600,hsaFam:7200,hsaCatch:1000},
  2022:{std:12950,br:[[10275,.10],[41775,.12],[89075,.22],[170050,.24],[215950,.32],[539900,.35],[Infinity,.37]],
    k401:20500,c50:6500,c60:6500,total:61000,ssBase:147000,hsaSelf:3650,hsaFam:7300,hsaCatch:1000},
  2023:{std:13850,br:[[11000,.10],[44725,.12],[95375,.22],[182100,.24],[231250,.32],[578125,.35],[Infinity,.37]],
    k401:22500,c50:7500,c60:7500,total:66000,ssBase:160200,hsaSelf:3850,hsaFam:7750,hsaCatch:1000},
  2024:{std:14600,br:[[11600,.10],[47150,.12],[100525,.22],[191950,.24],[243725,.32],[609350,.35],[Infinity,.37]],
    k401:23000,c50:7500,c60:7500,total:69000,ssBase:168600,hsaSelf:4150,hsaFam:8300,hsaCatch:1000},
  2025:{std:15750,br:[[11925,.10],[48475,.12],[103350,.22],[197300,.24],[250525,.32],[626350,.35],[Infinity,.37]],
    k401:23500,c50:7500,c60:11250,total:70000,ssBase:176100,hsaSelf:4300,hsaFam:8550,hsaCatch:1000},
  2026:{std:16100,br:[[12400,.10],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[Infinity,.37]],
    k401:24500,c50:8000,c60:11250,total:72000,ssBase:184500,hsaSelf:4400,hsaFam:8750,hsaCatch:1000}};
/* 2027: IRS Notice 2026-66 (401k), Rev. Proc. 2026-24 (HSA), Rev. Proc. 2026-35 (brackets, standard deduction), SSA 2027 fact sheet (wage base). */
/* Ohio flat rate for bonuses and other supplemental wages (Ohio Dept. of Taxation, 2026 withholding guidance). */
LIMS[2026].ohSupp=.0275;
LIMS[2027]=Object.assign({},LIMS[2026],{std:16600,br:[[12800,.10],[52025,.12],[109125,.22],[208325,.24],[264550,.32],[661375,.35],[Infinity,.37]],
  k401:25500,c50:8500,c60:11750,total:75000,ssBase:192300,hsaSelf:4500,hsaFam:9000,hsaCatch:1000});
/* SECURE 2.0 Roth catch-up: catch-ups in the listed year must be Roth if the prior year's Social Security wages (W-2 Box 3) passed this line */
LIMS[2026].rcT=150000;LIMS[2027].rcT=155000;
const limYears=Object.keys(LIMS).map(Number).sort();
const limFor=y=>LIMS[y]||LIMS[limYears.filter(k=>k<=y).pop()||limYears[0]];
let LIM=limFor(2026);
let SSR=.062;const pctS=()=>(SSR*100).toFixed(1)+"%";
const KEY="pxr.v1";

/* ---------- no built-in data: stubs live only in this browser ---------- */
const SEED_VERSION=0;
const SEED=[];


/* ---------- state ---------- */
let state={stubs:[],settings:{age:40,seProfit:0,otherInc:0,estPaid:0},mode:"ytd",year:null};
const skey=s=>s.payDate+(s.kind==="Additional"?"b"+(s.seq||""):"a");
const stubCmp=(x,y)=>{if(x.payDate!==y.payDate)return x.payDate<y.payDate?-1:1;
  const nx=x.net&&x.net.ytd,ny=y.net&&y.net.ytd;
  if((x.employer||"")===(y.employer||"")&&typeof nx==="number"&&typeof ny==="number"&&Math.abs(nx-ny)>0.005)return nx-ny;
  const a=skey(x),b=skey(y);return a<b?-1:a>b?1:0};
const sortStubs=a=>a.sort(stubCmp);
/* a stub needs a real pay date and an item list, or rendering breaks */
const okStub=s=>s&&typeof s==="object"&&/^\d{4}-\d\d-\d\d$/.test(s.payDate||"")&&Array.isArray(s.items);
function load(){
  let stored=null;try{const r=localStorage.getItem(KEY);if(r)stored=JSON.parse(r)}catch(e){}
  if(stored&&Array.isArray(stored.stubs)){state.stubs=stored.stubs.filter(okStub);Object.assign(state.settings,stored.settings||{})}
  if((state.settings.seedVersion||0)<SEED_VERSION){
    const have=new Set(state.stubs.map(skey));
    for(const s of SEED)if(!have.has(skey(s)))state.stubs.push(JSON.parse(JSON.stringify(s)));
    state.settings.seedVersion=SEED_VERSION;sortStubs(state.stubs);save();
  }
}
function save(){memoClear();try{localStorage.setItem(KEY,JSON.stringify({stubs:pureStubs(),settings:state.settings}))}catch(e){}}

/* ---------- per-year settings ---------- */
const ageFor=y=>{const a=+state.settings.age||0;const ay=+state.settings.ageYear||2026;return a?a-(ay-y):0};
/* itemized deductions and credits: what you entered for that year, or else last year's, carried forward */
function dedCr(y){const T=state.settings.tax||{},pick=k=>{for(let yy=y;yy>=y-1;yy--){const v=T[yy]&&T[yy][k];if(v!=null&&v!==""&&isFinite(+v))return{v:+v,from:yy}}return{v:0,from:null}};return{item:pick("itemDed"),cr:pick("credits")}}
function taxIn(y){const t=(state.settings.tax||{})[y];if(t)return t;if(y===(+state.settings.ageYear||2026))return{seProfit:+state.settings.seProfit||0,otherInc:+state.settings.otherInc||0,estPaid:+state.settings.estPaid||0};return{seProfit:0,otherInc:0,estPaid:0}}

/* ---------- utils ---------- */
const $=id=>document.getElementById(id);
const r2=n=>Math.round(n*100)/100;
/* ---------- estimated employer 401(k) for checks before the stubs listed it ---------- */
const EST_ER=[["401K Match",.03],["401K Pension Safe Harbor",.03],["401K Pension LT 45",.02]];
let estFrom=null;
function applyEst(){
  for(const s of state.stubs)if(s.items.some(i=>i.est))s.items=s.items.filter(i=>!i.est);
  estFrom=state.stubs.filter(s=>s.items.some(i=>i.sec==="memo"&&/401|PENSION|MATCH|HARBOR/i.test(i.label)&&+i.cur>0)).map(s=>s.payDate).sort()[0]||null;
  if(!estFrom)return;const ytd={};
  for(const s of [...state.stubs].sort((a,b)=>a.payDate<b.payDate?-1:a.payDate>b.payDate?1:0)){
    if(s.payDate>=estFrom)break;
    const base=r2(s.items.filter(i=>i.sec==="earnings"&&!/NON\s*PENS/i.test(i.label)).reduce((a,i)=>a+(+i.cur||0),0));
    if(!(base>0))continue;const y=s.payDate.slice(0,4);
    for(const[l,p]of EST_ER){const c=r2(base*p),k=y+l;ytd[k]=r2((ytd[k]||0)+c);s.items.push({sec:"memo",label:l,cur:c,ytd:ytd[k],est:true})}
  }
}
const pureStubs=()=>state.stubs.map(s=>s.items.some(i=>i.est)?Object.assign({},s,{items:s.items.filter(i=>!i.est)}):s);
const hasEst=(ys,lab)=>ys.some(s=>s.items.some(i=>i.est&&(!lab||i.label===lab)));
const estNote=()=>`* Estimated. Stubs before ${estFrom?nice(estFrom)+", "+estFrom.slice(0,4):"Apr 2014"} don't list employer 401(k) money, so the app adds 3% match, 3% safe harbor and 2% pension on pay (not counting non-pension pay).`;
/* privacy: hide every dollar amount (percentages stay) */
let HIDE=false;try{HIDE=!!(JSON.parse(localStorage.getItem("pxr.ui")||"{}")||{}).hide}catch(e){}
const MASK="$*****";
/* per-render cache: model(), yoyRow() and payDates() are pure for a given set of stubs and settings, and get called many times per render */
const MEMO=new Map();const memoClear=()=>MEMO.clear();
const NF2=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),NF0=new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
const fmt=n=>HIDE?MASK:(n<0?"−":"")+"$"+NF2.format(Math.abs(n));
const fmt0=n=>HIDE?MASK:(n<0?"−":"")+"$"+NF0.format(Math.abs(Math.round(n)));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toISO=s=>{const[m,d,y]=s.split("/").map(Number);return y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0")};
const dObj=iso=>{const[y,m,d]=iso.split("-").map(Number);return new Date(y,m-1,d)};
const isoOf=dt=>dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0")+"-"+String(dt.getDate()).padStart(2,"0");
const addDays=(iso,n)=>{const d=dObj(iso);d.setDate(d.getDate()+n);return isoOf(d)};
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const nice=iso=>{const d=dObj(iso);return MON[d.getMonth()]+" "+d.getDate()};
let todayISO=isoOf(new Date());

/* ---------- collapsible UI ---------- */
const CHEV='<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const UI_DEFAULT={yoyBal:true,yearend:true,yoySave:true,ssben:true,retire:true,nextyr:true,sscap:true,bonusEst:true,whatif:true,yoyEarn:true,yoyPto:true,yoyObl:true,yoyRec:true,yoyComp:true,yoyTfd:true,yoyHour:true,yoyGross:true,yoyRate:true,yoyTax:true,yoy401:true,yoyHealth:true,yoyExtra:true,yoyTbl:true,cal:true,gross:true,checks:false,w2:false,tax:true,savings:true,yoyChecks:true,keep:true,race:true,returns:true,flow:true,add:false,employer:false};
let ui={};try{ui=JSON.parse(localStorage.getItem("pxr.ui")||"{}")||{}}catch(e){ui={}}
const isOpen=k=>k in ui?!!ui[k]:!!UI_DEFAULT[k];
function setOpen(k,v){ui[k]=v;try{localStorage.setItem("pxr.ui",JSON.stringify(ui))}catch(e){}}
function applyPanel(sec,open){sec.classList.toggle("collapsed",!open);const t=sec.querySelector(".tog");if(t)t.setAttribute("aria-expanded",String(open))}
function initPanels(){
  document.querySelectorAll("section.panel[data-k]").forEach(sec=>{
    const k=sec.dataset.k,head=sec.querySelector(".panel-head"),h2=head.querySelector("h2");
    const body=document.createElement("div");body.className="pbody";body.id="pb-"+k;
    [...sec.children].filter(c=>c!==head).forEach(c=>body.appendChild(c));sec.appendChild(body);
    const t=document.createElement("button");t.type="button";t.className="tog";t.setAttribute("aria-controls",body.id);
    t.innerHTML=CHEV+"<span>"+h2.innerHTML+"</span>";h2.innerHTML="";h2.appendChild(t);
    const sum=document.createElement("span");sum.className="sum";sum.id="sum-"+k;head.appendChild(sum);
    applyPanel(sec,isOpen(k));
    t.addEventListener("click",()=>{const open=sec.classList.contains("collapsed");applyPanel(sec,open);setOpen(k,open)});
  });
  document.addEventListener("click",e=>{
    const et=e.target.closest(".er-tog");if(et){const box=et.closest(".er");const open=box.classList.contains("collapsed");box.classList.toggle("collapsed",!open);et.setAttribute("aria-expanded",String(open));setOpen("employer",open);return}
    const g=e.target.closest(".bd-row.grp.can");if(g)toggleGroup(g);
  });
  document.addEventListener("keydown",e=>{const g=e.target.closest&&e.target.closest(".bd-row.grp.can");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();toggleGroup(g)}});
}
function toggleGroup(g){const w=g.closest(".er-group");const open=!w.classList.contains("open");w.classList.toggle("open",open);g.setAttribute("aria-expanded",String(open));setOpen(g.dataset.g,open)}
function grpRow(key,color,name,amt,pct,hasSubs){
  const open=hasSubs&&isOpen(key);
  return`<div class="er-group${open?" open":""}"><div class="bd-row grp${hasSubs?" can":""}"${hasSubs?` role="button" tabindex="0" aria-expanded="${open}" data-g="${key}"`:""}><span class="sw" style="background:var(${color})"></span><span class="lbl">${name}${hasSubs?CHEV:""}</span><span class="num">${amt}</span><span class="num pct">${pct}</span></div>`;
}
const setSum=(k,h)=>{const e=$("sum-"+k);if(e)e.innerHTML=h};

/* ---------- classifiers ---------- */
const isFed=i=>i.sec==="taxes"&&/\bFED|FEDERAL|\bFIT\b/i.test(i.label);
const isSS=i=>i.sec==="taxes"&&/SOC|OASDI|\bSS\b|SOCIAL/i.test(i.label);
const isMedi=i=>i.sec==="taxes"&&/\bMED|MEDICARE/i.test(i.label);
const isStateLocal=i=>i.sec==="taxes"&&!isFed(i)&&!isSS(i)&&!isMedi(i);
const isLoan=i=>(i.sec==="pretax"||i.sec==="posttax")&&/401L|LOAN/i.test(i.label);
const isRet=i=>(i.sec==="pretax"||i.sec==="posttax")&&/401|403|457|ROTH|RETIRE/i.test(i.label)&&!isLoan(i);
const isPreRet=i=>i.sec==="pretax"&&/401|403|457|RETIRE/i.test(i.label)&&!/ROTH/i.test(i.label)&&!isLoan(i);
const isRoth=i=>(i.sec==="pretax"||i.sec==="posttax")&&/ROTH/i.test(i.label)&&!isLoan(i);
const isDefer=i=>isPreRet(i)||isRoth(i);
const isSec125=i=>i.sec==="pretax"&&!isPreRet(i);
/* taxable perks your employer gives (gift cards etc.); the life-insurance imputed value is left out because Basic Life already counts its cost */
const isGtl=i=>i.sec==="taxable"&&/GRP\s*LF|GTL|GROUP\s*TERM|\bLIFE\b|\bLF\b/i.test(i.label);
const isPerk=i=>i.sec==="taxable"&&!isGtl(i);
/* employer payroll taxes, estimated: Social Security match (same as yours), Medicare match at 1.45%, federal unemployment 0.6% of the first $7,000 */
/* Ohio unemployment: employer pays its own rate on the first $9,000 ($9,500 in 2018-19). Exact yearly amounts come from the
   employer's total-compensation statement, typed in by the user and kept in settings (never in this code). */
/* employer lines that never had a current amount in the year are year-to-date carry-ins from a payroll conversion, not pay */
const erLive=m=>{const live=new Set(m.ys.flatMap(x=>x.items).filter(i=>(i.sec==="memo"||i.sec==="taxable")&&Math.abs(+i.cur||0)>0.004).map(i=>i.sec+"|"+i.label));return i=>live.has(i.sec+"|"+i.label)};
const ohBase=y=>y===2018||y===2019?9500:9000;
const ohUt=v=>v&&typeof v==="object"?+v.ut:+v||0,ohTot=v=>v&&typeof v==="object"?+v.tot:+v||0;
function ohRate(y){const o0=state.settings.ohUt||{},o={};for(const k in o0)o[k]=ohUt(o0[k]);const ks=Object.keys(o).map(Number).filter(k=>o[k]>0);if(!ks.length)return null;
  const near=ks.sort((a,b)=>Math.abs(a-y)-Math.abs(b-y)||b-a)[0];return{y:near,rate:o[near]/ohBase(near)/(near===y&&ohEmps(near)>1?ohEmps(near):1),exact:near===y}}
const ohEmps=y=>new Set(state.stubs.filter(s=>s.payDate.startsWith(y+"")).map(s=>s.employer||"")).size||1;
function erTaxes(m,f){const W=g=>r2(m.val(i=>i.sec==="earnings"||i.sec==="taxable",g)-m.val(isSec125,g));
  const ss=m.val(isSS,f),w=W(f),med=r2(w*.0145),y=+((m.latest||m.ys[0]||{payDate:"0"}).payDate.slice(0,4)),yw=W("ytd"),ne=Math.max(1,m.lastByEmp?m.lastByEmp.length:1);
  /* federal unemployment and Ohio unemployment are per employer: each one pays on its own first wages */
  const firstPart=(cap)=>f==="cur"?Math.max(0,Math.min(cap,yw)-Math.min(cap,Math.max(0,yw-w))):Math.min(cap*ne,w);
  const futa=r2(firstPart(7000)*.006);
  const oh=state.settings.ohUt||{},B=ohBase(y);let suta=0,sutaEst=false;
  if(ohTot(oh[y])>0&&f!=="cur"&&(!m.remaining||f==="proj"||yw>=B*ne))suta=f==="ytd"&&yw<B*ne?r2(ohTot(oh[y])*yw/(B*ne)):ohTot(oh[y]);
  else{const r=ohRate(y);if(r){suta=r2(firstPart(B)*r.rate);sutaEst=!r.exact}}
  const sutaOther=!!(oh[y]&&typeof oh[y]==="object"&&oh[y].tot>oh[y].ut+0.004);return{ss,med,futa,suta,sutaEst,sutaOther,tot:r2(ss+med+futa+suta)}}
const isHSA=i=>i.sec!=="memo"&&/HSA/i.test(i.label);
const isHSAer=i=>i.sec==="memo"&&/HSA/i.test(i.label);
const isChild=i=>(i.sec==="pretax"||i.sec==="posttax")&&/CHILD|CHLD/i.test(i.label);
const PTO_T=[["vac","Vacation",/VAC|\bPTO\b/i,"--c-net"],["hol","Holiday",/HOLIDAY/i,"--c-ret"],["per","Personal",/PERSONAL/i,"--c-k-p45"],["sick","Sick",/SICK/i,"--c-health"],["ber","Bereavement",/BEREAV/i,"--c-state"]];
const ptoType=i=>i.sec==="earnings"?(PTO_T.find(t=>t[2].test(i.label))||[null])[0]:null;
const stubPto=s=>{const out={};const b=(s.payRate&&(s.payRate<500?s.payRate*2080:s.payRate*(/^semi/i.test(s.freq||"")?24:26)))||0;if(!b)return out;const hr=b/2080;
  for(const i of s.items){const t=ptoType(i);if(!t||!(i.cur>0))continue;const o=out[t]||(out[t]={h:0,d:0});o.h+=i.cur/hr;o.d+=i.cur}return out};
const isFSA=i=>(i.sec==="pretax"||i.sec==="posttax")&&/\bFSA\b|FLEX SPEND/i.test(i.label);
const isHSAall=i=>isHSA(i)||isHSAer(i);
const isErRet=i=>i.sec==="memo"&&/401|403|PENSION|MATCH|HARBOR|PROFIT|RETIRE/i.test(i.label);
const isMatch=i=>i.sec==="memo"&&/MATCH/i.test(i.label);
const isLife=i=>i.sec==="taxable"&&/LIFE|\bLF\b|GTL/i.test(i.label);

/* ---------- employer groups: a name change with continuing YTD is the same employer ---------- */
function empGroups(ys){
  const g=new Map(),alias={};let prev=null;
  for(const s of ys){
    const name=s.employer||"";
    if(!(name in alias)){
      const cont=prev&&(prev.employer||"")!==name&&s.net&&prev.net&&s.net.ytd!=null&&prev.net.ytd!=null&&Math.abs(prev.net.ytd+(s.net.cur||0)-s.net.ytd)<0.02&&s.net.ytd>(s.net.cur||0)+0.01;
      alias[name]=cont?alias[prev.employer||""]:name;
      if(cont)s._renamedFrom=prev.employer;
    }
    g.set(s,alias[name]);prev=s;
  }
  return g;
}

/* ---------- year model ---------- */
const isExtra=s=>s.kind==="Additional";
/* Next year before its first check: a forecast from your latest regular check (with Next year's raise), repeated every payday.
   Only the Taxes tab offers it, so its boxes can be filled in ahead of time. Nothing is stored. */
const lastStubYear=()=>state.stubs.reduce((a,s)=>Math.max(a,+s.payDate.slice(0,4)),0);
function forecastStub(y){const regs=sortStubs(state.stubs.filter(s=>s.payDate.slice(0,4)==String(y-1)&&!isExtra(s)));const r=regs[regs.length-1];if(!r)return null;
  const pd=payDates(y).find(d=>d.startsWith(y+""));if(!pd)return null;const f=1+(+state.settings.nextRaise||0)/100;
  const scale=i=>i.sec==="earnings"||isRet(i)||isErRet(i)||isSS(i)||isMedi(i)||isStateLocal(i)||isFed(i);
  /* dated Jan 1 with nothing paid yet, so every payday of the year is still ahead */
  const items=r.items.map(i=>{const cur=r2((+i.cur||0)*(scale(i)?f:1));return Object.assign({},i,{cur,ytd:0})});
  const S=sec=>r2(items.filter(i=>i.sec===sec).reduce((a,i)=>a+i.cur,0)),net=r2(S("earnings")-S("pretax")-S("posttax")-S("taxes"));
  return Object.assign({},r,{payDate:y+"-01-01",kind:"Normal",items,net:{cur:net,ytd:0},virtual:true,from:r.payDate,raise:f-1,firstPay:pd})}
let fcBusy=false,fcMemo=null;
function yearStubs(y){const ys=sortStubs(state.stubs.filter(s=>s.payDate.slice(0,4)==String(y)));
  if(!ys.length&&!fcBusy&&y===lastStubYear()+1){const key=y+"|"+state.stubs.length+"|"+(state.settings.nextRaise||0);
    if(!fcMemo||fcMemo.key!==key){fcBusy=true;try{fcMemo={key,v:forecastStub(y)}}finally{fcBusy=false}}if(fcMemo.v)return[fcMemo.v]}
  return ys}
const isSemi=s=>/^semi/i.test(s.freq||"");
function payDates(y){const k="p"+y;if(!MEMO.has(k))MEMO.set(k,payDatesCalc(y));return MEMO.get(k).slice()}
function payDatesCalc(y){
  const ys=yearStubs(y).filter(s=>!isExtra(s));
  const all=yearStubs(y-1).concat(ys,yearStubs(y+1)).filter(s=>!isExtra(s)).map(s=>s.payDate);
  /* day numbers computed once, so snapping a date to a nearby real payday is cheap */
  const dn=iso=>Math.round(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10))/864e5),allN=all.map(dn);
  const snap=d=>{const n=dn(d),i=allN.findIndex(x=>Math.abs(x-n)<=3);return i>=0?all[i]:d};
  const semi=ys.filter(isSemi),bi=ys.filter(s=>!isSemi(s));
  const out=[];const push=d=>{if(Number(d.slice(0,4))===y&&!out.includes(d))out.push(d)};
  if(semi.length){
    const end=bi.length?bi[0].payDate:(y+1)+"-01-01";
    for(let mo=0;mo<12;mo++)for(const day of[15,new Date(y,mo+1,0).getDate()]){
      const t=new Date(y,mo,day);const wd=t.getDay();if(wd===6)t.setDate(t.getDate()-1);if(wd===0)t.setDate(t.getDate()-2);
      const d=snap(isoOf(t));if(d<end)push(d)}
  }
  if(bi.length||!semi.length){
    const anchor=bi.length?bi[0].payDate:(state.stubs[0]?state.stubs[0].payDate:null);
    if(anchor){const from=semi.length?bi[0].payDate:y+"-01-01";
      let d=anchor;while(d>=from)d=addDays(d,-14);
      for(;d<=(y+1)+"-01-07";d=addDays(d,14)){const r=snap(d);if(r>=from)push(r)}}
  }
  out.sort();
  const f=ys[0];if(f&&f.net&&f.net.cur!=null&&f.net.ytd!=null&&Math.abs(f.net.cur-f.net.ytd)<0.01&&f.net.cur>0)return out.filter(x=>x>=f.payDate);
  return out;
}
function prevLoaded(s,ys){const i=ys.indexOf(s);return i>0?ys[i-1]:null}
function ytdOf(s,item,ys){
  if(item.ytd!=null)return item.ytd;
  let t=0;for(const x of ys){if(x.payDate>s.payDate)break;const m=x.items.find(j=>j.sec===item.sec&&j.label===item.label);if(m)t+=m.cur}return t;
}
/* per-render cache lives with the other helpers (MEMO) */
function model(y,cut){if(cut)return modelCalc(y,cut);const k="m"+y;if(!MEMO.has(k))MEMO.set(k,modelCalc(y));return MEMO.get(k)}
function modelCalc(y,cut){
  let ys=yearStubs(y);const pds=payDates(y);
  if(cut){const k=ys.findIndex(s=>skey(s)===skey(cut));if(k>=0)ys=ys.slice(0,k+1)}
  if(!ys.length)return{ys,pds,latest:null,remaining:0};
  const latest=ys[ys.length-1];const regs=ys.filter(s=>!isExtra(s));const reg=regs.length?regs[regs.length-1]:latest;
  const closed=y<Number(todayISO.slice(0,4));
  const remaining=closed&&!cut?0:pds.filter(d=>d>latest.payDate).length;
  const haveD=new Set(regs.map(s=>s.payDate));
  const partial=!cut&&closed&&pds.some(d=>d>latest.payDate&&!haveD.has(d));
  const grp=empGroups(ys);const emps=[...new Set(ys.map(s=>grp.get(s)))];
  const lastByEmp=emps.map(e=>{const es=ys.filter(s=>grp.get(s)===e);const last=es[es.length-1];return{e:last.employer||e,last,es}});
  const val=(pred,field)=>{let y=0,c=0;
    for(const g of lastByEmp)for(const i of g.last.items)if(pred(i))y+=ytdOf(g.last,i,g.es);
    for(const i of reg.items)if(pred(i))c+=i.cur;
    return r2(field==="cur"?c:field==="ytd"?y:y+c*remaining)};
  return{ys,pds,latest,reg,remaining,val,lastByEmp,grp,partial};
}

/* ---------- parser ---------- */
const MONEY=/\(?-?\$\s?-?[\d,]+\.\d{2}\)?/g;
const money=s=>{const neg=/^\(|-/.test(s.trim());const v=parseFloat(s.replace(/[^\d.]/g,""));return neg?-v:v};
const SECTIONS=[["earnings",/^earnings\b/i],["taxable",/^taxable benefits\b/i],["memo",/^memo info/i],["pretax",/^pre-?\s?tax deductions\b/i],["posttax",/^(post|after)-?\s?tax deductions\b/i],["taxes",/^taxes\b/i],["net",/^net pay\b/i]];
function lineLabel(line){
  const i=line.search(/\(?-?\$/);let s=(i<0?line:line.slice(0,i)).replace(/\t/g," ").replace(/\s+/g," ").trim();
  const nums=[];let m;while((m=s.match(/\s*([\d,]+\.\d+)$/))){nums.unshift(parseFloat(m[1].replace(/,/g,"")));s=s.slice(0,s.length-m[0].length).trim()}
  if(/^[\d,.\s\-\/]*$/.test(s))s="";return{label:s,nums};
}
function parseChunk(chunk){
  const pd=chunk.match(/(?:Pay|Check) Date:?[\s\S]{0,300}?(\d{1,2}\/\d{1,2}\/\d{4})/i);if(!pd)return null;
  const pp=chunk.match(/Pay Period:?[\s\S]{0,300}?(\d{1,2}\/\d{1,2}\/\d{4})\s*-\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);
  const rt=chunk.match(/Pay Rate:?[\s\S]{0,300}?\$\s?([\d,]+\.\d{2})/i);
  const fs=chunk.match(/Federal Filing Status:?[\s\S]{0,200}?\b(Single|Married[A-Za-z ]*?|Head of Household)\b/i);
  const kd=chunk.match(/•\s*\d{1,2}\/\d{1,2}\/\d{4}\s*•\s*([A-Za-z]+)/);
  const stub={payDate:toISO(pd[1]),period:pp?[toISO(pp[1]),toISO(pp[2])]:null,kind:kd&&/additional|bonus|off/i.test(kd[1])?"Additional":"Normal",payRate:rt?parseFloat(rt[1].replace(/,/g,"")):null,filing:fs?fs[1]:null,items:[],totals:{},net:null};
  const fq=chunk.match(/Pay Frequency:?[ \t]*([A-Za-z-]+)/);if(fq&&/^(s|semi)/i.test(fq[1]))stub.freq="semimonthly";
  const adv=chunk.match(/(?:Deposit Advice|Check)\s*#:?[ \t]*([A-Za-z0-9]+)/);if(adv)stub.seq=adv[1];
  const em=chunk.match(/Employer Name:?[ \t]*([^\n\t]+?)(?:[ ]{2,}|\t|\n|$)/);if(em)stub.employer=em[1].trim();
  let sec=null,block=false,pL=[],pA=[],netA=[];
  const flush=()=>{if(sec&&sec!=="net"&&block){const n=pL.length;if(n&&pA.length>=n){const two=pA.length>=2*n;
      pL.forEach((l,k)=>{const cur=pA[k],ytd=two?pA[n+k]:null;if(l==="__total")stub.totals[sec]={cur,ytd};else stub.items.push({sec,label:l,cur,ytd})})}}
    pL=[];pA=[];block=false};
  for(const raw of chunk.split(/\r?\n/)){
    const line=raw.replace(/ /g," ");if(!line.trim())continue;
    const amts=(line.match(MONEY)||[]).map(money);const{label,nums}=lineLabel(line);
    const hdr=label&&SECTIONS.find(([,re])=>re.test(label));
    if(hdr){flush();sec=hdr[0];
      if(sec==="net"){netA.push(...amts);continue}
      if(amts.length)stub.totals[sec]={cur:amts[0],ytd:amts.length>1?amts[amts.length-1]:null};else{block=true;pL.push("__total")}
      continue}
    if(!sec)continue;
    if(sec==="net"){netA.push(...amts);continue}
    if(block){if(label)pL.push(label);pA.push(...amts);continue}
    if(label&&amts.length){const it={sec,label,cur:amts[0],ytd:amts.length>1?amts[amts.length-1]:null};if(nums.length&&sec==="earnings")it.hours=nums[0];stub.items.push(it)}
  }
  flush();
  const merged=[];for(const it of stub.items){const mm=merged.find(x=>x.sec===it.sec&&x.label===it.label);if(mm){mm.cur=r2(mm.cur+it.cur);if(mm.ytd==null)mm.ytd=it.ytd}else merged.push(it)}stub.items=merged;
  if(netA.length)stub.net={cur:netA[0],ytd:netA.length>1?netA[netA.length-1]:null};
  return stub.items.length?stub:null;
}
function parseText(txt){
  const pdIdx=[],hdIdx=[];let m;
  const re=/(?:Pay|Check) Date:?/gi;while((m=re.exec(txt)))pdIdx.push(m.index);
  const rh=/#\d+\s*•\s*\d{1,2}\/\d{1,2}\/\d{4}\s*•/g;while((m=rh.exec(txt)))hdIdx.push(txt.lastIndexOf("\n",m.index)+1);
  const idx=hdIdx.length===pdIdx.length&&hdIdx.length?hdIdx:pdIdx;
  const out=[];for(let k=0;k<idx.length;k++){const ch=txt.slice(idx[k],idx[k+1]||txt.length);if(/Supplemental Earnings Statement/i.test(ch))continue;const s=parseChunk(ch);if(s)out.push(s)}
  return out;
}
function addStubs(list){
  let added=0,replaced=0;
  for(const s of list){if(!s.kind)s.kind="Normal";if(s.kind!=="Additional")delete s.seq;const i=state.stubs.findIndex(x=>skey(x)===skey(s));if(i>=0){state.stubs[i]=s;replaced++}else{state.stubs.push(s);added++}}
  sortStubs(state.stubs);
  if(list.length)state.year=Number(list[list.length-1].payDate.slice(0,4));
  save();render();return{added,replaced};
}

/* ---------- pdf ---------- */
/* libraries are copies kept in this repo (lib/), pinned to exact versions, so nothing loads from outside sites */
const PDFJS="lib/pdfjs/";
let pdfReady=null;
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>rej(new Error("Could not load "+src));document.head.appendChild(s)})}
function loadPdf(){if(!pdfReady)pdfReady=loadScript(PDFJS+"pdf.min.js").then(()=>loadScript(PDFJS+"pdf.worker.min.js")).then(()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+"pdf.worker.min.js"});return pdfReady}
async function pdfToText(file){
  await loadPdf();const doc=await window.pdfjsLib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;let out="";
  for(let p=1;p<=doc.numPages;p++){const tc=await(await doc.getPage(p)).getTextContent();
    const its=tc.items.filter(t=>t.str&&t.str.trim()).map(t=>({s:t.str,x:t.transform[4],y:t.transform[5],w:t.width||0})).sort((a,b)=>b.y-a.y||a.x-b.x);
    const rows=[];for(const t of its){const r=rows[rows.length-1];if(r&&Math.abs(r.y-t.y)<=3)r.items.push(t);else rows.push({y:t.y,items:[t]})}
    for(const r of rows){r.items.sort((a,b)=>a.x-b.x);let line="",end=null;for(const t of r.items){line+=(end==null?"":(t.x-end>6?"\t":" "))+t.s;end=t.x+t.w}out+=line+"\n"}}
  return out;
}

/* ---------- render: calendar ---------- */
const isBonusCheck=s=>s.items.some(i=>i.sec==="earnings"&&isBonusE(i)&&i.cur>=500);
function renderCalendar(m,y){
  const have=new Set(m.ys.filter(s=>!isExtra(s)).map(s=>s.payDate));const extra=new Set(m.ys.filter(isExtra).map(s=>s.payDate));const next=m.pds.find(d=>d>todayISO);
  const byMonth=Array.from({length:12},()=>[]);m.pds.forEach(d=>byMonth[dObj(d).getMonth()].push(d));
  const xByMonth=Array.from({length:12},()=>[]);m.ys.filter(isExtra).forEach(s=>xByMonth[dObj(s.payDate).getMonth()].push(s));
  const selKey=state.mode==="cur"?state.checkKey:null;
  $("months").innerHTML=byMonth.map((ds,mi)=>{
    const items=ds.map(d=>({d,x:null})).concat(xByMonth[mi].map(s=>({d:s.payDate,x:s}))).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.x?1:-1);
    const pills=items.map(({d,x})=>{
      if(x){const bon=isBonusCheck(x);const amt=x.net&&x.net.cur!=null?fmt(x.net.cur):"—";
        return `<span class="pd ${bon?"bon":"ext"}${selKey===skey(x)?" on":""}" role="button" tabindex="0" data-key="${esc(skey(x))}" title="${nice(d)}, ${y}: ${bon?"bonus check":"extra check"}, ${amt} deposited">${dObj(d).getDate()}</span>`}
      const cls=have.has(d)?"have":d<=todayISO?"miss":d===next?"next":"";
      const t=have.has(d)?"stub loaded":d<=todayISO?"paid, stub missing":d===next?"next payday":"upcoming";
      const rs=m.ys.find(s=>s.payDate===d&&!isExtra(s)),sel=!!(selKey&&rs&&selKey===skey(rs));const vh=rs?Object.values(stubPto(rs)).reduce((a,o)=>a+o.h,0):0;
      return `<span class="pd ${cls}${sel?" on":""}${vh>0.05?" vac":""}"${have.has(d)?` role="button" tabindex="0" data-chk="${d}"`:""} title="${nice(d)}, ${y}: ${t}${vh>0.05?` · ${vh<7.95?Math.round(vh)+" hr":+(vh/8).toFixed(1)+(Math.abs(vh-8)<0.05?" day":" days")} time off`:""}">${dObj(d).getDate()}</span>`}).join("");
    return `<div class="mo${ds.length===3?" three":""}"><div class="mo-h"><span>${MON[mi]}</span>${ds.length===3?'<span class="x3">3 checks</span>':""}</div><div class="pds">${pills}</div></div>`}).join("");
  const miss=m.pds.filter(d=>d<=todayISO&&!have.has(d)).length;const threes=byMonth.map((d,i)=>d.length===3?MON[i]:null).filter(Boolean);
  const ptoH=m.ys.reduce((a,s)=>a+Object.values(stubPto(s)).reduce((b,o)=>b+o.h,0),0);
  setSum("cal",`<strong>${have.size}/${m.pds.length}</strong> stubs`+(ptoH>0.05?` · ${+(ptoH/8).toFixed(1)} days off`:"")+(miss?` · <span class="warn">${miss} missing</span>`:"")+(next?` · next payday ${nice(next)}`:""));
  const xs=m.ys.filter(isExtra),nb=xs.filter(isBonusCheck).length,no=xs.length-nb;
  $("calSummary").textContent=`${have.size} of ${m.pds.length} stubs loaded`+(ptoH>0.05?` · ${+(ptoH/8).toFixed(1)} days time off paid`:"")+(nb?` + ${nb} bonus check${nb>1?"s":""}`:"")+(no?` + ${no} other extra`:"")+(miss?` · ${miss} missing`:"")+(threes.length?` · 3-check months: ${threes.join(", ")}`:"");
}

/* ---------- render: breakdown ---------- */
const CATS=[["net","Take-home pay","--c-net"],["fed","Federal income tax","--c-fed"],["fica","Social Security + Medicare","--c-fica"],["state","State + local tax","--c-state"],["ret","401(k)","--c-ret"],["health","Health insurance","--c-health"],["loan","401(k) loan repayment","--c-loan"],["child","Child support","--c-child"],["hsa","HSA","--c-er-hsa"],["fsa","Health FSA","--c-fsa"],["other","Other deductions","--c-other"]];
function breakdown(m,f){
  const gross=m.val(i=>i.sec==="earnings",f);
  const fed=m.val(isFed,f),fica=m.val(i=>isSS(i)||isMedi(i),f),st=m.val(isStateLocal,f),ret=m.val(isRet,f);
  const health=m.val(i=>(i.sec==="pretax"||i.sec==="posttax")&&!isRet(i)&&!isHSA(i)&&!isFSA(i)&&(/MED|DENT|VIS|HEALTH|INS/i.test(i.label)),f);
  const fsa=m.val(isFSA,f);
  const hsa=m.val(isHSA,f);
  const loan=m.val(isLoan,f);
  const child=m.val(isChild,f);
  const other=m.val(i=>(i.sec==="pretax"||i.sec==="posttax")&&!isRet(i)&&!isLoan(i)&&!isChild(i)&&!(/MED|DENT|VIS|HSA|FSA|HEALTH|INS/i.test(i.label)),f);
  const net=r2(gross-fed-fica-st-ret-health-hsa-fsa-loan-child-other);
  return{gross,parts:{net,fed,fica,state:st,ret,health,hsa,fsa,loan,child,other}};
}
function chosenCheck(m){const ys=m.ys;let s=ys.find(x=>skey(x)===state.checkKey);if(!s){s=m.reg;state.checkKey=skey(s)}state.checkDate=s.payDate;return s}
function checkModel(m){const s=chosenCheck(m);return Object.assign({},m,{reg:s,latest:s,val:(p,f)=>f==="cur"?r2(s.items.filter(p).reduce((a,i)=>a+i.cur,0)):m.val(p,f)})}
let pdfStub=null;
const H2C="lib/html2canvas.min.js";
const CPROPS=["color","background-color","border-top-color","border-right-color","border-bottom-color","border-left-color","background-image","outline-color","box-shadow","fill","stroke","text-decoration-color"];
const toRgb=v=>v.replace(/color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.e-]+))?\)/g,(m,r,g,b,a)=>`rgba(${Math.round(r*255)},${Math.round(g*255)},${Math.round(b*255)},${a==null?1:+a})`);
function fixColors(root){const view=root.ownerDocument.defaultView;[root,...root.querySelectorAll("*")].forEach(el=>{const cs=view.getComputedStyle(el);
  for(const k of CPROPS){const v=cs.getPropertyValue(k);if(v&&v.includes("color("))el.style.setProperty(k,toRgb(v),"important")}})}
function inlineSvg(root){root.querySelectorAll("svg").forEach(svg=>{svg.querySelectorAll("*").forEach(el=>{const cs=getComputedStyle(el);
  for(const k of ["fill","stroke","stroke-width","stroke-dasharray","opacity","fill-opacity","stroke-opacity","font-size","font-weight","font-family","text-anchor"]){const v=cs.getPropertyValue(k);if(v&&v!=="normal")el.setAttribute(k,v)}});
  const r=svg.getBoundingClientRect();svg.setAttribute("width",r.width);svg.setAttribute("height",r.height)})}
async function makeReport(kind){
  const wait=document.createElement("div");wait.className="rptwait";wait.innerHTML=`<div>Building your report…</div><small id="rptStep">Getting ready</small>`;document.body.appendChild(wait);
  const keep={tab:state.tab,view:state.view,mode:state.mode,y:window.scrollY};const step=t=>{const e=document.getElementById("rptStep");if(e)e.textContent=t};
  const html=document.documentElement;
  try{
    if(!window.jspdf)await loadScript(JSPDF);if(!window.html2canvas)await loadScript(H2C);
    html.classList.add("rpt");state.tab=kind;state.view=kind==="all"?"all":"year";if(kind==="year")state.mode="ytd";render();
    if(kind==="year"){const ss=document.querySelector('section[data-k="sscap"]');if($("ssCap").innerHTML.trim())ss.hidden=false;
      ["whatif","bonusEst"].forEach(k=>{const e=document.querySelector(`section[data-k="${k}"]`);if(e)e.hidden=true})}
    await new Promise(r=>setTimeout(r,250));
    const secs=kind==="all"?[$("yoyTop"),...document.querySelectorAll("#yoyView section.panel[data-k]")].filter(e=>e&&!e.hidden&&e.offsetHeight>0)
      :[...document.querySelectorAll(".wrap > section.panel[data-k], .wrap > .grid2 > section.panel[data-k]")].filter(e=>!e.hidden&&e.offsetParent!==null&&e.dataset.k!=="add"&&e.dataset.k!=="whatif"&&e.dataset.k!=="bonusEst");
    secs.forEach(inlineSvg);
    const doc=new window.jspdf.jsPDF({unit:"pt",format:"letter"}),PW=612,PH=792,M=40,CW=PW-2*M,TOP=48,BOT=PH-46;
    /* cover */
    const ys=[...new Set(state.stubs.map(x=>+x.payDate.slice(0,4)))].sort((a,b)=>a-b);
    doc.setFillColor(47,140,255);doc.rect(0,0,PW,10,"F");
    doc.setFont("helvetica","bold");doc.setFontSize(12);doc.setTextColor(46,162,124);doc.text("PAYCHECK X-RAY",M,90);
    doc.setFontSize(34);doc.setTextColor(22,25,29);doc.text(kind==="all"?`${ys[0]}–${ys[ys.length-1]}`:String(state.year),M,140);
    doc.setFont("helvetica","normal");doc.setFontSize(15);doc.setTextColor(92,99,108);doc.text(kind==="all"?"All-years pay report":"Year pay report",M,166);
    const rows=(kind==="all"?ys:[state.year]).map(yoyRow).filter(Boolean),P=r=>r.proj?r.sofar:r.full,S=k=>rows.reduce((a,r)=>a+(P(r)[k]||0),0);
    const kp=[["Gross pay",S("gross")],["Take-home",S("net")],["Taxes",S("fed")+S("fica")+S("state")],["Into your 401(k)",S("ret")+S("er401")]];
    kp.forEach(([l,v],i)=>{const x=M+(i%2)*(CW/2),y=230+Math.floor(i/2)*92;doc.setFillColor(i===1?232:244,i===1?248:245,i===1?241:247);doc.roundedRect(x,y,CW/2-10,74,6,6,"F");
      doc.setFontSize(10);doc.setTextColor(92,99,108);doc.text(l.toUpperCase(),x+14,y+24);doc.setFont("helvetica","bold");doc.setFontSize(22);doc.setTextColor(22,25,29);doc.text(fmt0(v),x+14,y+54);doc.setFont("helvetica","normal")});
    const cur=rows.some(r=>r.proj);doc.setFontSize(10);doc.setTextColor(120,126,134);
    doc.text(`${cur?"Current year counted so far. ":""}Made ${nice(todayISO)}, ${todayISO.slice(0,4)} from ${state.stubs.length} stubs.`,M,430);
    doc.text("Sections",M,470);doc.setTextColor(40,44,50);doc.setFontSize(11);
    secs.forEach((e,i)=>{const t=(e.querySelector("h2")||{}).textContent||"";doc.text(`${i+1}.  ${t.trim()}`,M,492+i*17)});
    /* sections */
    doc.addPage();let y=TOP;
    for(let i=0;i<secs.length;i++){const sec=secs[i];step(`Section ${i+1} of ${secs.length}`);await new Promise(r=>setTimeout(r,0));
      sec.setAttribute("data-rpt",String(i));
      {let need=0;sec.querySelectorAll(".tbl-wrap").forEach(w=>{const t=w.querySelector("table");if(t&&w.offsetParent!==null)need=Math.max(need,t.scrollWidth-w.clientWidth)});if(need>0)sec.style.width=(sec.offsetWidth+need+24)+"px"}
      let br=[];const breaks=sec=>{const t0=sec.getBoundingClientRect().top,out=new Set();
        sec.querySelectorAll("tr, .chart, .legend-row, p, .yd, .tiles>*, .meter, .meter small, .statline, .stat, .bd-row, .er-head, h3, .mheat, .months, .mo, .tc, .bar, .k401, .chk, .card, li, .verdict").forEach(e=>{if(e.offsetParent===null)return;const r=e.getBoundingClientRect();if(r.height>0)out.add(Math.round((r.bottom-t0)*2))});
        return [...out].sort((a,b)=>a-b)};
      const cut=(off,maxPx)=>{const lim=off+maxPx;let best=0;for(const b of br){if(b>off+60&&b<=lim)best=b}return best||Math.min(lim,Number.MAX_SAFE_INTEGER)};
      const c=await window.html2canvas(sec,{scale:2,backgroundColor:"#ffffff",windowWidth:Math.max(840,sec.offsetWidth+60),width:sec.offsetWidth,logging:false,onclone:d=>{const e=d.querySelector(`[data-rpt="${i}"]`);if(e){fixColors(e);br=breaks(e)}}});
      sec.removeAttribute("data-rpt");sec.style.width="";
      if(c.width>2*1000){/* wide table: its own landscape page(s) */
        const LW=792-2*M,LB=612-46,pxPer=c.width/LW;let off=0;
        while(off<c.height){doc.addPage("letter","l");const room=Math.round((LB-TOP)*pxPer),hPx=c.height-off<=room?c.height-off:cut(off,room)-off,hPt=hPx/pxPer;
          const part=document.createElement("canvas");part.width=c.width;part.height=hPx;part.getContext("2d").drawImage(c,0,off,c.width,hPx,0,0,c.width,hPx);
          doc.addImage(part.toDataURL("image/jpeg",.9),"JPEG",M,TOP,LW,hPt);off+=hPx;if(c.height-off<56)off=c.height}
        doc.addPage("letter","p");y=TOP;continue}
      const ih=c.height*CW/c.width;
      if(ih<=BOT-y){doc.addImage(c.toDataURL("image/jpeg",.88),"JPEG",M,y,CW,ih);y+=ih+14;continue}
      if(ih<=BOT-TOP){doc.addPage();y=TOP;doc.addImage(c.toDataURL("image/jpeg",.88),"JPEG",M,y,CW,ih);y+=ih+14;continue}
      if(BOT-y<(BOT-TOP)*.3){doc.addPage();y=TOP}
      const pxPer=c.width/CW;let off=0;
      while(off<c.height){const room=Math.round((BOT-y)*pxPer),hPx=c.height-off<=room?c.height-off:cut(off,room)-off,hPt=hPx/pxPer;
        const part=document.createElement("canvas");part.width=c.width;part.height=hPx;part.getContext("2d").drawImage(c,0,off,c.width,hPx,0,0,c.width,hPx);
        doc.addImage(part.toDataURL("image/jpeg",.88),"JPEG",M,y,CW,hPt);off+=hPx;if(c.height-off<56)off=c.height;y+=hPt+14;if(off<c.height){doc.addPage();y=TOP}}}
    {const blank=doc.getNumberOfPages();if(y===TOP)doc.deletePage(blank)}
    const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);const pw=doc.internal.pageSize.getWidth(),ph=doc.internal.pageSize.getHeight();doc.setFontSize(8.5);doc.setTextColor(150,156,164);
      doc.text("Paycheck X-Ray · recreated from your stub data, not an official statement",M,ph-22);doc.text(`${i} / ${n}`,pw-M,ph-22,{align:"right"})}
    const blob=doc.output("blob"),name=kind==="all"?`paycheck-report-${ys[0]}-${ys[ys.length-1]}.pdf`:`paycheck-report-${state.year}.pdf`;
    html.classList.remove("rpt");state.tab=keep.tab;state.view=keep.view;state.mode=keep.mode;render();window.scrollTo(0,keep.y);wait.remove();
    let f=null;try{f=new File([blob],name,{type:"application/pdf"})}catch(e){}
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return}catch(e){if(e&&e.name==="AbortError")return}}
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast(`Saved ${name}.`);
  }catch(e){console.error(e);toast("Couldn't build the report. Check your connection and try again.",true)}
  finally{if(html.classList.contains("rpt")){html.classList.remove("rpt");state.tab=keep.tab;state.view=keep.view;state.mode=keep.mode;render();window.scrollTo(0,keep.y)}wait.remove()}
}
const JSPDF="lib/jspdf.umd.min.js";
async function stubToPdf(s){
  if(!window.jspdf)await loadScript(JSPDF);
  const doc=new window.jspdf.jsPDF({unit:"pt",format:"letter"}),W=612,L=54,R=W-54;let y=64;
  const money=v=>(v<0?"-":"")+"$"+Math.abs(v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
  const yr=s.payDate.slice(0,4),its=s.items.filter(i=>!i.est);
  doc.setFont("helvetica","bold");doc.setFontSize(20);doc.setTextColor(17,19,23);doc.text("Pay statement",L,y);
  doc.setFontSize(12);doc.text(`${nice(s.payDate)}, ${yr}`,R,y,{align:"right"});y+=22;
  doc.setFont("helvetica","normal");doc.setFontSize(10);doc.setTextColor(90,96,104);
  const meta=[s.employer||"",s.period&&s.period[0]?`Pay period ${nice(s.period[0])}, ${s.period[0].slice(0,4)} – ${nice(s.period[1])}, ${s.period[1].slice(0,4)}`:"",
    s.payRate?`Rate ${money(s.payRate)} per ${isSemi(s)?"half month":"two weeks"}`:"",isExtra(s)?(isBonusCheck(s)?"Bonus check":"Extra check"):"Regular check",s.filing?`Withholding: ${s.filing}`:""].filter(Boolean);
  meta.forEach(t=>{doc.text(t,L,y);y+=13});y+=6;
  {const sm=p=>its.filter(p).reduce((a,x)=>a+x.cur,0),gross=sm(x=>x.sec==="earnings"),tax=sm(x=>x.sec==="taxes"),ded=sm(x=>x.sec==="pretax"||x.sec==="posttax");
   const box=[["Gross pay",gross],["Taxes",tax],["Deductions",ded],["Net pay",s.net?s.net.cur:gross-tax-ded]],bw=(R-L-18)/4;
   box.forEach(([l,v],i)=>{const x=L+i*(bw+6);if(i===3)doc.setFillColor(232,248,241);else doc.setFillColor(244,245,247);doc.roundedRect(x,y,bw,44,4,4,"F");
     doc.setFont("helvetica","normal");doc.setFontSize(8.5);doc.setTextColor(110,116,124);doc.text(l.toUpperCase(),x+9,y+15);
     doc.setFont("helvetica","bold");doc.setFontSize(13);doc.setTextColor(17,19,23);doc.text(money(v),x+9,y+34)});y+=60}
  doc.setDrawColor(47,140,255);doc.setLineWidth(2);doc.line(L,y,R,y);y+=20;
  const C1=R-110,C2=R;
  const head=()=>{doc.setFont("helvetica","bold");doc.setFontSize(8);doc.setTextColor(120,126,134);doc.text("THIS CHECK",C1,y,{align:"right"});doc.text("YEAR TO DATE",C2,y,{align:"right"});y+=6};
  const page=()=>{if(y>748){doc.addPage();y=64}};
  for(const[sec,name]of SECN){const it=its.filter(x=>x.sec===sec&&(Math.abs(x.cur)>=0.005||Math.abs(x.ytd||0)>=0.005));if(!it.length)continue;page();
    doc.setFont("helvetica","bold");doc.setFontSize(10.5);doc.setTextColor(17,19,23);doc.text(name,L,y);head();y+=6;
    doc.setFont("helvetica","normal");doc.setFontSize(9.5);
    for(const x of it){page();doc.setTextColor(40,44,50);doc.text(String(x.label),L+8,y);doc.text(money(x.cur),C1,y,{align:"right"});doc.text(x.ytd!=null?money(x.ytd):"",C2,y,{align:"right"});y+=12.5}
    const tc=it.reduce((a,x)=>a+x.cur,0),ty=it.reduce((a,x)=>a+(x.ytd||0),0);
    doc.setDrawColor(210,214,219);doc.setLineWidth(.6);doc.line(L+8,y-9,R,y-9);doc.setFont("helvetica","bold");doc.text("Total",L+8,y+2);doc.text(money(tc),C1,y+2,{align:"right"});doc.text(money(ty),C2,y+2,{align:"right"});y+=22}
  if(s.net){page();doc.setFillColor(232,248,241);doc.roundedRect(L,y-16,R-L,30,4,4,"F");doc.setFont("helvetica","bold");doc.setFontSize(12);doc.setTextColor(17,19,23);
    doc.text("Net pay (deposit)",L+10,y+3);doc.text(money(s.net.cur),C1,y+3,{align:"right"});doc.text(s.net.ytd!=null?money(s.net.ytd):"",C2,y+3,{align:"right"});y+=40}
  doc.setFont("helvetica","normal");doc.setFontSize(8.5);doc.setTextColor(140,146,154);
  if(y>758){doc.addPage();y=64}doc.text("Recreated by Paycheck X-Ray from stub data. Not an official pay statement; account and routing numbers are never stored.",L,770);
  return{blob:doc.output("blob"),name:`paystub-${s.payDate}${isExtra(s)?"-extra":""}.pdf`};
}
async function savePdf(){
  const s=pdfStub;if(!s)return;const b=$("sdPdf");b.disabled=true;b.textContent="Making PDF…";
  try{const{blob,name}=await stubToPdf(s);
    let f=null;try{f=new File([blob],name,{type:"application/pdf"})}catch(e){}
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return}catch(e){if(e&&e.name==="AbortError")return}}
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast(`Saved ${name}.`)}
  catch(e){toast("Couldn't make the PDF. Check your connection and try again.",true)}
  finally{b.disabled=false;b.textContent="Save as PDF"}}
const SECN=[["earnings","Earnings"],["taxable","Taxable benefits (not paid in cash)"],["pretax","Pre-tax deductions"],["taxes","Taxes"],["posttax","After-tax deductions"],["memo","Paid by your employer (not in your pay)"]];
function renderCheckUI(m){
  const cur=state.mode==="cur";$("chkBar").hidden=!cur;$("stubDetail").hidden=!cur;if(!cur)return;
  const ys=m.ys,s=chosenCheck(m),i=ys.indexOf(s);pdfStub=s;
  $("checkSel").innerHTML=[...ys].reverse().map(x=>`<option value="${esc(skey(x))}"${x===s?" selected":""}>${nice(x.payDate)} · ${x.net&&x.net.cur!=null?fmt0(x.net.cur):"—"}${isExtra(x)?(isBonusCheck(x)?" ★":" +"):""}</option>`).join("");
  $("chkPrev").disabled=i<=0;$("chkNext").disabled=i>=ys.length-1;
  const regs=ys.filter(x=>!isExtra(x));let pv=isExtra(s)?null:regs[regs.indexOf(s)-1]||null;
  const pv0=pv;if(pv&&!s.items.some(x=>{const q=pv.items.find(j=>j.sec===x.sec&&j.label===x.label);return Math.abs(x.cur-(q?q.cur:0))>=0.005}))pv=null;
  const g=s.items.filter(x=>x.sec==="earnings").reduce((a,x)=>a+x.cur,0);
  $("sdMeta").innerHTML=[`<span>Paid <b>${nice(s.payDate)}, ${s.payDate.slice(0,4)}</b></span>`,s.period&&s.period[0]?`<span>Period <b>${nice(s.period[0])} – ${nice(s.period[1])}</b></span>`:"",
    s.payRate?`<span>Rate <b>${fmt(s.payRate)}</b> per ${isSemi(s)?"half month":"two weeks"}</span>`:"",isExtra(s)?`<span><b>Extra check</b>${s.seq&&!/taxadj/.test(s.seq)?" #"+esc(s.seq):""}</span>`:"",
    s.filing?`<span>Withholding <b>${esc(s.filing)}</b></span>`:"",s.employer?`<span>${esc(s.employer)}</span>`:"",pv?`<span>Diff compares with <b>${nice(pv.payDate)}</b></span>`:pv0?`<span>Same as <b>${nice(pv0.payDate)}</b>, line for line</span>`:""].filter(Boolean).join("");
  const dif=(x)=>{if(!pv)return"";const q=pv.items.find(j=>j.sec===x.sec&&j.label===x.label);const d=r2(x.cur-(q?q.cur:0));if(Math.abs(d)<0.005)return"";
    const bad=x.sec==="earnings"||x.sec==="memo"?d<0:d>0;return`<td class="n dif ${bad?"up":"dn"}">${d>0?"+":"−"}${fmt(Math.abs(d)).slice(1)}</td>`};
  let h=`<thead><tr><th>Line</th><th class="n">Check</th><th class="n pc">% of gross</th><th class="n">YTD</th>${pv?'<th class="n">Diff</th>':""}</tr></thead><tbody>`;
  for(const[sec,name]of SECN){const it=s.items.filter(x=>x.sec===sec);if(!it.length)continue;
    const tc=r2(it.reduce((a,x)=>a+x.cur,0)),ty=r2(it.reduce((a,x)=>a+(x.ytd||0),0));
    h+=`<tr class="sec"><td>${name}</td><td class="n">${fmt(tc)}</td><td class="n pc">${g?(tc/g*100).toFixed(1)+"%":""}</td><td class="n">${fmt(ty)}</td>${pv?"<td></td>":""}</tr>`;
    h+=it.map(x=>`<tr${Math.abs(x.cur)<0.005&&!dif(x)?' class="z"':""}><td>${esc(x.label)}${x.est?'<span class="estm">*</span>':""}</td><td class="n">${fmt(x.cur)}</td><td class="n pc">${g?(x.cur/g*100).toFixed(1)+"%":""}</td><td class="n">${x.ytd!=null?fmt(x.ytd):"—"}</td>${pv?(dif(x)||"<td></td>"):""}</tr>`).join("")}
  if(s.net){const nd=pv&&pv.net?r2(s.net.cur-pv.net.cur):0;
    h+=`<tr class="net"><td>Net pay (deposit)</td><td class="n">${fmt(s.net.cur)}</td><td class="n pc">${g?(s.net.cur/g*100).toFixed(1)+"%":""}</td><td class="n">${s.net.ytd!=null?fmt(s.net.ytd):"—"}</td>${pv?(Math.abs(nd)>=0.005?`<td class="n dif ${nd<0?"up":"dn"}">${nd>0?"+":"−"}${fmt(Math.abs(nd)).slice(1)}</td>`:"<td></td>"):""}</tr>`}
  if(s.items.some(x=>x.est))h+=`<tr class="estrow"><td colspan="${pv?5:4}">${estNote()}</td></tr>`;
  $("sdTbl").innerHTML=h+"</tbody>";
  if(s.note)$("sdMeta").innerHTML+=`<span style="flex-basis:100%"><b>${esc(s.noteTitle||"Note")}:</b> ${esc(s.note)}</span>`;
}
/* the same year with its bonus checks taken out: their lines come off year to date and full year */
function withoutChecks(m,bx){const off=p=>bx.reduce((a,s)=>a+s.items.filter(p).reduce((b,i)=>b+(+i.cur||0),0),0);
  return Object.assign({},m,{val:(p,f)=>f==="cur"?m.val(p,f):r2(m.val(p,f)-off(p))})}
function renderBreakdown(m){
  if(state.mode==="cur")m=checkModel(m);
  const f=state.mode;["cur","ytd","proj"].forEach(k=>$("m-"+k).setAttribute("aria-pressed",String(k===f)));
  const bx=f==="cur"?[]:m.ys.filter(isBonusCheck),hasB=bx.length>0,noB=hasB&&!!state.noBonus;
  $("bonusSeg").hidden=!hasB;document.querySelectorAll("#bonusSeg [data-nb]").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.nb==="1")===noB)));
  const mW=m,mN=hasB?withoutChecks(m,bx):m;m=noB?mN:mW;
  const b=breakdown(m,f);const g=b.gross||1;
  const ob=hasB?breakdown(noB?mW:mN,f):null,og=ob?ob.gross||1:1,oWord=noB?"with bonus":"without bonus",om=noB?mW:mN;
  const alt=v=>ob?`<small class="alt">${v} ${oWord}</small>`:"";
  const shown=CATS.filter(([k])=>b.parts[k]>0.004);
  $("bar").innerHTML=shown.map(([k,l,c])=>`<div style="width:${(b.parts[k]/g*100).toFixed(3)}%;background:var(${c})" title="${l}: ${fmt(b.parts[k])}"></div>`).join("");
  $("bar").setAttribute("aria-label",shown.map(([k,l])=>`${l} ${Math.round(b.parts[k]/g*100)}%`).join(", "));
  const SUBP={health:i=>(i.sec==="pretax"||i.sec==="posttax")&&!isRet(i)&&!isHSA(i)&&!isFSA(i)&&/MED|DENT|VIS|HEALTH|INS/i.test(i.label),
    fica:i=>isSS(i)||isMedi(i),state:isStateLocal,ret:isRet};
  const subName=i=>isRoth(i)?"Roth 401(k)":isPreRet(i)?"Pre-tax 401(k)":isSS(i)?`Social Security (${pctS()})`:isMedi(i)?"Medicare (1.45%)":/^OH\b|OHIO/i.test(i.label)?"State income tax":/SCHL|SCHOOL|SD\b|SdW/i.test(i.label)?(()=>{const n=i.label.replace(/\s*(Schl|School|Sd)\b.*$|\s*SdW.*$/i,"").trim();return n?`School district tax (${n.charAt(0)+n.slice(1).toLowerCase()})`:"School district tax"})():i.sec==="taxes"?i.label:i.label.charAt(0)+i.label.slice(1).toLowerCase();
  const subs=k=>{if(!SUBP[k])return"";
    const lines=m.latest.items.filter(SUBP[k])
      .map(i=>({n:subName(i),v:m.val(j=>j.sec===i.sec&&j.label===i.label,f)})).filter(x=>x.v>0.004).sort((a,b)=>b.v-a.v);
    return lines.length>1?lines.map(x=>`<div class="bd-row sub"><span></span><span>${esc(x.n)}</span><span class="num">${fmt(x.v)}</span><span class="num pct">${(x.v/g*100).toFixed(1)}%</span></div>`).join(""):""};
  $("bdList").innerHTML=shown.map(([k,l,c])=>{const sb=subs(k);return grpRow("ee-"+k,c,l,fmt(b.parts[k]),(b.parts[k]/g*100).toFixed(1)+"%",!!sb)+sb+"</div>"}).join("");
  setSum("gross",`<strong>${fmt0(b.parts.net)}</strong> take-home of ${fmt0(b.gross)}${noB?" without bonus":""} · ${f==="cur"?`check of ${nice(m.reg.payDate)}`:f==="ytd"?"so far":m.partial?`through ${nice(m.latest.payDate)}`:"full year"}`);
  const label=f==="cur"?`${isExtra(m.reg)?(isBonusCheck(m.reg)?"Bonus check":"Extra check"):"Check"} of ${nice(m.reg.payDate)}`:f==="ytd"?`Through ${nice(m.latest.payDate)}`:(m.partial?`Through ${nice(m.latest.payDate)}`:m.remaining?`Projected to Dec 31`:`Full year ${state.year}`);
  const sub=f==="proj"&&!m.partial&&m.remaining?`gross · ${m.remaining} paydays left`:f==="proj"&&m.partial?"gross · rest not loaded":"gross pay";
  const totalTax=b.parts.fed+b.parts.fica+b.parts.state;
  const oTax=ob?ob.parts.fed+ob.parts.fica+ob.parts.state:0,sv=(mm,bb)=>bb.parts.ret+mm.val(isHSA,f),svE=(mm,bb)=>sv(mm,bb)+mm.val(isErRet,f)+mm.val(isHSAer,f);
  $("bdStats").innerHTML=`<div class="stat"><small>${label}${noB?", without bonus":""}</small><b>${fmt(b.gross)}</b><small>${sub}</small>${alt(fmt0(og))}</div>
    <div class="stat"><small>Kept</small><b>${(b.parts.net/g*100).toFixed(1)}%</b><small>as take-home · ${fmt0(b.parts.net)}</small>${alt((ob?ob.parts.net/og*100:0).toFixed(1)+"%")}</div>
    <div class="stat"><small>All taxes</small><b>${(totalTax/g*100).toFixed(1)}%</b><small>${fmt0(totalTax)}</small>${alt((oTax/og*100).toFixed(1)+"%")}</div>
    <div class="stat"><small>You saved</small><b>${(sv(m,b)/g*100).toFixed(1)}%</b><small>401(k) + HSA</small><small>${(svE(m,b)/g*100).toFixed(1)}% with employer</small>${ob?alt((sv(om,ob)/og*100).toFixed(1)+"%"):""}</div>`;
  const lv=erLive(m),er=r2(m.val(i=>(i.sec==="memo"||isPerk(i)||isGtl(i))&&lv(i),f)+erTaxes(m,f).tot),erRet=m.val(isErRet,f);
  renderEmployer(m,f,b.gross,er);
  void erRet;renderCheckUI(m);
}

/* ---------- render: employer-paid ---------- */
const ER_GROUPS=[
  ["ret","Retirement","--c-er-ret",i=>isErRet(i)],
  ["med","Health coverage","--c-er-med",i=>i.sec==="memo"&&!/FSA/i.test(i.label)&&/MEDICAL|DENTAL|VISION/i.test(i.label)],
  ["hsa","HSA deposit","--c-er-hsa",i=>isHSAer(i)],
  ["life","Life + disability","--c-er-life",i=>i.sec==="memo"&&!isErRet(i)&&!isHSAer(i)&&!/MEDICAL|DENTAL|VISION/i.test(i.label)],
  ["perk","Gifts and perks","--c-er-perk",i=>isPerk(i)],
  ["gtl","Life insurance taxable value (portal method)","--c-er-gtl",i=>isGtl(i)]];
function erName(l){
  const map=[[/401K\s*MATCH/i,"401(k) match"],[/PENSION\s*45/i,"Pension 45+"],[/SAFE\s*HARBOR/i,"Safe harbor"],[/MEDICAL/i,"Medical"],[/DENTAL/i,"Dental"],[/VISION/i,"Vision"],
    [/PENSION\s*LT\s*45/i,"Pension (under 45)"],[/AD&D/i,"AD&D"],[/BASIC\s*LIFE/i,"Basic life"],[/LTD/i,"Long-term disability"],[/STD/i,"Short-term disability"],[/HSA/i,"HSA deposit"]];
  for(const[re,n]of map)if(re.test(l))return n;return l.replace(/\bER\b|\bCOST\b/gi,"").trim();
}
function renderEmployer(m,f,gross,er){
  const box=$("erBlock");if(!(er>0)){box.innerHTML="";return}
  const memo=[...new Map(m.ys.flatMap(x=>x.items).filter(i=>(i.sec==="memo"||isPerk(i)||isGtl(i))&&erLive(m)(i)).map(i=>[i.sec+i.label,i])).values()];
  const groups=ER_GROUPS.map(([k,name,c,pred])=>{
    const lines=memo.filter(pred).map(i=>({name:(isGtl(i)?"IRS value of coverage over $50K":i.sec==="taxable"?i.label.replace(/\bGU\b/,"").trim().toLowerCase().replace(/^./,c=>c.toUpperCase()):erName(i.label))+(hasEst(m.ys,i.label)?"*":""),v:m.val(j=>j.sec===i.sec&&j.label===i.label,f)})).filter(x=>x.v>0.004).sort((a,b)=>b.v-a.v);
    return{k,name,c,v:r2(lines.reduce((a,x)=>a+x.v,0)),lines}}).filter(g=>g.v>0.004);
  const T=erTaxes(m,f);if(T.tot>0.004)groups.push({k:"tax",name:"Payroll taxes (est.)",c:"--c-fica",v:T.tot,lines:[{name:"Social Security match",v:T.ss},{name:"Medicare match",v:T.med},{name:"Federal unemployment",v:T.futa},{name:"Ohio unemployment"+(T.sutaEst?" (est.)":"")+(T.sutaOther?" + other Ohio items":""),v:T.suta}].filter(x=>x.v>0.004)});
  const pct=v=>(v/er*100).toFixed(1)+"%";
  const eo=isOpen("employer");box.classList.toggle("collapsed",!eo);
  box.innerHTML=`<button type="button" class="er-tog" aria-expanded="${eo}"><h3>${CHEV}Employer</h3><span class="num" style="font-size:20px;font-weight:600">${fmt(er)}</span></button>
    <div class="er-body"><p class="bd-sub" style="margin:-6px 0 0">Paid by your employer on top of your gross. None of it shows up in your deposit.</p>
    <div class="bar" role="img" aria-label="${groups.map(g=>`${g.name} ${Math.round(g.v/er*100)}%`).join(", ")}">${groups.map(g=>`<div style="width:${(g.v/er*100).toFixed(3)}%;background:var(${g.c})" title="${g.name}: ${fmt(g.v)}"></div>`).join("")}</div>
    <div class="bd-list">${groups.map(g=>`${grpRow("er-"+g.k,g.c,g.name,fmt(g.v),pct(g.v),g.lines.length>1)}
      ${g.lines.length>1?g.lines.map(x=>`<div class="bd-row sub"><span></span><span>${esc(x.name)}</span><span class="num">${fmt(x.v)}</span><span class="num pct">${pct(x.v)}</span></div>`).join(""):""}</div>`).join("")}</div>
    <p class="note" style="margin:8px 0 0">Payroll taxes are estimated: your employer matches your Social Security and Medicare and pays federal unemployment. ${T.suta>0?(T.sutaEst?"Ohio unemployment uses the rate from your nearest year with a statement amount.":"Ohio unemployment comes from your employer statement."):"Ohio unemployment isn't included until you add amounts from your employer statement (History → Pay → Total comp)."} Life insurance's taxable value (W2 GRP LF INS) is counted the way your employer's statement does it, even though Basic life already covers what the policy costs, so life insurance shows up twice.</p>
    </div><div class="tc"><div><small>Total compensation</small><small>Gross ${fmt(gross)} + employer ${fmt(er)}</small></div><b class="num">${fmt(r2(gross+er))}</b></div>${hasEst(m.ys)?`<p class="estnote">${estNote()}</p>`:""}`;
}

/* ---------- 401(k) total: you + employer ---------- */
let k401Sum=0;
function k401Total(m,catchUp){
  const parts=[{name:"You (pre-tax deferral)",c:"--c-k-you",pred:isPreRet,you:true},{name:"You (Roth)",c:"--c-k-roth",pred:isRoth,you:true}];
  const kc=["--c-k-match","--c-k-p45","--c-k-sh","--c-other"];let n=0;
  for(const i of m.latest.items.filter(isErRet)){parts.push({name:erName(i.label)+(hasEst(m.ys,i.label)?"*":""),c:kc[Math.min(n++,3)],pred:j=>j.sec==="memo"&&j.label===i.label})}
  parts.forEach(p=>{p.y=m.val(p.pred,"ytd");p.p=m.val(p.pred,"proj")});
  const shown=parts.filter(p=>p.p>0.004);
  const tY=r2(shown.reduce((a,p)=>a+p.y,0)),tP=r2(shown.reduce((a,p)=>a+p.p,0));
  const youY=r2(shown.filter(p=>p.you).reduce((a,p)=>a+p.y,0)),youP=r2(shown.filter(p=>p.you).reduce((a,p)=>a+p.p,0));
  const erY=r2(tY-youY),erP=r2(tP-youP);
  const lim=LIM.total+catchUp;k401Sum=tP;const gP=m.val(i=>i.sec==="earnings","proj")||1;const pc=v=>(v/gP*100).toFixed(1)+"%";
  return`<div class="k401"><div class="er-head"><h3>401(k) total, you + employer</h3><span class="num">${fmt0(tP)}</span></div>
    <p class="bd-sub" style="margin:-6px 0 0">${m.remaining?"Projected for":"Total for"} ${m.latest.payDate.slice(0,4)}: ${fmt0(youP)} from you and ${fmt0(erP)} from your employer. ${youP>0?`Your employer puts in about ${fmt(erP/youP)} for every $1 you do.`:""}</p>
    <div class="bar" role="img" aria-label="${shown.map(p=>`${p.name} ${Math.round(p.p/tP*100)}%`).join(", ")}">${shown.map(p=>`<div style="width:${(p.p/tP*100).toFixed(3)}%;background:var(${p.c})" title="${p.name}: ${fmt(p.p)}"></div>`).join("")}</div>
    <div class="tbl-wrap"><table><thead><tr><th>Source</th><th class="n">YTD</th><th class="n">Dec 31</th><th class="n">% of pay</th></tr></thead><tbody>
      ${shown.map(p=>`<tr${p.you?' class="you"':""}><td><span class="sw" style="background:var(${p.c})"></span>${esc(p.name)}</td><td class="n">${fmt0(p.y)}</td><td class="n">${fmt0(p.p)}</td><td class="n">${pc(p.p)}</td></tr>`).join("")}
      <tr><td><span class="sw" style="background:transparent"></span>Employer subtotal</td><td class="n">${fmt0(erY)}</td><td class="n">${fmt0(erP)}</td><td class="n">${pc(erP)}</td></tr>
      <tr class="total"><td><span class="sw" style="background:transparent"></span>Total into your 401(k)</td><td class="n">${fmt0(tY)}</td><td class="n">${fmt0(tP)}</td><td class="n">${pc(tP)}</td></tr>
    </tbody></table></div>
    ${hasEst(m.ys)?`<p class="estnote">${estNote()}</p>`:""}<small class="bd-sub">The IRS cap on everything going into the plan this year is ${fmt0(lim)} (${fmt0(LIM.total)} plus your ${fmt0(catchUp)} catch-up). You're projected to use ${Math.round(tP/lim*100)}% of it. % of pay is each amount divided by projected ${m.latest.payDate.slice(0,4)} gross pay of ${fmt0(gP)}.</small></div>`;
}

/* ---------- render: checks ---------- */
/* 401(k) audit: your contribution and each employer contribution should be the same % of pay on every check, bonus checks included.
   The pay each one is figured on differs by plan (some leave out overtime or taxable benefits), so use whichever base keeps its rate steadiest. */
function auditPlan(m,y){
  const out=[],sm=(s,p)=>s.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0),isOT=i=>i.sec==="earnings"&&/\bOT\b|OVERTIME|O\/T/i.test(i.label);
  /* extra checks only count when they carry a cash bonus; gift cards and their tax gross-ups aren't plan pay */
  const cks=m.ys.filter(s=>sm(s,i=>i.sec==="earnings")>0.005&&(!isExtra(s)||isBonusCheck(s))).slice().sort((a,b)=>a.payDate<b.payDate?-1:a.payDate>b.payDate?1:isExtra(a)-isExtra(b));if(cks.length<4)return out;
  const BASES=[["pay",s=>sm(s,i=>i.sec==="earnings")],["pay + taxable benefits",s=>sm(s,i=>i.sec==="earnings"||i.sec==="taxable")],["pay without overtime",s=>sm(s,i=>i.sec==="earnings"&&!isOT(i))],["pay without overtime + taxable benefits",s=>sm(s,i=>(i.sec==="earnings"&&!isOT(i))||i.sec==="taxable")]];
  const med=a=>{const b=a.slice().sort((x,y)=>x-y),k=b.length>>1;return b.length%2?b[k]:(b[k-1]+b[k])/2};
  const labels=[...new Set(cks.flatMap(s=>s.items.filter(i=>isDefer(i)||(isErRet(i)&&!/HSA/i.test(i.label))).map(i=>i.sec+"|"+i.label)))];
  const pf=r=>(Math.abs(r*200-Math.round(r*200))<0.02?Math.round(r*200)/200*100:r*100).toFixed(2).replace(/\.?0+$/,"")+"%",steady=[];let bad=0;
  const L=limFor(y),age=ageFor(y),kLim=L.k401+(age>=60&&age<=63?L.c60:age>=50?L.c50:0);
  for(const key of labels){const[sec,label]=key.split("|"),emp=sec==="memo",it=s=>s.items.find(i=>i.sec===sec&&i.label===label);
    const pts=cks.map(s=>({s,cur:it(s)?+it(s).cur||0:0}));if(pts.filter(p=>p.cur>0).length<4)continue;
    let best=null;for(const[bn,bf]of BASES){const rs=pts.filter(p=>p.cur>0&&!isExtra(p.s)).map(p=>p.cur/bf(p.s)).filter(isFinite);if(rs.length<3)continue;const mu=med(rs),dev=med(rs.map(r=>Math.abs(r-mu)))+Math.abs(mu-Math.round(mu*200)/200)*0.5;if(!best||dev<best.dev-1e-7)best={bn,bf,dev}}
    if(!best)continue;
    const rate=p=>{const b=best.bf(p.s);return b>0?p.cur/b:0};
    const regs=pts.filter(p=>!isExtra(p.s)&&best.bf(p.s)>0);let cr=med(regs.slice(0,Math.min(3,regs.length)).map(rate)),flagged=0,changes=[];
    const close=(a,b)=>Math.abs(a-b)<Math.max(0.0015,b*0.03);
    for(let i=0;i<pts.length;i++){const p=pts[i],b=best.bf(p.s);if(!(b>0))continue;const r=rate(p),exp=r2(cr*b),diff=r2(p.cur-exp),dn=nice(p.s.payDate),bonus=isExtra(p.s);
      if(close(r,cr)||Math.abs(diff)<1.5)continue;
      /* you can stop once you reach the IRS limit; the match follows your contribution */
      if(!emp){const kYtd=p.s.items.filter(isDefer).reduce((a,q)=>a+(q.ytd!=null?q.ytd:0),0);if(p.cur<exp&&kYtd>=kLim-1)continue}
      if(emp&&isMatch({sec,label})&&sm(p.s,isDefer)<0.005&&p.cur<0.005)continue;
      const nxt=pts.slice(i+1).filter(q=>!isExtra(q.s)).slice(0,2);
      if(!bonus&&nxt.length&&nxt.every(q=>close(rate(q),r))){changes.push(`${dn}: ${pf(cr)} → ${pf(r)}`);cr=r;continue}
      flagged++;bad++;
      const what=p.cur<0.005?`nothing was ${emp?"put in":"taken out"}`:`it was ${fmt(p.cur)} (${pf(r)})`;
      out.push([emp?"bad":"warn",`${dn}${bonus?" bonus":""}: ${label} ${p.cur<exp?"short":"over"} by ${fmt(Math.abs(diff))}`,
        `At ${pf(cr)} of ${best.bn} (${fmt(b)}), ${label} should be about ${fmt(exp)}, but ${what}.`+(emp?(p.cur<exp?" That's employer money owed to your 401(k); ask payroll or HR about it.":""):(bonus?" Check whether your 401(k) election covers bonuses.":" If you didn't change your 401(k) %, ask payroll."))])}
    if(changes.length)out.push(["info",`${label} rate changed`,changes.join("; ")+`. Later checks follow the new rate, so this looks like a change, not an error.`]);
    if(!flagged&&cr>0.0005)steady.push(`${label} ${pf(cr)}`)}
  if(steady.length&&!bad)out.push(["ok","401(k) contributions are on rate",`${steady.join(", ")} on every check this year${cks.some(isExtra)?", bonus checks included":""}.`]);
  else if(steady.length)out.push(["ok","These 401(k) lines are on rate",`${steady.join(", ")} on every check this year.`]);
  return out}
function runChecks(m,y){
  const out=[];const ys=m.ys;const have=new Set(ys.filter(s=>!isExtra(s)).map(s=>s.payDate));
  const missPast=m.pds.filter(d=>d<=todayISO&&!have.has(d));
  if(missPast.length)out.push(["warn",`${missPast.length} paid stub${missPast.length>1?"s":""} not loaded`,`Missing: ${missPast.slice(0,6).map(nice).join(", ")}${missPast.length>6?` and ${missPast.length-6} more`:""}. `+(m.partial?`Totals only run through ${nice(m.latest.payDate)}; checks after that aren't loaded yet.`:m.remaining?"Projections lean on the latest stub, so add the newest one first.":"Year totals still come from the last stub's year-to-date, so they include these checks; only their individual details are missing.")]);
  let totBad=0,ytdBad=0,ficaBad=0,netBad=0,ytdChecked=0,capNoted=false;
  ys.forEach((s,idx)=>{
    for(const[sec,t]of Object.entries(s.totals||{})){const sum=r2(s.items.filter(i=>i.sec===sec).reduce((a,i)=>a+i.cur,0));
      if(t&&t.cur!=null&&Math.abs(sum-t.cur)>0.02){totBad++;out.push(["bad",`${nice(s.payDate)}: ${sec} lines don't add up`,`Lines total ${fmt(sum)}, the stub says ${fmt(t.cur)}. Either a line was misread or payroll's total is off.`])}}
    if(s.net&&s.net.cur!=null){const sum=(sec)=>s.items.filter(i=>i.sec===sec).reduce((a,i)=>a+i.cur,0);
      const calc=r2(sum("earnings")-sum("pretax")-sum("posttax")-sum("taxes"));
      if(Math.abs(calc-s.net.cur)>0.02){netBad++;out.push(["bad",`${nice(s.payDate)}: net pay doesn't match`,`Earnings minus deductions and taxes is ${fmt(calc)}, but ${fmt(s.net.cur)} was deposited.`])}}
    const emp=m.grp.get(s);const sameEmp=ys.slice(0,idx).filter(x=>m.grp.get(x)===emp);
    const prev=sameEmp[sameEmp.length-1];const before=ys[idx-1];
    const newEmp=idx>0&&!prev&&before&&m.grp.get(before)!==emp;
    if(s._renamedFrom&&before&&(before.employer||"")!==(s.employer||""))out.push(["info",`Employer name changed on ${nice(s.payDate)}`,`${s._renamedFrom} → ${s.employer}. Year-to-date totals carry on, so it's the same employer and one W-2.`]);
    const first=(idx===0&&m.pds[0]===s.payDate)||newEmp;
    const gap=prev?Math.round((dObj(s.payDate)-dObj(prev.payDate))/864e5):99;
    const prevOk=prev&&((gap>=6&&gap<=19)||prev.payDate===s.payDate||(before&&before!==prev&&addDays(before.payDate,14)===s.payDate&&m.grp.get(before)!==emp));
    if(newEmp)out.push(["info",`New employer on ${nice(s.payDate)}`,`${s.employer||"Unnamed employer"}${before.employer?` (was ${before.employer})`:""}. Year-to-date totals restart, and you'll get a separate W-2 from each.`]);
    if(first||prevOk){for(const i of s.items){if(i.ytd==null)continue;ytdChecked++;
      let pi=prevOk?prev.items.find(j=>j.sec===i.sec&&j.label===i.label):null;
      /* a line missing from the check before (a bonus check often leaves out lines with nothing this check): use the latest earlier stub that has it */
      if(prevOk&&(!pi||pi.ytd==null)){for(let k=sameEmp.length-2;k>=0;k--){const q=sameEmp[k].items.find(j=>j.sec===i.sec&&j.label===i.label);if(q&&q.ytd!=null){pi=q;break}}}
      if(s.conversion&&!pi){ytdChecked--;continue}const exp=r2((pi&&pi.ytd!=null?pi.ytd:0)+i.cur);
      if(Math.abs(exp-i.ytd)>0.02){ytdBad++;out.push(["bad",`${nice(s.payDate)}: ${i.label} year-to-date jumped`,`Expected ${fmt(exp)} (previous YTD plus this check), stub shows ${fmt(i.ytd)}. Off by ${fmt(i.ytd-exp)}.`])}}}
    const Y=(p)=>s.items.filter(p).reduce((a,i)=>a+(i.ytd!=null?i.ytd:i.cur),0);
    const ssW=Y(i=>i.sec==="earnings"||i.sec==="taxable")-Y(isSec125);
    const ss=Y(isSS),md=Y(isMedi),LIMY=limFor(+s.payDate.slice(0,4));
    /* payroll rounds each check, so allow about a cent per check so far this year */
    const tol=0.02+0.01*state.stubs.filter(x=>x.payDate.slice(0,4)===s.payDate.slice(0,4)&&x.payDate<=s.payDate).length;
    const ficaNow=s.items.filter(i=>isSS(i)||isMedi(i)).reduce((a,i)=>a+Math.abs(i.cur),0);
    if(isExtra(s)&&ficaNow<0.005){}else{
    if(ss&&ssW<=LIMY.ssBase&&Math.abs(ss-ssW*SSR)>tol){ficaBad++;out.push(["bad",`${nice(s.payDate)}: Social Security isn't ${pctS()}`,`Year-to-date Social Security wages ${fmt(ssW)} × ${pctS()} = ${fmt(ssW*SSR)}, withheld ${fmt(ss)}.`])}
    if(ss&&ssW>LIMY.ssBase&&Math.abs(ss-LIMY.ssBase*SSR)>tol){ficaBad++;out.push(["bad",`${nice(s.payDate)}: Social Security over the cap`,`Wages passed the ${fmt0(LIMY.ssBase)} cap, so withholding should stop at ${fmt(LIMY.ssBase*SSR)}. Year-to-date withheld: ${fmt(ss)}.`])}
    if(ss&&ssW>LIMY.ssBase&&!capNoted){capNoted=true;out.push(["info",`Hit the Social Security cap on ${nice(s.payDate)}`,`Wages passed ${fmt0(LIMY.ssBase)}, so Social Security stopped at ${fmt(LIMY.ssBase*SSR)} for the year. Checks after this are bigger.`])}
    if(md&&ssW<=200000&&Math.abs(md-ssW*.0145)>tol){ficaBad++;out.push(["bad",`${nice(s.payDate)}: Medicare isn't 1.45%`,`${fmt(ssW)} × 1.45% = ${fmt(ssW*.0145)}, withheld ${fmt(md)}.`])}}
    if(isExtra(s)){
      const what=s.items.filter(i=>(i.sec==="earnings"||i.sec==="taxable")&&i.cur>0).map(i=>`${i.label} ${fmt(i.cur)}`).join(", ");
      const tax=s.items.filter(i=>i.sec==="taxes").reduce((a,i)=>a+i.cur,0);
      const earnCur=s.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+i.cur,0);
      if(Math.abs(earnCur)<0.005){
        if(Math.abs(tax)>0.005)out.push(["info",`Tax adjustment on ${nice(s.payDate)}`,tax<0?`${fmt(-tax)} of withholding refunded${s.net&&s.net.cur>0?`, paid out as ${fmt(s.net.cur)}`:""}.`:`${fmt(tax)} of withholding taken back${s.net&&s.net.cur<0?` (${fmt(s.net.cur)} net)`:""}, reversing an earlier refund.`]);
        else out.push(["info",`Adjustment on ${nice(s.payDate)}`,`No pay or tax changed hands${what?`; benefit values recorded: ${what}`:""}.`]);
        return;
      }
      out.push(["info",`Extra check on ${nice(s.payDate)}`,`${what}. Taxes ${fmt(tax)}, deposit ${s.net?fmt(s.net.cur):"—"}.`+(/GIFT|GU\b/i.test(what)?" A taxable gift card with a tax gross-up: the company covered the tax, and the card's value counts as W-2 wages.":"")]);
      return;
    }
    const regsBefore=ys.slice(0,idx).filter(x=>!isExtra(x));const pv=regsBefore[regsBefore.length-1];
    if(s.conversion){const opened=s.items.filter(i=>!(pv&&pv.items.some(j=>j.sec===i.sec&&j.label===i.label))&&Math.abs((i.ytd||0)-i.cur)>0.004);
      out.push(["info",`Payroll system changed on ${nice(s.payDate)}`,`Line names changed, and some earlier amounts appear only in year-to-date totals from here on`+(opened.length?`: ${opened.map(i=>`${i.label} ${fmt(r2(i.ytd-i.cur))}`).join(", ")}.`:".")])}
    if(s.note)out.push(["info",`${nice(s.payDate)}: ${s.noteTitle||"Note"}`,s.note]);
    if(pv&&!s.conversion){
      const gr=x=>x.items.filter(i=>i.sec==="earnings"&&!/NON PENS/i.test(i.label)).reduce((a,i)=>a+i.cur,0)||1;
      if(pv.payRate&&s.payRate&&Math.abs(pv.payRate-s.payRate)>0.005)out.push(["info",`Pay rate changed on ${nice(s.payDate)}`,`${fmt(pv.payRate)} → ${fmt(s.payRate)} per period (${((s.payRate/pv.payRate-1)*100).toFixed(1)}%).`]);
      for(const i of s.items){if(!["pretax","posttax","memo","taxable"].includes(i.sec))continue;const pi=pv.items.find(j=>j.sec===i.sec&&j.label===i.label);
        if(!pi||(pi.cur===0&&pi.ytd===0)){if(i.cur>0)out.push(["info",i.sec==="memo"?`Employer added ${i.label} on ${nice(s.payDate)}`:`New line on ${nice(s.payDate)}: ${i.label}`,`${fmt(i.cur)} this check.`]);continue}
        if(Math.abs(pi.cur-i.cur)<=0.01)continue;
        if(i.cur===0&&i.sec!=="pretax")continue;
        if(pi.cur===0&&i.cur>0&&i.sec!=="pretax")continue;
        const pctBased=/401|403|457|PENSION|MATCH|HARBOR/i.test(i.label);
        if(pctBased&&Math.abs(pi.cur/gr(pv)-i.cur/gr(s))<0.0015)continue;
        out.push(["info",`${i.label} changed on ${nice(s.payDate)}`,`${fmt(pi.cur)} → ${fmt(i.cur)} per check.`+(pctBased?` Now ${(i.cur/gr(s)*100).toFixed(2)}% of gross.`:"")])}
      const preSum=x=>x.items.filter(i=>i.sec==="pretax").reduce((a,i)=>a+i.cur,0);const preDiff=r2(preSum(s)-preSum(pv));
      if(Math.abs(gr(pv)-gr(s))<0.01)for(const i of s.items.filter(x=>x.sec==="taxes"&&!isSS(x)&&!isMedi(x))){const pi=pv.items.find(j=>j.sec==="taxes"&&j.label===i.label);
        if(!(pi&&pi.cur>0&&Math.abs(pi.cur-i.cur)/pi.cur>0.01))continue;
        const pp=regsBefore[regsBefore.length-2],ppi=pp&&pp.items.find(j=>j.sec==="taxes"&&j.label===i.label);
        if(ppi&&ppi.cur>0&&Math.abs(ppi.cur-pi.cur)/ppi.cur>0.5&&Math.abs(ppi.cur-i.cur)/ppi.cur<0.75){out.push(["info",`${i.label} was unusual on ${nice(pv.payDate)}`,`Only ${fmt(pi.cur)} that check, against ${fmt(ppi.cur)} on ${nice(pp.payDate)} and ${fmt(i.cur)} on ${nice(s.payDate)}. Likely a one-time payroll correction; the year-to-date still adds up.`]);continue}
        out.push(["info",`${i.label} changed on ${nice(s.payDate)}`,`${fmt(pi.cur)} → ${fmt(i.cur)} per check with the same gross pay. `+(Math.abs(preDiff)>0.01?`Pre-tax deductions ${preDiff>0?"rose":"fell"} by ${fmt(Math.abs(preDiff))}, which changes the taxable amount.`:`Payroll likely switched to new withholding tables.`)])}
      for(const pi of pv.items){if(!["pretax","posttax"].includes(pi.sec))continue;if(!s.items.some(j=>j.sec===pi.sec&&j.label===pi.label))out.push(["info",`${pi.label} stopped on ${nice(s.payDate)}`,`It was ${fmt(pi.cur)} per check before.`])}
    }
  });
  if(m.lastByEmp&&m.lastByEmp.length>1){const ssAll=m.lastByEmp.reduce((a,g)=>a+g.last.items.filter(isSS).reduce((b,i)=>b+(i.ytd!=null?i.ytd:i.cur),0),0);const mx=LIM.ssBase*SSR;
    if(ssAll>mx+0.05)out.push(["info","Extra Social Security withheld",`With ${m.lastByEmp.length} employers, ${fmt(ssAll)} of Social Security was withheld, ${fmt(ssAll-mx)} over the ${fmt(mx)} yearly maximum. You get the extra back as a credit on your federal return (Form 1040, Schedule 3).`]);}
  if(m.latest){const hsaIt=m.latest.items.filter(isHSA);if(hsaIt.length){const fam=hsaIt.some(i=>/FAM/i.test(i.label));const age=ageFor(y);
      const hl=(fam?LIM.hsaFam:LIM.hsaSelf)+(age>=55?LIM.hsaCatch:0);const ht=m.val(isHSAall,m.remaining?"proj":"ytd");
      if(ht>hl+0.5)out.push(["warn",m.remaining?"HSA on pace to go over the limit":"HSA went over the limit",`You and your employer ${m.remaining?"are on pace to put in":"put in"} ${fmt(ht)} against the ${fmt0(hl)} ${fam?"family":"self-only"} limit, ${fmt(ht-hl)} over. `+(m.remaining?"Lower your HSA deduction before year end.":"Extra contributions have to be withdrawn by the tax-filing deadline, or they cost 6% a year until they are. Check with your HSA provider or that year's Form 8889.")])}}
  if(m.latest){const ssWproj=m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(isSec125,"proj");
    if(m.remaining>0&&ssWproj>LIM.ssBase&&!capNoted)out.push(["info","You'll hit the Social Security cap",`Projected Social Security wages ${fmt0(ssWproj)} pass the ${fmt0(LIM.ssBase)} limit, so late-year checks should get bigger.`]);}
  const n=ys.length;
  if(n){if(!totBad&&Object.keys(ys[0].totals||{}).length)out.push(["ok","Section totals add up",`Every earnings, deduction and tax section matches its total on all ${n} stub${n>1?"s":""}.`]);
    if(!netBad)out.push(["ok","Net pay matches the math",`Gross minus deductions and taxes equals the deposit on every stub.`]);
    if(!ytdBad&&ytdChecked)out.push(["ok","Year-to-date totals carry forward",`Each line's YTD equals the previous YTD plus the current check (${ytdChecked} lines checked).`]);
    if(!ficaBad)out.push(["ok","FICA rates are right",`Social Security is ${pctS()} (up to the yearly cap) and Medicare 1.45% of wages after insurance and HSA, as expected.`]);}
  auditPlan(m,y).forEach(c=>out.push(c));
  const order={bad:0,warn:1,info:2,ok:3};out.sort((a,b)=>order[a[0]]-order[b[0]]);return out;
}
function renderChecks(m,y,ck){
  const all=runChecks(m,y);const lab={bad:"Problem",warn:"Check",info:"Change",ok:"OK"};let cs=all;
  if(ck){const dn=nice(ck.payDate),re=new RegExp("\\b"+dn.replace(" ","\\s")+"\\b");const mine=all.filter(c=>c[0]!=="ok"&&(re.test(c[1])||re.test(c[2])));
    cs=[["info",`Notes for the ${dn} check`,mine.length?`${mine.length>1?mine.length+" notes below mention":"The note below mentions"} this check. Switch to Year to date to see the whole year.`:"Nothing unusual on this check: no changes or problems flagged. Switch to Year to date to see the whole year."]].concat(mine,all.filter(c=>c[0]==="ok"))}
  $("checks").innerHTML=cs.map(([s,t,d])=>`<li class="ck"><span class="chip ${s}">${lab[s]}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join("");
  const bad=cs.filter(c=>c[0]==="bad").length,gap=cs.filter(c=>c[0]==="warn").length;
  setSum("checks",bad||gap?`<span class="warn">${bad?`${bad} problem${bad>1?"s":""}`:""}${bad&&gap?" · ":""}${gap?`${gap} to check`:""}</span>`:`No payroll errors · ${cs.filter(c=>c[0]==="info").length} changes noted`);
  const sig=cs.filter(c=>c[0]==="bad"||c[0]==="warn").map(c=>c[1]).join("|");
  if(sig&&ui.checksSig!==sig){ui.checksSig=sig;setOpen("checks",true);const sec=document.querySelector('section[data-k="checks"]');if(sec)applyPanel(sec,true)}
  $("ckSummary").textContent=bad?`${bad} problem${bad>1?"s":""} found`:"No payroll errors found";
}

/* ---------- render: W-2 ---------- */
function renderW2(m,y){
  $("w2year").textContent=y;
  const box=(f)=>{const earn=m.val(i=>i.sec==="earnings"||i.sec==="taxable",f);
    return[
      ["1","Wages, tips, other comp",earn-m.val(i=>i.sec==="pretax",f)],
      ["2","Federal income tax withheld",m.val(isFed,f)],
      ["3","Social Security wages",Math.min(earn-m.val(isSec125,f),limFor(y).ssBase)],
      ["4","Social Security tax withheld",m.val(isSS,f)],
      ["5","Medicare wages",earn-m.val(isSec125,f)],
      ["6","Medicare tax withheld",m.val(isMedi,f)],
      ["12 C","Group-term life over $50k",m.val(isLife,f)],
      ["12 D","401(k) deferrals",m.val(isPreRet,f)],
      ["12 W","HSA (you + employer)",m.val(isHSAall,f)],
      ["12 AA","Roth 401(k)",m.val(isRoth,f)],
      ["12 DD","Health coverage cost",m.val(i=>/MEDICAL|DENTAL|VISION/i.test(i.label)&&!/FSA/i.test(i.label)&&(i.sec==="memo"||i.sec==="pretax"),f)],
      ["17","State income tax",m.val(i=>isStateLocal(i)&&/\bOH\b|OHIO|STATE|\bSIT\b/i.test(i.label),f)],
      ["19","Local / school district tax",m.val(i=>isStateLocal(i)&&!/\bOH\b|OHIO|STATE|\bSIT\b/i.test(i.label),f)]]};
  const a=box("ytd"),p=box("proj");
  const wn=$("w2emp");if(wn){const n=m.lastByEmp?m.lastByEmp.length:1;wn.hidden=n<2;wn.textContent=n<2?"":`Combined from ${n} employers: ${m.lastByEmp.map(g=>g.e||"unnamed").join(" and ")}. You'll get a separate W-2 from each.`}
  renderSsCap(m,y);
  setSum("w2",`Box 1 wages <strong>${fmt0(p[0][2])}</strong> · fed withheld ${fmt0(p[1][2])}`);
  renderW2Check(m,y,box);
  $("w2").innerHTML=`<thead><tr><th>Box</th><th class="n">YTD</th><th class="n">Dec 31</th></tr></thead><tbody>`+
    a.map((r,k)=>r[2]||p[k][2]?`<tr><td><span class="box">${r[0]}</span>${r[1]}</td><td class="n">${fmt0(r[2])}</td><td class="n">${fmt0(p[k][2])}</td></tr>`:"").join("")+`</tbody>`;
}

/* ---------- W-2 check ---------- */
const W2SHORT={"1":"Wages","2":"Federal tax","3":"SS wages","4":"SS tax","5":"Medicare wages","6":"Medicare tax","12 C":"Life insurance","12 D":"401(k)","12 W":"HSA","12 AA":"Roth 401(k)","12 DD":"Health cost","17":"Ohio tax","19":"School tax"};
const W2WHY={"1":"Box 1 is gross minus every before-tax deduction (401(k), health, HSA, FSA). A difference usually means a deduction or a taxable perk (gift card, life insurance) was handled differently.",
  "2":"Federal tax withheld should match your stubs to the cent. A difference may mean a stub is missing or a year-end adjustment was made.",
  "3":"Social Security wages include your 401(k) but not health, HSA or FSA deductions, and stop at the yearly cap.","4":"Should be 6.2% of Box 3.",
  "5":"Medicare wages, like Box 3 but with no cap.","6":"Should be 1.45% of Box 5, plus 0.9% on wages over $200,000.",
  "12 C":"Taxable value of life insurance over $50,000 (W2 GRP LF INS on your stubs).","12 D":"Your pre-tax 401(k) for the year.",
  "12 W":"HSA from you and your employer. A difference often means an employer deposit made outside payroll.","12 AA":"Roth 401(k).",
  "12 DD":"Total cost of health coverage, yours and your employer's. Information only; not taxed.","17":"Ohio income tax withheld.","19":"School district / local tax withheld."};
function renderW2Check(m,y,box){
  const det=$("w2chkBox");const done=!m.remaining&&!m.partial,curY=+todayISO.slice(0,4);
  det.hidden=!(done||y===curY);if(det.hidden)return;
  const rows=box(m.remaining?"proj":"ytd"),W=((state.settings.w2||{})[y])||{};
  let ok=0,bad=0,n=0;
  $("w2chk").innerHTML=rows.filter(r=>Math.abs(r[2])>0.004||W[r[0]]!=null).map(r=>{
    const v=W[r[0]],has=v!=null&&v!=="",d=has?r2(+v-r[2]):null,good=has&&Math.abs(d)<=1;if(has){n++;good?ok++:bad++}
    return`<div class="w2r${has?(good?" ok":" bad"):""}"><div class="w2l"><span class="box">${r[0]}</span>${W2SHORT[r[0]]||r[1]}<small>Stubs ${fmt(r[2])}</small></div>
      <input class="w2in" data-box="${r[0]}" type="number" inputmode="decimal" step="0.01" placeholder="Your W-2" value="${has?v:""}" aria-label="Your W-2 box ${r[0]}">
      <span class="w2res">${has?(good?"✓":(d>0?"+":"−")+fmt(Math.abs(d)).slice(1)):""}</span>${has&&!good?`<p class="w2why">${W2WHY[r[0]]||""}</p>`:""}</div>`}).join("");
  const sm=det.querySelector("summary");sm.textContent=n?`Check your W-2 · ${ok} of ${n} match${bad?` · ${bad} to look at`:""}`:"Check your W-2";
  if(m.remaining)sm.textContent+=" (stubs projected to Dec 31)";
}
document.addEventListener("change",e=>{const t=e.target;if(!t.classList||!t.classList.contains("w2in"))return;const y=state.year,all=state.settings.w2=state.settings.w2||{},W=all[y]=all[y]||{};
  const v=t.value.trim();if(v===""||!isFinite(+v))delete W[t.dataset.box];else W[t.dataset.box]=+v;save();keepPos(()=>render())});

/* ---------- year-end checklist ---------- */
function renderYearEnd(m,y){
  const sec=document.querySelector('section[data-k="yearend"]');const cur=+todayISO.slice(0,4),mo=+todayISO.slice(5,7);
  const show=y===cur&&m.remaining>0&&!m.partial&&mo>=10&&state.tab==="year";
  if(!show){sec.hidden=true;return}
  const n=m.remaining,items=[],L=limFor(y),age=ageFor(y),pds=m.pds.filter(d=>d>m.latest.payDate),lastPd=pds[pds.length-1];
  const dl=d=>`${nice(d)}`;
  /* HSA */
  const hsaItems=m.latest.items.filter(isHSA);
  if(hsaItems.length){const fam=hsaItems.some(i=>/FAM/i.test(i.label)),hLim=(fam?L.hsaFam:L.hsaSelf)+(age>=55?L.hsaCatch:0),hP=m.val(isHSAall,"proj"),room=r2(hLim-hP),now=r2(m.val(isHSA,"cur"));
    if(room>1)items.push({k:"hsa",t:`HSA: ${fmt0(room)} of room left`,d:`Raise your HSA to about <b class="num">${fmt(now+room/n)}</b> per check (from ${fmt(now)}) for the last ${n} paydays, or make a one-time deposit to your HSA before Dec 31. After that, ${y}'s room is gone.`,due:pds[0]});
    else if(room<-0.5)items.push({k:"hsa",t:`HSA: ${fmt0(-room)} over the limit`,d:`Lower your HSA to about <b class="num">${fmt(Math.max(0,now+room/n))}</b> per check. Over-contributions are taxed unless removed before you file.`,due:pds[0],warn:1})}
  /* withholding */
  if(/single/i.test(m.latest.filing||"Single")){const T=taxCalc(m);
    if(T.gap>100)items.push({k:"wh",t:`Federal tax: on track to owe ${fmt0(T.gap)}`,d:`Add about <b class="num">${fmt0(Math.ceil(T.per))}</b> per check on W-4 line 4(c) for the ${n} paydays left, or set the money aside for April.${T.gap<1000?" Owing under $1,000 generally avoids an underpayment penalty.":""}`,due:pds[0],warn:T.gap>=1000});
    else if(T.gap<-1500)items.push({k:"wh",t:`Federal tax: on track for a ${fmt0(-T.gap)} refund`,d:`That's money you lent the IRS. For next year, consider lowering withholding (a new W-4) so it lands in your checks instead.`})}
  /* 401(k) */
  {const cu=age>=60&&age<=63?L.c60:age>=50?L.c50:0,kLim=L.k401+cu,kP=m.val(isDefer,"proj"),kY=m.val(isDefer,"ytd"),room=r2(kLim-kP),now=r2(m.val(isDefer,"cur"));
    if(room>500)items.push({k:"k401",t:`401(k): ${fmt0(room)} of room you won't use`,d:`You're on pace for ${fmt0(kP)} of your ${fmt0(kLim)} limit${cu?` (includes the ${fmt0(cu)} age-${age>=60&&age<=63?"60–63":"50"} catch-up)`:""}. To use all of it you'd need about <b class="num">${fmt0((kLim-kY)/n)}</b> per check (now ${fmt(now)}); any amount helps. Unused room doesn't carry over.`,due:pds[0]})}
  /* next year's Roth catch-up line */
  {const R=rothCatch(y+1);if(R&&(R.over||R.gap<15000))items.push({k:"rothcu",t:R.over?`${y+1} catch-ups will have to be Roth`:`${fmt0(R.gap)} under the Roth catch-up line`,
    d:R.over?`Your ${y} Social Security wages are on pace for ${fmt0(R.b3)}, over ${fmt0(R.thr)}. Anything you put in above the ${fmt0(R.reg)} regular limit in ${y+1} goes in as Roth. It only matters if you contribute more than ${fmt0(R.reg)}.`:`Your ${y} Social Security wages are on pace for ${fmt0(R.b3)}. Going over ${fmt0(R.thr)} (a bonus, a raise) makes ${y+1} catch-ups Roth-only. It only matters if you contribute more than ${fmt0(R.reg)}.`,warn:R.over})}
  /* bonus */
  {const prev=state.stubs.filter(x=>isExtra(x)&&isBonusCheck(x)&&x.payDate.startsWith((y-1)+"")).sort((a,b)=>a.payDate<b.payDate?-1:1);
    const got=m.ys.some(x=>isExtra(x)&&isBonusCheck(x)&&x.payDate>=`${y}-${prev.length?prev[0].payDate.slice(5,7):"11"}-01`);
    if(prev.length&&!got){const amt=prev.reduce((a,x)=>a+x.items.filter(i=>i.sec==="earnings").reduce((b,i)=>b+i.cur,0),0),T=taxCalc(m),k=m.val(isDefer,"cur")/(m.val(i=>i.sec==="earnings","cur")||1);
      const extra=Math.max(0,(T.top-.22))*amt*(1-k);
      items.push({k:"bonus",t:`Bonus: usually arrives around ${dl(prev[0].payDate)}`,d:`Last year's was ${fmt0(amt)}. Bonuses are withheld at a flat 22% federal${T.top>.22?`, but your top bracket is ${Math.round(T.top*100)}%, so a bonus that size adds about <b class="num">${fmt0(extra)}</b> to what you'll owe in April`:""}. Plan → Bonus estimator shows what you'd keep.`})}}
  /* Social Security cap */
  {const ssW=m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(isSec125,"proj");if(ssW>L.ssBase)items.push({k:"ss",t:`Social Security stops this year`,d:`Your wages pass the ${fmt0(L.ssBase)} cap, so the last checks of the year will be bigger. See W-2 → Social Security cap.`})}
  /* next year */
  {const NL=LIMS[y+1];if(NL&&hsaItems.length){const fam=hsaItems.some(i=>/FAM/i.test(i.label)),age1=ageFor(y+1),lim=(fam?NL.hsaFam:NL.hsaSelf)+(age1>=55?NL.hsaCatch:0),er=m.val(isHSAer,"proj"),np=payDates(y+1).filter(d=>d.startsWith((y+1)+"")).length||26,need=Math.max(0,(lim-er)/np);
    items.push({k:"next",t:`${y+1}: set your HSA to ${fmt(need)} per check`,d:`The ${y+1} limit is ${fmt0(lim)}${age1>=55?" with your catch-up":""}. With ${fmt0(er)} from your employer, ${fmt(need)} × ${np} paydays fills it. Make the change during open enrollment. Plan → Next year has the details.`})}}
  const Y=((state.settings.ye||{})[y])||{},todo=items.filter(i=>!Y[i.k]),dn=items.filter(i=>Y[i.k]);
  $("yeList").innerHTML=items.length?[...todo,...dn].map(i=>`<label class="ye${Y[i.k]?" done":""}${i.warn?" warn":""}"><input type="checkbox" data-ye="${i.k}"${Y[i.k]?" checked":""}><span><b>${i.t}</b><small>${i.d}${i.due&&!Y[i.k]?` <em>Next payday: ${dl(i.due)}.</em>`:""}</small></span></label>`).join(""):`<p class="note">Nothing to do: HSA, 401(k) and withholding are all on track.</p>`;
  $("yeNote").textContent=`Built from your stubs through ${nice(m.latest.payDate)} and the ${n} paydays left. Check items off as you handle them.`;
  setSum("yearend",todo.length?`<strong>${todo.length}</strong> to do before Dec 31`:"All done");
  sec.hidden=false;
}
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset||!t.dataset.ye)return;const y=state.year,all=state.settings.ye=state.settings.ye||{},Y=all[y]=all[y]||{};if(t.checked)Y[t.dataset.ye]=1;else delete Y[t.dataset.ye];save();keepPos(()=>render())});

/* ---------- render: tax ---------- */
function taxCalc(m,ov){const y=+m.latest.payDate.slice(0,4),st=Object.assign({},taxIn(y),ov||{}),DC=dedCr(y);
  const wages=m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(i=>i.sec==="pretax","proj");
  const ssW=m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(isSec125,"proj");
  const se=Math.max(0,+st.seProfit||0),oth=Math.max(0,+st.otherInc||0),est=Math.max(0,+st.estPaid||0);
  const seBase=se*0.9235;const seTax=se>=400?Math.min(seBase,Math.max(0,LIM.ssBase-ssW))*(0.062+SSR)+seBase*0.029:0;const halfSE=seTax/2;
  const agi=wages+oth+se-halfSE;
  const itemDed=Math.max(0,st.itemDed!=null&&ov&&"itemDed"in ov?+st.itemDed||0:DC.item.v),credits=Math.max(0,st.credits!=null&&ov&&"credits"in ov?+st.credits||0:DC.cr.v);
  /* Tax X-Ray sends its total deductions (standard or itemized, plus its other deductions) */
  const dT=st.dedTotal!=null&&isFinite(+st.dedTotal)&&!(ov&&"itemDed"in ov);
  const itemized=dT?!!st.dedItem:itemDed>LIM.std,ded=dT?+st.dedTotal:itemized?itemDed:LIM.std,pre=Math.max(0,agi-ded-(LIM.exempt||0));
  const qbi=LIM.noQbi?0:Math.min(0.2*Math.max(0,se-halfSE),0.2*pre);const taxable=Math.max(0,pre-qbi);
  const incB=bracketTax(taxable),inc=Math.max(0,incB-credits);
  /* 0.9% Additional Medicare over $200,000 (single); payroll withholds it on wages over $200,000, side-business earnings add to the base */
  const addMed=Math.max(0,ssW+(se>=400?seBase:0)-200000)*0.009,addMedWh=Math.max(0,ssW-200000)*0.009;
  /* one-time extras for a year, like a 401(k) withdrawal: tax withheld on a 1099-R, and the 10% early-withdrawal or other added taxes */
  const othWH=Math.max(0,+st.otherWH||0),othTax=Math.max(0,+st.otherTax||0);
  const total=inc+seTax+addMed+othTax;const withheld=m.val(isFed,"proj")+est+othWH+addMedWh;
  const ssCredit=m.lastByEmp&&m.lastByEmp.length>1?Math.max(0,m.lastByEmp.reduce((a,g)=>a+g.last.items.filter(isSS).reduce((b,i)=>b+(i.ytd!=null?i.ytd:i.cur),0),0)-LIM.ssBase*SSR):0;
  const gap=total-withheld-ssCredit;
  const top=(LIM.br.find(([hi])=>taxable<=hi)||LIM.br[LIM.br.length-1])[1];
  return{gap,per:m.remaining?gap/m.remaining:0,taxable,top,total,seTax,inc,incB,withheld,agi,wages,se,oth,est,othWH,othTax,halfSE,ded,itemized,qbi,credits,addMed,ssCredit,DC}}

/* W-4 fix-it: what to change so the year ends at the refund you want */
function w4Fix(m,gap,taxable){
  const want=+(state.settings.w4t||0)||0,n=m.remaining,need=gap+want,per=need/n,top=(LIM.br.find(([hi])=>taxable<=hi)||[0,.22])[1]||.22;
  const npy=m.pds.length||26,ded=Math.round(-per*npy/top/100)*100;
  let out;
  if(Math.abs(per)<1)out=`You're right on target. Leave your W-4 as it is.`;
  else if(per>0)out=`Add <b class="num">${fmt0(Math.ceil(per))}</b> per check to W-4 Step 4(c) (on top of any amount already there) for the ${n} paydays left. That withholds about ${fmt0(Math.ceil(per)*n)} more by Dec 31.`;
  else out=`You're on track to get back ${fmt0(-need)} more than you want. If Step 4(c) has an amount, lower it by <b class="num">${fmt0(Math.floor(-per))}</b> per check. If it's blank, enter about <b class="num">${fmt0(ded)}</b> on Step 4(b) (deductions) instead.`;
  return`<div class="w4fix"><div class="er-head"><h3>W-4 fix-it</h3>
    <label class="field" style="flex-direction:row;align-items:center;gap:8px;white-space:nowrap">Refund I want <input id="w4t" class="w2in" style="width:110px;flex:none" type="number" inputmode="decimal" step="100" value="${want}" aria-label="Refund you want, in dollars"></label></div>
    <p class="note" style="margin:6px 0 0">${out}</p>
    <p class="note" style="margin:6px 0 0">Give the new W-4 to payroll; it usually starts within a check or two. A Step 4(c) amount stays until you change it, so reset it in January if you only needed it this year. Use 0 to aim for owing nothing.</p></div>`}
document.addEventListener("change",e=>{if(e.target&&e.target.id==="w4t"){const v=e.target.value.trim();state.settings.w4t=v===""?0:+v||0;save();keepPos(()=>render())}});
function bracketTax(t){let tax=0,lo=0;for(const[hi,r]of LIM.br){if(t<=lo)break;tax+=(Math.min(t,hi)-lo)*r;lo=hi}return tax}
function renderTax(m){
  if(m.partial){$("fsLabel").textContent="";$("taxOut").innerHTML=`<p class="note">Only stubs through ${nice(m.latest.payDate)} are loaded for ${state.year}, so there's no full-year estimate yet. Add the rest of the year to see one.</p>`;setSum("tax",`Partial year (through ${nice(m.latest.payDate)})`);return}
  const st=taxIn(state.year);const fs=m.latest.filing||"Single";$("fsLabel").textContent=`Filing as ${fs}`;
  if(!/single/i.test(fs)){$("taxOut").innerHTML=`<p class="note">This estimate only handles Single filing. Withholding for ${state.year} was set as ${esc(fs)}, and a joint return depends on a spouse's income too, so no estimate is shown.</p>`;setSum("tax",`No estimate (withholding set as ${esc(fs)})`);return}
  const TC=taxCalc(m),{othWH,othTax}=TC,{wages,se,oth,est,halfSE,ded,itemized,qbi,taxable,incB,credits,inc,seTax,addMed,total,withheld,ssCredit,gap}=TC;
  const per=m.remaining?gap/m.remaining:0;
  const rows=[[(m.remaining?"Projected W-2 wages":"W-2 wages")+" (Box 1)",wages],se?["Side business profit",se]:null,oth?["Other taxable income",oth]:null,se?["Half of self-employment tax",-halfSE]:null,
    [itemized?`Itemized deductions${st.dedTotal==null&&TC.DC.item.from!==state.year?` (${TC.DC.item.from}'s)`:""}`:st.dedTotal!=null&&Math.abs(ded-LIM.std)>0.5?"Deductions":"Standard deduction",-ded],LIM.exempt?["Personal exemption",-LIM.exempt]:null,qbi?["Qualified business income deduction",-qbi]:null,["Taxable income",taxable,1],credits>0.5?["Income tax before credits",incB]:null,credits>0.5?[`Credits${TC.DC.cr.from!==state.year?` (${TC.DC.cr.from}'s)`:""}`,-Math.min(credits,incB)]:null,["Income tax",inc],othTax>0.5?["Other taxes (like the 10% early-withdrawal tax)",othTax]:null,se?["Self-employment tax",seTax]:null,addMed>0.5?["Additional Medicare tax (0.9%)",addMed]:null,["Total federal tax",total,1],
    ["Withheld by Dec 31"+(est?" + estimates":"")+(othWH>0.5?" + other withholding":""),-withheld],ssCredit>0.5?["Extra Social Security credit",-ssCredit]:null].filter(Boolean);
  const TX=(state.settings.txr||{})[state.year];
  if(TX&&TX.out){const o=TX.out,fb=-o.fedBal,own=gap,lastPay=(m.ys.filter(s=>!s.virtual).slice(-1)[0]||{}).payDate,stale=lastPay&&(!TX.pxrAsOf||TX.pxrAsOf<lastPay);
    const res=v=>v>0.5?`<span class="down">owe ${fmt0(v)}</span>`:v<-0.5?`<span class="up">refund ${fmt0(-v)}</span>`:"even";
    const owe2=fb>0.5;setSum("tax",(owe2?`<span class="warn">Owe <strong>${fmt0(fb)}</strong></span>`:`Refund <strong>${fmt0(-fb)}</strong>`)+` · Tax X-Ray`);
    $("taxOut").innerHTML=`<div class="verdict ${owe2?"owe":"refund"}"><span class="eyebrow">Tax X-Ray: ${m.remaining?(owe2?"projected to owe":"projected refund"):(owe2?"owed":"refund")}</span><span class="big">${fmt0(Math.abs(fb))}</span>
      <span class="note">Federal, from Tax X-Ray on ${nice(TX.at)}${TX.at&&TX.at.slice(0,4)!==String(state.year)?", "+TX.at.slice(0,4):""}. Its W-4 tool shows what to change.</span></div>
      ${stale?`<div class="rv-banner warn">${TX.pxrAsOf?`Tax X-Ray has your stubs through ${nice(TX.pxrAsOf)}; you've added newer ones here.`:"Tax X-Ray's wages weren't sent from here, so they may not match your stubs."} Tap Send to Tax X-Ray, apply it there, then send the results back.</div>`:""}
      <div class="tbl-wrap"><table class="txres"><thead><tr><th></th><th class="n">Tax</th><th class="n">Paid</th><th class="n">Result</th></tr></thead><tbody>
        <tr><td>Federal</td><td class="n">${fmt0(o.fedTotal)}</td><td class="n">${fmt0(o.fedPaid)}</td><td class="n">${res(-o.fedBal)}</td></tr>
        <tr><td>Ohio</td><td class="n">${fmt0(o.ohTax)}</td><td class="n">${fmt0(o.ohPaid)}</td><td class="n">${res(-o.ohBal)}</td></tr>
        <tr><td>Local</td><td class="n">${fmt0(o.locTax)}</td><td class="n">${fmt0(o.locPaid)}</td><td class="n">${res(-o.locBal)}</td></tr>
        <tr class="total"><td>All three</td><td class="n">${fmt0(o.total)}</td><td class="n">${fmt0(o.fedPaid+o.ohPaid+o.locPaid)}</td><td class="n">${res(-o.bal)}</td></tr></tbody></table></div>
      <details class="ohbox"><summary>Paycheck X-Ray's own math ${Math.abs(own-fb)<25?`<span class="up">· matches</span>`:`<span class="muted">· ${fmt0(Math.abs(own-fb))} ${own>fb?"more owed":"less owed"}</span>`}</summary>
        <div class="tbl-wrap"><table><tbody>${rows.map(r=>`<tr${r[2]?' class="total"':""}><td>${r[0]}</td><td class="n">${fmt0(r[1])}</td></tr>`).join("")}<tr class="total"><td>${own>0.5?"Owe":"Refund"}</td><td class="n">${fmt0(Math.abs(own))}</td></tr></tbody></table></div>
        <p class="note">Same inputs as Tax X-Ray; used here for the bonus, next-dollar and what-if figures. ${Math.abs(own-fb)>=25?(stale?"The difference is the newer stubs.":"A small difference can come from rules only Tax X-Ray handles, such as the SALT limit, Ohio business income or the overtime deduction."):""}</p></details>`;
    return}
  const owe=gap>0.5;
  setSum("tax",owe?`<span class="warn">${m.remaining?"Projected to owe":"Estimated owed"} <strong>${fmt0(gap)}</strong></span>`:`Projected refund <strong>${fmt0(-gap)}</strong>`);
  $("taxOut").innerHTML=`<div class="verdict ${owe?"owe":"refund"}"><span class="eyebrow">${m.remaining?(owe?"Projected to owe":"Projected refund"):(owe?`Estimated owed for ${state.year}`:`Estimated refund for ${state.year}`)}</span><span class="big">${fmt0(Math.abs(gap))}</span>
    <span class="note">${owe?(m.remaining?`The W-4 fix-it below shows what to change.`:"The year's paychecks are all in, so this is what withholding left to settle on the return.")+(gap<1000?" Owing under $1,000 generally avoids an underpayment penalty.":""):"Withholding covers the estimate."}</span></div>
    <div class="tbl-wrap"><table><tbody>${rows.map(r=>`<tr${r[2]?' class="total"':""}><td>${r[0]}</td><td class="n">${fmt0(r[1])}</td></tr>`).join("")}</tbody></table></div>
    ${m.remaining?w4Fix(m,gap,taxable):""}
    <p class="note">Estimate using ${state.year} Single brackets and ${itemized?"your itemized deductions":"the standard deduction"}${credits>0.5?" and credits":""}. It assumes the latest check repeats and treats side-business profit as qualified business income. Itemized deductions and credits left blank use last year's.</p>`;
}

/* ---------- render: meters ---------- */
function meter(cls,title,ytd,proj,limit,lines,cu,ahead){
  const pct=v=>Math.min(100,v/limit*100).toFixed(2);
  const zone=cu>0?`<div class="cu" style="left:${pct(limit-cu)}%" title="Age catch-up: ${fmt0(cu)}"></div><div class="cutick" style="left:${pct(limit-cu)}%"></div>`:"";
  return`<div class="meter"><div class="meter-top"><b>${title}</b><span class="num">${fmt0(proj)} of ${fmt0(limit)}</span></div>
    <div class="track ${cls}" role="img" aria-label="${title}: ${fmt0(ytd)} so far, ${fmt0(proj)} projected, limit ${fmt0(limit)}">${zone}<div class="proj" style="width:${pct(proj)}%"></div><div class="ytd" style="width:${pct(ytd)}%"></div></div>
    ${cu>0?`<div class="cu-leg">${ahead?"":'<span><i class="sw sw-ytd"></i>So far</span>'}<span><i class="sw sw-proj"></i>Projected</span><span><i class="sw sw-cu"></i>Catch-up ${fmt0(cu)} (regular limit ${fmt0(limit-cu)})</span></div>`:""}
    ${lines.map(l=>`<small>${l}</small>`).join("")}</div>`;
}
function renderMeters(m){
  const age=ageFor(state.year);const catchUp=age>=60&&age<=63?LIM.c60:age>=50?LIM.c50:0;const kLim=LIM.k401+catchUp;
  const nReg=m.ys.filter(s=>!isExtra(s)).length||1;
  const kY=m.val(isDefer,"ytd"),kP=m.val(isDefer,"proj"),kC=m.remaining?m.val(isDefer,"cur"):r2(kY/nReg);
  const rothY=m.val(isRoth,"ytd"),loanY=m.val(isLoan,"ytd");
  const need=m.remaining?Math.max(0,(kLim-kY)/m.remaining):0;
  const mY=m.val(isMatch,"ytd");const erP=m.val(isErRet,"proj");
  const gross=m.remaining?m.val(i=>i.sec==="earnings","cur"):r2(m.val(i=>i.sec==="earnings","ytd")/nReg);const perLbl=m.remaining?"per check":"per check on average";
  const kLines=[`${fmt0(kY)} so far`+(rothY?` (${fmt0(kY-rothY)} pre-tax + ${fmt0(rothY)} Roth)`:"")+` · ${fmt(kC)} ${perLbl} (${gross?(kC/gross*100).toFixed(1):0}% of gross).`,
    m.partial?`Only stubs through ${nice(m.latest.payDate)} are loaded, so the year isn't complete.`:m.remaining===0?(kY<kLim?`Year finished ${fmt0(kLim-kY)} under the limit.`:`Reached the limit.`):kP<kLim?`To max out, raise it to about <b class="num">${fmt0(need)}</b> per check for the ${m.remaining} paydays left.`:`On pace to reach the limit.`,
    (catchUp?`Limit includes the ${fmt0(catchUp)} age catch-up.`:`No catch-up yet; that starts the year you turn 50.`)+(kY&&mY?` Match runs about ${Math.round(mY/kY*100)}% of what you put in.`:"")+(erP?` Employer retirement money this year: about <b class="num">${fmt0(erP)}</b>.`:" These stubs don't list employer contributions.")+(loanY?` 401(k) loan repayments (${fmt0(loanY)}) aren't contributions and aren't counted here.`:"")];
  const hsaItems=m.latest.items.filter(isHSA);const fam=hsaItems.some(i=>/FAM/i.test(i.label));
  const hLim=(fam?LIM.hsaFam:LIM.hsaSelf)+(age>=55?LIM.hsaCatch:0);
  const hY=m.val(isHSAall,"ytd"),hP=m.val(isHSAall,"proj"),hEr=m.val(isHSAer,"ytd"),hC=m.remaining?m.val(isHSA,"cur"):r2((hY-hEr)/nReg);
  const hNeed=m.remaining?Math.max(0,(hLim-hY)/m.remaining):0;
  const extraPer=m.remaining?(hLim-hP)/m.remaining:0;
  const hLines=[`${fmt0(hY)} so far: ${fmt0(hY-hEr)} from you (${fmt(hC)} ${perLbl}) and ${fmt0(hEr)} from your employer.`,
    m.remaining===0?(hY>hLim+0.5?`<b>Year finished ${fmt0(hY-hLim)} over the limit.</b>`:(hLim-hY>1?`Year finished ${fmt0(hLim-hY)} under the limit.`:`Hit the limit exactly.`)):hP>hLim+0.5?`<b>Projected ${fmt0(hP-hLim)} over the limit.</b> Lower it by about ${fmt0(-extraPer)} per check.`:hLim-hP>1?`Room left: ${fmt0(hLim-hP)}. Adding about <b class="num">${fmt0(extraPer)}</b> per check (about <b class="num">${fmt0(hC+extraPer)}</b> total) would fill it.`:`On pace to hit the limit exactly.`,
    `${fam?"Family":"Self-only"} limit${age>=55?" plus the age-55 catch-up":""}. Employer deposits count toward it.`];
  {const rl=rothCatchLine(rothCatch(state.year),kP);if(rl)kLines.push(rl)}
  const sr=(mm,w)=>{const g=mm.val(i=>i.sec==="earnings",w);if(!(g>0))return null;const k=mm.val(isDefer,w),h=mm.val(isHSA,w),ek=mm.val(isErRet,w),eh=mm.val(isHSAer,w);return{g,you:k+h,emp:ek+eh,k,h,ek,eh}};
  const R=sr(m,m.remaining?"proj":"ytd"),pm=state.stubs.some(x=>x.payDate.startsWith(String(state.year-1)))?model(state.year-1):null,P=pm?sr(pm,"ytd"):null;
  const pc=(a,g)=>(a/g*100).toFixed(1)+"%";
  const rate=R?`<div class="srate"><div class="stat"><small>You save${m.remaining?", projected":""}</small><b>${pc(R.you,R.g)}</b><small>${fmt0(R.you)} of ${fmt0(R.g)} gross${P?` · ${state.year-1}: ${pc(P.you,P.g)}`:""}</small></div>
    <div class="stat"><small>With employer money</small><b>${pc(R.you+R.emp,R.g)}</b><small>${fmt0(R.you+R.emp)} in all${P?` · ${state.year-1}: ${pc(P.you+P.emp,P.g)}`:""}</small></div>
    <p class="note" style="margin:0">You: 401(k) ${fmt0(R.k)}${R.h?`, HSA ${fmt0(R.h)}`:""}. Employer: retirement ${fmt0(R.ek)}${R.eh?`, HSA ${fmt0(R.eh)}`:""}. Share of gross pay, bonuses included. Each extra 1% of pay to your 401(k) is about ${fmt0(R.g/100)} a year.</p></div>`:"";
  $("meters").innerHTML=rate+meter("",rothY?"401(k), your contributions (pre-tax + Roth)":"401(k), your contributions",kY,kP,kLim,kLines,catchUp)+(hsaItems.length?meter("hsa","HSA",hY,hP,hLim,hLines,age>=55?LIM.hsaCatch:0):"")+k401Total(m,catchUp);
  setSum("savings",`401(k) <strong>${fmt0(k401Sum)}</strong> total`+(hsaItems.length?` · HSA `+(hP>hLim+0.5?`<span class="warn">${fmt0(hP-hLim)} over</span>`:`<strong>${fmt0(Math.max(0,hLim-hP))}</strong> room left`):""));
}

/* ---------- Social Security wage cap ---------- */
function renderSsCap(m,y){
  const box=$("ssCap");const L=limFor(y),base=L.ssBase,rate=L.ssRate||.062;
  if(!m.latest||!base){box.innerHTML="";return}
  if(m.lastByEmp.length>1){const f=m.remaining?"proj":"ytd",w=r2(m.val(i=>i.sec==="earnings"||i.sec==="taxable",f)-m.val(isSec125,f)),t=m.val(isSS,f),max=r2(base*rate),xs=r2(t-max);
    setSum("sscap",`${m.lastByEmp.length} employers`);
    box.innerHTML=meter("",`Social Security wages, ${y}, all employers`,w,w,base,[
      `Each employer withholds Social Security on its own and only stops at the cap on its own pay, so the combined ${fmt0(w)} ${w>base?`passed the ${fmt0(base)} cap`:`is under the ${fmt0(base)} cap`}.`,
      xs>0.5?`<b>${fmt0(xs)} more than the ${fmt(max)} maximum was withheld.</b> It comes back as a credit on your tax return (Schedule 3, excess Social Security).`:`Withheld ${fmt(t)}, within the ${fmt(max)} maximum.`],0);return}
  const ssw=s=>{const Y=p=>s.items.filter(p).reduce((a,i)=>a+(i.ytd!=null?i.ytd:i.cur),0);return r2(Y(i=>i.sec==="earnings"||i.sec==="taxable")-Y(isSec125))};
  const cur=s=>r2(s.items.filter(i=>i.sec==="earnings"||i.sec==="taxable").reduce((a,i)=>a+i.cur,0)-s.items.filter(isSec125).reduce((a,i)=>a+i.cur,0));
  const ytd=ssw(m.latest),per=cur(m.reg),proj=r2(ytd+per*m.remaining),max=base*rate,bump=Math.min(per,Math.max(0,per))*rate;
  let lines=[],head="";
  const hit=m.ys.find(s=>ssw(s)>base+0.005);
  if(hit){const before=r2(base-(ssw(hit)-cur(hit)));
    head=`Hit the cap on ${nice(hit.payDate)}`;
    lines=[`Social Security wages passed ${fmt0(base)} on that check, so only ${fmt(Math.max(0,before)*rate)} came out of it and none after. The year's maximum is ${fmt(max)}.`,
      m.ys.some(x=>x.payDate>hit.payDate&&!isExtra(x))||m.remaining?`Each regular check after that is about <b class="num">${fmt(bump)}</b> bigger.`:`That was the last check of the year, so it was the only one that got bigger.`]}
  else if(proj>base+0.005&&per>0){const n=Math.ceil((base-ytd)/per),d=m.pds.filter(x=>x>m.latest.payDate)[n-1];
    head=`On pace to hit the cap${d?` on ${nice(d)}`:""}`;
    lines=[`${fmt0(ytd)} so far, about ${fmt0(per)} per check. Social Security stops once wages pass ${fmt0(base)}.`,
      `Checks after that would be about <b class="num">${fmt(bump)}</b> bigger, with ${fmt(max)} withheld for the year.`]}
  else{const short=r2(base-proj);
    head=m.remaining?`Won't reach the cap in ${y}`:`Didn't reach the cap in ${y}`;
    lines=[`${m.remaining?"Projected":"Total"} Social Security wages ${fmt0(proj)}, ${fmt0(short)} under the ${fmt0(base)} cap, so Social Security comes out of every check.`,
      m.remaining?`A bonus or extra pay of about <b class="num">${fmt0(short)}</b> more this year would reach it. After that, checks would be about ${fmt(bump)} bigger.`:`You'd have needed ${fmt0(short)} more in wages to reach it.`]}
  lines.push(`Social Security wages are gross pay plus taxable benefits, minus health, dental, vision, HSA and FSA deductions. Your 401(k) doesn't lower them. Medicare has no cap.`);
  setSum("sscap",head);
  box.innerHTML=meter("",`Social Security wages, ${y}`,ytd,Math.max(proj,ytd),base,lines,0);
}

/* ---------- what-if paycheck ---------- */
function wiBasis(s){const E=s.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+i.cur,0),T=s.items.filter(i=>i.sec==="taxable").reduce((a,i)=>a+i.cur,0),D=s.items.filter(isPreRet).reduce((a,i)=>a+i.cur,0);
  if(!(D>0))return{E,T,b:E};const near=v=>Math.abs(v*200-Math.round(v*200));return{E,T,b:near(D/(E+T))<near(D/E)?E+T:E}}
function renderWhatIf(m,y){
  const sec=document.querySelector('section[data-k="whatif"]');const s=m.reg;
  if(!s||!s.net||s.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+i.cur,0)<=0){sec.hidden=true;return}
  const L=limFor(y),n=m.pds.length||26;
  const sum=p=>r2(s.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0));
  const {E,T,b}=wiBasis(s);const D=sum(isPreRet),H=sum(isHSA),fed=sum(isFed),fica=sum(isSS),med=sum(isMedi);
  const pre=sum(i=>i.sec==="pretax"),post=sum(i=>i.sec==="posttax"),sec125=sum(isSec125),other125=r2(sec125-H);
  const W=r2(E+T-pre);const st=s.items.filter(isStateLocal);
  const w=state.settings.wi||{};const kNow=b?D/b*100:0;
  const ins=re=>sum(i=>isHealthEE(i)&&re.test(i.label)),mN=ins(/MED/i),dN=ins(/DENT/i),vN=ins(/VIS/i);
  const raise=w.raise!=null?+w.raise:0,kPct=w.k!=null?+w.k:Math.round(kNow*100)/100,hsa=w.hsa!=null?+w.hsa:H,xf=w.x!=null?+w.x:0;
  const mW=w.med!=null?+w.med:mN,dW=w.den!=null?+w.den:dN,vW=w.vis!=null?+w.vis:vN,dIns=r2(mW+dW+vW-mN-dN-vN);
  [["wiRaise",raise],["wiK",kPct],["wiH",hsa],["wiX",xf],["wiMed",mW],["wiDen",dW],["wiVis",vW]].forEach(([id,v])=>{const el=$(id);if(document.activeElement!==el)el.value=String(+(+v).toFixed(2))});
  /* federal: calibrate an annual adjustment so 2026-style percentage method reproduces today's withholding */
  const br=t=>{let tax=0,lo=0;for(const[hi,r]of L.br){if(t<=lo)break;tax+=(Math.min(t,hi)-lo)*r;lo=hi}return tax};
  let lo=-200000,hi=200000;for(let k=0;k<80;k++){const mid=(lo+hi)/2;if(br(Math.max(0,W*n-mid))/n>fed)lo=mid;else hi=mid}const adj=(lo+hi)/2;
  const calOK=fed>0.5&&Math.abs(br(Math.max(0,W*n-adj))/n-fed)<1;
  const lastY=Math.max(...state.stubs.map(x=>+x.payDate.slice(0,4))),canNext=y===lastY&&!!LIMS[y+1],nx=canNext&&w.ly==="next",LY=nx?y+1:y,LL=limFor(LY);
  const adjL=adj+(nx?(LL.std||0)-(L.std||0):0),brL=t=>{let tax=0,lo=0;for(const[hi,r]of LL.br){if(t<=lo)break;tax+=(Math.min(t,hi)-lo)*r;lo=hi}return tax};
  const f=1+raise/100,E2=r2(E*f),b2=r2(b-E+E2),D2=r2(b2*kPct/100),H2=r2(hsa);
  const pre2=r2(pre-D+D2-H+H2+dIns),W2=r2(E2+T-pre2),sw2=r2(E2+T-(other125+H2+dIns));
  const fed2=r2((calOK?brL(Math.max(0,W2*n-adjL))/n:(W?fed*W2/W:0))+xf);
  /* next year: Social Security and Medicare start fresh in January, at the full rates */
  const ssw=r2(E+T-sec125),fica2=nx?r2(sw2*.062):ssw>0?r2(fica*sw2/ssw):0,med2=nx?r2(sw2*.0145):ssw>0?r2(med*sw2/ssw):0;
  const st2=st.map(i=>({l:i.label,a:i.cur,b:W>0?r2(i.cur*W2/W):i.cur}));
  const net=s.net.cur,net2=r2(E2-pre2-post-fed2-fica2-med2-st2.reduce((a,x)=>a+x.b,0)),netCalc=r2(E-pre-post-fed-fica-med-st.reduce((a,i)=>a+i.cur,0)),drift=r2(net-netCalc);
  const net2a=r2(net2+drift);
  const erR=s.items.filter(isErRet),er=r2(erR.reduce((a,i)=>a+i.cur,0)),er2=b?r2(er*b2/b):er;
  const healthIns=sum(i=>(i.sec==="pretax"||i.sec==="posttax")&&isHealthEE(i));
  const rows=[["Gross pay",E,E2,1],["401(k)",D,D2],["HSA",H,H2],mN||mW?["Medical",mN,mW]:null,dN||dW?["Dental",dN,dW]:null,vN||vW?["Vision",vN,vW]:null,
    r2(healthIns-mN-dN-vN)>0.004?["Other insurance",r2(healthIns-mN-dN-vN),r2(healthIns-mN-dN-vN)]:null,
    r2(pre-D-H-healthIns)>0.004?["Other before-tax",r2(pre-D-H-healthIns),r2(pre-D-H-healthIns)]:null,
    ["Federal income tax",fed,fed2],["Social Security",fica,fica2],["Medicare",med,med2],...st2.map(x=>[esc(x.l),x.a,x.b]),
    post>0.004?["After-tax deductions",post,post]:null].filter(Boolean);
  const dc=(a,b2,good)=>{const d=r2(b2-a);if(Math.abs(d)<0.005)return'<td class="n"></td>';const up=good?d>0:d<0;return`<td class="n ${good==null?"":up?"up":"down"}">${d>0?"+":"−"}${fmt(Math.abs(d)).slice(1)}</td>`};
  $("wiBase").textContent=`Starts from your ${nice(s.payDate)} check${kNow?`, where 401(k) is ${kNow.toFixed(2).replace(/\.?0+$/,"")}% of pay`:""}. Change any box; blank boxes go back to that check.`;
  $("wiLy").innerHTML=canNext?`<div class="seg wi-ly" role="group" aria-label="Pay year"><button type="button" data-ly="cur" aria-pressed="${!nx}">${y} check</button><button type="button" data-ly="next" aria-pressed="${nx}">First ${y+1} check</button></div>`:"";
  $("wiTbl").innerHTML=`<thead><tr><th>Per check</th><th class="n">Now</th><th class="n">${nx?`What if, ${y+1}`:"What if"}</th><th class="n">Change</th></tr></thead><tbody>`+
    rows.map(([l,a,b2,g])=>`<tr${g?' class="sec"':""}><td>${l}</td><td class="n">${fmt(a)}</td><td class="n">${fmt(b2)}</td>${dc(a,b2,g?true:null)}</tr>`).join("")+
    `<tr class="net"><td>Take-home</td><td class="n">${fmt(net)}</td><td class="n">${fmt(net2a)}</td>${dc(net,net2a,true)}</tr>`+
    (er?`<tr><td>Employer 401(k)</td><td class="n">${fmt(er)}</td><td class="n">${fmt(er2)}</td>${dc(er,er2,true)}</tr>`:"")+`</tbody>`;
  /* limits: this year or next (next by default when viewing the latest year) */
  const nL=LY===y?n:(payDates(LY).filter(d=>d.startsWith(LY+"")).length||26);
  const age=ageFor(LY),cu=age>=60&&age<=63?LL.c60:age>=50?LL.c50:0,kLim=LL.k401+cu;
  const fam=s.items.filter(isHSA).some(i=>/FAM/i.test(i.label))||m.ys.some(x=>x.items.some(i=>isHSA(i)&&/FAM/i.test(i.label)));
  const hEr=m.val(isHSAer,"proj"),hLim=(fam?LL.hsaFam:LL.hsaSelf)+(age>=55?LL.hsaCatch:0);
  const yr=[["Take-home",net*nL,net2a*nL,true],["401(k), you",D*nL,D2*nL,null],["HSA, you + employer",H*nL+hEr,H2*nL+hEr,null],["Medical, dental, vision",(mN+dN+vN)*nL,(mW+dW+vW)*nL,null],["Taxes",(fed+fica+med+st.reduce((a,i)=>a+i.cur,0))*nL,(fed2+fica2+med2+st2.reduce((a,x)=>a+x.b,0))*nL,null]];
  $("wiYear").innerHTML=`<div class="tbl-wrap"><table><thead><tr><th>Over ${nL} paydays in ${LY}</th><th class="n">Now</th><th class="n">What if</th><th class="n">Change</th></tr></thead><tbody>`+
    yr.map(([l,a,b2,g])=>{const d=b2-a;return`<tr><td>${l}</td><td class="n">${fmt0(a)}</td><td class="n">${fmt0(b2)}</td><td class="n ${Math.abs(d)<0.5||g==null?"":(g?d>0:d<0)?"up":"down"}">${Math.abs(d)<0.5?"":(d>0?"+":"−")+fmt0(Math.abs(d)).slice(1)}</td></tr>`}).join("")+`</tbody></table></div>`+
    (D2*nL>kLim+0.5?`<div class="verdict owe" style="margin-top:10px"><span class="note">401(k) would be ${fmt0(D2*nL-kLim)} over your ${fmt0(kLim)} ${LY} limit over a full year.</span></div>`:"")+
    (H2*nL+hEr>hLim+0.5?`<div class="verdict owe" style="margin-top:10px"><span class="note">HSA would be ${fmt0(H2*nL+hEr-hLim)} over your ${fmt0(hLim)} ${LY} limit, counting ${fmt0(hEr)} from your employer.</span></div>`:"");
  $("wiNote").textContent=`Estimate. Federal uses ${LY} brackets${nx?" and standard deduction":""}, tuned so it matches what this check actually withheld (your W-4 as it is today); ${nx?`Social Security (6.2%) and Medicare (1.45%) start fresh in January; state and local scale with pay. For ${y+1}, put your open-enrollment premiums in the boxes.`:"Social Security, Medicare, state and local scale with the wages they're figured on."} Insurance premiums come out before tax, so a change also moves every tax line. After-tax deductions stay the same. Employer 401(k) money scales with pay.${Math.abs(drift)>0.004?` This check's own lines are off from its deposit by ${fmt(Math.abs(drift))}, so that's carried over.`:""}`;
  sec.hidden=state.tab!=="plan";
  setSum("whatif",nx?`First ${y+1} check <strong>${fmt(net2a)}</strong> (${net2a>=net?"+":"−"}${fmt(Math.abs(net2a-net)).slice(1)})`:(raise||Math.abs(kPct-kNow)>0.005||Math.abs(hsa-H)>0.005||xf||Math.abs(dIns)>0.004)?`Take-home <strong>${fmt(net2a)}</strong> (${net2a>=net?"+":"−"}${fmt(Math.abs(net2a-net)).slice(1)})`:"Try a raise, 401(k) % or HSA amount");
}
{const wiSet=(k,v)=>{const w=state.settings.wi=state.settings.wi||{};const t=String(v).trim();if(t===""||!isFinite(+t))delete w[k];else w[k]=+t;save();keepPos(()=>render())};
  [["wiRaise","raise"],["wiK","k"],["wiH","hsa"],["wiX","x"],["wiMed","med"],["wiDen","den"],["wiVis","vis"]].forEach(([id,k])=>$(id).addEventListener("change",e=>wiSet(k,e.target.value)));
  $("wiLy").addEventListener("click",e=>{const b=e.target.closest("[data-ly]");if(!b)return;const w=state.settings.wi=state.settings.wi||{};w.ly=b.dataset.ly;save();keepPos(()=>render())});
  $("wiReset").addEventListener("click",()=>{state.settings.wi={};save();keepPos(()=>render())});}

/* ---------- bonus estimator ---------- */
function renderBonusEst(m,y){
  const sec=document.querySelector('section[data-k="bonusEst"]');
  const bcs=state.stubs.filter(s=>isExtra(s)&&isBonusCheck(s)&&s.net&&s.net.cur>0&&s.payDate<=(m.latest?m.latest.payDate:"9999")).sort((a,b)=>a.payDate<b.payDate?-1:1);
  const last=bcs[bcs.length-1];if(!last||!m.reg){sec.hidden=true;return}
  const sm=(s,p)=>r2(s.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0));
  const lE=sm(last,i=>i.sec==="earnings"),lT=sm(last,i=>i.sec==="taxable"),lPre=sm(last,i=>i.sec==="pretax"),lW=r2(lE+lT-lPre),lK=sm(last,isPreRet);
  const st=last.items.filter(isStateLocal).filter(i=>i.cur>0).map(i=>({l:i.label,r:lW>0?i.cur/lW:0}));
  const fedR=lW>0&&sm(last,isFed)>0?Math.round(sm(last,isFed)/lW*1000)/1000:.22;
  const recent=bcs.filter(s=>s.payDate>=addDays(last.payDate,-365)),big=recent.reduce((a,s)=>Math.max(a,sm(s,i=>i.sec==="earnings")),0);
  const w=state.settings.be||{},B=w.amt!=null?+w.amt:big,kp=w.k!=null?+w.k:Math.round(lK/lE*10000)/100,rp=w.roth!=null?+w.roth:0;
  [["beAmt",B],["beK",kp],["beR",rp]].forEach(([id,v])=>{const el=$(id);if(document.activeElement!==el)el.value=String(+(+v).toFixed(2))});
  const L=limFor(y),rate=L.ssRate||.062,f=m.remaining?"proj":"ytd";
  const ohio=x=>/\bOH\b|OHIO/i.test(x.l);let ohNote="";
  if(L.ohSupp)st.forEach(x=>{if(ohio(x)&&Math.abs(x.r-L.ohSupp)>0.00001){ohNote=` Ohio uses its ${y} bonus rate of ${(L.ohSupp*100).toFixed(2)}% instead of the ${(x.r*100).toFixed(2).replace(/\.?0+$/,"")}% on that check.`;x.r=L.ohSupp}});
  /* a bonus already paid this year is the one being estimated: leave it out of year-to-date wages so it isn't counted twice */
  const paidB=bcs.filter(s=>s.payDate.startsWith(String(y))),pbW=r2(paidB.reduce((a,s)=>a+sm(s,i=>i.sec==="earnings"||i.sec==="taxable")-sm(s,isSec125),0));
  const ssW=r2(m.val(i=>i.sec==="earnings"||i.sec==="taxable",f)-m.val(isSec125,f)-pbW),room=Math.max(0,L.ssBase-ssW);
  const K=r2(B*kp/100),R=r2(B*rp/100),W=r2(B-K),fed=r2(W*fedR),ss=r2(Math.min(B,room)*rate),md=r2(B*.0145+Math.max(0,ssW+B-Math.max(200000,ssW))*.009);
  const stv=st.map(x=>({l:x.l,v:r2(W*x.r)})),kept=r2(B-K-R-fed-ss-md-stv.reduce((a,x)=>a+x.v,0));
  const {b}=wiBasis(m.reg),erR=b?sm(m.reg,isErRet)/b:0,er=r2(B*erR);
  $("beStats").innerHTML=`<div class="stat"><small>You'd keep</small><b>${fmt(kept)}</b><small>${B?(kept/B*100).toFixed(1):0}% of ${fmt0(B)}</small></div>
    <div class="stat"><small>Into your 401(k)</small><b>${fmt0(K+R+er)}</b><small>${R?`${fmt0(K)} pre-tax + ${fmt0(R)} Roth`:`${fmt0(K)} you`} + ${fmt0(er)} employer</small></div>`;
  const rows=[["Bonus",B],["401(k), "+(+kp.toFixed(2))+"%",-K],...(R?[["Roth 401(k), "+(+rp.toFixed(2))+"% (after tax)",-R]]:[]),[`Federal, ${(fedR*100).toFixed(1)}% flat`,-fed],[room<B?`Social Security (cap reached after ${fmt0(room)})`:"Social Security",-ss],["Medicare",-md],...stv.map(x=>[esc(x.l),-x.v])];
  $("beTbl").innerHTML=`<tbody>${rows.map(([l,v],i)=>`<tr${i?"":' class="sec"'}><td>${l}</td><td class="n">${v<0?"−"+fmt(-v).slice(0):fmt(v)}</td><td class="n pc">${B&&i?(-v/B*100).toFixed(1)+"%":""}</td></tr>`).join("")}
    <tr class="net"><td>You keep</td><td class="n">${fmt(kept)}</td><td class="n pc">${B?(kept/B*100).toFixed(1)+"%":""}</td></tr>
    ${er?`<tr><td>Employer 401(k) on top</td><td class="n">${fmt(er)}</td><td class="n pc">${(erR*100).toFixed(1)}%</td></tr>`:""}</tbody>`;
  /* at filing: the flat rate withheld vs what the bonus really adds to your federal tax at your bracket */
  {const pbT=r2(paidB.reduce((a,s)=>a+sm(s,i=>i.sec==="earnings"||i.sec==="taxable")-sm(s,i=>i.sec==="pretax"),0));
    const TC=taxCalc(m),base=Math.max(0,TC.taxable-pbT),bT=r2(W),trueFed=r2(bracketTax(base+bT)-bracketTax(base)),gap=r2(trueFed-fed);
    const rLo=(L.br.find(([hi])=>base<hi)||L.br[L.br.length-1])[1],rHi=(L.br.find(([hi])=>base+bT<=hi)||L.br[L.br.length-1])[1];
    const brk=rLo===rHi?`your ${Math.round(rHi*100)}% bracket`:`your ${Math.round(rLo*100)}% and ${Math.round(rHi*100)}% brackets`;
    $("beFile").innerHTML=Math.abs(gap)<25?`<div class="verdict refund"><span class="eyebrow">At tax time</span><span class="note">The ${(fedR*100).toFixed(0)}% withheld about matches what this bonus adds to your federal tax.</span></div>`:
      `<div class="verdict ${gap>0?"owe":"refund"}"><span class="eyebrow">At tax time</span><span class="big">≈ ${fmt0(Math.abs(gap))} ${gap>0?"owed":"back"}</span>
      <span class="note">This bonus adds about ${fmt0(trueFed)} to your federal tax (${(trueFed/bT*100).toFixed(1)}% of the ${fmt0(bT)} taxed, in ${brk}), but only ${fmt0(fed)} is withheld at the ${(fedR*100).toFixed(0)}% flat rate.${(()=>{const yg=r2(paidB.length?TC.gap:TC.gap+gap);return Math.abs(yg)<50?` For the whole year, counting this bonus, you're about even.`:` For the whole year, counting this bonus and everything else withheld, you're on track to ${yg>0?"owe":"get back"} about <b class="num">${fmt0(Math.abs(yg))}</b>; see Withholding to adjust your W-4.`})()} Based on your projected ${y} income; Ohio and school district withholding already match their rates.</span></div>`}
  const past=bcs.slice(-6).reverse();
  $("bePast").innerHTML=`<thead><tr><th>Paid</th><th class="n">Bonus</th><th class="n">Deposited</th><th class="n">Kept</th></tr></thead><tbody>`+past.map(s=>{const g=sm(s,i=>i.sec==="earnings");return`<tr><td>${nice(s.payDate)}, ${s.payDate.slice(0,4)}</td><td class="n">${fmt0(g)}</td><td class="n">${fmt0(s.net.cur)}</td><td class="n">${(s.net.cur/g*100).toFixed(1)}%</td></tr>`}).join("")+"</tbody>";
  $("beNote").textContent=`Rates come from your ${nice(last.payDate)}, ${last.payDate.slice(0,4)} bonus check: federal ${(fedR*100).toFixed(1)}% (the flat rate for bonuses)`+st.map(x=>`, ${x.l} ${(x.r*100).toFixed(2).replace(/\.?0+$/,"")}%`).join("")+`, all figured after the 401(k).${ohNote} Social Security ${room<B?`stops once ${y} wages reach the ${fmt0(L.ssBase)} cap`:"is 6.2%"}; Medicare is 1.45%. Roth comes out after taxes, so it doesn't lower them. Other deductions on a bonus check would lower what you keep. Bonus withholding isn't your final tax; the year-end return settles it.`;
  setSum("bonusEst",`Keep <strong>${fmt0(kept)}</strong> of ${fmt0(B)}`);
  sec.hidden=state.tab!=="plan";
}
{const beSet=(k,v)=>{const w=state.settings.be=state.settings.be||{};const t=String(v).trim();if(t===""||!isFinite(+t))delete w[k];else w[k]=+t;save();keepPos(()=>render())};
  $("beAmt").addEventListener("change",e=>beSet("amt",e.target.value));$("beK").addEventListener("change",e=>beSet("k",e.target.value));$("beR").addEventListener("change",e=>beSet("roth",e.target.value));}

/* ---------- paychecks to retirement ---------- */
function renderRetire(){
  const sec=document.querySelector('section[data-k="retire"]');if(state.tab!=="plan"){sec.hidden=true;return}
  const ys=[...new Set(state.stubs.map(x=>+x.payDate.slice(0,4)))].sort((a,b)=>a-b),Y0=ys[ys.length-1],M=model(Y0),s=M.reg;
  const age=ageFor(Y0);if(!s||!annualBase(s)||!age){sec.hidden=true;return}
  const w=state.settings.rt||{},ev=yoyEvents();
  const rAge=w.age!=null?+w.age:65,endY=Y0+(rAge-age),end=w.date||`${endY}-12-31`;
  const recentR=ev.raises.slice(-5),avgR=recentR.length?recentR.reduce((a,r)=>a+r.pct,0)/recentR.length*100:3;
  const raise=w.raise!=null?+w.raise:Math.round(avgR*2)/2;
  const bRows=ys.filter(y=>y<+todayISO.slice(0,4)).slice(-3).map(y=>yoyRow(y)).filter(Boolean),avgB=bRows.length?bRows.reduce((a,r)=>a+r.full.bonus,0)/bRows.length:0;
  const bonus=w.bonus!=null?+w.bonus:vcpTypical()?typicalBonus():Math.round(avgB/500)*500;
  [["rtAge",rAge],["rtRaise",raise],["rtBonus",bonus]].forEach(([id,v])=>{const el=$(id);if(document.activeElement!==el)el.value=String(v)});
  if(document.activeElement!==$("rtDate"))$("rtDate").value=end;
  const per=annualBase(s)/(isSemi(s)?24:26),sum=p=>s.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0);
  const E=sum(i=>i.sec==="earnings"),{b}=wiBasis(s),kR=b?sum(isPreRet)/b:0,erR=b?sum(isErRet)/b:0,netR=E>0&&s.net?s.net.cur/E:0;
  const lb=state.stubs.filter(x=>isExtra(x)&&isBonusCheck(x)&&x.net&&x.net.cur>0).sort((a,c)=>a.payDate<c.payDate?-1:1).pop();
  const bNetR=lb?lb.net.cur/lb.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+i.cur,0):.6;
  const last=state.stubs.map(x=>x.payDate).sort().pop();const rows=[];let all=[];
  for(let y=Y0;y<=+end.slice(0,4);y++){const pd=payDates(y).filter(d=>d.startsWith(y+"")&&d>last&&d<=end);
    const g1=per*Math.pow(1+raise/100,y-Y0),bon=(y>Y0||!state.stubs.some(x=>x.payDate.startsWith(y+"")&&isBonusCheck(x)))&&end>=`${y}-11-20`?bonus*Math.pow(1+raise/100,y-Y0):0;
    if(!pd.length&&!bon)continue;all=all.concat(pd);
    const g=g1*pd.length;rows.push({y,n:pd.length,g:g+bon,net:g*netR+bon*bNetR,k:(g+bon)*kR,er:(g+bon)*erR})}
  const n=all.length,T=k=>rows.reduce((a,r)=>a+r[k],0);
  const first=state.stubs.map(x=>x.payDate).sort()[0],done=state.stubs.filter(x=>!isExtra(x)).length,pct=done/(done+n)*100;
  const ms=(new Date(end)-new Date(todayISO))/864e5,yrs=Math.floor(ms/365.25),mos=Math.floor((ms-yrs*365.25)/30.44);
  $("rtStats").innerHTML=`<div class="stat"><small>Paychecks left</small><b>${n}</b><small>${n?`last one about ${nice(all[n-1])}, ${all[n-1].slice(0,4)}`:"none before that date"}</small></div>
    <div class="stat"><small>Time left</small><b>${ms>0?`${yrs}y ${mos}m`:"—"}</b><small>to ${nice(end)}, ${end.slice(0,4)}${w.date?"":` (the year you turn ${rAge})`}</small></div>`;
  $("rtBar").innerHTML=`<div class="meter"><div class="track" role="img" aria-label="${pct.toFixed(0)}% of the way"><div class="ytd" style="width:${pct.toFixed(2)}%"></div></div>
    <small>${done} regular checks loaded since ${nice(first)}, ${first.slice(0,4)}. That's ${pct.toFixed(0)}% of the way to your last one.</small></div>`;
  $("rtTbl").innerHTML=rows.length?`<thead><tr><th>Year</th><th class="n">Checks</th><th class="n">Gross</th><th class="n">Take-home</th><th class="n">401(k) you</th><th class="n">Employer</th></tr></thead><tbody>`+
    rows.map(r=>`<tr><td>${r.y}</td><td class="n">${r.n}</td><td class="n">${fmt0(r.g)}</td><td class="n">${fmt0(r.net)}</td><td class="n">${fmt0(r.k)}</td><td class="n">${fmt0(r.er)}</td></tr>`).join("")+
    `<tr class="total"><td>All</td><td class="n">${n}</td><td class="n">${fmt0(T("g"))}</td><td class="n">${fmt0(T("net"))}</td><td class="n">${fmt0(T("k"))}</td><td class="n">${fmt0(T("er"))}</td></tr></tbody>`:"";
  $("rtNote").textContent=`From your ${nice(s.payDate)}, ${s.payDate.slice(0,4)} check: base pay ${fmt(per)} per check, raised ${raise}% each January, with a ${fmt0(bonus)} bonus each November (default is your average over the last 3 years). Take-home keeps today's ${(netR*100).toFixed(1)}% of pay (${(bNetR*100).toFixed(1)}% on bonuses). 401(k) keeps today's ${(kR*100).toFixed(1)}% from you and ${(erR*100).toFixed(1)}% from your employer; IRS limits aren't applied. Dollars are as paid, not adjusted for inflation.`;
  setSum("retire",n?`<strong>${n}</strong> paychecks left`:"");
  sec.hidden=false;
}
{const rtSet=(k,v)=>{const w=state.settings.rt=state.settings.rt||{};const t=String(v).trim();if(t===""||(k!=="date"&&!isFinite(+t)))delete w[k];else w[k]=k==="date"?t:+t;if(k==="age")delete w.date;save();keepPos(()=>render())};
  [["rtAge","age"],["rtDate","date"],["rtRaise","raise"],["rtBonus","bonus"]].forEach(([id,k])=>$(id).addEventListener("change",e=>rtSet(k,e.target.value)));}

/* ---------- year in review ---------- */
function yirCards(y){
  const r=yoyRow(y);if(!r)return null;const cur=y>=+todayISO.slice(0,4),P=r.proj?r.sofar:r.full,tag=cur?" so far":"";
  const ys=yearStubs(y),pv=yoyRow(y-1),PV=pv&&(pv.proj?pv.sofar:pv.full);
  const big=ys.filter(x=>x.net&&x.net.cur>0).sort((a,b)=>b.net.cur-a.net.cur)[0];
  const tax=P.fed+P.fica+P.state,save401=P.ret+P.er401,hsa=(P.hsa||0)+(P.erHsa||0);
  const ptoH=Object.values(r.pto||{}).reduce((a,o)=>a+o.h,0);
  const ev=yoyEvents(),rz=ev.raises.filter(x=>x.d.startsWith(y+""));
  const chg=(a,b)=>b?`${a>=b?"up":"down"} ${Math.abs((a/b-1)*100).toFixed(1)}% from ${y-1}${cur?" at this point":""}`:"";
  /* current year: compare with last year through the same date, not all of last year */
  let PVc=PV;if(cur&&PV){const md=(ys[ys.length-1]||{payDate:todayISO}).payDate.slice(5),py=yearStubs(y-1).filter(x=>x.payDate.slice(5)<=md),ck=py[py.length-1];
    if(ck){const mm=model(y-1,ck);PVc={gross:mm.val(i=>i.sec==="earnings","ytd"),bonus:mm.val(isBonusE,"ytd")}}else PVc=null}
  const cards=[{k:"Your year in pay",big:String(y),sub:`${ys.filter(x=>!isExtra(x)).length} paychecks${ys.some(isExtra)?` + ${ys.filter(isExtra).length} extra`:""}${tag}`},
    {k:"You earned",big:fmt0(P.gross),sub:PVc?chg(P.gross,PVc.gross):"gross pay"},
    {k:"You took home",big:fmt0(P.net),sub:`${(P.net/P.gross*100).toFixed(1)}% of gross`+(big?` · biggest deposit ${fmt0(big.net.cur)} on ${nice(big.payDate)}`:"")},
    {k:"Taxes",big:fmt0(tax),sub:`${P.gross>0?(tax/P.gross*100).toFixed(1):"0.0"}% of gross`+(!cur&&!r.partial?` · Tax Freedom Day was ${dayLabel(y,tfdDay(r))}`:"")},
    {k:"Into your 401(k)",big:fmt0(save401),sub:`${fmt0(P.ret)} from you + ${fmt0(P.er401)} from your employer`+(hsa>0.5?` · HSA ${fmt0(hsa)}`:"")}];
  if(rz.length)cards.push({k:"Your raise",big:"+"+(rz.reduce((a,x)=>a*(1+x.pct),1)*100-100).toFixed(1)+"%",sub:rz[0].inf==null?`No price data for ${y} yet to compare with inflation`:`Prices rose ${(rz[0].inf*100).toFixed(1)}% · ${rz.every(x=>x.real>=0)?"you beat inflation":"inflation beat it"}`});
  if(P.bonus>0.5)cards.push({k:"Bonus",big:fmt0(P.bonus),sub:PVc&&PVc.bonus>0.5?chg(P.bonus,PVc.bonus):"gross"});
  if(ptoH>0.5)cards.push({k:"Time off",big:`${+(ptoH/8).toFixed(1)} days`,sub:"paid vacation, holidays and personal days"});
  return{y,cur,cards,sum:[["Earned",fmt0(P.gross)],["Took home",fmt0(P.net)],["Taxes",fmt0(tax)],["Into 401(k)",fmt0(save401)]].concat(P.bonus>0.5?[["Bonus",fmt0(P.bonus)]]:[]).concat(ptoH>0.5?[["Time off",`${+(ptoH/8).toFixed(1)} days`]]:[])};
}
function openYir(y){
  const d=yirCards(y);if(!d)return;
  const ov=document.createElement("div");ov.className="yir";ov.setAttribute("role","dialog");ov.setAttribute("aria-label",`${y} in review`);
  const cards=d.cards.map((c,i)=>`<section class="yir-card${i?"":" first"}"><small>${esc(c.k)}</small><b>${esc(c.big)}</b><p>${esc(c.sub)}</p></section>`).join("")+
    `<section class="yir-card sum"><small>${y}${d.cur?" so far":""} at a glance</small><div class="yir-grid">${d.sum.map(([l,v])=>`<div><span>${l}</span><b>${v}</b></div>`).join("")}</div>
     <button type="button" class="btn" id="yirSave">Save image</button></section>`;
  const n=d.cards.length+1;
  ov.innerHTML=`<button type="button" class="yir-x" aria-label="Close">✕</button><div class="yir-track">${cards}</div><div class="yir-dots">${Array.from({length:n},(_,i)=>`<i${i?"":' class="on"'}></i>`).join("")}</div><p class="yir-hint">Swipe →</p>`;
  document.body.appendChild(ov);document.documentElement.style.overflow="hidden";
  const tr=ov.querySelector(".yir-track"),dots=[...ov.querySelectorAll(".yir-dots i")];
  tr.addEventListener("scroll",()=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);dots.forEach((x,j)=>x.classList.toggle("on",i===j));ov.querySelector(".yir-hint").style.opacity=i?0:1},{passive:true});
  const close=()=>{ov.remove();document.documentElement.style.overflow=""};
  ov.querySelector(".yir-x").addEventListener("click",close);
  ov.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  ov.querySelector("#yirSave").addEventListener("click",()=>saveYir(d));
}
async function saveYir(d){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#10241D");bg.addColorStop(1,"#07080A");g.fillStyle=bg;g.fillRect(0,0,W,H);
  const F=(w,px)=>`${w} ${px}px "Nunito Sans", -apple-system, "Segoe UI", sans-serif`;
  g.fillStyle="#2F8CFF";g.font=F(700,34);g.fillText("PAYCHECK X-RAY",90,140);
  g.fillStyle="#ECEEF0";g.font=F(700,120);g.fillText(String(d.y),86,280);
  g.fillStyle="#9BA1A8";g.font=F(500,44);g.fillText(d.cur?"so far, at a glance":"at a glance",90,350);
  d.sum.forEach(([l,v],i)=>{const col=i%2,row=Math.floor(i/2),x=90+col*470,yy=490+row*230;
    g.fillStyle="#9BA1A8";g.font=F(500,38);g.fillText(l,x,yy);g.fillStyle=i===1?"#2F8CFF":"#ECEEF0";g.font=F(700,74);g.fillText(v,x,yy+86)});
  g.fillStyle="#2F8CFF";g.fillRect(90,H-150,120,8);
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));const name=`paycheck-${d.y}-review.png`;
  try{const f=new File([blob],name,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:`${d.y} in review`});return}}catch(e){if(e&&e.name==="AbortError")return}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();toast("Image saved.");
}
$("yirBtn").addEventListener("click",()=>openYir(state.year));
$("sdPdf").addEventListener("click",e=>{e.preventDefault();savePdf()});
{const IC={dark:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',light:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',auto:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17A8.5 8.5 0 0 0 12 3.5z" fill="currentColor"/></svg>'};
  const NM={dark:"Dark",light:"Light",auto:"Auto"},mq=matchMedia("(prefers-color-scheme: light)");
  const apply=()=>{const t=ui.theme||"dark",light=t==="light"||(t==="auto"&&mq.matches);document.documentElement.classList.toggle("light",light);
    $("themeMeta").setAttribute("content",light?"#F4F5F7":"#07080A");$("themeBtn").innerHTML=IC[t];$("themeBtn").setAttribute("aria-label",`Theme: ${NM[t]}. Tap to change.`);$("themeBtn").title=`Theme: ${NM[t]}`;
    if(state.stubs.length&&state.tab==="all")renderYoy()};
  $("themeBtn").addEventListener("click",()=>{const order=["dark","light","auto"],t=order[(order.indexOf(ui.theme||"dark")+1)%3];setOpen("theme",t);apply();toast(`Theme: ${NM[t]}${t==="auto"?" (follows your iPhone)":""}`)});
  try{mq.addEventListener("change",()=>{if((ui.theme||"dark")==="auto")apply()})}catch(e){}
  window.__applyTheme=apply;}
{const fill=()=>{const o=state.settings.ohUt||{};$("ohUtIn").value=Object.keys(o).sort().reverse().map(k=>{const v=o[k];return typeof v==="object"&&v.parts?`${k} ${v.parts.map(x=>(+x).toFixed(2)).join(" + ")}`:`${k} ${ohTot(v).toFixed(2)}`}).join("\n")};
  $("ohUtSave").addEventListener("click",()=>{const o={};for(const ln of $("ohUtIn").value.split(/\n|;/)){const mm=ln.match(/^\s*(20\d\d)\b(.*)$/);if(!mm)continue;const ns=(mm[2].match(/[\d,]*\.?\d+/g)||[]).map(x=>+x.replace(/,/g,"")).filter(x=>isFinite(x));if(!ns.length)continue;
      o[mm[1]]=ns.length===1?r2(ns[0]):{ut:r2(ns[0]),tot:r2(ns.reduce((a,b)=>a+b,0)),parts:ns}}
    state.settings.ohUt=o;save();yoyCache=null;fill();keepPos(()=>render());toast(`Saved Ohio unemployment for ${Object.keys(o).length} year${Object.keys(o).length===1?"":"s"}.`)});
  window.__fillOh=fill;}
{const fill=()=>{const B=state.settings.bal||{};if(document.activeElement!==$("balIn"))$("balIn").value=Object.keys(B).sort().reverse().map(y=>{const b=B[y],h=b.hi!=null?`${b.hc||0}/${b.hi}`:`${b.h||0}`;return`${y} ${b.k||0} ${h}${b.sp||b.mv?" "+(b.sp||0):""}${b.mv?" "+b.mv:""}`}).join("\n")};
  $("balSave").addEventListener("click",()=>{const B={};for(const ln of $("balIn").value.split(/\n/)){const mm=ln.match(/^\s*((?:19|20)\d\d)\b(.*)$/);if(!mm)continue;
      const toks=mm[2].trim().split(/\s+/).filter(Boolean),num=x=>+String(x).replace(/[$,]/g,"")||0;if(!toks.length)continue;
      const e={k:num(toks[0])},ht=toks[1]||"0";
      if(ht.includes("/")){const[c,i]=ht.split("/");e.hc=num(c);e.hi=num(i);e.h=r2(e.hc+e.hi)}else e.h=num(ht);
      if(toks[2]&&num(toks[2]))e.sp=num(toks[2]);if(toks[3]&&num(toks[3]))e.mv=num(toks[3]);B[mm[1]]=e}
    state.settings.bal=B;save();yoyCache=null;keepPos(()=>render());toast(`Saved balances for ${Object.keys(B).length} year${Object.keys(B).length===1?"":"s"}.`)});
  window.__fillBal=fill;}
{const EYE='<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  EYEX='<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.7 8.5 2 12 2 12s3.6 7 10 7a10 10 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  const MONEY_IN=["otherWH","otherTax","itemDed","credits","sbEarn","rtBonus","beAmt","wiH","wiX","wiMed","wiDen","wiVis","seInc","seExp","otherInc","estPaid","ssaYouSS","ssaErSS","ssaYouMd","ssaErMd","ohUtIn","ssaIn","balIn","vcpIn","pasteBox"];
  MONEY_IN.forEach(id=>{const e=$(id);if(e)e.classList.add("money")});
  const show=()=>{document.documentElement.classList.toggle("hide",HIDE);const b=$("hideBtn");b.innerHTML=HIDE?EYEX:EYE;b.classList.toggle("on",HIDE);b.setAttribute("aria-pressed",String(HIDE));b.setAttribute("aria-label",HIDE?"Dollar amounts hidden. Tap to show.":"Hide dollar amounts")};
  show();$("hideBtn").addEventListener("click",()=>{HIDE=!HIDE;setOpen("hide",HIDE);show();keepPos(()=>render());toast(HIDE?"Dollar amounts hidden":"Dollar amounts shown")});}
$("rptBtn").addEventListener("click",()=>makeReport(state.tab==="all"?"all":"year"));

/* ---------- SSA record + Social Security benefit ---------- */
const AWI={1989:20099.55,1990:21027.98,1991:21811.60,1992:22935.42,1993:23132.67,1994:23753.53,1995:24705.66,1996:25913.90,1997:27426.00,1998:28861.44,1999:30469.84,2000:32154.82,2001:32921.92,2002:33252.09,2003:34064.95,2004:35648.55,2005:36952.94,2006:38651.41,2007:40405.48,2008:41334.97,2009:40711.61,2010:41673.83,2011:42979.61,2012:44321.67,2013:44888.16,2014:46481.52,2015:48098.63,2016:48642.15,2017:50321.89,2018:52145.80,2019:54099.99,2020:55628.60,2021:60575.07,2022:63795.13,2023:66621.80,2024:69846.57,2025:72800.33};
const AWI_Y=2025,BEND=[1340,8077]; /* SSA: 2025 wage index; 2027 bend points come from it */
function ssaFill(){const S=state.settings.ssa||{},R=S.rec||{},P=S.paid||{};
  if(document.activeElement!==$("ssaIn"))$("ssaIn").value=Object.keys(R).sort().reverse().map(y=>`${y} ${R[y][0]}${R[y][1]!=null&&R[y][1]!==R[y][0]?" "+R[y][1]:""}`).join("\n");
  [["ssaYouSS","youSS"],["ssaErSS","erSS"],["ssaYouMd","youMd"],["ssaErMd","erMd"]].forEach(([id,k])=>{if(document.activeElement!==$(id))$(id).value=P[k]!=null?P[k]:""})}
$("ssaSave").addEventListener("click",()=>{const rec={};
  for(const ln of $("ssaIn").value.split(/\n/)){const mm=ln.match(/^\s*((?:19|20)\d\d)\b(.*)$/);if(!mm)continue;const ns=(mm[2].match(/[\d,]+(?:\.\d+)?/g)||[]).map(x=>+x.replace(/,/g,"")).filter(x=>isFinite(x));if(!ns.length)continue;rec[mm[1]]=[ns[0],ns.length>1?ns[1]:ns[0]]}
  const paid={};[["ssaYouSS","youSS"],["ssaErSS","erSS"],["ssaYouMd","youMd"],["ssaErMd","erMd"]].forEach(([id,k])=>{const v=$(id).value.trim();if(v!==""&&isFinite(+v))paid[k]=+v});
  state.settings.ssa={rec,paid};save();yoyCache=null;keepPos(()=>render());toast(`Saved ${Object.keys(rec).length} years of your SSA record.`)});
function ssEarnings(){/* SSA record where you have it, otherwise your stubs (capped) */
  const R=(state.settings.ssa||{}).rec||{},out={};
  const ys=[...new Set(state.stubs.map(x=>+x.payDate.slice(0,4)))];
  for(const y of ys){const m=model(y);if(!m.latest)continue;const f=m.remaining?"proj":"ytd",w=r2(m.val(i=>i.sec==="earnings"||i.sec==="taxable",f)-m.val(isSec125,f));const se=+taxIn(y).seProfit||0;out[y]={v:Math.min(w+(se>=400?se*.9235:0),limFor(y).ssBase),src:"stubs",proj:!!m.remaining,se:se>=400?se*.9235:0}}
  for(const y in R)if(!(out[y]&&out[y].proj))out[y]={v:+R[y][0],src:"ssa"};return out}
function piaOf(A){const[b1,b2]=BEND;return Math.floor((.9*Math.min(A,b1)+.32*Math.max(0,Math.min(A,b2)-b1)+.15*Math.max(0,A-b2))*10)/10}
/* Social Security setup shared by the benefit estimate and the earnings record: earnings by year,
   the last year worked, future yearly earnings, and the top-35 calculation (wage-indexed, the SSA way) */
function ssPlan(){
  const age=+state.settings.age||0,ay=+state.settings.ageYear||+todayISO.slice(0,4),born=age?ay-age:null;
  const E=ssEarnings(),cur=+todayISO.slice(0,4),rt=state.settings.rt||{},w=state.settings.sb||{};
  const lastDef=rt.date?+rt.date.slice(0,4):born!=null?born+(rt.age!=null?+rt.age:65):cur;
  /* future years: this year's wages without its bonus, plus a typical bonus every year, half of it (some years) or none */
  const cy=E[cur]?cur:cur-1,curE=E[cy]?E[cy].v:0,bPaid=yearStubs(cy).length?model(cy).val(isBonusE,"ytd"):0,typB=typicalBonus();
  const bmode=["every","some","never"].includes(w.bmode)?w.bmode:"every",bf={every:1,some:.5,never:0}[bmode],noBonus=Math.max(0,curE-bPaid);
  const last=w.last!=null?+w.last:lastDef,custom=w.earn!=null,fut=custom?+w.earn:Math.round((noBonus+bf*typB)/1000)*1000;
  const base=limFor(cur).ssBase,idx=y=>AWI[y]&&y<AWI_Y?AWI[AWI_Y]/AWI[y]:1;
  const calc=L=>{const list=[];for(const y in E){const yy=+y;if(yy>L)continue;if(yy===cur&&E[y].proj&&L<cur)continue;list.push({y:yy,v:E[y].v*idx(yy)})}
    for(let y=cur+1;y<=L;y++)list.push({y,v:Math.min(fut,base),fut:true});
    const top=list.sort((a,b)=>b.v-a.v||a.y-b.y).slice(0,35),A=Math.floor(top.reduce((a,x)=>a+x.v,0)/420);
    return{A,pia:piaOf(A),n:list.filter(x=>x.v>0).length,top}};
  return{E,cur,born,last,fut,base,idx,calc,hasAge:!!age,bmode,typB,noBonus,custom}}
/* typical yearly bonus: the Paychecks to retirement setting, or the average of the last 3 full years */
function typicalBonus(){const w=state.settings.rt||{};if(w.bonus!=null)return +w.bonus;const T=vcpTypical();if(T)return Math.round(T.amt*100)/100;
  const ys=[...new Set(state.stubs.map(x=>+x.payDate.slice(0,4)))].sort((a,b)=>a-b).filter(y=>y<+todayISO.slice(0,4)).slice(-3),rows=ys.map(y=>yoyRow(y)).filter(Boolean);
  return rows.length?Math.round(rows.reduce((a,r)=>a+r.full.bonus,0)/rows.length/500)*500:0}
function renderSsBen(){
  const sec=document.querySelector('section[data-k="ssben"]');if(state.tab!=="plan"){sec.hidden=true;return}
  const age=+state.settings.age||0,ay=+state.settings.ageYear||+todayISO.slice(0,4);if(!age||!state.stubs.length){sec.hidden=true;return}
  const born=ay-age,fraM=(born>=1960?67*12:born>=1955?66*12+Math.min(10,(born-1954)*2):66*12);
  const{E,cur,last,fut,base,idx,calc,bmode,typB,noBonus,custom}=ssPlan();
  $("sbBon").querySelectorAll("[data-bm]").forEach(b=>b.setAttribute("aria-pressed",String(!custom&&b.dataset.bm===bmode)));
  $("sbBonNote").textContent=custom?`Using the ${fmt0(fut)} you typed. Pick a choice above to go back to the automatic amount.`:
    `${fmt0(noBonus)} without a bonus${typB?` + ${bmode==="every"?`a ${fmt0(typB)} bonus`:bmode==="some"?`half of a ${fmt0(typB)} bonus (${fmt0(typB/2)})`:"no bonus"}`:""} = ${fmt0(fut)} a year. The typical bonus comes from ${(state.settings.rt||{}).bonus!=null?"Paychecks to retirement":vcpTypical()?"your bonus history (History → Pay → Bonus)":"Paychecks to retirement (your average over the last 3 years)"}.`;
  [["sbLast",last],["sbEarn",fut]].forEach(([id,v])=>{const el=$(id);if(document.activeElement!==el)el.value=String(v)});
  const R=calc(last),R0=calc(Math.min(last,cur)),add=Math.floor(R.pia)-Math.floor(R0.pia);
  const at=mo=>{const d=mo-fraM;const f=d<0?(-d<=36?1+d*5/900:1-0.2-(-d-36)*5/1200):1+Math.min(d,70*12-fraM)*(2/3)/100;return Math.floor(R.pia*f)};
  const ages=[62,63,64,65,66,67,68,69,70];
  const hasRec=Object.keys((state.settings.ssa||{}).rec||{}).length>0;
  $("sbStats").innerHTML=`<div class="stat"><small>At full retirement age (${Math.floor(fraM/12)})</small><b>${fmt0(Math.floor(R.pia))}</b><small>a month, in today's dollars</small></div>
    <div class="stat"><small>Working through ${last} adds</small><b>+${fmt0(add)}</b><small>a month, vs. stopping after ${cur}${!hasRec&&R0.n<35?`. Likely too high: years before your stubs count as $0 until you add your SSA record`:""}</small></div>`;
  $("sbTbl").innerHTML=`<thead><tr><th>Start at</th><th class="n">Per month</th><th class="n">Per year</th><th class="n">vs full age</th></tr></thead><tbody>`+ages.map(a=>{const v=at(a*12);return`<tr${a*12===fraM?' class="sec"':""}><td>${a}${a*12===fraM?" (full)":""}</td><td class="n">${fmt0(v)}</td><td class="n">${fmt0(v*12)}</td><td class="n">${a*12===fraM?"—":(v>=R.pia?"+":"−")+Math.abs(Math.round((v/R.pia-1)*100))+"%"}</td></tr>`}).join("")+"</tbody>";
  $("sbNote").textContent=`Estimate in today's dollars, the way the SSA figures it: your highest 35 years of earnings, each raised to ${AWI_Y} wage levels, averaged per month (${fmt0(R.A)}), then the benefit formula (90% / 32% / 15% at ${fmt0(BEND[0])} and ${fmt0(BEND[1])}). ${R.n} years with earnings, including future ones; only the best 35 count${hasRec?"":"; add your SSA record (SS record, below) to include years before your stubs, otherwise they count as zero"}. Future years use ${fmt0(Math.min(fut,base))} a year through ${last}. Starting before full retirement age is reduced for life; each year you wait past it adds 8%. Not counted: spousal benefits, the earnings test if you work while collecting before full age, and future cost-of-living raises (the SSA adds those every year).`;
  /* step-by-step breakdown with the person's own numbers */
  {const used=R.top.filter(x=>x.v>0),past=used.filter(x=>!x.fut),futN=used.filter(x=>x.fut).length,tot=R.top.reduce((a,x)=>a+x.v,0),zeros=35-used.length;
    const A=R.A,[b1,b2]=BEND,p1=Math.min(A,b1),p2=Math.max(0,Math.min(A,b2)-b1),p3=Math.max(0,A-b2),raw=.9*p1+.32*p2+.15*p3;
    const yrs=past.map(x=>x.y).sort((a,b)=>a-b),low=used[used.length-1];
    const m=v=>fmt(v),row=(a,b,c)=>`<tr><td>${a}</td><td class="f">${b}</td><td class="n">${c}</td></tr>`;
    $("sbHow").innerHTML=
      `<h3>1. Your highest 35 years</h3><p class="note" style="margin:0">Each year's Social Security wages (capped), raised to ${AWI_Y} wage levels, then the top 35 kept.</p>
      <div class="tbl-wrap"><table><tbody>`+
      row("Past years that count",past.length?`${past.length} years, ${yrs[0]}–${yrs[yrs.length-1]}${yrs.length<yrs[yrs.length-1]-yrs[0]+1?" (not every year)":""}`:"none",fmt0(past.reduce((a,x)=>a+x.v,0)))+
      (futN?row("Future years",`${futN} × ${fmt0(Math.min(fut,base))} through ${last}`,fmt0(futN*Math.min(fut,base))):"")+
      (zeros>0?row("Zero years",`${zeros} ${zeros===1?"year":"years"} with no earnings fill out the 35`,"$0"):"")+
      `<tr class="total"><td>Total, 35 years</td><td class="f">${low?`lowest that counts: ${low.fut?"a future year":low.y} at ${fmt0(low.v)}`:""}</td><td class="n">${fmt0(tot)}</td></tr></tbody></table></div>
      <h3>2. Monthly average (AIME)</h3><div class="tbl-wrap"><table><tbody>`+
      row("Total ÷ 420 months",`${fmt0(tot)} ÷ 420, rounded down`,fmt0(A))+
      `</tbody></table></div>
      <h3>3. Benefit formula (${AWI_Y+2} dividing lines)</h3><div class="tbl-wrap"><table><tbody>`+
      row("90% of the first "+fmt0(b1),`0.90 × ${m(p1)}`,m(.9*p1))+
      row(`32% from ${fmt0(b1)} to ${fmt0(b2)}`,`0.32 × ${m(p2)}`,m(.32*p2))+
      row(`15% above ${fmt0(b2)}`,`0.15 × ${m(p3)}`,m(.15*p3))+
      `<tr class="total"><td>At full retirement age (${Math.floor(fraM/12)})</td><td class="f">${m(raw)} rounded down to the dime</td><td class="n">${m(R.pia)}</td></tr></tbody></table></div>
      <h3>4. When you start</h3><div class="tbl-wrap"><table><tbody>`+
      row("At 62",`${Math.floor(fraM/12)*12-62*12} months early: −5/9% a month for 36 months, −5/12% after`,fmt0(at(62*12)))+
      (fraM>65*12?row("At 65",`${fraM-65*12} months early: −5/9% a month`+(fraM-65*12>36?", −5/12% past 36":""),fmt0(at(65*12))):"")+
      row(`At ${Math.floor(fraM/12)}`,"full benefit",fmt0(at(fraM)))+
      row("At 70",`${70*12-fraM} months late: +2/3% a month`,fmt0(at(70*12)))+
      `</tbody></table></div>
      <h3>Will it match Social Security's number?</h3><p class="note" style="margin:0">Close, if the inputs match. Social Security's own estimate (ssa.gov, my Social Security) assumes you keep earning about what you earned last year until you start benefits; here you pick the last year and the amount. It also scales your earnings to wages in the year you turn 60 and uses the dividing lines for the year you turn 62. Those aren't known yet, so this uses the latest published ones, which keeps it in today's dollars. Expect it to land within a few percent once your SSA record is entered. The real check is reading this against your statement on ssa.gov.</p>`}
  setSum("ssben",`<strong>${fmt0(Math.floor(R.pia))}</strong>/mo at ${Math.floor(fraM/12)}`);
  sec.hidden=false;
}
{const sbSet=(k,v)=>{const w=state.settings.sb=state.settings.sb||{};const t=String(v).trim();if(t===""||!isFinite(+t))delete w[k];else w[k]=+t;save();keepPos(()=>render())};
  $("sbLast").addEventListener("change",e=>sbSet("last",e.target.value));
  $("sbBon").addEventListener("click",e=>{const b=e.target.closest("[data-bm]");if(!b)return;if(document.activeElement===$("sbEarn"))$("sbEarn").blur();const w=state.settings.sb=state.settings.sb||{};w.bmode=b.dataset.bm;delete w.earn;save();keepPos(()=>render())});$("sbEarn").addEventListener("change",e=>sbSet("earn",e.target.value));}

/* ---------- next year at today's settings ---------- */
/* Roth catch-up check for year Y (rule year), from the prior year's W-2 Box 3 */
function rothCatch(Y){
  const L=LIMS[Y];if(!L||!L.rcT||ageFor(Y)<50)return null;
  const P=Y-1,w2=(state.settings.w2||{})[P]||{};let b3=null,actual=false,onPace=false;
  if(w2["3"]!=null&&w2["3"]!==""&&isFinite(+w2["3"])){b3=+w2["3"];actual=true}
  else{if(!yearStubs(P).length)return null;const pm=model(P);if(pm.partial)return null;
    b3=Math.min(pm.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-pm.val(isSec125,"proj"),limFor(P).ssBase);onPace=pm.remaining>0}
  const over=b3>L.rcT;return{Y,P,b3,thr:L.rcT,over,gap:L.rcT-b3,actual,onPace,reg:L.k401}}
function rothCatchLine(R,dP){if(!R)return"";
  const src=R.actual?`your ${R.P} W-2 Box 3 is`:R.onPace?`your ${R.P} Social Security wages are on pace for`:`your ${R.P} Social Security wages were`;
  if(R.over)return`<b>Roth catch-up:</b> ${src} ${fmt0(R.b3)}, over ${fmt0(R.thr)}, so any ${R.Y} catch-up (what you put in above the ${fmt0(R.reg)} regular limit) must go in as Roth, taxed now. `+
    (dP!=null?(dP<=R.reg+0.5?`You're putting in about ${fmt0(dP)}, under the regular limit, so this doesn't change your checks.`:`About ${fmt0(dP-R.reg)} of yours is catch-up and will be after-tax.`):"");
  return`<b>Roth catch-up:</b> ${src} ${fmt0(R.b3)}, ${fmt0(R.gap)} under the ${fmt0(R.thr)} line, so ${R.Y} catch-ups can stay pre-tax.`+(R.onPace&&R.gap<15000?` A bonus or raise of more than ${fmt0(R.gap)} before Dec 31 would make them Roth-only.`:"")}
function nextYear(){
  const y=state.year,ny=y+1,lastY=Math.max(...state.stubs.map(s=>+s.payDate.slice(0,4)));
  if(y!==lastY||!LIMS[ny])return"";
  const M=model(y),s=M.reg;if(!s)return"";
  const earn=r2(s.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+(+i.cur||0),0));if(!(earn>0))return"";
  const L=limFor(ny),raise=(+state.settings.nextRaise||0)/100,n=payDates(ny).filter(d=>d.startsWith(ny+"")).length||26;
  const age=ageFor(ny),cu=age>=60&&age<=63?L.c60:age>=50?L.c50:0,kLim=L.k401+cu;
  const per=r2(earn*(1+raise)),kNow=r2(s.items.filter(isDefer).reduce((a,i)=>a+i.cur,0)),kPct=kNow/earn,kPer=r2(per*kPct),kP=r2(kPer*n);
  const kNeed=kLim/n;
  const kLines=[`${fmt(kPer)} per check (${(kPct*100).toFixed(1)}% of ${fmt(per)}) × ${n} paydays.`,
    kP>kLim+0.5?`<b>Projected ${fmt0(kP-kLim)} over the limit.</b> Keep it to about ${fmt0(kNeed)} per check.`:kLim-kP>1?`Room left: ${fmt0(kLim-kP)}. To max out, set about <b class="num">${fmt0(kNeed)}</b> per check (${(kNeed/per*100).toFixed(1)}% of pay).`:"On pace to hit the limit exactly.",
    `Regular checks only; a bonus would add ${(kPct*100).toFixed(1)}% of the bonus. `+(cu?`Limit includes the ${fmt0(cu)} age catch-up.`:"")+(L.proj401?` ${ny} 401(k) limits are forecasts until the IRS announces them, usually in November.`:""),
    rothCatchLine(rothCatch(ny),kP)].filter(Boolean);
  let out=meter("",`401(k), you, in ${ny}`,0,kP,kLim,kLines,cu,true);
  const hItems=s.items.filter(isHSA);
  if(hItems.length){const fam=hItems.some(i=>/FAM/i.test(i.label)),hNow=r2(hItems.reduce((a,i)=>a+i.cur,0)),hSet=state.settings.nextHsa,hPer=hSet!=null&&hSet!==""&&isFinite(+hSet)?r2(+hSet):hNow,hEr=M.val(isHSAer,"proj");
    const hc=age>=55?L.hsaCatch:0,hLim=(fam?L.hsaFam:L.hsaSelf)+hc,hP=r2(hPer*n+hEr),hNeed=Math.max(0,(hLim-hEr)/n);
    const hLines=[`${fmt(hPer)} per check × ${n} = ${fmt0(hPer*n)} from you, plus ${fmt0(hEr)} from your employer (same as ${y}).`,
      hP>hLim+0.5?`<b>Projected ${fmt0(hP-hLim)} over the limit.</b> Lower it to about ${fmt(hNeed)} per check.`:hLim-hP>1?`Room left: ${fmt0(hLim-hP)}. To fill it, set about <b class="num">${fmt(hNeed)}</b> per check.`:"On pace to hit the limit exactly.",
      `${fam?"Family":"Self-only"} limit ${fmt0(hLim-hc)}${hc?` plus the ${fmt0(hc)} age-55 catch-up`:""}. Employer deposits count toward it.`];
    out+=meter("hsa",`HSA in ${ny}`,0,hP,hLim,hLines,hc,true)}
  return`<div class="nextyr"><div class="er-head"><span class="bd-sub" style="margin:0">${ny}, at today's settings</span>
    <label class="field" style="flex-direction:row;align-items:center;gap:8px">Raise <input id="nyRaise" type="number" inputmode="decimal" step="0.5" min="0" max="50" value="${+state.settings.nextRaise||0}" style="width:64px"> %</label>
    ${s.items.some(isHSA)?`<label class="field" style="flex-direction:row;align-items:center;gap:8px">HSA $ <input id="nyHsa" type="number" inputmode="decimal" step="1" min="0" value="${state.settings.nextHsa!=null&&state.settings.nextHsa!==""?+state.settings.nextHsa:r2(s.items.filter(isHSA).reduce((a,i)=>a+i.cur,0))}" style="width:84px"> per check</label>`:""}</div>
    <p class="bd-sub" style="margin:0">Starts from your ${nice(s.payDate)} check: same 401(k) %, the HSA amount above, and this year's employer HSA deposits. Clear the HSA box to go back to your current amount.</p>
    <p class="note" style="margin:0">To see your first ${ny} check, open What-if paycheck and pick ${ny}.</p>
    <div class="grid2">${out}</div></div>`;
}
document.addEventListener("change",e=>{if(e.target&&e.target.id==="nyRaise"){state.settings.nextRaise=Math.max(0,+e.target.value||0);save();keepPos(()=>render())}
  if(e.target&&e.target.id==="nyHsa"){const v=e.target.value.trim();state.settings.nextHsa=v===""?null:Math.max(0,+v||0);save();keepPos(()=>render())}});

/* ---------- render: stub table ---------- */
let armed=null;
function renderStubs(){
  const ys=[...state.stubs].sort((a,b)=>a.payDate<b.payDate?1:-1);
  $("stubCount").textContent=`${state.stubs.length} stored`;setSum("add",`${state.stubs.length} stubs stored`);
  if(state.tab!=="stubs"){$("stubTbl").innerHTML="";return}
  $("stubTbl").innerHTML=`<thead><tr><th>Pay date</th><th class="n">Gross</th><th class="n">Net</th><th></th></tr></thead><tbody>`+
    ys.map(s=>{const g=s.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+i.cur,0);
      const k=skey(s);return`<tr><td style="white-space:nowrap">${nice(s.payDate)}, ${s.payDate.slice(0,4)}${s.kind==="Additional"?'<small class="muted" style="display:block">extra check</small>':""}</td><td class="n">${fmt(g)}</td><td class="n">${s.net?fmt(s.net.cur):"—"}</td>
      <td class="n stub-act"><button class="btn ghost small" data-edit="${esc(k)}">Edit</button></td></tr>`}).join("")+`</tbody>`;
}

/* ---------- year over year ---------- */
/* CPI-U, US city average, annual averages (BLS). 2026 = Jan–Oct average (Oct 2026 release). */
const CPI={2010:218.056,2011:224.939,2012:229.594,2013:232.957,2014:236.736,2015:237.017,2016:240.007,2017:245.120,2018:251.107,2019:255.657,2020:258.811,2021:270.970,2022:292.655,2023:304.702,2024:313.689,2025:321.943,2026:332.769};
const CPI_YEARS=Object.keys(CPI).map(Number).sort((a,b)=>a-b);const CPI_BASE=CPI_YEARS[CPI_YEARS.length-1];
const cpiOf=y=>CPI[y]||CPI[y<CPI_YEARS[0]?CPI_YEARS[0]:CPI_BASE];
/* no yearly price average yet for years after CPI_BASE: inflation comparisons are left blank there */
const hasCpi=y=>y<=CPI_BASE;
const isOTe=i=>i.sec==="earnings"&&/\bOT\b|OVERTIME/i.test(i.label);
const isBonusE=i=>i.sec==="earnings"&&/\bBONUS\b/i.test(i.label);
const isErHealth=i=>i.sec==="memo"&&/MEDICAL|DENTAL|VISION/i.test(i.label);
const isHealthEE=i=>(i.sec==="pretax"||i.sec==="posttax")&&!isRet(i)&&!isHSA(i)&&!isFSA(i)&&/MED|DENT|VIS|HEALTH|INS/i.test(i.label);
function premRow(r){const s=r.m.reg;if(!s)return null;const c=(p)=>r2(s.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0));
  const med=c(i=>isHealthEE(i)&&/MED/i.test(i.label)),den=c(i=>isHealthEE(i)&&/DENT/i.test(i.label)),vis=c(i=>isHealthEE(i)&&/VIS/i.test(i.label)),you=c(isHealthEE),er=c(isErHealth);
  return{med,den,vis,you,er,tot:er>0.004?you+er:0,d:s.payDate}}
const stubHours=s=>{if(isSemi(s))return 2080/24;const p=s.period;if(p&&p[0]&&p[1]){const d=Math.round((dObj(p[1])-dObj(p[0]))/864e5)+1;if(d>0&&d<14)return 80*d/14}return 80};
const tfdDay=r=>!(r.full.gross>0)?0:(r.full.fed+r.full.fica+r.full.state)/r.full.gross*(new Date(r.y,1,29).getDate()===29?366:365);
const dayLabel=(y,n)=>{const d=new Date(y,0,1);d.setDate(d.getDate()+Math.ceil(n)-1);return MON[d.getMonth()]+" "+d.getDate()};
const annualBase=s=>{const r=s&&s.payRate;if(!r)return null;return r<500?r*2080:r*(isSemi(s)?24:26)};
const pc1=(a,b)=>b?(a/b*100).toFixed(1)+"%":"—";
const sgn=p=>(p>=0?"+":"−")+Math.abs(p*100).toFixed(1)+"%";
const kfmt=v=>{if(HIDE)return v?"$**":"$0";const t=(x)=>String(+x.toFixed(1));return v>=1e6?"$"+t(v/1e6)+"M":v>=1000?"$"+t(v/1000)+"k":"$"+Math.round(v)};
function niceStep(v){if(!(v>0))return 1;const p=Math.pow(10,Math.floor(Math.log10(v)));const n=v/p;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p}
function niceMax(v){if(!(v>0))return 1;const p=Math.pow(10,Math.floor(Math.log10(v)));const n=v/p;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p}
let yoyCache=null;

function yoyRow(y){const k="r"+y;if(!MEMO.has(k))MEMO.set(k,yoyRowCalc(y));return MEMO.get(k)}
function yoyRowCalc(y){
  const m=model(y);if(!m.latest)return null;
  const f=m.remaining?"proj":"ytd";
  const LV=erLive(m);const pack=f=>{const b=breakdown(m,f),v=p=>m.val(p,f);
    return Object.assign({gross:b.gross,er401:v(isErRet),erHsa:v(isHSAer),erHealth:v(isErHealth),erOther:v(i=>((i.sec==="memo"&&!isErRet(i)&&!isHSAer(i)&&!isErHealth(i))||isPerk(i)||isGtl(i))&&LV(i)),erTax:erTaxes(m,f).tot,ot:v(isOTe),bonus:v(isBonusE)},b.parts)};
  const regs=m.ys.filter(s=>!isExtra(s));const lim=limFor(y);const age=ageFor(y);
  const cu=age>=60&&age<=63?(lim.c60||lim.c50):age>=50?lim.c50:0;
  const notes=[];
  if(f==="proj")notes.push(`Projected (stubs through ${nice(m.latest.payDate)})`);
  if(m.partial)notes.push(`Partial year (through ${nice(m.latest.payDate)})`);
  if(regs.some(isSemi)&&regs.some(s=>!isSemi(s)))notes.push("Switched to every-two-weeks pay");
  else if(regs.length&&regs.every(isSemi))notes.push("Paid twice a month");
  if(m.pds.length===27)notes.push("27 paydays");
  if((lim.ssRate||.062)<.062)notes.push(`Social Security at ${(lim.ssRate*100).toFixed(1)}%`);
  if(m.ys.length>regs.length)notes.push(`${m.ys.length-regs.length} extra check${m.ys.length-regs.length>1?"s":""}`);
  const bn={bonus:0,bonusNet:0,bonusTax:0,bonus401:0,bonusEst:false,bonusDates:[],bonusSkipped:0,bonusItems:[]};
  for(const s of m.ys){const e=s.items.filter(i=>i.sec==="earnings"),be=e.filter(isBonusE).reduce((a,i)=>a+i.cur,0);if(!(be>0.004))continue;
    if(isExtra(s)&&s.net&&Math.abs(s.net.cur||0)<0.005){bn.bonusSkipped+=be;continue}
    bn.bonus+=be;
    const eT=e.reduce((a,i)=>a+i.cur,0)||be,sh=be/eT,sum=p=>s.items.filter(p).reduce((a,i)=>a+i.cur,0);
    const it={d:s.payDate,gross:be,net:(s.net&&s.net.cur!=null?s.net.cur:0)*sh,tax:sum(i=>i.sec==="taxes")*sh,k:sum(isRet)*sh,est:!isExtra(s),
      what:[...new Set(e.filter(i=>isBonusE(i)&&i.cur>0).map(i=>i.label))].join(", ")};bn.bonusItems.push(it);
    bn.bonusNet+=it.net;bn.bonusTax+=it.tax;bn.bonus401+=it.k;
    if(!isExtra(s))bn.bonusEst=true;if(be>=500)bn.bonusDates.push(s.payDate)}
  const pto={};for(const s of m.ys)for(const[t,o]of Object.entries(stubPto(s))){const p=pto[t]||(pto[t]={h:0,d:0});p.h+=o.h;p.d+=o.d}
  const hrs=regs.reduce((a,s)=>a+stubHours(s),0)+(f==="proj"?m.remaining*(isSemi(m.reg)?2080/24:80):0);
  const mc={};for(const d of m.pds){const k=d.slice(0,7);mc[k]=(mc[k]||0)+1}
  const full=Object.assign(pack(f),bn),sofar=Object.assign(pack("ytd"),bn);
  return{y,m,est:hasEst(m.ys),proj:f==="proj",partial:m.partial,full,sofar,pto,base:annualBase(m.reg),hrs,threes:Object.values(mc).filter(n=>n>=3).length,
    checks:regs.length,k401Lim:lim.k401+cu,ssRate:lim.ssRate||.062,notes,latest:m.latest.payDate};
}
function yoyEvents(){
  const regs=sortStubs(state.stubs.filter(s=>!isExtra(s)));
  const raises=[],events=[];let prev=null,lastEmp=null,prevS=null;
  for(const s of regs){
    const b=annualBase(s);
    if(prev&&b&&prev.b&&Math.abs(b/prev.b-1)>0.001){const y=+s.payDate.slice(0,4);const pct=b/prev.b-1;const inf=hasCpi(y)?cpiOf(y)/cpiOf(y-1)-1:null;
      raises.push({d:s.payDate,from:prev.b,to:b,pct,inf,real:inf==null?null:(1+pct)/(1+inf)-1})}
    if(prevS&&isSemi(prevS)&&!isSemi(s))events.push({d:s.payDate,t:"Pay moved from twice a month to every two weeks"});
    if(s.employer&&lastEmp&&s.employer!==lastEmp.employer){
      const same=lastEmp.payDate.slice(0,4)===s.payDate.slice(0,4);
      const cont=same&&s.net&&lastEmp.net&&Math.abs(lastEmp.net.ytd+(s.net.cur||0)-s.net.ytd)<0.02;
      events.push({d:s.payDate,t:`Stubs show employer as ${s.employer}`+(cont?" (renamed; year-to-date carried over)":same?" (year-to-date restarted)":"")})}
    if(s.employer)lastEmp=s;
    if(b)prev={b,s};prevS=s;
  }
  return{raises,events,first:regs.find(s=>annualBase(s)),last:[...regs].reverse().find(s=>annualBase(s))};
}
const yv=(r,k,which)=>{const v=(which==="sofar"?r.sofar:r.full)[k]||0;return state.real?v*cpiOf(CPI_BASE)/cpiOf(r.y):v};
const rf=y=>state.real?cpiOf(CPI_BASE)/cpiOf(y):1;

function barChart(el,o){
  const W=Math.max(280,Math.round(el.clientWidth||640)),H=o.h||200,L=44,R=4,T=10,B=22,pw=W-L-R,ph=H-T-B,n=o.years.length;
  const tot=o.years.map((y,i)=>o.series.reduce((a,s)=>a+(s.vals[i]||0),0));
  const top=Math.max(0,...tot,...(o.marker||[0]).map(v=>v||0)),st=niceStep(top/4),mx=Math.max(st,Math.ceil(top/st-1e-9)*st),nt=Math.round(mx/st);
  const Y=v=>T+ph-(v/mx)*ph,step=pw/Math.max(n,1),bw=Math.min(34,step*.7),short=n>8&&W<620;
  let g="";
  for(let k=0;k<=nt;k++){const v=st*k,yy=Y(v).toFixed(1);g+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" class="gl"/><text x="${L-6}" y="${(+yy+4).toFixed(1)}" class="ax" text-anchor="end">${(o.yFmt||kfmt)(v)}</text>`}
  o.years.forEach((y,i)=>{const x=L+step*i+(step-bw)/2;let acc=0,bars="";
    o.series.forEach(s=>{const v=s.vals[i]||0;if(v<=0)return;const y0=Y(acc),y1=Y(acc+v);bars+=`<rect x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(.5,y0-y1).toFixed(1)}" fill="var(${s.c})"/>`;acc+=v});
    const mk=o.marker&&o.marker[i]?`<line x1="${(x-3).toFixed(1)}" x2="${(x+bw+3).toFixed(1)}" y1="${Y(o.marker[i]).toFixed(1)}" y2="${Y(o.marker[i]).toFixed(1)}" class="mk"/>`:"";
    g+=`<g class="col${o.proj&&o.proj.has(y)?" proj":""}${state.yoySel===y?" sel":""}" data-y="${y}"><rect class="hit" x="${(L+step*i).toFixed(1)}" y="${T}" width="${step.toFixed(1)}" height="${ph+B}"/>${bars}${mk}<text x="${(x+bw/2).toFixed(1)}" y="${H-5}" class="ax" text-anchor="middle">${short?"’"+String(y).slice(2):y}</text></g>`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria||"")}">${g}</svg>`;
}
function lineChart(el,o){
  const W=Math.max(280,Math.round(el.clientWidth||640)),H=o.h||200,L=44,R=8,T=10,B=22,pw=W-L-R,ph=H-T-B;
  const all=o.series.flatMap(s=>s.pts.map(p=>p[1]));const lo=o.yMin!=null?o.yMin:Math.min(...all),hi=Math.max(...all);
  const st=niceStep((hi-lo)/4),mn=Math.floor(lo/st)*st,mx=Math.max(mn+st,Math.ceil(hi/st-1e-9)*st),nt=Math.round((mx-mn)/st);
  const X=x=>L+(x-o.x0)/(o.x1-o.x0)*pw,Y=v=>T+ph-(v-mn)/(mx-mn)*ph;
  let g="";
  for(let k=0;k<=nt;k++){const v=mn+st*k,yy=Y(v).toFixed(1);g+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" class="gl"/><text x="${L-6}" y="${(+yy+4).toFixed(1)}" class="ax" text-anchor="end">${o.yFmt(v)}</text>`}
  if(o.cols)o.cols.forEach(c=>{g+=`<g class="col${state.yoySel===c.y?" sel":""}" data-y="${c.y}"><rect class="hit" x="${X(c.a).toFixed(1)}" y="${T}" width="${(X(c.b)-X(c.a)).toFixed(1)}" height="${ph+B}"/></g>`});
  const short=W<620;
  (o.ticks||[]).forEach((t,i)=>{if(short&&o.thin&&i%2)return;g+=`<text x="${X(t.x).toFixed(1)}" y="${H-5}" class="ax${state.yoySel===t.y?" on":""}" text-anchor="middle">${short?"’"+String(t.label).slice(2):t.label}</text>`});
  o.series.forEach(s=>{if(!s.pts.length)return;let d="";
    s.pts.forEach((p,i)=>{const x=X(p[0]).toFixed(1),y=Y(p[1]).toFixed(1);d+=i===0?`M${x} ${y}`:s.step?`H${x}V${y}`:`L${x} ${y}`});
    if(s.step&&s.endX!=null)d+=`H${X(s.endX).toFixed(1)}`;
    g+=`<path d="${d}" fill="none" stroke="var(${s.c})" stroke-width="${s.w||2.2}"${s.dash?' stroke-dasharray="5 4"':""} stroke-linejoin="round" stroke-linecap="round"/>`;
    if(s.dots)s.pts.forEach(p=>{g+=`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${p[2]?3.2:2.6}" fill="${p[2]?"var(--surface)":`var(${s.c})`}" stroke="var(${s.c})" stroke-width="1.6"/>`})});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria||"")}">${g}</svg>`;
}
/* by-year table under a chart: cols = [header, value(row), kind, total] ; kind $ % $c n txt ; total "sum" or function(rows) */
const EST_T=new Set(["tbComp","tb401","tbSave"]);
function yearTable(id,rows,cols){const el=$(id);if(!el)return;const br=[...rows].reverse();const est=EST_T.has(id)&&rows.some(r=>r.est);
  const f=(k,v)=>v==null||v===""?"—":k==="$"?fmt(v):k==="$c"?fmt(v):k==="%"?(isFinite(v)?(v*100).toFixed(1)+"%":"—"):k==="n"?Math.round(v).toLocaleString():k==="pm"?(isFinite(v)?sgn(v):"—"):k==="$pm"?(isFinite(v)?(Math.abs(v)<0.5?"$0":(v>0?"+":"−")+fmt0(Math.abs(v))):"—"):v;
  const cls=(k,v)=>k==="txt"?"nt":k==="pmc"?"n "+(v==null?"":v>=0?"up":"down"):k==="pmi"?"n "+(v==null||Math.abs(v)<0.0005?"":v<0?"up":"down"):"n";
  const hasT=cols.some(c=>c[3]);
  el.innerHTML=`<thead><tr><th>Year</th>${cols.map(c=>`<th class="${c[2]==="txt"?"":"n"}">${c[0]}</th>`).join("")}</tr></thead><tbody>`+
    br.map(r=>`<tr class="click${state.yoySel===r.y?" sel":""}" data-y="${r.y}"><td>${r.y}${r.tag?`<span class="pj">${r.tag}</span>`:r.proj?'<span class="pj">projected</span>':r.partial?'<span class="pj">partial</span>':""}${est&&r.est?'<span class="estm">*</span>':""}</td>${cols.map(c=>{const v=c[1](r);return`<td class="${cls(c[2],v)}">${f(c[2]==="pmc"||c[2]==="pmi"?"pm":c[2],v)}</td>`}).join("")}</tr>`).join("")+
    (hasT?`<tr class="total"><td>All</td>${cols.map(c=>`<td class="${c[2]==="txt"?"":"n"}">${c[3]==="sum"?f(c[2],rows.reduce((a,r)=>a+(+c[1](r)||0),0)):typeof c[3]==="function"?f(c[2],c[3](rows)):""}</td>`).join("")}</tr>`:"")+"</tbody>";
  const w=el.closest(".tbl-wrap");if(w){let n=w.nextElementSibling;if(!(n&&n.classList.contains("estnote"))){n=null}
    if(est){if(!n){n=document.createElement("p");n.className="estnote";w.after(n)}n.textContent=estNote()}else if(n)n.remove()}
}
const legend=items=>items.map(([c,l,cls])=>`<span><i class="sw${cls?" "+cls:""}" style="background:var(${c})"></i>${l}</span>`).join("");
const openBtn=y=>` <button class="linkbtn" data-open="${y}">Open ${y} →</button>`;

/* Every paycheck: take-home (or gross) of each check on one timeline, bonuses in amber, with raises, 401(k) changes and employer changes marked */
function renderTimeline(){
  const sec=document.querySelector('section[data-k="yoyChecks"]');if(!sec||state.tab!=="all")return;
  const key=state.tlKey==="gross"?"gross":"net";document.querySelectorAll("#tlSeg [data-tl]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tl===key)));
  const E=s=>s.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+(+i.cur||0),0),val=s=>key==="net"?(s.net?+s.net.cur||0:0):E(s);
  const all=sortStubs(state.stubs.filter(s=>E(s)>0.005&&val(s)>0)),regs=all.filter(s=>!isExtra(s)),bon=all.filter(isExtra);if(regs.length<2){sec.hidden=true;return}
  const t=s=>dObj(s.payDate).getTime(),t0=t(all[0]),t1=t(all[all.length-1]);
  /* events */
  const ev=yoyEvents(),mk=[];ev.raises.forEach(r=>mk.push({d:r.d,k:"raise",txt:`Raise ${(r.pct*100).toFixed(1)}% (${fmt0(r.from)} → ${fmt0(r.to)})`}));
  ev.events.filter(e=>/employer/i.test(e.t)).forEach(e=>mk.push({d:e.d,k:"emp",txt:e.t}));
  {let pr=null;for(const s of regs){const e=E(s),k=s.items.filter(isDefer).reduce((a,i)=>a+i.cur,0),r=e>0?Math.round(k/e*200)/2:null;if(pr!=null&&r!=null&&Math.abs(r-pr)>=0.5)mk.push({d:s.payDate,k:"k",txt:`401(k) ${pr}% → ${r}%`});if(r!=null)pr=r}}
  const el=$("tlChart"),W=Math.max(320,Math.round(el.clientWidth||640)),H=250,L=46,R=10,T=16,B=44,pw=W-L-R,ph=H-T-B;
  const regMax=Math.max(...regs.map(val)),cap=regMax*1.3,st=niceStep(cap/4),mx=Math.ceil(cap/st)*st;
  const X=s=>L+(t(s)-t0)/Math.max(1,t1-t0)*pw,Xd=d=>L+(dObj(d).getTime()-t0)/Math.max(1,t1-t0)*pw,Y=v=>T+ph-Math.min(v,mx)/mx*ph;
  let g="";for(let k=0;k<=Math.round(mx/st);k++){const v=st*k,yy=Y(v).toFixed(1);g+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" class="gl"/><text x="${L-6}" y="${(+yy+4).toFixed(1)}" class="ax" text-anchor="end">${kfmt(v)}</text>`}
  const y0=+all[0].payDate.slice(0,4),y1=+all[all.length-1].payDate.slice(0,4),step=W<520?(y1-y0>8?3:2):(y1-y0>12?2:1);
  for(let yy=y0;yy<=y1;yy++){const x=Xd(`${yy}-01-01`);if(x<L-1)continue;g+=`<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${T}" y2="${T+ph}" class="gl" opacity=".5"/>`;if((yy-y0)%step===0)g+=`<text x="${(x+3).toFixed(1)}" y="${H-6}" class="ax">${yy}</text>`}
  g+=`<path class="tl-line" d="${regs.map((s,i)=>`${i?"L":"M"}${X(s).toFixed(1)} ${Y(val(s)).toFixed(1)}`).join("")}"/>`;
  const sel=state.tlSel&&all.find(s=>skey(s)===state.tlSel);
  regs.forEach(s=>g+=`<circle class="tl-dot" cx="${X(s).toFixed(1)}" cy="${Y(val(s)).toFixed(1)}" r="${W<520?1.6:2}"/>`);
  let lastLab=-1e9;bon.forEach(s=>{const v=val(s),x=X(s).toFixed(1);if(v>mx){g+=`<path class="tl-bon" d="M${x} ${T-6}l5 9h-10z"/>`;if(+x-lastLab>38){g+=`<text x="${x}" y="${T-9}" class="ax" text-anchor="middle" style="font-size:9.5px">${kfmt(v)}</text>`;lastLab=+x}}else g+=`<circle class="tl-bon" cx="${x}" cy="${Y(v).toFixed(1)}" r="${Math.min(7,2.5+v/regMax*2).toFixed(1)}"/>`});
  /* event marks along the bottom */
  const by=T+ph+8;mk.forEach(m=>{const x=Xd(m.d);if(x<L-1)return;g+=m.k==="raise"?`<path class="tl-raise" d="M${x.toFixed(1)} ${by-4}l4 7h-8z"/>`:m.k==="k"?`<rect class="tl-k" x="${(x-3).toFixed(1)}" y="${by-3}" width="6" height="6" transform="rotate(45 ${x.toFixed(1)} ${by})"/>`:`<circle class="tl-emp" cx="${x.toFixed(1)}" cy="${by}" r="3.5"/>`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${all.length} paychecks from ${y0} to ${y1}">${g}<g id="tlSelG"></g><rect id="tlHit" x="${L}" y="0" width="${pw}" height="${H}" fill="transparent" style="cursor:ew-resize;touch-action:pan-y"/></svg>`;
  el._tl={all,regs,X,Y,val,E,mk,T,ph,L,pw};
  const big=regs.reduce((a,s)=>val(s)>val(a)?s:a),bb=bon.length?bon.reduce((a,s)=>val(s)>val(a)?s:a):null,first=regs[0],last=regs[regs.length-1];
  const word=key==="net"?"take-home":"gross";
  $("tlStats").innerHTML=`<div class="stat"><small>Checks</small><b>${all.length}</b><small>${regs.length} regular, ${bon.length} extra · ${y0}–${y1}</small></div>
    <div class="stat"><small>Regular ${word}</small><b>${fmt0(val(first))} → ${fmt0(val(last))}</b><small>${nice(first.payDate)}, ${first.payDate.slice(0,4)} to ${nice(last.payDate)}, ${last.payDate.slice(0,4)}</small></div>
    ${bb?`<div class="stat"><small>Biggest check</small><b>${fmt0(val(bb))}</b><small>${nice(bb.payDate)}, ${bb.payDate.slice(0,4)}</small></div>`:""}`;
  $("tlLeg").innerHTML=`<span><i class="sw" style="background:var(--c-net)"></i>Regular checks</span><span><i class="sw" style="background:var(--amber);border-radius:50%"></i>Bonus and extra checks</span><span><i class="sw" style="background:var(--good);clip-path:polygon(50% 0,100% 100%,0 100%)"></i>Raise</span><span><i class="sw" style="background:var(--accent);transform:rotate(45deg) scale(.75)"></i>401(k) change</span>${mk.some(m=>m.k==="emp")?`<span><i class="sw" style="background:var(--c-state);border-radius:50%"></i>Employer change</span>`:""}`;
  tlShow(sel||all[all.length-1]);
  setSum("yoyChecks",`<strong>${all.length}</strong> checks since ${y0}`);
}
$("tlSeg").addEventListener("click",e=>{const b=e.target.closest("[data-tl]");if(!b)return;state.tlKey=b.dataset.tl;renderTimeline()});
/* show one check: marker on the chart and its details below; no full redraw, so dragging stays smooth */
function tlShow(sel){const o=$("tlChart")._tl;if(!o||!sel)return;state.tlSel=skey(sel);const{all,regs,X,Y,val,E,mk,T,ph}=o;
  const x=X(sel).toFixed(1),gEl=$("tlSelG");if(gEl)gEl.innerHTML=`<line x1="${x}" x2="${x}" y1="${T}" y2="${T+ph+12}" class="tl-mk" style="opacity:.8"/><circle class="tl-sel" cx="${x}" cy="${Y(val(sel)).toFixed(1)}" r="6"/>`;
  const i=all.indexOf(sel),notes=mk.filter(m=>m.d===sel.payDate).map(m=>m.txt),regPrev=regs.filter(s=>s.payDate<sel.payDate).pop();
  /* fixed layout: same lines every time, so nothing below moves while you drag */
  const D=$("tlD");if(!D.querySelector(".tl-info"))D.innerHTML=`<div class="tl-nav"><button type="button" class="btn ghost small" data-tlyear="-1" aria-label="Back a year">«</button><button type="button" class="btn ghost small" data-tlstep="-1" aria-label="Previous check">‹</button><button type="button" class="btn ghost small" data-tlstep="1" aria-label="Next check">›</button><button type="button" class="btn ghost small" data-tlyear="1" aria-label="Ahead a year">»</button><span class="muted tl-n"></span><button type="button" class="linkbtn tl-open">Open</button></div>
    <div class="tl-info" aria-live="polite"><div class="tl-l1"></div><div class="tl-l2"></div><div class="tl-l3 muted"></div></div>`;
  D.querySelectorAll('[data-tlyear="-1"],[data-tlstep="-1"]').forEach(b=>b.disabled=i<=0);D.querySelectorAll('[data-tlyear="1"],[data-tlstep="1"]').forEach(b=>b.disabled=i>=all.length-1);
  D.querySelector(".tl-n").textContent=`${i+1} of ${all.length}`;const op=D.querySelector(".tl-open");op.dataset.open=sel.payDate.slice(0,4);op.dataset.key=skey(sel);
  D.querySelector(".tl-l1").innerHTML=`<b>${nice(sel.payDate)}, ${sel.payDate.slice(0,4)}</b>${isExtra(sel)?" · extra check":""}`;
  D.querySelector(".tl-l2").textContent=`Take-home ${fmt(sel.net?sel.net.cur:0)} · Gross ${fmt(E(sel))}`;
  D.querySelector(".tl-l3").textContent=[regPrev&&!isExtra(sel)?`${val(sel)>=val(regPrev)?"+":"−"}${fmt(Math.abs(val(sel)-val(regPrev)))} vs the check before`:"",...notes].filter(Boolean).join(" · ")||" "}
function tlYear(d){const o=$("tlChart")._tl;if(!o)return;const cur=o.all.find(s=>skey(s)===state.tlSel)||o.all[o.all.length-1],t=addDays(cur.payDate,d*365);
  const j=d<0?[...o.all].reverse().find(s=>s.payDate<=t)||o.all[0]:o.all.find(s=>s.payDate>=t)||o.all[o.all.length-1];tlShow(j)}
function tlStep(d){const o=$("tlChart")._tl;if(!o)return;const i=o.all.findIndex(s=>skey(s)===state.tlSel);const j=Math.max(0,Math.min(o.all.length-1,(i<0?o.all.length-1:i)+d));tlShow(o.all[j])}
{const el=$("tlChart");let drag=false;
  const pick=e=>{const o=el._tl,r=$("tlHit");if(!o||!r)return;const svg=r.ownerSVGElement,bb=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,x=(e.clientX-bb.left)*vb.width/bb.width;
    let best=null,bd=1e9;for(const s of o.all){const d=Math.abs(o.X(s)-x);if(d<bd){bd=d;best=s}}if(best&&skey(best)!==state.tlSel)tlShow(best)};
  el.addEventListener("pointerdown",e=>{if(!e.target.closest("#tlHit"))return;drag=true;try{e.target.setPointerCapture(e.pointerId)}catch(_){}pick(e)});
  let raf=0,last=null;el.addEventListener("pointermove",e=>{if(!drag)return;last=e;if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(last)pick(last)})});
  /* once a sideways drag has started, keep the page from scrolling under your finger */
  el.addEventListener("touchmove",e=>{if(drag&&e.cancelable)e.preventDefault()},{passive:false});
  ["pointerup","pointercancel","lostpointercapture"].forEach(t=>el.addEventListener(t,()=>{drag=false}));
  el.tabIndex=0;el.setAttribute("aria-label","Paycheck timeline. Use the left and right arrow keys to step through checks.");
  el.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){tlStep(e.key==="ArrowLeft"?-1:1);e.preventDefault();e.stopPropagation()}});
  $("tlD").addEventListener("click",e=>{const b=e.target.closest("[data-tlstep]");if(b){tlStep(+b.dataset.tlstep);return}const y=e.target.closest("[data-tlyear]");if(y)tlYear(+y.dataset.tlyear)})}
/* Social Security earnings record: lives in Plan next to the benefit and the cap */
function renderSsRec(){
  const sec=document.querySelector('section[data-k="yoyEarn"]');if(state.tab!=="plan"){sec.hidden=true;return}
  const years=[...new Set(state.stubs.map(s=>Number(s.payDate.slice(0,4))))].sort((a,b)=>a-b),rows=years.map(yoyRow).filter(Boolean);if(!rows.length){sec.hidden=true;return}
  sec.hidden=false;const proj=new Set(rows.filter(r=>r.proj).map(r=>r.y)),Y=rows.map(r=>r.y),sel=rows.find(r=>r.y===state.ssSel);
  {const E=new Map(rows.map(r=>{const m=r.m,f=r.proj?"proj":"ytd",L=limFor(r.y);
      const w=r2(m.val(i=>i.sec==="earnings"||i.sec==="taxable",f)-m.val(isSec125,f));
      return[r.y,{w,ss:Math.min(w,L.ssBase),cap:L.ssBase,ssT:m.val(isSS,f),mdT:m.val(isMedi,f)}]}));const e=r=>E.get(r.y);
    barChart($("yoyEarn"),{years:Y,proj,series:[{c:"--c-ret",vals:rows.map(r=>e(r).ss)}],marker:rows.map(r=>e(r).cap),aria:"Social Security wages by year with the yearly cap"});
    $("yoyEarnLeg").innerHTML=legend([["--c-ret","Social Security wages"],["--amber","Yearly cap","tick"]]);
    const es=sel&&E.get(sel.y);
    $("yoyEarnD").innerHTML=es?`<b>${sel.y}</b> · Social Security wages ${fmt0(es.ss)} · ${(es.ss/es.cap*100).toFixed(0)}% of the ${fmt0(es.cap)} cap · Social Security tax ${fmt0(es.ssT)}`:"Earnings Social Security credits you with each year. Compare with the earnings record on your statement at ssa.gov.";
    const REC=(state.settings.ssa||{}).rec||{},hasRec=Object.keys(REC).length>0,rv=r=>REC[r.y]?REC[r.y][0]:null;
    const dif=r=>rv(r)==null||r.proj?null:rv(r)-e(r).ss;
    const noteOf=r=>{const d=dif(r);if(d==null)return r.proj&&rv(r)==null?"":"";if(Math.abs(d)<=2)return"Match";if(d>0)return rv(r)>=e(r).cap-1?"Capped":"Other earnings";return"Check this"};
    const SP=ssPlan(),TOP=SP.calc(SP.last),used=new Set(TOP.top.filter(x=>!x.fut&&x.v>0).map(x=>x.y)),futN=TOP.top.filter(x=>x.fut).length;
    const ixv=y=>SP.E[y]?SP.E[y].v*SP.idx(+y):null;
    yearTable("tbEarn",rows,[["Wage-indexed",r=>ixv(r.y),"$"]].concat(hasRec?[["SSA record",r=>rv(r),"$","sum"],["Difference",r=>dif(r),"$pm"],["Note",r=>noteOf(r),"txt"]]:[]).concat([["SS wages",r=>e(r).ss,"$","sum"],["Cap",r=>e(r).cap,"$"],["Of cap",r=>e(r).ss/e(r).cap,"%"],["Medicare wages",r=>e(r).w,"$","sum"],["SS tax",r=>e(r).ssT,"$","sum"],["Medicare tax",r=>e(r).mdT,"$","sum"]]));
    $("tbEarn").querySelectorAll("tbody tr[data-y]").forEach(tr=>tr.classList.toggle("top35",used.has(+tr.dataset.y)));
    {const pastN=used.size,low=TOP.top.filter(x=>x.v>0).slice(-1)[0],thin=TOP.top.filter(x=>x.v>0).length<35;
      $("ssTop").innerHTML=`<p class="note top35note"><span class="t35key"></span>Highlighted: the years in your highest 35, the ones your benefit estimate uses. `+
        `${pastN} ${pastN===1?"year":"years"} so far${futN?` + ${futN} future ${futN===1?"year":"years"} at ${fmt0(Math.min(SP.fut,SP.base))} through ${SP.last}`:""}. `+
        (thin?`Only ${TOP.top.filter(x=>x.v>0).length} years have earnings, so $0 years fill the rest; every added year of work replaces a zero. `:low?`Lowest year that counts: ${low.fut?`future years (${fmt0(low.v)})`:`${low.y} (${fmt0(low.v)} wage-indexed)`}. A new year only raises your benefit if it beats that. `:"")+
        `Wage-indexed = that year's Social Security wages raised to ${AWI_Y} wage levels, which is how Social Security ranks them.`+(SP.hasAge?"":" Set your age in Plan to include future working years.")+
        (hasRec?"":" Add your SSA record to include years before your stubs.")+`</p>`}
    {const t=$("tbEarn");t.querySelectorAll("tbody tr").forEach(tr=>{const c=[...tr.cells].find(x=>x.textContent==="Check this");if(c)c.classList.add("warn")})}
    /* every year of earnings in one list: the SSA record where entered, otherwise stubs (box 3 / box 5 plus business profit) */
    {const cur=+todayISO.slice(0,4),all=[...new Set([...Object.keys(REC),...Object.keys(SP.E)].map(Number))].filter(y=>(SP.E[y]&&SP.E[y].v>0)||REC[y]).sort((a,b)=>b-a);
      const medOf=y=>{if(REC[y])return REC[y][1]!=null?REC[y][1]:REC[y][0];if(!yearStubs(y).length)return null;const m=model(y),se=+taxIn(y).seProfit||0;
        return m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(isSec125,"proj")+(se>=400?se*.9235:0)};
      const ssOf=y=>SP.E[y]?SP.E[y].v:REC[y][0],tag=y=>REC[y]?"":SP.E[y]&&SP.E[y].proj&&y>=cur?' <small class="muted">so far</small>':' <small class="muted">stubs</small>';
      const inTop=all.filter(y=>used.has(y)).length,sum=all.reduce((a,y)=>a+ssOf(y),0);
      $("ssaOld").innerHTML=all.length?`<div class="er-head" style="margin-top:14px"><h3>Every year</h3><span class="bd-sub" style="margin:0">${fmt0(sum)} over ${all.length} years · ${inTop} in your top 35</span></div>
        <div class="tbl-wrap"><table class="everyyr"><thead><tr><th>Year</th><th class="n">Indexed</th><th class="n">SS wages</th><th class="n">Medicare</th></tr></thead><tbody>${all.map(y=>`<tr${used.has(y)?' class="top35"':""}><td>${y}${tag(y)}</td><td class="n">${fmt0(ixv(y))}</td><td class="n">${fmt0(ssOf(y))}</td><td class="n">${medOf(y)==null?"—":fmt0(medOf(y))}</td></tr>`).join("")}</tbody></table></div>
        <p class="note" style="margin:6px 0 0">From your SSA record where you've entered it; years marked "stubs" come from your pay stubs (W-2 box 3 and 5, plus business profit)${hasRec?"":". Add your SSA record below to fill in the years before your stubs"}. Highlighted rows are the 35 years your benefit is figured from.</p>`:""}
    {const P=(state.settings.ssa||{}).paid||{},has=["youSS","erSS","youMd","erMd"].some(k=>P[k]>0);
      $("ssaPaid").innerHTML=has?`<div class="er-head" style="margin-top:14px"><h3>Lifetime taxes paid in, per SSA</h3></div><div class="statline">
        <div class="stat"><small>Social Security</small><b>${fmt0((P.youSS||0)+(P.erSS||0))}</b><small>${fmt0(P.youSS||0)} you + ${fmt0(P.erSS||0)} employers</small></div>
        <div class="stat"><small>Medicare</small><b>${fmt0((P.youMd||0)+(P.erMd||0))}</b><small>${fmt0(P.youMd||0)} you + ${fmt0(P.erMd||0)} employers</small></div></div>`:""}
    const yrs=rows.filter(r=>!r.proj&&!r.partial);
    $("yoyEarnNote").textContent=`From your stubs: gross pay plus taxable benefits, minus health, dental, vision, HSA and FSA deductions (W-2 boxes 3 and 5). Always as paid, even with After inflation on, so it matches your Social Security statement.${rows.some(r=>r.proj)?" The current year is projected.":""}${rows.some(r=>r.partial)?" Partial years are missing stubs.":""} ${hasRec?" SSA record: Match is within $2; Capped means the SSA counts only up to that year's cap (for example when two employers each took Social Security); Other earnings is income the SSA has beyond these stubs, such as self-employment; Check this means the SSA shows less than your stubs, which may need a correction with the SSA.":` Years before ${rows[0].y} aren't loaded; add your SSA record below to compare and fill them in.`} Your benefit uses your highest 35 years, adjusted for wage growth (SS benefit, above).`;
    setSum("yoyEarn",`<strong>${fmt0(yrs.reduce((a,r)=>a+e(r).ss,0))}</strong> credited ${yrs.length?`${yrs[0].y}–${yrs[yrs.length-1].y}`:""}`)}
}
function renderYoy(){renderYoyCore();renderTimeline();renderVcp();renderBalCards();renderVcpCards()}
function renderYoyCore(){
  const years=[...new Set(state.stubs.map(s=>Number(s.payDate.slice(0,4))))].sort((a,b)=>a-b);
  const rows=years.map(yoyRow).filter(Boolean);if(!rows.length)return;
  const ev=yoyEvents();yoyCache={rows,ev};
  const proj=new Set(rows.filter(r=>r.proj).map(r=>r.y));
  const sel=rows.find(r=>r.y===state.yoySel);
  $("yoyReal").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.real==="1")===!!state.real)));
  $("yoyRealNote").textContent=state.real?`Dollar amounts are in ${CPI_BASE} dollars, adjusted with the Consumer Price Index.`:"Dollar amounts are as paid.";
  const span=rows.length>1?`${rows[0].y}–${rows[rows.length-1].y}`:`${rows[0].y}`;const lastR=rows[rows.length-1];
  /* headline */
  const S=k=>rows.reduce((a,r)=>a+yv(r,k,"sofar"),0);
  const gross=S("gross"),net=S("net"),tax=S("fed")+S("fica")+S("state"),you=S("ret"),er=S("er401");
  const f0=ev.first,f1=ev.last;let baseStat="";
  if(f0&&f1&&f0.payDate.slice(0,4)!==f1.payDate.slice(0,4)){const b0=annualBase(f0),b1=annualBase(f1);const yrs=(dObj(f1.payDate)-dObj(f0.payDate))/(365.25*864e5);
    const g=b1/b0-1,cagr=Math.pow(b1/b0,1/Math.max(yrs,1))-1,pEnd=Math.min(+f1.payDate.slice(0,4),CPI_BASE),prices=cpiOf(pEnd)/cpiOf(+f0.payDate.slice(0,4))-1,real=(1+g)/(1+prices)-1;
    baseStat=`<div class="stat"><small>Base pay since ${f0.payDate.slice(0,4)}</small><b>${sgn(g)}</b><small>${fmt0(b0)} → ${fmt0(b1)} · ${(cagr*100).toFixed(1)}% a year</small></div>
    <div class="stat"><small>After inflation</small><b class="${real>=0?"up":"down"}">${sgn(real)}</b><small>Prices rose ${(prices*100).toFixed(1)}% ${pEnd<+f1.payDate.slice(0,4)?`through ${pEnd} (latest price data)`:"over the same span"}</small></div>`}
  $("yoyStats").innerHTML=`<div class="stat"><small>Gross pay, ${span}</small><b>${fmt0(gross)}</b><small>through ${nice(lastR.latest)}, ${lastR.y}${state.real?` · ${CPI_BASE} dollars`:""}</small></div>
    <div class="stat"><small>Take-home</small><b>${fmt0(net)}</b><small>${pc1(net,gross)} of gross</small></div>
    <div class="stat"><small>Taxes</small><b>${fmt0(tax)}</b><small>${pc1(tax,gross)} of gross</small></div>
    <div class="stat"><small>Into your 401(k)</small><b>${fmt0(you+er)}</b><small>${fmt0(you)} you + ${fmt0(er)} employer</small></div>${baseStat}`;
  setSum("yoySum",`<strong>${fmt0(gross)}</strong> gross over ${rows.length} years`);
  const Y=rows.map(r=>r.y),V=k=>rows.map(r=>yv(r,k));
  const projNote=proj.size?` ${[...proj].join(", ")} is projected to Dec 31 from the latest stub (lighter bar).`:"";
  /* records and milestones */
  {const all=sortStubs([...state.stubs]),regsA=all.filter(s=>!isExtra(s)),net=s=>s.net&&s.net.cur!=null?s.net.cur:-Infinity;
    const big=all.reduce((a,s)=>net(s)>net(a)?s:a,all[0]),bigR=regsA.reduce((a,s)=>net(s)>net(a)?s:a,regsA[0]),
      smR=regsA.filter(s=>s.net&&s.net.cur>0).reduce((a,s)=>s.net.cur<a.net.cur?s:a,regsA.find(s=>s.net&&s.net.cur>0));
    const dl=s=>`${nice(s.payDate)}, ${s.payDate.slice(0,4)}`;
    const why=s=>{const i=regsA.indexOf(s),p=i>0?regsA[i-1]:null;if(!p)return"";let best=null;
      for(const it of s.items){if(it.sec!=="pretax"&&it.sec!=="posttax")continue;const q=p.items.find(j=>j.sec===it.sec&&j.label===it.label);const d=it.cur-(q?q.cur:0);if(d>50&&(!best||d>best.d))best={d,it}}
      return best?` · ${esc(best.it.label)} ${fmt0(best.it.cur)} that check`:""};
    const R=ev.raises,ry=new Set(R.map(r=>+r.d.slice(0,4)));let streak=0;for(let y=years[years.length-1];ry.has(y);y--)streak++;
    const avgR=R.length?R.reduce((a,r)=>a+r.pct,0)/R.length:0,maxR=R.reduce((a,r)=>!a||r.pct>a.pct?r:a,null);
    const maxed=rows.filter(r=>!r.proj&&r.full.ret>=r.k401Lim-1).map(r=>r.y);
    const tf=rows.filter(r=>!r.partial).map(r=>({y:r.y,n:tfdDay(r),proj:r.proj}));const done=tf.filter(t=>!t.proj);
    const early=done.reduce((a,t)=>!a||t.n<a.n?t:a,null),late=done.reduce((a,t)=>!a||t.n>a.n?t:a,null),cur=tf.find(t=>t.proj);
    const lf=[...rows].reverse().find(r=>!r.proj&&!r.partial);
    const comp=r=>r.full.gross+r.full.er401+r.full.erHealth+r.full.erHsa+r.full.erOther+r.full.erTax;
    /* next three-paycheck months from the latest every-two-weeks payday */
    const lastBi=[...regsA].reverse().find(s=>!isSemi(s));let next=[];
    if(lastBi){const cnt={};for(let d=lastBi.payDate;d<addDays(todayISO,800);d=addDays(d,14)){const k=d.slice(0,7);cnt[k]=(cnt[k]||0)+1}
      next=Object.keys(cnt).filter(k=>cnt[k]>=3&&k>=todayISO.slice(0,7)).slice(0,2).map(k=>MON[+k.slice(5)-1]+" "+k.slice(0,4))}
    const thisY=rows.find(r=>r.y===+todayISO.slice(0,4));
    const T=(lbl,val,sub,y,k)=>`<${y?`button type="button" class="tile" data-open="${y}"${k?` data-key="${esc(k)}"`:""}`:'div class="tile"'}><span class="tl">${lbl}</span><b>${val}</b><small>${sub}</small></${y?"button":"div"}>`;
    const erT=rows.reduce((a,r)=>a+r.sofar.er401,0),youT=rows.reduce((a,r)=>a+r.sofar.ret,0);
    $("yoyTiles").innerHTML=[
      big&&T("Biggest deposit",fmt(big.net.cur),`${dl(big)}${isExtra(big)?" · extra check":""}`,+big.payDate.slice(0,4),skey(big)),
      bigR&&T("Biggest regular check",fmt(bigR.net.cur),dl(bigR),+bigR.payDate.slice(0,4),skey(bigR)),
      smR&&T("Smallest regular check",fmt(smR.net.cur),dl(smR)+why(smR),+smR.payDate.slice(0,4),skey(smR)),
      T("Paychecks",(regsA.length+(all.length-regsA.length)).toLocaleString(),`${regsA.length} regular + ${all.length-regsA.length} extra since ${years[0]}`),
      R.length&&T("Raise streak",`${streak} year${streak===1?"":"s"}`,`${R.length} raises · average ${(avgR*100).toFixed(1)}% · largest ${(maxR.pct*100).toFixed(1)}% (${MON[+maxR.d.slice(5,7)-1]} ${maxR.d.slice(0,4)})`),
      youT>0&&T("Employer 401(k) per $1",fmt(erT/youT),`${fmt0(erT)} from your employer so far`),
      T("401(k) limit maxed",maxed.length?maxed.join(", "):"Not yet",maxed.length?"Years you put in the full IRS amount":"No full year at the IRS limit"),
      early&&T("Tax Freedom Day",`${dayLabel(early.y,early.n)}`,`Earliest, in ${early.y}. Latest ${dayLabel(late.y,late.n)} in ${late.y}${cur?` · ${cur.y}: ${dayLabel(cur.y,cur.n)}`:""}`),
      lf&&lf.hrs&&T(`Per hour, ${lf.y}`,fmt(lf.full.gross/lf.hrs),`gross · ${fmt(lf.full.net/lf.hrs)} take-home · ${Math.round(lf.hrs).toLocaleString()} paid hours`,lf.y),
      lf&&T(`Total compensation, ${lf.y}`,fmt0(comp(lf)),`Employer adds ${pc1(comp(lf)-lf.full.gross,lf.full.gross)} on top of gross`,lf.y),
      thisY&&T("Three-paycheck months",next.length?next.join(" · "):"—",`Coming up${thisY.threes?` · ${thisY.threes} in ${thisY.y}`:""}`)
    ].filter(Boolean).join("");
    setSum("yoyRec",big?`Biggest deposit <strong>${fmt0(big.net.cur)}</strong> · ${streak}-year raise streak`:"");
  }
  /* total compensation */
  {const cs=[["gross","Gross pay","--c-gross"],["er401","Employer 401(k)","--c-k-match"],["erHealth","Employer health premiums","--c-health"],["erHsa","Employer HSA","--c-er-hsa"],["erOther","Life, disability and other","--c-er-life"],["erTax","Employer payroll taxes (est.)","--c-fica"]].filter(([k])=>rows.some(r=>r.full[k]>0));
    barChart($("yoyComp"),{years:Y,proj,series:cs.map(([k,,c])=>({c,vals:V(k)})),aria:"Total compensation by year"});
    $("yoyCompLeg").innerHTML=legend(cs.map(([,l,c])=>[c,l]));
    const firstEr=rows.find(r=>r.full.erHealth+r.full.erOther>0);
    const tc=rows.reduce((a,r)=>a+yv(r,"gross","sofar")+yv(r,"er401","sofar")+yv(r,"erHealth","sofar")+yv(r,"erHsa","sofar")+yv(r,"erOther","sofar")+yv(r,"erTax","sofar"),0);
    setSum("yoyComp",`<strong>${fmt0(tc)}</strong> so far`);
    $("yoyCompD").innerHTML=sel?`<b>${sel.y}</b> · `+cs.filter(([k])=>sel.full[k]>0.004).map(([k,l])=>`${l} ${fmt0(yv(sel,k))}`).join(" · ")+` · Total ${fmt0(cs.reduce((a,[k])=>a+yv(sel,k),0))}`+openBtn(sel.y):
      `Gross pay plus what your employer paid on top, including estimated payroll taxes (its Social Security and Medicare match and federal unemployment). ${fmt0(tc)} so far.${firstEr?` Employer insurance costs first appear on stubs in ${firstEr.y}; earlier stubs don't list them.`:""}`;
  }
  /* where it went */
  const cats=CATS.filter(([k])=>rows.some(r=>r.full[k]>0.004));
  barChart($("yoyGross"),{years:Y,proj,series:cats.map(([k,,c])=>({c,vals:V(k)})),aria:"Gross pay by year, split by where it went"});
  $("yoyGrossLeg").innerHTML=legend(cats.map(([,l,c])=>[c,l]));
  const kept=rows.filter(r=>!r.partial&&r.full.gross>0).map(r=>r.full.net/r.full.gross);
  setSum("yoyGross",kept.length?`Take-home ${(Math.min(...kept)*100).toFixed(0)}–${(Math.max(...kept)*100).toFixed(0)}% of gross`:"");
  $("yoyGrossD").innerHTML=sel?`<b>${sel.y}${sel.proj?" (projected)":""}</b> · Gross ${fmt0(yv(sel,"gross"))} · `+cats.filter(([k])=>sel.full[k]>0.004).map(([k,l])=>`${l} ${fmt0(yv(sel,k))} (${pc1(sel.full[k],sel.full.gross)})`).join(" · ")+openBtn(sel.y):`Tap a year for its numbers.${projNote}`;
  /* base pay */
  const regs=sortStubs(state.stubs.filter(s=>!isExtra(s)&&annualBase(s)));
  if(regs.length){const xf=s=>{const d=dObj(s.payDate);return d.getFullYear()+(d-new Date(d.getFullYear(),0,1))/(365.25*864e5)};
    const pts=[],rpts=[];let pb=null;
    for(const s of regs){const b=annualBase(s);if(pb==null||Math.abs(b/pb-1)>0.001){pts.push([xf(s),b]);pb=b}}
    for(const s of regs){const b=annualBase(s)*cpiOf(CPI_BASE)/cpiOf(+s.payDate.slice(0,4));rpts.push([xf(s),b])}
    const x0=years[0],x1=Math.max(years[years.length-1]+1,xf(regs[regs.length-1])+.05);
    lineChart($("yoyRate"),{x0,x1,yFmt:kfmt,thin:true,
      ticks:years.map(y=>({x:y+.5,label:y,y})),cols:years.map(y=>({a:y,b:y+1,y})),
      series:[{c:"--c-net",pts,step:true,endX:xf(regs[regs.length-1]),dots:false},{c:"--c-ret",pts:rpts,w:1.6,dash:true,step:true,endX:xf(regs[regs.length-1])}],
      aria:"Yearly base pay over time, as paid and in "+CPI_BASE+" dollars"});
  }
  $("yoyRateLeg").innerHTML=legend([["--c-net","Base pay as paid"],["--c-ret",`Same pay in ${CPI_BASE} dollars`,"dash"]]);
  const R=ev.raises;
  const ahead=R.filter(r=>r.real!=null&&r.real>=0).length,known=R.filter(r=>r.real!=null).length;
  setSum("yoyRate",R.length?`${R.length} raises`+(known?` · ${ahead} of ${known} beat inflation`:""):"");
  $("yoyEvents").innerHTML=ev.events.map(e=>`<li><b>${nice(e.d)}, ${e.d.slice(0,4)}</b> ${esc(e.t)}</li>`).join("");
  $("yoyEvents").hidden=!ev.events.length;
  /* tax rates */
  const pct=k=>rows.map((r,i)=>[i+.5,r.full.gross>0?r.full[k]/r.full.gross*100:0,r.proj]);
  const tot=rows.map((r,i)=>[i+.5,r.full.gross>0?(r.full.fed+r.full.fica+r.full.state)/r.full.gross*100:0,r.proj]);
  lineChart($("yoyTax"),{x0:0,x1:rows.length,yMin:0,yFmt:v=>Math.round(v)+"%",ticks:rows.map((r,i)=>({x:i+.5,label:r.y,y:r.y})),cols:rows.map((r,i)=>({a:i,b:i+1,y:r.y})),
    series:[{c:"--ink",pts:tot,dots:true,w:2.4},{c:"--c-fed",pts:pct("fed"),dots:true},{c:"--c-fica",pts:pct("fica"),dots:true},{c:"--c-state",pts:pct("state"),dots:true}],aria:"Tax rates by year as a percent of gross"});
  $("yoyTaxLeg").innerHTML=legend([["--ink","All taxes"],["--c-fed","Federal income tax"],["--c-fica","Social Security + Medicare"],["--c-state","State + local"]]);
  const tr=r=>(r.full.fed+r.full.fica+r.full.state)/r.full.gross;
  setSum("yoyTax",`All taxes ${(Math.min(...rows.map(tr))*100).toFixed(0)}–${(Math.max(...rows.map(tr))*100).toFixed(0)}% of gross`);
  $("yoyTaxD").innerHTML=sel?`<b>${sel.y}</b> · All taxes ${pc1(sel.full.fed+sel.full.fica+sel.full.state,sel.full.gross)} · Federal ${pc1(sel.full.fed,sel.full.gross)} · Social Security + Medicare ${pc1(sel.full.fica,sel.full.gross)} (SS rate ${(sel.ssRate*100).toFixed(1)}%) · State + local ${pc1(sel.full.state,sel.full.gross)}`+openBtn(sel.y):"Each tax as a share of gross pay. Open dots are projected.";
  /* tax freedom day */
  {const tf=rows.filter(r=>!r.partial);const ix=new Map(rows.map((r,i)=>[r.y,i]));
    lineChart($("yoyTfd"),{x0:0,x1:rows.length,yFmt:n=>dayLabel(2021,n),ticks:rows.map((r,i)=>({x:i+.5,label:r.y,y:r.y})),cols:rows.map((r,i)=>({a:i,b:i+1,y:r.y})),
      series:[{c:"--c-fed",pts:tf.map(r=>[ix.get(r.y)+.5,tfdDay(r),r.proj]),dots:true}],aria:"Tax Freedom Day by year"});
    const t=sel&&!sel.partial?tfdDay(sel):null;
    $("yoyTfdD").innerHTML=sel&&t!=null?`<b>${sel.y}</b> · ${dayLabel(sel.y,t)}: the first ${Math.ceil(t)} days of pay covered that year's federal, Social Security, Medicare, state and local taxes`+openBtn(sel.y):"The day each year when your pay had covered that year's taxes. Lower is better. Days is how many days of the year's pay went to taxes.";
    const d=tf.filter(r=>!r.proj).map(r=>({y:r.y,n:tfdDay(r)}));if(d.length){const e=d.reduce((a,b)=>b.n<a.n?b:a),l=d.reduce((a,b)=>b.n>a.n?b:a);setSum("yoyTfd",`${dayLabel(e.y,e.n)} (${e.y}) to ${dayLabel(l.y,l.n)} (${l.y})`)}
  }
  /* per hour */
  {const ph=rows.filter(r=>r.hrs>0);const ix=new Map(rows.map((r,i)=>[r.y,i]));
    const pt=k=>ph.map(r=>[ix.get(r.y)+.5,yv(r,k)/r.hrs,r.proj]);
    lineChart($("yoyHour"),{x0:0,x1:rows.length,yMin:0,yFmt:v=>HIDE?"$**":"$"+Math.round(v),ticks:rows.map((r,i)=>({x:i+.5,label:r.y,y:r.y})),cols:rows.map((r,i)=>({a:i,b:i+1,y:r.y})),
      series:[{c:"--ink",pts:pt("gross"),dots:true},{c:"--c-ret",pts:ph.filter(r=>r.base).map(r=>[ix.get(r.y)+.5,r.base*rf(r.y)/2080,r.proj]),dots:true},{c:"--c-net",pts:pt("net"),dots:true}],aria:"Gross, base and take-home pay per hour by year"});
    $("yoyHourLeg").innerHTML=legend([["--ink","Gross per hour"],["--c-ret","Base pay per hour"],["--c-net","Take-home per hour"]]);
    $("yoyHourD").innerHTML=sel&&sel.hrs?`<b>${sel.y}</b> · Gross ${fmt(yv(sel,"gross")/sel.hrs)} · Take-home ${fmt(yv(sel,"net")/sel.hrs)} · Base pay ${fmt(sel.base*rf(sel.y)/2080)} · ${Math.round(sel.hrs).toLocaleString()} paid hours`+openBtn(sel.y):"Gross is all pay, including bonuses and overtime, divided by paid hours (80 per two-week check). Base is your pay rate alone: yearly base pay ÷ 2,080 hours.";
    const l=[...ph].reverse().find(r=>!r.proj);if(l)setSum("yoyHour",`<strong>${fmt(yv(l,"net")/l.hrs)}</strong> take-home per hour in ${l.y}`);
  }
  /* 401k */
  barChart($("yoy401"),{years:Y,proj,series:[{c:"--c-k-you",vals:V("ret")},{c:"--c-k-match",vals:V("er401")}],marker:rows.map(r=>r.k401Lim*rf(r.y)),aria:"401(k) contributions by year"});
  $("yoy401Leg").innerHTML=legend([["--c-k-you","You"],["--c-k-match","Employer"],["--amber","IRS limit on your part","tick"]]);
  setSum("yoy401",`<strong>${fmt0(you+er)}</strong> in so far`);
  $("yoy401D").innerHTML=sel?`<b>${sel.y}</b> · You ${fmt0(yv(sel,"ret"))} (${pc1(sel.full.ret,sel.full.gross)} of pay) · Employer ${fmt0(yv(sel,"er401"))} · Total ${fmt0(yv(sel,"ret")+yv(sel,"er401"))} · Your limit ${fmt0(sel.k401Lim*rf(sel.y))}, ${Math.round(sel.full.ret/sel.k401Lim*100)}% used`+openBtn(sel.y):`Running total: ${fmt0(you)} from you and ${fmt0(er)} from your employer.`;
  /* health */
  const hs=[["health","Health insurance","--c-health"],["hsa","HSA (from your pay)","--c-er-hsa"],["fsa","Health FSA","--c-fsa"]].filter(([k])=>rows.some(r=>r.full[k]>0));
  barChart($("yoyHealth"),{years:Y,proj,series:hs.map(([k,,c])=>({c,vals:V(k)})),aria:"Health costs from your pay by year"});
  $("yoyHealthLeg").innerHTML=legend(hs.map(([,l,c])=>[c,l]));
  const H0=rows.find(r=>!r.partial&&r.full.health>0),H1=[...rows].reverse().find(r=>!r.partial&&!r.proj&&r.full.health>0);
  setSum("yoyHealth",H0&&H1&&H0!==H1?`Insurance ${fmt0(yv(H0,"health"))} in ${H0.y} → ${fmt0(yv(H1,"health"))} in ${H1.y}`:"");
  $("yoyHealthD").innerHTML=sel?`<b>${sel.y}</b> · `+hs.filter(([k])=>sel.full[k]>0.004).map(([k,l])=>`${l} ${fmt0(yv(sel,k))}`).join(" · ")+(sel.full.erHsa?` · Employer HSA deposit ${fmt0(yv(sel,"erHsa"))}`:"")+openBtn(sel.y):"What came out of your pay for health coverage and health accounts.";
  {const hl=r=>{const it=r.m.ys.flatMap(s=>s.items).filter(i=>isHSA(i)||isHSAer(i));if(!it.length)return 0;const L=limFor(r.y),fam=it.some(i=>/FAM/i.test(i.label));
      return(fam?L.hsaFam:L.hsaSelf)+(ageFor(r.y)>=55?L.hsaCatch:0)};
    const has=rows.some(r=>r.full.hsa>0||r.full.erHsa>0);$("hsaWrap").hidden=!has;
    if(has){const hr=rows.filter(r=>hl(r)||r.full.hsa>0||r.full.erHsa>0),HY=hr.map(r=>r.y),HV=k=>hr.map(r=>yv(r,k));
      barChart($("yoyHsa"),{years:HY,proj,series:[{c:"--c-er-hsa",vals:HV("hsa")},{c:"--c-k-match",vals:HV("erHsa")}],marker:hr.map(r=>hl(r)*rf(r.y)),aria:"HSA contributions by year with the IRS limit"});
      $("yoyHsaLeg").innerHTML=legend([["--c-er-hsa","You"],["--c-k-match","Employer"],["--amber","IRS limit","tick"]]);
      const hs=sel&&hr.find(r=>r.y===sel.y);
      $("yoyHsaD").innerHTML=hs?`<b>${hs.y}</b> · You ${fmt0(yv(hs,"hsa"))} · Employer ${fmt0(yv(hs,"erHsa"))} · Total ${fmt0(yv(hs,"hsa")+yv(hs,"erHsa"))} · Limit ${fmt0(hl(hs)*rf(hs.y))}`+(hl(hs)?(hs.full.hsa+hs.full.erHsa>hl(hs)+0.5?` · <span class="warn">${fmt0((hs.full.hsa+hs.full.erHsa-hl(hs))*rf(hs.y))} over</span>`:` · ${fmt0((hl(hs)-hs.full.hsa-hs.full.erHsa)*rf(hs.y))} unused`):""):"Your HSA deposits plus your employer's, against each year's IRS limit (family or self-only from your stubs, plus the catch-up from age 55).";}}
  {const sv=(r,w)=>{const P=w==="sofar"?r.sofar:r.full;return{k:P.ret||0,h:P.hsa||0,ek:P.er401||0,eh:P.erHsa||0,g:P.gross||0}};
    const you=(r,w)=>{const x=sv(r,w);return x.k+x.h},emp=(r,w)=>{const x=sv(r,w);return x.ek+x.eh};
    barChart($("yoySave"),{years:Y,proj,series:[{c:"--c-ret",vals:rows.map(r=>sv(r).k*rf(r.y))},{c:"--c-er-hsa",vals:rows.map(r=>sv(r).h*rf(r.y))},{c:"--c-k-match",vals:rows.map(r=>sv(r).ek*rf(r.y))},{c:"--c-er-perk",vals:rows.map(r=>sv(r).eh*rf(r.y))}],aria:"Money saved each year, you and your employer"});
    $("yoySaveLeg").innerHTML=legend([["--c-ret","Your 401(k)"],["--c-er-hsa","Your HSA"],["--c-k-match","Employer 401(k)"],["--c-er-perk","Employer HSA"]]);
    const done=rows.filter(r=>!r.proj),G=done.reduce((a,r)=>a+sv(r).g,0),YU=done.reduce((a,r)=>a+you(r),0),EM=done.reduce((a,r)=>a+emp(r),0);
    const span=done.length>1?`${done[0].y}–${done[done.length-1].y}`:done.length?`${done[0].y}`:"";
    $("yoySaveStats").innerHTML=done.length?`<div class="stat"><small>You saved, ${span}</small><b>${(YU/G*100).toFixed(1)}%</b><small>${fmt0(YU)} of ${fmt0(G)} gross</small></div>
      <div class="stat"><small>With employer money</small><b>${((YU+EM)/G*100).toFixed(1)}%</b><small>${fmt0(YU+EM)} saved in all</small></div>`:"";
    const ss=sel&&rows.find(r=>r.y===sel.y);
    $("yoySaveD").innerHTML=ss?`<b>${ss.y}</b> · You ${fmt0(you(ss)*rf(ss.y))} (${(you(ss)/sv(ss).g*100).toFixed(1)}%) · Employer ${fmt0(emp(ss)*rf(ss.y))} · Total ${((you(ss)+emp(ss))/sv(ss).g*100).toFixed(1)}% of gross`:"Your 401(k) and HSA deposits plus your employer's, each year. Tap a year for its rates.";
    yearTable("tbSave",rows,[["Your 401(k)",r=>sv(r).k*rf(r.y),"$","sum"],["Your HSA",r=>sv(r).h*rf(r.y),"$","sum"],["You saved",r=>you(r)/sv(r).g,"%",rs=>{const d=rs.filter(r=>!r.proj);return d.reduce((a,r)=>a+you(r),0)/d.reduce((a,r)=>a+sv(r).g,0)}],
      ["Employer 401(k)",r=>sv(r).ek*rf(r.y),"$","sum"],["Employer HSA",r=>sv(r).eh*rf(r.y),"$","sum"],["Total saved",r=>(you(r)+emp(r))*rf(r.y),"$","sum"],["With employer",r=>(you(r)+emp(r))/sv(r).g,"%",rs=>{const d=rs.filter(r=>!r.proj);return d.reduce((a,r)=>a+you(r)+emp(r),0)/d.reduce((a,r)=>a+sv(r).g,0)}]]);
    $("yoySaveNote").textContent=`Rates are a share of gross pay. Your 401(k) includes pre-tax and Roth; HSA is what came out of your checks. Employer money is the 401(k) match, safe harbor and pension plus its HSA deposits${rows.some(r=>r.est)?"; 2011 to early 2014 employer 401(k) is estimated (*)":""}. The All row and the rates above cover full years only${rows.some(r=>r.proj)?`; ${rows.find(r=>r.proj).y} is projected to Dec 31`:""}.`;
    setSum("yoySave",done.length?`<strong>${(YU/G*100).toFixed(1)}%</strong> you · <strong>${((YU+EM)/G*100).toFixed(1)}%</strong> with employer`:"")}
  {const B=state.settings.bal||{},by=Object.keys(B).map(Number).sort((a,b)=>a-b),cur=+todayISO.slice(0,4);
    if(!by.length){$("yoyBalStats").innerHTML="";$("yoyBal").innerHTML="";$("yoyBalLeg").innerHTML="";$("tbBal").innerHTML="";$("yoyBalD").textContent="Add your 401(k) and HSA balances from your account statements (below) to see what your money has earned.";$("yoyBalNote").textContent="";setSum("yoyBal","Add balances");}
    else{const R=new Map(rows.map(r=>[r.y,r]));
      const inK=y=>{const r=R.get(y);if(!r)return null;const P=y>=cur&&r.sofar?r.sofar:r.full;return(P.ret||0)+(P.er401||0)+(P.loan||0)};
      const inH=y=>{const r=R.get(y);if(!r)return null;const P=y>=cur&&r.sofar?r.sofar:r.full;return(P.hsa||0)+(P.erHsa||0)};
      const T=by.map(y=>{const b=B[y],pb=B[y-1],k=+b.k||0,h=+b.h||0,sp=+b.sp||0,ck=inK(y),ch=inH(y);
        const gk=pb&&ck!=null?k-(+pb.k||0)-ck:null,gh=pb&&ch!=null?h-(+pb.h||0)-ch+sp:null;
        const rk=gk!=null?gk/((+pb.k||0)+ck/2):null,rh=gh!=null&&(+pb.h||0)+ch/2>0?gh/((+pb.h||0)+ch/2):null;
        const hi=b.hi!=null?+b.hi:null,hc=b.hc!=null?+b.hc:null,mv=+b.mv||0,phi=pb&&pb.hi!=null?+pb.hi:null;
        const gi=hi!=null&&phi!=null?r2(hi-phi-mv):null,ri=gi!=null&&phi+mv/2>0?gi/(phi+mv/2):null,gc=gi!=null&&gh!=null?r2(gh-gi):null;
        return{y,k,h,ck,ch,gk,gh,rk,rh,hi,hc,mv,gi,ri,gc,tot:k+h}});
      const split=T.some(t=>t.hi!=null);
      const last=T[T.length-1],gT=T.reduce((a,t)=>a+(t.gk||0)+(t.gh||0),0),cT=T.reduce((a,t)=>a+(t.gk!=null?t.ck:0)+(t.gh!=null?t.ch:0),0),gy=T.filter(t=>t.gk!=null);
      $("yoyBalStats").innerHTML=`<div class="stat"><small>Balance${last.y>=cur?" now":", end of "+last.y}</small><b>${fmt0(last.tot)}</b><small>401(k) ${fmt0(last.k)} · HSA ${fmt0(last.h)}${last.hi!=null?` (${fmt0(last.hi)} invested, ${last.h?Math.round(last.hi/last.h*100):0}%)`:""}</small></div>`+
        (gy.length?`<div class="stat"><small>Investment growth${gy.length>1?`, ${gy[0].y}–${gy[gy.length-1].y}`:` in ${gy[0].y}`}</small><b>${gT>=0?"+":"−"}${fmt0(Math.abs(gT))}</b><small>on top of ${fmt0(cT)} put in</small></div>`:"");
      barChart($("yoyBal"),{years:by,proj:new Set(by.filter(y=>y>=cur)),series:split?[{c:"--c-ret",vals:T.map(t=>t.k)},{c:"--c-er-hsa",vals:T.map(t=>t.hi!=null?t.hc:t.h)},{c:"--c-er-perk",vals:T.map(t=>t.hi!=null?t.hi:0)}]:[{c:"--c-ret",vals:T.map(t=>t.k)},{c:"--c-er-hsa",vals:T.map(t=>t.h)}],aria:"401(k) and HSA balances by year"});
      $("yoyBalLeg").innerHTML=legend(split?[["--c-ret","401(k)"],["--c-er-hsa","HSA cash"],["--c-er-perk","HSA invested"]]:[["--c-ret","401(k)"],["--c-er-hsa","HSA"]]);
      const ts=sel&&T.find(t=>t.y===sel.y);
      $("yoyBalD").innerHTML=ts?`<b>${ts.y}</b> · 401(k) ${fmt0(ts.k)}${ts.gk!=null?` (growth ${ts.gk>=0?"+":"−"}${fmt0(Math.abs(ts.gk))}, ${(ts.rk*100).toFixed(1)}%)`:""} · HSA ${fmt0(ts.h)}${ts.gh!=null?` (growth ${ts.gh>=0?"+":"−"}${fmt0(Math.abs(ts.gh))})`:""}${ts.gi!=null?` · HSA funds ${ts.gi>=0?"+":"−"}${fmt0(Math.abs(ts.gi))} (${(ts.ri*100).toFixed(1)}%)`:""}`:"Year-end balances from your statements. Tap a year for its growth.";
      const pct=v=>v==null?"—":(v>=0?"+":"−")+Math.abs(v*100).toFixed(1)+"%",sg=v=>v==null?"—":(v>=0?"+":"−")+fmt0(Math.abs(v));
      $("tbBal").innerHTML=`<thead><tr><th>Year</th><th class="n">401(k) balance</th><th class="n">Put in</th><th class="n">Growth</th><th class="n">Return</th><th class="n">HSA balance</th><th class="n">Put in</th><th class="n">Growth</th>${split?'<th class="n">HSA cash</th><th class="n">HSA invested</th><th class="n">% invested</th><th class="n">Moved in</th><th class="n">Fund growth</th><th class="n">Fund return</th>':""}<th class="n">Total</th></tr></thead><tbody>`+
        [...T].reverse().map(t=>`<tr><td>${t.y}${t.y>=cur?'<span class="pj">so far</span>':""}</td><td class="n">${fmt0(t.k)}</td><td class="n">${t.ck!=null?fmt0(t.ck):"—"}</td><td class="n ${t.gk==null?"":t.gk>=0?"up":"down"}">${sg(t.gk)}</td><td class="n">${pct(t.rk)}</td><td class="n">${fmt0(t.h)}</td><td class="n">${t.ch!=null?fmt0(t.ch):"—"}</td><td class="n ${t.gh==null?"":t.gh>=0?"up":"down"}">${sg(t.gh)}</td>${split?`<td class="n">${t.hc!=null?fmt0(t.hc):"—"}</td><td class="n">${t.hi!=null?fmt0(t.hi):"—"}</td><td class="n">${t.hi!=null&&t.h?Math.round(t.hi/t.h*100)+"%":"—"}</td><td class="n">${t.hi!=null?fmt0(t.mv):"—"}</td><td class="n ${t.gi==null?"":t.gi>=0?"up":"down"}">${sg(t.gi)}</td><td class="n">${pct(t.ri)}</td>`:""}<td class="n">${fmt0(t.tot)}</td></tr>`).join("")+"</tbody>";
      $("yoyBalNote").textContent=`Growth = this year's balance − last year's − what went in (you + employer, plus 401(k) loan repayments). Return is growth divided by last year's balance plus half the year's deposits, a standard approximation. A year needs the year before it to show growth. Not counted: 401(k) loans taken out (they lower the balance without being a loss) and fees beyond what the statement shows. HSA growth adds back the spending you enter.${split?" HSA fund growth = invested balance − last year's invested balance − what you moved in; the rest of HSA growth is cash interest. A split year needs the year before it split too.":""}${by.some(y=>y>=cur)?` ${cur} uses deposits so far, so enter your balance as of today.`:""}`;
      setSum("yoyBal",`<strong>${fmt0(last.tot)}</strong> ${last.y>=cur?"now":"at end of "+last.y}`)}}

  /* extras */
  const bOther=r=>Math.max(0,yv(r,"bonus")-yv(r,"bonusNet")-yv(r,"bonusTax")-yv(r,"bonus401"));const hasBO=rows.some(r=>bOther(r)>1);
  barChart($("yoyExtra"),{years:Y,proj,series:[{c:"--c-k-p45",vals:V("bonusNet")},{c:"--c-ret",vals:V("bonus401")},{c:"--c-fed",vals:V("bonusTax")}].concat(hasBO?[{c:"--c-other",vals:rows.map(bOther)}]:[]).concat([{c:"--c-fica",vals:V("ot")}]),aria:"Bonuses split into net, 401(k) and taxes, plus overtime, by year"});
  $("yoyExtraLeg").innerHTML=legend([["--c-k-p45","Bonus you kept (net)"],["--c-ret","Bonus to 401(k)"],["--c-fed","Bonus taxes"]].concat(hasBO?[["--c-other","Other deductions"]]:[]).concat([["--c-fica","Overtime"]]));
  {const br=[...rows].reverse();const bg=r=>yv(r,"bonus"),Tb=k=>rows.reduce((a,r)=>a+yv(r,k),0),gT=Tb("bonus"),nT=Tb("bonusNet");
    const dts=r=>r.full.bonusDates.map(d=>nice(d)).join(", ");
    $("yoyBonusTbl").innerHTML=`<thead><tr><th>Year</th><th class="n">Bonus gross</th><th class="n">Bonus net</th><th class="n">Overtime</th><th class="n">Kept</th><th class="n">401(k)</th><th class="n">Taxes</th><th class="n">Bonus + OT</th><th class="n">% of gross</th><th>Paid</th></tr></thead><tbody>`+
      br.map(r=>{const its=r.full.bonusItems||[],multi=its.length>1,open=multi&&state.bonusOpen&&state.bonusOpen.has(r.y),f=rf(r.y);
        const subs=multi?its.map(x=>`<tr class="bsub"${open?"":" hidden"} data-p="${r.y}"><td>${nice(x.d)}</td><td class="n">${fmt0(x.gross*f)}</td><td class="n">${fmt0(x.net*f)}${x.est?"†":""}</td><td class="n"></td><td class="n">${x.gross>0.5&&x.net>0.5?pc1(x.net,x.gross):"—"}</td><td class="n">${fmt0(x.k*f)}</td><td class="n">${fmt0(x.tax*f)}</td><td class="n"></td><td class="n"></td><td class="nt">${esc(x.what)}</td></tr>`).join(""):"";
        return`<tr class="${multi?"click multi":""}${state.yoySel===r.y?" sel":""}${open?" open":""}" data-y="${r.y}"${multi?` data-multi="1" aria-expanded="${!!open}"`:""}><td>${multi?`<span class="xchev">${CHEV}</span>`:""}${r.y}${r.proj?"*":""}</td><td class="n">${fmt0(bg(r))}</td><td class="n">${fmt0(yv(r,"bonusNet"))}${r.full.bonusEst?"†":""}</td><td class="n">${fmt0(yv(r,"ot"))}</td><td class="n">${r.full.bonus>0.5&&r.full.bonusNet>0.5?pc1(r.full.bonusNet,r.full.bonus):"—"}</td><td class="n">${fmt0(yv(r,"bonus401"))}</td><td class="n">${fmt0(yv(r,"bonusTax"))}</td><td class="n">${fmt0(bg(r)+yv(r,"ot"))}</td><td class="n">${pc1(r.full.bonus+r.full.ot,r.full.gross)}</td><td class="nt">${dts(r)}</td></tr>`+subs}).join("")+
      `<tr class="total"><td>All</td><td class="n">${fmt0(gT)}</td><td class="n">${fmt0(nT)}</td><td class="n">${fmt0(Tb("ot"))}</td><td class="n">${pc1(nT,gT)}</td><td class="n">${fmt0(Tb("bonus401"))}</td><td class="n">${fmt0(Tb("bonusTax"))}</td><td class="n">${fmt0(gT+Tb("ot"))}</td><td class="n">${pc1(gT+Tb("ot"),rows.reduce((a,r)=>a+yv(r,"gross"),0))}</td><td></td></tr></tbody>`;
    $("yoyBonusNote").textContent=`Bonus net is what was deposited from the bonus. Bonuses paid on their own check use that check's actual deposit; when a check mixed a bonus with other pay, its taxes, 401(k) and deposit are split in proportion to the bonus share.${rows.some(r=>r.full.bonusEst)?" † Includes a bonus paid on a regular check, split that way.":""} Only pay labeled BONUS or VCP BONUS counts here. Non-pension earnings, lump sums, gift cards and tax gross-ups are left out; they still count in gross pay. Overtime is shown gross; it's paid on regular checks with everything else. Paid lists bonus dates of $500 or more. Years with a ▸ have more than one payment: tap the year to see each one.`;
  }
  const bT=S("bonus"),oT=S("ot");setSum("yoyExtra",`<strong>${fmt0(bT+oT)}</strong> total`);
  $("yoyExtraD").innerHTML=sel?`<b>${sel.y}</b> · Bonuses ${fmt0(yv(sel,"bonus"))} gross: ${fmt0(yv(sel,"bonusNet"))} net (${sel.full.bonus>0.5&&sel.full.bonusNet>0.5?pc1(sel.full.bonusNet,sel.full.bonus):"—"} kept), ${fmt0(yv(sel,"bonus401"))} to 401(k), ${fmt0(yv(sel,"bonusTax"))} taxes · Overtime ${fmt0(yv(sel,"ot"))} · ${pc1(sel.full.bonus+sel.full.ot,sel.full.gross)} of gross`+openBtn(sel.y):`${fmt0(bT)} in bonuses, ${fmt0(oT)} in overtime. Projected years assume the latest check repeats, so they include no future bonuses.`;
  /* time off */
  {const pr=rows.filter(r=>Object.keys(r.pto).length);$("yoyPtoPanel").hidden=!pr.length;
   if(pr.length){const y0=pr[0].y,ry=rows.filter(r=>r.y>=y0),types=PTO_T.filter(t=>pr.some(r=>r.pto[t[0]]));
    const dys=(r,t)=>r.pto[t]?r.pto[t].h/8:0,tot=r=>Object.values(r.pto).reduce((a,o)=>a+o.h,0)/8,dol=r=>Object.values(r.pto).reduce((a,o)=>a+o.d,0);
    const fd=v=>{const x=Math.round(v*10)/10;return(x%1?x.toFixed(1):String(x))};
    const done=ry.filter(r=>!r.proj),most=done.reduce((a,r)=>!a||tot(r)>tot(a)?r:a,null),cur=ry.find(r=>r.proj);
    const vacs=done.map(r=>dys(r,"vac")).sort((a,b)=>a-b),med=vacs.length?vacs[Math.floor(vacs.length/2)]:0;
    $("yoyPtoTiles").innerHTML=[`<div class="tile"><span class="tl">Days off since ${y0}</span><b>${fd(ry.reduce((a,r)=>a+tot(r),0))}</b><small>${fmt0(ry.reduce((a,r)=>a+dol(r),0))} of paid time off</small></div>`,
      most?`<button type="button" class="tile" data-open="${most.y}"><span class="tl">Most in a year</span><b>${fd(tot(most))} days</b><small>${most.y}</small></button>`:"",
      `<div class="tile"><span class="tl">Typical year</span><b>${fd(med)} days</b><small>vacation, middle year since ${y0}</small></div>`,
      cur?`<button type="button" class="tile" data-open="${cur.y}"><span class="tl">${cur.y} so far</span><b>${fd(tot(cur))} days</b><small>through ${nice(cur.latest)}</small></button>`:""].join("");
    barChart($("yoyPto"),{years:ry.map(r=>r.y),proj:new Set(),series:types.map(t=>({c:t[3],vals:ry.map(r=>dys(r,t[0]))})),yFmt:v=>Math.round(v)+"d",aria:"Days of paid time off by year"});
    $("yoyPtoLeg").innerHTML=legend(types.map(t=>[t[3],t[1]]));
    const sr=ry.find(r=>r.y===state.yoySel);
    $("yoyPtoD").innerHTML=sr?`<b>${sr.y}${sr.proj?" (so far)":""}</b> · `+types.filter(t=>sr.pto[t[0]]).map(t=>`${t[1]} ${sr.pto[t[0]].h<7.95?Math.round(sr.pto[t[0]].h)+" hr":fd(dys(sr,t[0]))+" days"}`).join(" · ")+` · ${fmt0(dol(sr))} paid`+openBtn(sr.y):`Days are hours ÷ 8. ${cur?`${cur.y} counts checks so far, with no projection.`:""}`;
    const mon=Array(12).fill(0),yrsIn=new Set();for(const s of state.stubs){const y=+s.payDate.slice(0,4);if(y<y0)continue;const v=stubPto(s).vac;if(v){mon[+s.payDate.slice(5,7)-1]+=v.h/8;yrsIn.add(y)}}
    const mx=Math.max(...mon,1);
    $("yoyPtoMonths").innerHTML=mon.map((v,i)=>`<div class="mh" style="background:color-mix(in srgb,var(--c-net) ${Math.round(v/mx*55)}%,var(--soft))" title="${MON[i]}: ${fd(v)} vacation days in all"><b>${Math.round(v)}</b>${MON[i]}</div>`).join("");
    const fdh=h=>!h?"—":h<7.95?`${Math.round(h)} hr`:fd(h/8);
    yearTable("tbPto",ry.map(r=>Object.assign({},r,{tag:r.proj?"so far":""})),types.map(t=>[t[1]==="Bereavement"?"Bereav.":t[1],r=>fdh(r.pto[t[0]]?r.pto[t[0]].h:0),"txt",rs=>fdh(rs.reduce((a,r)=>a+(r.pto[t[0]]?r.pto[t[0]].h:0),0))])
      .concat([["Total days",r=>fd(tot(r)),"txt",rs=>fd(rs.reduce((a,r)=>a+tot(r),0))],["Hours",r=>Object.values(r.pto).reduce((a,o)=>a+o.h,0),"n","sum"],["Paid",r=>dol(r)*rf(r.y),"$","sum"]]));
    $("yoyPtoNote").textContent=`Days are worked out as time-off pay ÷ your hourly base rate ÷ 8, and land on whole hours. Time off is counted on the check that paid it, which can be a pay period after the days themselves. The month grid adds up vacation days by the month of the paying check, across all years.${y0>rows[0].y?` Stubs before ${y0} don't list time off separately, so those years aren't shown.`:""}`;
    setSum("yoyPto",`<strong>${fd(ry.reduce((a,r)=>a+tot(r),0))} days</strong> off since ${y0}`);
   }}
  /* 401(k) loans and child support */
  {const has=rows.some(r=>r.full.loan>0.5||r.full.child>0.5);$("yoyOblPanel").hidden=!has;
   if(has){
    const all=sortStubs([...state.stubs]),grp=new Map();
    const segs=[],cur={};
    for(const s of all)for(const i of s.items){const base=isLoan(i)?"L:"+i.label:isChild(i)?"C":null;if(!base||!(i.cur>0))continue;
      let g=cur[base];if(g&&(dObj(s.payDate)-dObj(g.last))/864e5>45&&base!=="C")g=null;
      if(!g){g={k:base,label:i.label,first:s.payDate,last:s.payDate,total:0,lastAmt:0,fee:0};cur[base]=g;segs.push(g)}
      g.last=s.payDate;g.total+=i.cur;if(base==="C"&&/F$|FEE/i.test(i.label))g.fee+=i.cur;else g.lastAmt=i.cur}
    segs.forEach(g=>grp.set(g.k+"|"+g.first,g));if(cur.C)grp.set("C",cur.C);
    const dl=d=>`${MON[+d.slice(5,7)-1]} ${d.slice(0,4)}`,lastPay=[...all].reverse().find(s=>!isExtra(s));
    const active=g=>lastPay&&g.last>=lastPay.payDate;
    const loans=segs.filter(g=>g.k[0]==="L").sort((a,b)=>a.first<b.first?-1:1),cs=cur.C;
    $("yoyOblTiles").innerHTML=loans.map((g,n)=>`<div class="tile"><span class="tl">401(k) loan ${loans.length>1?n+1:""}</span><b>${fmt0(g.total)}</b><small>repaid ${dl(g.first)} – ${active(g)?"now":dl(g.last)} · ${fmt(g.lastAmt)} per check${active(g)?"":" · paid off"}</small></div>`).join("")+
      (cs?`<div class="tile"><span class="tl">Child support</span><b>${fmt0(cs.total)}</b><small>${dl(cs.first)} – ${active(cs)?"now":dl(cs.last)} · last ${fmt(cs.lastAmt)} per check${cs.fee?` + fees (${fmt0(cs.fee)} total)`:""}${active(cs)?"":" · ended"}</small></div>`:"")+
      `<div class="tile"><span class="tl">Together</span><b>${fmt0(loans.reduce((a,g)=>a+g.total,0)+(cs?cs.total:0))}</b><small>out of your checks since ${years[0]}</small></div>`;
    barChart($("yoyObl"),{years:Y,proj,series:[{c:"--c-loan",vals:V("loan")},{c:"--c-child",vals:V("child")}],aria:"401(k) loan repayments and child support by year"});
    $("yoyOblLeg").innerHTML=legend([["--c-loan","401(k) loan repayment"],["--c-child","Child support"]]);
    $("yoyOblD").innerHTML=sel?`<b>${sel.y}</b> · 401(k) loan ${fmt0(yv(sel,"loan"))} · Child support ${fmt0(yv(sel,"child"))} · ${pc1(sel.full.loan+sel.full.child,sel.full.gross)} of gross`+openBtn(sel.y):"Tap a year for its numbers.";
    const Sx=k=>rs=>rs.reduce((a,r)=>a+yv(r,k),0);
    yearTable("tbObl",rows.filter(r=>r.full.loan+r.full.child>0.5),[["401(k) loan",r=>yv(r,"loan"),"$","sum"],["Child support",r=>yv(r,"child"),"$","sum"],["Total",r=>yv(r,"loan")+yv(r,"child"),"$","sum"],["% of gross",r=>(r.full.loan+r.full.child)/r.full.gross,"%",()=>(Sx("loan")(rows)+Sx("child")(rows))/Sx("gross")(rows)]]);
    setSum("yoyObl",`<strong>${fmt0(S("loan")+S("child"))}</strong> since ${years[0]}`);
   }}
  /* by-year tables under each chart */
  {const g=r=>yv(r,"gross"),sum=k=>rs=>rs.reduce((a,r)=>a+yv(r,k),0),ofG=k=>rs=>sum(k)(rs)/sum("gross")(rs);
    yearTable("tbGross",rows,[["Gross",g,"$","sum"]].concat(cats.map(([k,l])=>[l,r=>yv(r,k),"$","sum"])).concat([["Kept",r=>r.full.net/r.full.gross,"%",ofG("net")]]));
    const cmp=r=>yv(r,"gross")+yv(r,"er401")+yv(r,"erHealth")+yv(r,"erHsa")+yv(r,"erOther")+yv(r,"erTax");
    yearTable("tbComp",rows,[["Gross",g,"$","sum"],["Employer 401(k)",r=>yv(r,"er401"),"$","sum"],["Employer health",r=>yv(r,"erHealth"),"$","sum"],["Employer HSA",r=>yv(r,"erHsa"),"$","sum"],["Life, disability, other",r=>yv(r,"erOther"),"$","sum"],["Payroll taxes (est.)",r=>yv(r,"erTax"),"$","sum"],["Total comp",cmp,"$","sum"],["Employer adds",r=>(cmp(r)-g(r))/g(r),"%",rs=>{const G=sum("gross")(rs);return(rs.reduce((a,r)=>a+cmp(r),0)-G)/G}]]);
    const byY=new Map();for(const r of ev.raises){const y=+r.d.slice(0,4);(byY.get(y)||byY.set(y,[]).get(y)).push(r)}
    const chg=r=>{const p=rows.find(x=>x.y===r.y-1);if(p&&p.base)return r.base/p.base-1;const f=r.m.ys.find(x=>!isExtra(x)&&annualBase(x)),b0=f&&annualBase(f);return b0&&Math.abs(r.base/b0-1)>0.0005?r.base/b0-1:null},infl=r=>hasCpi(r.y)?cpiOf(r.y)/cpiOf(r.y-1)-1:null;
    yearTable("tbRate",rows,[["Base pay",r=>r.base*rf(r.y),"$"],["Raise",chg,"pm"],["Prices",r=>chg(r)==null?null:infl(r),"pm"],["Real",r=>{const c=chg(r),i=infl(r);return c==null||i==null?null:(1+c)/(1+i)-1},"pmc"],[`In ${CPI_BASE} dollars`,r=>r.base*cpiOf(CPI_BASE)/cpiOf(r.y),"$"],["Per hour",r=>r.base*rf(r.y)/2080,"$c"],["Raise dates",r=>(byY.get(r.y)||[]).map(x=>`${nice(x.d)} ${sgn(x.pct)}`).join(", ")||"—","txt"]]);
    const tx=r=>yv(r,"fed")+yv(r,"fica")+yv(r,"state");
    yearTable("tbTax",rows,[["Federal",r=>yv(r,"fed"),"$","sum"],["%",r=>r.full.fed/r.full.gross,"%",ofG("fed")],["SS + Medicare",r=>yv(r,"fica"),"$","sum"],["%",r=>r.full.fica/r.full.gross,"%",ofG("fica")],["State + local",r=>yv(r,"state"),"$","sum"],["%",r=>r.full.state/r.full.gross,"%",ofG("state")],["All taxes",tx,"$","sum"],["%",r=>tx(r)/g(r),"%",rs=>rs.reduce((a,r)=>a+tx(r),0)/sum("gross")(rs)]]);
    yearTable("tbTfd",rows,[["Date",r=>r.partial?null:dayLabel(r.y,tfdDay(r)),"txt"],["Days",r=>r.partial?null:Math.ceil(tfdDay(r)),"n"],["Taxes",tx,"$","sum"],["Gross",g,"$","sum"]]);
    yearTable("tbHour",rows,[["Paid hours",r=>r.hrs,"n","sum"],["Gross / hr",r=>r.hrs?g(r)/r.hrs:null,"$c"],["Take-home / hr",r=>r.hrs?yv(r,"net")/r.hrs:null,"$c"],["Base / hr",r=>r.base?r.base*rf(r.y)/2080:null,"$c"],["Taxes / hr",r=>r.hrs?tx(r)/r.hrs:null,"$c"]]);
    let run=0;const runMap=new Map(rows.map(r=>{run+=yv(r,"ret")+yv(r,"er401");return[r.y,run]}));
    yearTable("tb401",rows,[["You",r=>yv(r,"ret"),"$","sum"],["% of pay",r=>r.full.ret/r.full.gross,"%",ofG("ret")],["Employer",r=>yv(r,"er401"),"$","sum"],["Total",r=>yv(r,"ret")+yv(r,"er401"),"$","sum"],["Your limit",r=>r.k401Lim*rf(r.y),"$"],["Limit used",r=>r.full.ret/r.k401Lim,"%"],["Running total",r=>runMap.get(r.y),"$"]]);
    {const P=new Map(rows.map(r=>[r.y,premRow(r)])),pv=r=>P.get(r.y),prev=r=>P.get(r.y-1);
      const chg=(r,k)=>{const a=prev(r),b=pv(r);return a&&b&&a[k]>0.004&&b[k]>0.004?b[k]/a[k]-1:null};
      const $v=(r,k)=>{const p=pv(r);return p&&p[k]>0.004?p[k]*rf(r.y):null};
      yearTable("tbPrem",rows,[["Medical",r=>$v(r,"med"),"$c"],["Dental",r=>$v(r,"den"),"$c"],["Vision",r=>$v(r,"vis"),"$c"],["You pay",r=>$v(r,"you"),"$c"],["Change",r=>chg(r,"you"),"pmi"],
        ["Employer pays",r=>$v(r,"er"),"$c"],["Total",r=>$v(r,"tot"),"$c"],["Total change",r=>chg(r,"tot"),"pmi"],["Your share",r=>{const p=pv(r);return p&&p.er>0.004?p.you/p.tot:null},"%"]]);
      const big=rows.map(r=>({y:r.y,c:chg(r,"you")})).filter(x=>x.c!=null).sort((a,b)=>b.c-a.c)[0];
      $("tbPremNote").textContent=`Amounts per regular check, from the last regular check of each year, so a year shows the rate that open enrollment set.${big&&big.c>0?` Biggest jump in what you pay: ${big.y}, up ${(big.c*100).toFixed(1)}%.`:""} Employer amounts show only for years whose stubs list them.`}
    yearTable("tbHealth",rows,[["Insurance",r=>yv(r,"health"),"$","sum"],["HSA (you)",r=>yv(r,"hsa"),"$","sum"],["Health FSA",r=>yv(r,"fsa"),"$","sum"],["From your pay",r=>yv(r,"health")+yv(r,"hsa")+yv(r,"fsa"),"$","sum"],["% of gross",r=>(r.full.health+r.full.hsa+r.full.fsa)/r.full.gross,"%",rs=>(sum("health")(rs)+sum("hsa")(rs)+sum("fsa")(rs))/sum("gross")(rs)],["Employer HSA",r=>yv(r,"erHsa"),"$","sum"],["Employer premiums",r=>yv(r,"erHealth"),"$","sum"]]);
  }
  /* table */
  const cols=[["y","Year",r=>r.y],["base","Base pay",r=>r.base?r.base*rf(r.y):0,1],["gross","Gross",r=>yv(r,"gross"),1],["net","Take-home",r=>yv(r,"net"),1],
    ["kept","Kept",r=>r.full.net/r.full.gross,2],["fedp","Federal",r=>r.full.fed/r.full.gross,2],["ficap","FICA",r=>r.full.fica/r.full.gross,2],["statep","State + local",r=>r.full.state/r.full.gross,2],
    ["ret","401(k) you",r=>yv(r,"ret"),1],["er401","401(k) employer",r=>yv(r,"er401"),1],["hl","Health",r=>yv(r,"health")+yv(r,"hsa")+yv(r,"fsa"),1],["xo","Bonus + OT",r=>yv(r,"bonus")+yv(r,"ot"),1],["comp","Total comp",r=>yv(r,"gross")+yv(r,"er401")+yv(r,"erHealth")+yv(r,"erHsa")+yv(r,"erOther")+(yv(r,"erTax")||0),1],
    ["hr","Take-home / hr",r=>r.hrs?yv(r,"net")/r.hrs:0,4],["tfd","Tax Freedom Day",r=>r.partial?0:tfdDay(r),5],["checks","Checks",r=>r.checks,3],["threes","3-check months",r=>r.threes,3]];
  const so=state.yoySort||{k:"y",d:-1};const cf=cols.find(c=>c[0]===so.k)||cols[0];
  const sorted=[...rows].sort((a,b)=>(cf[2](a)-cf[2](b))*so.d);
  const cell=(c,r)=>{const v=c[2](r);return c[3]===1?fmt(v):c[3]===2?(v*100).toFixed(1)+"%":c[3]===3?v:c[3]===4?(v?fmt(v):"—"):c[3]===5?(v?dayLabel(r.y,v):"—"):`${r.y}${r.proj?"*":r.partial?"†":""}${r.est?'<span class="estm">‡</span>':""}`};
  const T=k=>rows.reduce((a,r)=>a+(cols.find(c=>c[0]===k)[2](r)),0);
  const tG=T("gross");
  $("yoyTbl").innerHTML=`<thead><tr>${cols.map(c=>`<th class="${c[3]?"n":""}" data-sort="${c[0]}" aria-sort="${so.k===c[0]?(so.d>0?"ascending":"descending"):"none"}">${c[1]}</th>`).join("")}<th>Notes</th></tr></thead><tbody>`+
    sorted.map(r=>`<tr class="click${state.yoySel===r.y?" sel":""}" data-y="${r.y}">${cols.map(c=>`<td class="${c[3]?"n":""}">${cell(c,r)}</td>`).join("")}<td class="nt">${esc(r.notes.join(" · "))}</td></tr>`).join("")+
    `<tr class="total"><td>All</td><td class="n"></td><td class="n">${fmt(tG)}</td><td class="n">${fmt(T("net"))}</td><td class="n">${pc1(T("net"),tG)}</td>`+
    ["fed","fica","state"].map(k=>`<td class="n">${pc1(rows.reduce((a,r)=>a+yv(r,k),0),tG)}</td>`).join("")+
    `<td class="n">${fmt(T("ret"))}</td><td class="n">${fmt(T("er401"))}</td><td class="n">${fmt(T("hl"))}</td><td class="n">${fmt(T("xo"))}</td><td class="n">${fmt(T("comp"))}</td><td class="n"></td><td class="n"></td><td class="n">${T("checks")}</td><td class="n">${T("threes")}</td><td></td></tr></tbody>`;
  $("yoyTblNote").textContent=`Tap a column to sort, or a row to open that year. Base pay is the per-check rate times checks per year. Kept, Federal, FICA and State + local are percents of gross.${proj.size?" * Projected to Dec 31; the All row includes the projection.":""}${rows.some(r=>r.partial)?" † Partial year.":""}${rows.some(r=>r.est)?" ‡ "+estNote().slice(2):""}`;
  setSum("yoyTbl",`${rows.length} years`);
}
document.addEventListener("click",e=>{
  const ob=e.target.closest("[data-open]");if(ob){state.year=+ob.dataset.open;if(ob.dataset.key){state.checkKey=ob.dataset.key;state.mode="cur"}setView("year");window.scrollTo(0,0);return}
  const th=e.target.closest("#yoyTbl th[data-sort]");if(th){const k=th.dataset.sort;const so=state.yoySort||{k:"y",d:-1};state.yoySort={k,d:so.k===k?-so.d:(k==="y"?-1:-1)};renderYoy();return}
  const mt=e.target.closest("#yoyBonusTbl tr[data-multi]");if(mt){const y=+mt.dataset.y;state.bonusOpen=state.bonusOpen||new Set();if(state.bonusOpen.has(y))state.bonusOpen.delete(y);else state.bonusOpen.add(y);
    const op=state.bonusOpen.has(y);mt.classList.toggle("open",op);mt.setAttribute("aria-expanded",String(op));document.querySelectorAll(`#yoyBonusTbl tr.bsub[data-p="${y}"]`).forEach(r=>r.hidden=!op);return}
  const tr=e.target.closest("#yoyTbl tr[data-y], table.ytab tr[data-y]");if(tr){state.year=+tr.dataset.y;setView("year");window.scrollTo(0,0);return}
  {const c2=e.target.closest('section[data-k="yoyEarn"] .col');if(c2){const y=+c2.dataset.y;state.ssSel=state.ssSel===y?null:y;renderSsRec();return}
   if(e.target.closest('section[data-k="yoyEarn"] .tog')){setTimeout(renderSsRec,0);return}}
  const col=e.target.closest("#yoyView .col");if(col){const y=+col.dataset.y;state.yoySel=state.yoySel===y?null:y;renderYoy();return}
  if(e.target.closest("#yoyView .tog")){setTimeout(renderYoy,0);return}
  const rb=e.target.closest("#yoyReal [data-real]");if(rb){state.real=rb.dataset.real==="1";setOpen("real",state.real);renderYoy();return}
});
const TAB_OF={returns:"taxes",flow:"year",race:"year",yoyEarn:"plan",keep:"taxes",tax:"taxes",w2:"taxes",side:"taxes",ohtax:"taxes",whatif:"plan",bonusEst:"plan",nextyr:"plan",retire:"plan",lastyr:"plan",ssben:"plan",sscap:"plan",add:"stubs"};
const tabOf=el=>(el.dataset&&el.dataset.tab)||TAB_OF[el.dataset&&el.dataset.k]||"year";
function setTab(t){if(t===state.tab){window.scrollTo({top:0,behavior:"smooth"});return}state.tab=t;state.view=t==="all"?"all":"year";setOpen("tab",t);render();window.scrollTo(0,0)}
function setView(v){setTab(v==="all"?"all":"year")}
$("tabBar").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)setTab(b.dataset.tab)});
$("stubsBtn").addEventListener("click",()=>setTab(state.tab==="stubs"?"year":"stubs"));
let rzT;window.addEventListener("resize",()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(state.view==="all")renderYoy();if(state.tab==="plan")renderSsRec()},150)});

/* ---------- main render ---------- */
/* ---------- jump to sections ---------- */
const JUMP_NAMES={home:"At a glance",side:"Side business",ohtax:"Ohio & local",race:"YTD race",returns:"Returns",flow:"Money flow",keep:"Next dollar",changes:"What changed",lastyr:"Final year",yearend:"Year-end",cal:"Calendar",gross:"Where it went",checks:"Stub checks",w2:"W-2",tax:"Withholding",savings:"Savings",whatif:"What if",bonusEst:"Bonus",nextyr:"Next year",retire:"Retirement",ssben:"SS benefit",sscap:"SS cap",add:"Add stubs",
  yoyTop:"Summary",yoyRec:"Records",yoyGross:"Pay split",yoyComp:"Total comp",yoyRate:"Base pay",yoyTax:"Tax rates",yoyTfd:"Tax Freedom Day",yoyHour:"Per hour",yoyVcp:"Bonus",
  yoy401:"401(k)",yoySave:"Savings rate",yoyBal:"Balances",yoyHealth:"Health",yoyExtra:"Bonuses",yoyObl:"Loans & support",yoyPto:"Time off",yoyEarn:"SS record",yoyChecks:"Every check",yoyTbl:"Every year"};
let jumpList=[];
const YGROUPS=[["pay","Pay",["yoyTop","yoyChecks","yoyRec","yoyGross","yoyComp","yoyRate","yoyHour","yoyVcp"]],["tax","Taxes",["yoyTax","yoyTfd"]],
  ["save","Savings & health",["yoySave","yoyBal","yoy401","yoyHealth"]],["extra","Time off & extras",["yoyPto","yoyExtra","yoyObl"]],["table","Table",["yoyTbl"]]];
const ygOf=k=>(YGROUPS.find(g=>g[2].includes(k))||YGROUPS[0])[0];
function applyGroup(){const g=YGROUPS.some(x=>x[0]===state.yg)?state.yg:"pay";
  document.querySelectorAll("#yoyView section.panel").forEach(sec=>sec.classList.toggle("grp-off",ygOf(sec.dataset.k||sec.id)!==g));
  document.querySelectorAll("#yoyView > .grid2").forEach(gr=>gr.classList.toggle("grp-off",![...gr.children].some(c=>!c.classList.contains("grp-off"))));fixSolo()}
/* a half-width panel left without a partner in its row takes the full row */
function fixSolo(){document.querySelectorAll(".grid2").forEach(gr=>{const v=[...gr.children].filter(c=>c.matches("section.panel")&&!c.hidden&&!c.classList.contains("grp-off")&&!/1\s*\/\s*-1/.test(c.style.gridColumn));v.forEach(c=>c.classList.remove("solo"));
  let run=[];const flush=()=>{if(run.length%2)run[run.length-1].classList.add("solo");run=[]};[...gr.children].forEach(c=>{if(!c.matches("section.panel")||c.hidden||c.classList.contains("grp-off"))return;if(/1\s*\/\s*-1/.test(c.style.gridColumn))flush();else run.push(c)});flush()})}
function setGroup(g){state.yg=g;setOpen("yg",g);applyGroup();renderYoy();fixSolo();buildJump();window.scrollTo(0,0)}
function jumpSections(){
  const all=state.view==="all";
  const els=all?[$("yoyTop"),...document.querySelectorAll("#yoyView section.panel[data-k]")]
    :[...document.querySelectorAll('.wrap section.panel[data-k]')].filter(s=>!s.closest("#yoyView"));
  return els.filter(e=>e&&e.offsetParent!==null&&!e.hidden).map(e=>({el:e,k:e.dataset.k||e.id,name:JUMP_NAMES[e.dataset.k||e.id]||(e.querySelector("h2")||{}).textContent||""}));
}
function buildJump(){
  if(state.tab==="all"&&state.stubs.length){jumpList=[];
    $("jumpBar").innerHTML=YGROUPS.map(([k,l])=>`<button type="button" class="jchip${k===(state.yg||"pay")?" on":""}" data-g="${k}">${l}</button>`).join("");
    $("jumpBar").hidden=false;$("fab").hidden=true;$("ctlBar").hidden=false;return}
  jumpList=state.stubs.length?jumpSections():[];
  $("jumpBar").hidden=jumpList.length<2;$("fab").hidden=true;
  $("jumpBar").innerHTML=jumpList.map((j,i)=>`<button type="button" class="jchip" data-j="${i}">${esc(j.name)}</button>`).join("");
  $("fabMenu").innerHTML=`<button type="button" role="menuitem" data-j="top">↑ Back to top</button><div class="sep"></div>`+jumpList.map((j,i)=>`<button type="button" role="menuitem" data-j="${i}">${esc(j.name)}</button>`).join("");
  $("ctlBar").hidden=$("yearField").hidden&&$("chkBar").hidden&&$("jumpBar").hidden;
  spy();
}
function jumpTo(i){
  if(i==="top"){window.scrollTo({top:0,behavior:"smooth"});return}
  const j=jumpList[+i];if(!j)return;const sec=j.el;
  if(sec.classList.contains("collapsed")&&sec.dataset.k){applyPanel(sec,true);setOpen(sec.dataset.k,true);if(state.view==="all")renderYoy()}
  /* aim for where the bar will sit once it is pinned, not where it is right now */
  const bar=$("ctlBar"),pinB=()=>DESK.matches?16:(parseFloat(getComputedStyle(bar).top)||0)+bar.offsetHeight;
  const want=()=>{const maxY=document.documentElement.scrollHeight-window.innerHeight;return Math.min(maxY,Math.max(0,sec.getBoundingClientRect().top+window.scrollY-pinB()-8))};
  const ty=want();jumpHold={i:+i,y:ty,t:Date.now()};spyOn=-1;spy();
  window.scrollTo({top:ty,behavior:"smooth"});
  clearTimeout(jumpFix);jumpFix=setTimeout(()=>{const t2=want();if(Math.abs(t2-window.scrollY)>3){jumpHold={i:+i,y:t2,t:Date.now()};window.scrollTo({top:t2,behavior:"smooth"})}},700);
}
let spyOn=-1,jumpHold=null,jumpFix=0;
const DESK=matchMedia("(min-width:1100px)");
document.addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;if(document.querySelector(".yir:not([hidden])"))return;
  const tabs=["year","taxes","plan","all"];
  if(/^[1-4]$/.test(e.key)){const b=document.querySelector(`#tabBar [data-tab="${tabs[+e.key-1]}"]`);if(b){b.click();e.preventDefault()}}
  else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){const b=$(e.key==="ArrowLeft"?"yearPrev":"yearNext");if(b&&!$("yearField").hidden&&!b.disabled){b.click();e.preventDefault()}}
  else if(e.key==="h"||e.key==="H"){$("hideBtn").click();e.preventDefault()}});
function spy(){
  if(!jumpList.length)return;const barB=DESK.matches?120:$("ctlBar").getBoundingClientRect().bottom+24;let on=0;
  jumpList.forEach((j,i)=>{if(j.el.getBoundingClientRect().top<=barB)on=i});
  if((window.innerHeight+window.scrollY)>=document.documentElement.scrollHeight-4)on=jumpList.length-1;
  if(jumpHold){if(Date.now()-jumpHold.t<1500||Math.abs(window.scrollY-jumpHold.y)<30)on=jumpHold.i;else jumpHold=null}
  if(on===spyOn&&$("jumpBar").querySelector(".on"))return;spyOn=on;
  $("jumpBar").querySelectorAll(".jchip").forEach((c,i)=>c.classList.toggle("on",i===on));
  $("fabMenu").querySelectorAll("[data-j]").forEach(c=>c.classList.toggle("on",c.dataset.j===String(on)));
  const c=$("jumpBar").querySelector(".jchip.on"),bar=$("jumpBar");
  if(c){const l=c.offsetLeft-bar.offsetLeft,r=l+c.offsetWidth;if(l<bar.scrollLeft+8||r>bar.scrollLeft+bar.clientWidth-8){const to=Math.max(0,l-bar.clientWidth/2+c.offsetWidth/2);try{bar.scrollTo({left:to,behavior:"smooth"})}catch(e){bar.scrollLeft=to}}}
}
window.addEventListener("scroll",spy,{passive:true});
$("jumpBar").addEventListener("click",e=>{const g=e.target.closest("[data-g]");if(g){setGroup(g.dataset.g);return}const b=e.target.closest("[data-j]");if(b)jumpTo(b.dataset.j)});
const fabClose=()=>{$("fabMenu").hidden=true;$("fab").setAttribute("aria-expanded","false")};
$("fab").addEventListener("click",e=>{e.stopPropagation();const open=$("fabMenu").hidden;$("fabMenu").hidden=!open;$("fab").setAttribute("aria-expanded",String(open))});
$("fabMenu").addEventListener("click",e=>{const b=e.target.closest("[data-j]");if(b){fabClose();jumpTo(b.dataset.j)}});
document.addEventListener("click",e=>{if(!$("fabMenu").hidden&&!e.target.closest("#fabMenu,#fab"))fabClose()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")fabClose()});

/* the app can stay open for days on a phone: pick up a new day when it comes back */
function freshDay(){const t=isoOf(new Date());if(t!==todayISO){const oldY=+todayISO.slice(0,4);todayISO=t;if(state.year===oldY&&+t.slice(0,4)>oldY&&yearStubs(+t.slice(0,4)).length)state.year=+t.slice(0,4);render()}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)freshDay()});window.addEventListener("focus",freshDay);
/* ask the browser (iOS included) not to clear this site's storage under pressure */
let persistAsked=false;function askPersist(){if(persistAsked||!state.stubs.length)return;persistAsked=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{})}catch(e){}}
function render(){memoClear();applyEst();memoClear();askPersist();renderMain();renderBackupNote();buildJump();if(window.__fillOh&&document.activeElement!==$("ohUtIn"))window.__fillOh();ssaFill();window.__fillBal&&window.__fillBal();
  {const t=state.tab,on=state.stubs.length&&(t==="year"||t==="all");$("rptBar").hidden=!on;$("rptBtn").textContent=t==="all"?"Save all-years report as PDF":`Save ${state.year} report as PDF`}}
/* ---------- What changed: a check against the regular check before it, in plain English ---------- */
const tcase=t=>String(t).toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase());
const niceLbl=i=>isRoth(i)?"Roth 401(k)":isPreRet(i)?"401(k)":isLoan(i)?"401(k) loan repayment":isSS(i)?"Social Security tax":isMedi(i)?"Medicare tax":isFed(i)?"Federal withholding":
  /^OH\b|OHIO/i.test(i.label)?"Ohio tax":/SCHL|SCHOOL|\bSD\b|SDW/i.test(i.label)?"School district tax":isStateLocal(i)?"City tax ("+tcase(i.label)+")":isHSAer(i)?"Employer HSA deposit":isHSA(i)?"HSA":isFSA(i)?"FSA":
  isMatch(i)?"Employer 401(k) match":isErRet(i)?"Employer 401(k) ("+tcase(i.label)+")":tcase(i.label);
const sumOf=(s,p)=>s.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0);
function prevRegular(s){const regs=state.stubs.filter(x=>!isExtra(x)).sort((a,b)=>a.payDate<b.payDate?-1:a.payDate>b.payDate?1:0);const i=regs.findIndex(x=>skey(x)===skey(s));return i>0?regs[i-1]:null}
function stubChanges(s){
  const out=[],add=(k,t,amt,why)=>out.push({k,t,amt,why}),E=x=>sumOf(x,i=>i.sec==="earnings"),net=x=>x.net?+x.net.cur||0:0,mon=+s.payDate.slice(5,7),yr=+s.payDate.slice(0,4);
  if(isExtra(s)){const g=E(s),fed=sumOf(s,isFed),txE=g-sumOf(s,i=>i.sec==="pretax");
    add("info",`${isBonusCheck(s)?"Bonus":"Extra"} check`,fmt(g),`Take-home ${fmt(net(s))} (${g>0?Math.round(net(s)/g*100):0}% of gross).`);
    if(fed>0)add("info","Federal withholding",fmt(fed),`${txE>0?(fed/txE*100).toFixed(1):"0"}% of taxable pay. Bonuses are usually withheld at a flat 22%, which can differ from your tax bracket.`);
    const k=sumOf(s,isDefer);if(k>0)add("info","401(k) from this check",fmt(k),"");
    return out}
  const p=prevRegular(s);if(!p){add("info","First regular check loaded","","Nothing earlier to compare with yet.");return out}
  const dn=net(s)-net(p),newYr=p.payDate.slice(0,4)!==s.payDate.slice(0,4);
  out.push({k:"head",t:`Take-home ${fmt(net(s))}`,amt:Math.abs(dn)<0.005?"same":(dn>0?"+":"−")+fmt(Math.abs(dn)),why:`Compared with the ${nice(p.payDate)}${newYr?", "+p.payDate.slice(0,4):""} check.`});
  const b1=annualBase(s),b0=annualBase(p),payChg=Math.abs(E(s)-E(p))>1;
  if(b1&&b0&&Math.abs(b1-b0)>1)add(b1>b0?"up":"down",b1>b0?"Raise":"Base pay went down",`${b1>b0?"+":"−"}${((Math.abs(b1/b0-1))*100).toFixed(1)}%`,`${fmt0(b0)} → ${fmt0(b1)} a year (${fmt(Math.abs(b1-b0)/(isSemi(s)?24:26))} a check before taxes).`);
  const pt=stubPto(s),ptL=Object.entries(pt).map(([t,o])=>`${Math.round(o.h)} h ${(PTO_T.find(x=>x[0]===t)||[0,t])[1].toLowerCase()}`);
  if(ptL.length)add("info","Paid time off on this check",ptL.join(", "),"Paid at your regular rate, so take-home isn't affected.");
  {const o1=sumOf(s,isOTe),o0=sumOf(p,isOTe);
    if(o1>0.5)add(Math.abs(o1-o0)<0.5?"info":o1>o0?"up":"down","Overtime",fmt(o1),o0>0.5?`Last check ${fmt(o0)}.`:"None on the last check.");
    else if(o0>0.5)add("down","No overtime this check","",`Last check had ${fmt(o0)}.`)}
  const bo=sumOf(s,isBonusE);if(bo>0.5)add("up","Bonus on this check",fmt(bo),"");
  /* line by line; lines that just move with pay are summed into one line */
  const key=i=>i.sec+"|"+i.label.replace(/\s+/g," ").trim().toUpperCase(),M=x=>{const m=new Map();x.items.forEach(i=>{const k=key(i);m.set(k,{i,v:(m.get(k)?.v||0)+(+i.cur||0)})});return m};
  const A=M(p),B=M(s),keys=new Set([...A.keys(),...B.keys()]),follow=new Map(),gone=[],fresh=[];
  const fGrp=i=>isFed(i)?"Federal":isMedi(i)?"Medicare":isDefer(i)?"Your 401(k)":isErRet(i)?"Employer 401(k)":/^OH\b|OHIO/i.test(i.label)?"Ohio":isStateLocal(i)?"Local":null;
  for(const k of keys){const a=A.get(k),b=B.get(k),i=(b||a).i,va=a?a.v:0,vb=b?b.v:0,d=vb-va;
    if(i.sec==="earnings")continue;
    if(isSS(i)){const cap=limFor(yr).ssBase;
      if(vb<0.005&&va>0.005&&!newYr)add("up","Social Security tax stopped",`+${fmt(va)}`,`You reached the ${yr} wage cap (${fmt0(cap)}), so about ${fmt(va)} more per check until January.`);
      else if(va<0.005&&vb>0.005&&newYr)add("info","Social Security tax is back",fmt(vb),"New year, new wage cap.");
      else if(Math.abs(d)>2&&!payChg)add("warn","Social Security tax changed",`${d>0?"+":"−"}${fmt(Math.abs(d))}`,"Pay didn't change, so check the stub.");
      continue}
    const minor=(i.sec==="memo"&&!isErRet(i)&&!isHSAer(i))||i.sec==="taxable";
    if(Math.abs(d)<(minor?5:i.sec==="taxes"?2:0.5))continue;
    const nm=niceLbl(i),amt=`${d>0?"+":"−"}${fmt(Math.abs(d))}`,g=fGrp(i);
    if(!a||va<0.005){fresh.push({i,nm,vb});continue}
    if(!b||vb<0.005){gone.push({i,nm,va});continue}
    if(g&&payChg){follow.set(g,(follow.get(g)||0)+d);continue}
    let why="";
    if(isFed(i)||isStateLocal(i))why=mon===1&&newYr?`New ${yr} tax tables.`:"Pay didn't change: a W-4 change or new tax tables?";
    else if(isDefer(i)||isMedi(i))why="Pay didn't change: a new percentage?";
    else if(isErRet(i))why=d<0?"Pay didn't change, so ask payroll why it went down.":"";
    else if(i.sec==="pretax"||i.sec==="posttax"||i.sec==="memo")why=newYr||mon===1?"New plan year.":"";
    add(i.sec==="memo"?(isErRet(i)&&d<0?"warn":"info"):d>0?"down":"up",nm,amt,why)}
  /* a line that stops while a same-kind line starts is usually a rename */
  for(const gL of [...gone]){const m=fresh.find(f=>isErRet(f.i)===isErRet(gL.i)&&f.i.sec===gL.i.sec&&(isErRet(gL.i)||Math.abs(f.vb-gL.va)<=Math.max(5,gL.va*0.25)));
    if(m){gone.splice(gone.indexOf(gL),1);fresh.splice(fresh.indexOf(m),1);add("info",`${tcase(gL.i.label)} is now ${tcase(m.i.label)}`,fmt(m.vb),`Was ${fmt(gL.va)}${Math.abs(m.vb-gL.va)>=0.5?` (${m.vb>gL.va?"+":"−"}${fmt(Math.abs(m.vb-gL.va))})`:""}. Same kind of line under a new name.`)}}
  for(const f of fresh)add(f.i.sec==="memo"?"up":"info",(f.i.sec==="memo"?"":"New: ")+f.nm,fmt(f.vb),f.i.sec==="memo"?"Paid by your employer, not taken from your pay.":f.i.sec==="taxable"?"A taxable benefit: no cash, but it's taxed.":"");
  for(const gL of gone)add(isErRet(gL.i)?"warn":"info",`${gL.nm} stopped`,`was ${fmt(gL.va)}`,isErRet(gL.i)?"No employer 401(k) money on this check. If you're still contributing, ask payroll.":isDefer(gL.i)?"Did you hit the yearly limit or change your election?":"");
  if(follow.size){const order=["Your 401(k)","Employer 401(k)","Federal","Ohio","Local","Medicare"];
    add("info","Taxes and 401(k) moved with pay","",order.filter(k=>follow.has(k)&&Math.abs(follow.get(k))>=0.5).map(k=>`${k} ${follow.get(k)>0?"+":"−"}${fmt(Math.abs(follow.get(k)))}`).join(" · ")+".")}
  if(out.length===1)add("info","Nothing else changed","","Same pay and the same deductions as last time.");
  return out}
function renderChanges(m,y){
  const sec=document.querySelector('section[data-k="changes"]');if(state.tab!=="year"||!m.latest){sec.hidden=true;return}
  const s=state.mode==="cur"?chosenCheck(m):m.latest,L=stubChanges(s);
  const ic={up:"▲",down:"▼",warn:"!",info:"•",head:"$"};
  $("chgFor").textContent=`${isExtra(s)?(isBonusCheck(s)?"Bonus check":"Extra check"):"Check"} of ${nice(s.payDate)}`;
  $("chgList").innerHTML=L.map(x=>`<li class="${x.k}${x.k==="head"?" info":""}"><span class="ic" aria-hidden="true">${ic[x.k]||"•"}</span><b>${esc(x.t)}</b><span class="amt">${esc(x.amt||"")}</span>${x.why?`<small>${esc(x.why)}</small>`:""}</li>`).join("");
  const n=L.filter(x=>x.k!=="head"&&!/^Nothing else/.test(x.t)).length,w=L.filter(x=>x.k==="warn").length;
  setSum("changes",w?`<span class="warn">${w} to look at</span>`:n?`${n} change${n>1?"s":""} on ${nice(s.payDate)}`:`No changes on ${nice(s.payDate)}`);
  sec.hidden=false}

/* ---------- At a glance: the latest year in one card ---------- */
function goSection(k){const el=document.querySelector(`section[data-k="${k}"]`);if(el&&!el.closest("#yoyView")){const t=tabOf(el);if(t!==state.tab){setTab(t);setTimeout(()=>goSection(k),60);return}}
  const i=jumpList.findIndex(j=>j.el&&j.el.dataset.k===k);if(i>=0)jumpTo(i)}
function renderHome(m,y){
  const sec=document.querySelector('section[data-k="home"]'),years=[...new Set(state.stubs.map(x=>+x.payDate.slice(0,4)))],last=Math.max(...years);
  if(state.tab!=="year"||y!==last||!m.latest){sec.hidden=true;return}
  const s=m.latest,p=isExtra(s)?null:prevRegular(s),net=x=>x&&x.net?+x.net.cur||0:0,dn=p?net(s)-net(p):null;
  const nxt=[...payDates(y),...payDates(y+1)].filter(d=>d>todayISO).sort()[0],days=nxt?Math.round((dObj(nxt)-dObj(todayISO))/864e5):null;
  const T=m.remaining||y>=+todayISO.slice(0,4)?taxCalc(m):null;
  const L=limFor(y),k=m.val(isDefer,"proj"),age=ageFor(y),kLim=L.k401+(age>=60&&age<=63?L.c60:age>=50?L.c50:0);
  const hsa=m.val(isHSAall,"proj"),fam=m.ys.some(x=>x.items.some(i=>isHSAall(i)&&/FAM/i.test(i.label))),hLim=(fam?L.hsaFam:L.hsaSelf)+(age>=55?L.hsaCatch:0);
  const tile=(lab,big,sm)=>`<div class="tile"><small>${lab}</small><b>${big}</b><small>${sm}</small></div>`;
  $("homeTiles").innerHTML=
    tile(`Last check · ${nice(s.payDate)}`,fmt0(net(s)),dn==null?(isExtra(s)?(isBonusCheck(s)?"bonus check":"extra check"):"take-home"):Math.abs(dn)<0.5?"same as last time":`${dn>0?"+":"−"}${fmt0(Math.abs(dn))} vs last check`)+
    (nxt?tile("Next payday",nice(nxt),days===0?"today":days===1?"tomorrow":`in ${days} days`):"")+
    (T?tile(T.gap>0?"Owe at filing":"Refund",fmt0(Math.abs(T.gap)),`projected for ${y}`):"")+
    tile("401(k) this year",fmt0(k),`${kLim?Math.round(k/kLim*100):0}% of ${fmt0(kLim)}${m.remaining?" (on pace)":""}`)+
    (hsa>0?tile("HSA this year",fmt0(hsa),`${hLim?Math.round(hsa/hLim*100):0}% of ${fmt0(hLim)}${m.remaining?" (on pace)":""}`):"");
  const att=[];const ck=runChecks(m,y),bad=ck.filter(c=>c[0]==="bad").length,warn=ck.filter(c=>c[0]==="warn").length;
  if(bad||warn)att.push(["checks",`${bad+warn} payroll ${bad+warn>1?"items":"item"} to check`,1]);
  const chg=stubChanges(s).filter(x=>x.k==="warn").length;if(chg)att.push(["changes",`${chg} change${chg>1?"s":""} to look at`,1]);
  if(T&&T.gap>500&&m.remaining)att.push(["tax",`Withholding short by ${fmt0(T.gap)}`,1]);
  if(state.settings.qe===true&&T&&T.gap>=1000){const dd=[`${y}-04-15`,`${y}-06-15`,`${y}-09-15`,`${y+1}-01-15`].find(d=>d>=todayISO);if(dd&&(dObj(dd)-dObj(todayISO))/864e5<=21)att.push(["side",`Estimated tax due ${nice(dd)}`,1])}
  const lb=state.settings.lastBackup,bd=lb?Math.round((dObj(todayISO)-dObj(String(lb.at).slice(0,10)))/864e5):null;if(!lb||bd>30)att.push(["backup",lb?`Last backup ${bd} days ago`:"No backup yet",1]);
  if(!document.querySelector('section[data-k="yearend"]').hidden)att.push(["yearend","Year-end checklist",0]);
  {const cur=+todayISO.slice(0,4);if(y<cur||+todayISO.slice(5,7)>=12)att.push(["yir",`✦ ${y}${y>=cur?" so far":""} in review →`,0])}
  $("homeAtt").innerHTML=att.map(([k,t,w])=>`<button type="button" class="${w?"warn":""}" data-go="${k}">${esc(t)}</button>`).join("");
  setSum("home",`<strong>${fmt0(net(s))}</strong> last check${nxt?` · next ${nice(nxt)}`:""}`);
  sec.hidden=false}
$("homeAtt").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b)return;const k=b.dataset.go;
  if(k==="yir"){$("yirBtn").click();return}
  if(k==="backup"){const n=$("bkNote");if(n&&!n.hidden){n.scrollIntoView({behavior:"smooth",block:"center"});return}setTab("stubs");return}
  goSection(k)});

/* ---------- Last year and the Rule of 55 ---------- */
function renderLastYr(){
  const sec=document.querySelector('section[data-k="lastyr"]');if(state.tab!=="plan"){sec.hidden=true;return}
  const ys=[...new Set(state.stubs.map(x=>+x.payDate.slice(0,4)))].sort((a,b)=>a-b),Y0=ys[ys.length-1],M=model(Y0),s=M.reg,age0=ageFor(Y0);
  if(!s||!annualBase(s)||!age0){sec.hidden=true;return}
  const born=Y0-age0,w=state.settings.rt||{},ly=state.settings.ly||{},ev=yoyEvents();
  const rAge=w.age!=null?+w.age:65,end=w.date||`${born+rAge}-12-31`,L=+end.slice(0,4);
  const recentR=ev.raises.slice(-5),avgR=recentR.length?recentR.reduce((a,r)=>a+r.pct,0)/recentR.length*100:3,raise=(w.raise!=null?+w.raise:Math.round(avgR*2)/2)/100;
  const bRows=ys.filter(y=>y<+todayISO.slice(0,4)).slice(-3).map(y=>yoyRow(y)).filter(Boolean),avgB=bRows.length?bRows.reduce((a,r)=>a+r.full.bonus,0)/bRows.length:0;
  const bonusY=w.bonus!=null?+w.bonus:vcpTypical()?typicalBonus():Math.round(avgB/500)*500,grow=Math.pow(1+raise,Math.max(0,L-Y0));
  const lbk=state.stubs.filter(x=>isBonusCheck(x)).map(x=>x.payDate).sort().pop(),bmd=lbk?lbk.slice(5):"11-20",bonusDate=`${L}-${bmd}`;
  const bonusDef=end>=bonusDate?Math.round(bonusY*grow/100)*100:0,bonus=ly.bonus!=null?+ly.bonus:bonusDef,ptoH=ly.pto!=null?+ly.pto:0;
  [["lyPto",ptoH],["lyBonus",bonus]].forEach(([id,v])=>{const el=$(id);if(document.activeElement!==el)el.value=String(v)});
  const per=annualBase(s)/(isSemi(s)?24:26)*grow,hr=annualBase(s)*grow/2080,E=sumOf(s,i=>i.sec==="earnings");
  const netR=E>0&&s.net?s.net.cur/E:0,kR=E>0?sumOf(s,isDefer)/E:0;
  const ohR=E>0?sumOf(s,i=>isStateLocal(i)&&/^OH\b|OHIO/i.test(i.label))/E:0,locR=E>0?sumOf(s,i=>isStateLocal(i)&&!/^OH\b|OHIO/i.test(i.label))/E:0;
  const pds=payDates(L).filter(d=>d.startsWith(L+"")&&d<=end),nReg=pds.length,regG=per*nReg,LL=limFor(L);
  /* payouts are supplemental wages: flat 22% federal, Ohio's 2.75% supplemental rate, local at today's rate */
  const supp=(g,k)=>{const ss=Math.min(g,Math.max(0,LL.ssBase-regG))*0.062,fed=(g-k)*0.22,md=g*0.0145,oh=(g-k)*0.0275,loc=g*locR;return{g,k,tax:fed+ss+md+oh+loc,fed,net:g-k-(fed+ss+md+oh+loc)}};
  const ptoG=hr*ptoH,P=supp(ptoG,0),B=supp(bonus,bonus*kR),R={g:regG,net:regG*netR,k:regG*kR};
  const lastPd=pds[pds.length-1];
  $("lyUses").textContent=`Uses your last day from Paychecks to retirement (${nice(end)}, ${L}): ${nReg} regular checks that year${lastPd?`, the last about ${nice(lastPd)}`:""}${bonus&&end>=bonusDate?`, the bonus about ${nice(bonusDate)}`:""}. Vacation is paid at your ${L} hourly rate, about ${fmt(hr)}.`;
  $("lyStats").innerHTML=`<div class="stat"><small>${L} take-home, all in</small><b>${fmt0(R.net+P.net+B.net)}</b><small>from ${fmt0(R.g+ptoG+bonus)} gross</small></div>`+
    `<div class="stat"><small>Final payout take-home</small><b>${fmt0(P.net+B.net)}</b><small>${ptoH?`${ptoH} h vacation`:"no vacation payout"}${bonus?` + ${fmt0(bonus)} bonus`:""}</small></div>`;
  const row=(a,n,g,t,k,nt)=>`<tr><td>${a}</td><td class="n">${n}</td><td class="n">${fmt0(g)}</td><td class="n">${fmt0(t)}</td><td class="n">${fmt0(k)}</td><td class="n">${fmt0(nt)}</td></tr>`;
  $("lyTbl").innerHTML=`<thead><tr><th>${L}</th><th class="n">Checks</th><th class="n">Gross</th><th class="n">Taxes &amp; deductions</th><th class="n">401(k)</th><th class="n">Take-home</th></tr></thead><tbody>`+
    row("Regular pay",nReg,R.g,R.g-R.net-R.k,R.k,R.net)+
    (ptoH?row("Vacation payout",1,P.g,P.tax,0,P.net):"")+(bonus?row("Final bonus",1,B.g,B.tax,B.k,B.net):"")+
    `<tr class="total"><td>All</td><td class="n">${nReg+(ptoH?1:0)+(bonus?1:0)}</td><td class="n">${fmt0(R.g+P.g+B.g)}</td><td class="n">${fmt0(R.g-R.net-R.k+P.tax+B.tax)}</td><td class="n">${fmt0(R.k+B.k)}</td><td class="n">${fmt0(R.net+P.net+B.net)}</td></tr></tbody>`;
  /* Rule of 55 */
  const a55=born+55,a595=born+59,leaveAge=L-born,bal=(()=>{const b=state.settings.bal||{},yk=Object.keys(b).filter(y=>b[y]&&+b[y].k>0).sort().pop();return yk?{y:yk,k:+b[yk].k}:null})();
  const ok=L>=a55,needed=leaveAge<60;
  $("ly55").innerHTML=`<span class="pill55 ${ok&&needed?"yes":"no"}">${!ok?"Doesn't apply":needed?"Applies":"Not needed"}</span>`+
    (!ok?`<p>You'd leave in ${L}, before the year you turn 55 (${a55}). Withdrawals before 59½ would carry the 10% penalty.</p>`:
     needed?`<p>You leave in ${L}, the year you turn ${leaveAge}. Because that's the year you turn 55 or later, you can take money out of <b>this employer's 401(k)</b> with no 10% early-withdrawal penalty, before 59½ (${a595}–${a595+1}, depending on your birthday).${bal?` Balance on file: ${fmt0(bal.k)} (${bal.y}).`:""}</p>
       <p>What to know: it covers only the plan of the job you leave, not IRAs or old 401(k)s. You can roll old plans into this one before your last day to include them. Don't roll this 401(k) into an IRA before 59½, or you lose the exception. Withdrawals are still taxed as income, and the plan withholds 20% for federal tax. Ask the plan whether it allows partial withdrawals after you leave.</p>`:
     `<p>You leave in ${L}, the year you turn ${leaveAge}, which is past 59½. Every retirement account is penalty-free by then, so the Rule of 55 doesn't matter for your plan as it stands. It would if you left between now and ${a595}.</p>`);
  const ms=[[55,a55,"Rule of 55 starts: leave in or after this year to take this 401(k) penalty-free"],[59.5,a595,"59½: penalty-free withdrawals from IRAs and every 401(k)"],[62,born+62,"Earliest Social Security (about 30% less than at 67)"],
    [65,born+65,"Medicare. Sign up in the 3 months before your birthday month. No more HSA contributions once you're on it; HSA withdrawals for any reason, penalty-free"],[67,born+67,"Full Social Security"],[70,born+70,"Largest Social Security; waiting longer adds nothing"],[75,born+75,"Required minimum distributions from 401(k)s and IRAs begin"]];
  $("lyMiles").innerHTML=`<thead><tr><th>Age</th><th>Year</th><th>What happens</th></tr></thead><tbody>`+
    (leaveAge<65?`<tr class="sec"><td>${leaveAge}</td><td>${L}</td><td>Last day of work. Health coverage needed until Medicare: ${65-leaveAge>1?`about ${65-leaveAge} years`:"about a year"} (COBRA for up to 18 months, then a marketplace plan).</td></tr>`:"")+
    ms.filter(([a])=>a>=55).map(([a,yy,t])=>`<tr${yy<L?' class="muted"':""}><td>${a===59.5?"59½":a}</td><td>${yy}</td><td>${t}</td></tr>`).join("")+"</tbody>";
  $("lyNote").textContent=`Estimate in ${L} dollars with your raise setting. Regular checks keep today's take-home share; vacation payout and the final bonus are taxed like bonuses: 22% federal, Social Security until the cap, Medicare, Ohio 2.75%, local tax at today's rate. Whether a bonus is paid after you leave, and how vacation is paid out, depends on company policy. Required distributions start at 75 for anyone born in 1960 or later.`;
  setSum("lastyr",`${ok&&needed?"Rule of 55 applies · ":""}${fmt0(R.net+P.net+B.net)} take-home in ${L}`);
  sec.hidden=false}
{const lySet=(k,v)=>{const w=state.settings.ly=state.settings.ly||{};const t=String(v).trim();if(t===""||!isFinite(+t))delete w[k];else w[k]=+t;save();keepPos(()=>render())};
  $("lyPto").addEventListener("change",e=>lySet("pto",e.target.value));$("lyBonus").addEventListener("change",e=>lySet("bonus",e.target.value))}


/* ---------- Ohio, school district and city: expected tax vs what's withheld ---------- */
/* Ohio rate schedules (R.C. 5747.02): 2026 on is a flat $332 + 2.75% over $26,050; exemptions not indexed for 2025-26 */
function ohioTax(y,t){if(y>=2023&&t<=26050)return 0;
  if(y>=2026)return 332+.0275*(t-26050);
  if(y===2025)return t<=100000?342+.0275*(t-26050):2394.32+.03125*(t-100000);
  if(y===2024)return t<=100000?360.69+.0275*(t-26050):2394.32+.035*(t-100000);
  /* earlier years: [zero-tax line, tax at that line, then each bracket's start and rate] (Ohio Dept. of Taxation annual rate tables) */
  const OLD={2023:[26050,360.69,[[26050,.0275],[100000,.03688],[115300,.0375]]],2022:[26050,360.69,[[26050,.02765],[46100,.03226],[92150,.03688],[115300,.0399]]],
    2021:[25000,346.16,[[25000,.02765],[44250,.03226],[88450,.03688],[110650,.0399]]],2020:[22150,316.18,[[22150,.0285],[44250,.03326],[88450,.03802],[110650,.04413],[221300,.04797]]]}[y];
  if(!OLD)return null;const[z,base,br]=OLD;if(t<=z)return 0;let tax=base;br.forEach(([lo,r],i)=>{const hi=i+1<br.length?br[i+1][0]:Infinity;if(t>lo)tax+=(Math.min(t,hi)-lo)*r});return tax}
const ohExempt=magi=>magi<=40000?2400:magi<=80000?2150:magi<750000?1900:0;
const isOH=i=>isStateLocal(i)&&/^OH\b|OHIO/i.test(i.label),isSD=i=>isStateLocal(i)&&!isOH(i)&&/SCHL|SCHOOL|\bSD\b|SDW/i.test(i.label),isCityTax=i=>isStateLocal(i)&&!isOH(i)&&!isSD(i);
/* local tax settings in force for year y (set from a year forward), with the school district rate falling back to what withholding works out to */
function locFor(y,m){const LY=(state.settings.loc||{}).y||{},at=k=>{const ys=Object.keys(LY).map(Number).filter(x=>x<=y&&LY[x]&&LY[x][k]!=null).sort((a,b)=>b-a);return ys.length?LY[ys[0]][k]:null};
  const box1=m?m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(i=>i.sec==="pretax","proj"):0,sdW=m?m.val(isSD,"proj"):0,inf=sdW>0&&box1>0?Math.round(sdW/box1*400)/4:null;
  return{sdRate:at("sdRate")!=null?+at("sdRate"):inf,sdBase:at("sdBase")==="earned"?"earned":"trad",cityRate:at("cityRate")!=null?+at("cityRate"):null,cityCredit:+at("cityCredit")||0}}
/* Bracket fill: your income stacked into the standard deduction and each federal bracket, with the room left in the top one */
function bracketFill(L,tx,TC){
  const std=(TC.ded||L.std||0)+(L.exempt||0)+(TC.qbi||0),bi=L.br.findIndex(([hi])=>tx<hi);if(bi<0)return"";
  const dlab=(TC.itemized?"Itemized deductions":"Standard deduction")+(TC.qbi>0.5?" + business deduction":"");
  const segs=[{r:0,lo:0,hi:std,lab:dlab}];let lo=0;
  for(let i=0;i<=bi;i++){const[hi,r]=L.br[i];segs.push({r,lo:std+lo,hi:std+hi,fill:Math.min(hi,tx)-lo,size:hi-lo,cur:i===bi});lo=hi}
  segs[0].fill=std;segs[0].size=std;
  const end=segs[segs.length-1].hi,W=1000,pct=v=>v/end*W;
  const PAL={0:"#3CC79A",.1:"#BFDDFF",.12:"#8EC5FF",.15:"#8EC5FF",.22:"#5FA8F5",.24:"#2F8CFF",.25:"#2F8CFF",.28:"#1F6FD6",.32:"#1F6FD6",.33:"#1A5DB5",.35:"#1A5DB5",.37:"#164C94",.396:"#164C94"},col=r=>PAL[r]||"#2F8CFF";let g="",x=0;
  segs.forEach(sg=>{const w=pct(sg.size),f=pct(sg.fill);
    g+=`<rect x="${x.toFixed(1)}" y="0" width="${Math.max(0,f).toFixed(1)}" height="34" fill="${col(sg.r)}"/>`;
    if(f<w)g+=`<rect x="${(x+f).toFixed(1)}" y="0" width="${(w-f).toFixed(1)}" height="34" fill="${col(sg.r)}" opacity=".16"/>`;
    g+=`<line x1="${(x+w).toFixed(1)}" x2="${(x+w).toFixed(1)}" y1="0" y2="34" stroke="var(--surface)" stroke-width="3"/>`;x+=w});
  const you=pct(std+tx);g+=`<line x1="${you.toFixed(1)}" x2="${you.toFixed(1)}" y1="-6" y2="40" stroke="var(--ink)" stroke-width="4"/>`;
  const rows=segs.map(sg=>{const inc=Math.max(0,sg.fill),tax=inc*sg.r;return`<tr><td><i class="sw" style="background:${col(sg.r)}"></i> ${sg.r?Math.round(sg.r*100)+"%":"0%"} <small class="sub">${sg.r?(sg.cur?`${fmt0(inc)} of ${fmt0(sg.size)} used · ${fmt0(sg.size-inc)} left`:`${fmt0(sg.size)} full`):`${dlab}, tax-free`}</small></td><td class="n">${fmt0(tax)}</td></tr>`}).join("");
  const inc=TC.incB!=null?TC.incB:segs.reduce((a,sg)=>a+Math.max(0,sg.fill)*sg.r,0),tot=std+tx;
  return`<h3 class="lyh" style="margin-top:6px">How your income fills the brackets</h3><p class="note" style="margin:0 0 4px">The white line is your projected income; the faded part is room left at ${Math.round(L.br[bi][1]*100)}%.</p>
    <svg viewBox="-4 -8 ${W+8} 50" preserveAspectRatio="none" style="width:100%;height:58px;display:block" role="img" aria-label="Federal brackets filled: ${fmt0(tot)} of income, top bracket ${Math.round(L.br[bi][1]*100)}%">${g}</svg>
    <div class="tbl-wrap"><table><thead><tr><th>Bracket</th><th class="n">Tax</th></tr></thead><tbody>${rows}
      <tr class="net"><td>Federal income tax${TC.credits>0.5?" before credits":""}<small class="sub">Average ${(inc/tot*100).toFixed(1)}% of ${fmt0(tot)}, though your top dollars pay ${Math.round(L.br[bi][1]*100)}%</small></td><td class="n">${fmt0(inc)}</td></tr></tbody></table></div>`}
/* Send to Tax X-Ray: this year's exact year-to-date and per-check numbers, as a short code it reads from the clipboard or the link */
function txPayload(y){const m=model(y);if(!m.latest)return null;const r=m.reg,c=p=>r2(r.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0)),v=p=>r2(m.val(p,"ytd"));
  const F={gross:i=>i.sec==="earnings"||i.sec==="taxable",fwh:isFed,swh:isOH,lwh:i=>isSD(i)||isCityTax(i),k401:isPreRet,pre:i=>i.sec==="pretax"&&!isPreRet(i)};
  const f={};for(const k in F)f[k]={cur:c(F[k]),ytd:r.virtual?0:v(F[k])};
  const real=yearStubs(y).filter(s=>!s.virtual),bon=real.filter(isBonusCheck).reduce((a,s)=>a+s.items.filter(i=>i.sec==="earnings").reduce((b,i)=>b+(+i.cur||0),0),0);
  return{app:"Paycheck X-Ray",v:1,year:String(y),asOf:r.virtual?null:m.latest.payDate,payDate:r.virtual?addDays(r.firstPay,-14):r.payDate,stubs:real.length,bonusYtd:r2(bon),f}}
function txCode(y){const d=txPayload(y);if(!d)return null;return"PXR1:"+btoa(unescape(encodeURIComponent(JSON.stringify(d)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
$("txSend").addEventListener("click",async()=>{const code=txCode(state.year),msg=$("txMsg");if(!code)return;$("txOpen").href="/Tax-X-Ray/#"+code;
  let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch(e){}
  msg.hidden=false;msg.innerHTML=ok?`<b>Copied.</b> Open Tax X-Ray, tap <b>From Paycheck X-Ray</b> on W-2 income, check the numbers and apply. In a browser, Open Tax X-Ray carries them along too.`:`Copy didn't work here. Use Open Tax X-Ray, which carries the numbers in the link.`});
/* Inputs that live in Tax X-Ray: say where this year's came from */
function renderTxSrc(y){const TX=(state.settings.txr||{})[y],t=taxIn(y),L=((state.settings.loc||{}).y||{})[y]||{};
  const from=TX?`From Tax X-Ray, ${nice(TX.at)}. Change these in Tax X-Ray, then tap Get from Tax X-Ray.`:`Set in Tax X-Ray, then tap Get from Tax X-Ray on Taxes → Withholding.`;
  const parts=[+t.otherInc?`other income ${fmt0(+t.otherInc)}`:"",t.dedTotal!=null?`${t.dedItem?"itemized":"standard"} deductions ${fmt0(+t.dedTotal)}`:+t.itemDed?`itemized ${fmt0(+t.itemDed)}`:"",+t.credits?`credits ${fmt0(+t.credits)}`:"",+t.estPaid?`estimated payments ${fmt0(+t.estPaid)}`:"",+t.otherWH?`other withholding ${fmt0(+t.otherWH)}`:"",+t.otherTax?`other taxes ${fmt0(+t.otherTax)}`:""].filter(Boolean);
  $("txSrcTax").innerHTML=`<b>${y} inputs:</b> ${parts.length?parts.join(" · "):"none besides your stubs"}. ${from}`;
  $("txSrcSide").innerHTML=`<b>Business:</b> income ${fmt0(+t.seInc||0)}, expenses ${fmt0(+t.seExp||0)}. ${from}`;
  $("txSrcOh").innerHTML=`<b>Rates:</b> school district ${L.sdRate!=null?L.sdRate+"%":"from your stubs"}${L.sdBase?` (${L.sdBase==="earned"?"earned income":"traditional"})`:""}${L.cityRate?`, city ${L.cityRate}%`:""}. ${from}`+(TX&&TX.out?` <b>Tax X-Ray:</b> Ohio ${-TX.out.ohBal>0.5?`owe ${fmt0(-TX.out.ohBal)}`:`refund ${fmt0(TX.out.ohBal)}`}, local ${-TX.out.locBal>0.5?`owe ${fmt0(-TX.out.locBal)}`:`refund ${fmt0(TX.out.locBal)}`}.`:"")}
/* Get from Tax X-Ray: read the code it copied (or carried in the link) */
function txrDecode(t){const m=/TXR1:([A-Za-z0-9_\-]+)/.exec(String(t||""));if(!m)return null;
  try{const d=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/")))));return d&&d.app==="Tax X-Ray"&&d.year&&d.in&&d.out?d:null}catch(e){return null}}
function txrImport(d){const y=+d.year,I=d.in;state.settings.txr=state.settings.txr||{};state.settings.txr[y]={at:d.at,pxrAsOf:d.pxrAsOf,status:d.status,in:I,out:d.out};
  const T=state.settings.tax=state.settings.tax||{},cur=Object.assign({},T[y]||{});
  Object.assign(cur,{seInc:Math.max(0,+I.seInc||0),seExp:Math.max(0,+I.seExp||0),seProfit:Math.max(0,+I.seProfit||0),otherInc:Math.max(0,+I.otherInc||0),estPaid:Math.max(0,+I.estPaid||0),credits:Math.max(0,+I.credits||0),dedTotal:Math.max(0,+I.dedTotal||0),dedItem:!!I.itemized,otherWH:0,otherTax:0});delete cur.itemDed;T[y]=cur;
  const L=state.settings.loc=state.settings.loc||{},LY=L.y=L.y||{};LY[y]=Object.assign({},LY[y]||{},{sdRate:+I.sdRate||0,sdBase:I.sdBase==="earned"?"earned":"trad",cityRate:+I.cityRate||0,cityCredit:+I.cityCredit||0,cityPaid:+I.locEst||0});
  save();state.year=y;if(state.tab!=="taxes")setTab("taxes");render();
  const msg=$("txMsg");msg.hidden=false;msg.innerHTML=`<b>Got your ${y} results from Tax X-Ray.</b> ${(d.status||"single")!=="single"?"Tax X-Ray is set to a filing status other than Single; Paycheck X-Ray's own math assumes Single.":""}`}
$("txGet").addEventListener("click",async()=>{let t="";try{if(navigator.clipboard&&navigator.clipboard.readText)t=await navigator.clipboard.readText()}catch(e){}
  const d=txrDecode(t);if(d){txrImport(d);return}const msg=$("txMsg");msg.hidden=false;
  msg.innerHTML=`Nothing from Tax X-Ray to read. In Tax X-Ray tap <b>Send results to Paycheck X-Ray</b>, then tap Get from Tax X-Ray here, or paste what it copied:<textarea id="txPaste" rows="3" style="width:100%;margin-top:6px" placeholder="TXR1:…"></textarea><button type="button" class="btn small" id="txPasteGo" style="margin-top:6px">Read</button>`;
  $("txPasteGo").onclick=()=>{const d2=txrDecode($("txPaste").value);if(d2)txrImport(d2);else toast("That isn't from Tax X-Ray")}});
/* What you keep of the next dollar: tax on one more dollar of pay, and what pre-tax saving gives back */
function renderKeep(m,y){
  const sec=document.querySelector('section[data-k="keep"]');if(state.tab!=="taxes"||!m.latest||!m.reg){sec.hidden=true;return}
  const s=m.reg,sm=p=>r2(s.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0)),E=sm(i=>i.sec==="earnings");if(!(E>0)){sec.hidden=true;return}
  const L=limFor(y),TC=taxCalc(m),tx=TC.taxable;
  const bi=L.br.findIndex(([hi])=>tx<hi),fedR=(L.br[bi]||L.br[L.br.length-1])[1],nxt=L.br[bi+1],room=bi>=0&&nxt?L.br[bi][0]-tx:null;
  const ssW=m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(isSec125,"proj");
  const ssR=ssW<L.ssBase?SSR:0,mdR=.0145+(ssW>=200000?.009:0);
  const ohT=Math.max(0,TC.agi-ohExempt(TC.agi)),om=ohioTax(y,ohT+100),ohR=om!=null?Math.max(0,(om-ohioTax(y,ohT))/100):(m.val(isOH,"proj")>0?.0275:0);
  const loc=locFor(y,m),sdR=loc.sdRate!=null?loc.sdRate/100:0,ctR=loc.cityRate!=null?loc.cityRate/100:0;
  const incR=fedR+ohR+sdR,payR=incR+ssR+mdR+ctR;
  const kPre=sm(isPreRet)/E,kRoth=sm(isRoth)/E,erR=sm(isErRet)/E,hr=annualBase(s)?annualBase(s)/2080:null;
  const extra=g=>{const k=g*kPre,ro=g*kRoth,tax=(g-k)*incR+g*(ssR+mdR+ctR);return{g,k:k+ro,tax,net:g-k-ro-tax,er:g*erR}};
  const pc=r=>(r*100).toFixed(r*100%1?2:0).replace(/(\.\d)0$/,"$1")+"%";
  const rows=[["Federal income tax",fedR,`your ${pc(fedR)} bracket`],ssR?["Social Security",ssR,""]:["Social Security",0,`past the ${fmt0(L.ssBase)} cap`],["Medicare",mdR,mdR>.0145?"includes the 0.9% over $200,000":""],ohR?["Ohio",ohR,""]:null,sdR?["School district",sdR,""]:null,ctR?["City",ctR,""]:null].filter(Boolean);
  const k1=extra(1000),ot=hr?extra(hr*1.5):null,raise=extra(1000);
  const sav401=1000*incR,savHsa=1000*(incR+ssR+mdR+ctR);
  const line=(l,a,d)=>`<tr><td>${l}${d?`<small class="sub">${d}</small>`:""}</td><td class="n">${a}</td></tr>`;
  $("keepBox").innerHTML=`<div class="statline"><div class="stat"><small>Tax on your next dollar of pay</small><b>${pc(payR)}</b><small>You keep ${(100-payR*100).toFixed(1)}¢ of each extra dollar, before your 401(k)</small></div>
    ${room!=null?`<div class="stat"><small>Room left in the ${pc(fedR)} bracket</small><b>${fmt0(room)}</b><small>More taxable income than that is taxed at ${pc(nxt[1])}</small></div>`:""}</div>
    ${bracketFill(L,tx,TC)}
    <div class="tbl-wrap"><table><thead><tr><th>On the next dollar</th><th class="n">Rate</th></tr></thead><tbody>${rows.map(([l,r,d])=>line(l,pc(r),d)).join("")}<tr class="net"><td>Total</td><td class="n">${pc(payR)}</td></tr></tbody></table></div>
    <div class="tbl-wrap"><table><thead><tr><th>What it's worth</th><th class="n">You keep</th></tr></thead><tbody>
      ${line("Extra $1,000 of pay",fmt(k1.net),`${fmt(k1.tax)} taxes${k1.k?`, ${fmt(k1.k)} to your 401(k)`:""}${k1.er?`, plus ${fmt(k1.er)} from your employer into it`:""}`)}
      ${ot?line(`One hour of overtime (${fmt(hr*1.5)})`,fmt(ot.net),`8 hours: ${fmt(ot.net*8)} take-home`):""}
      ${line("A $1,000 raise",fmt(raise.net/26)+" a check",`${fmt(raise.net)} a year over 26 checks`)}
    </tbody></table></div>
    <div class="tbl-wrap"><table><thead><tr><th>Put $1,000 more in</th><th class="n">Costs you</th></tr></thead><tbody>
      ${line("Pre-tax 401(k)",fmt(1000-sav401),`Saves ${fmt(sav401)} in federal, Ohio and school district tax now; taxed when you take it out`)}
      ${s.items.some(isHSA)?line("HSA through payroll",fmt(1000-savHsa),`Saves ${fmt(savHsa)}, including Social Security and Medicare; tax-free for medical costs`):""}
      ${line("Roth 401(k)",fmt(1000),"No tax saved now; tax-free when you take it out")}
    </tbody></table></div>
    <p class="note" style="margin:0">For ${y}, from your projected income: ${fmt0(tx)} federal taxable. Rates are for the next dollar, so a big change (like a bonus) can cross into the next bracket. Your 401(k) takes its ${pc(Math.round((kPre+kRoth)*200)/200)} of any extra pay; that's your savings, not tax.${hr?` Overtime is figured at 1.5 × ${fmt(hr)} an hour.`:""}</p>`;
  setSum("keep",`<strong>${pc(payR)}</strong> tax on your next dollar`);
  sec.hidden=false;
}
/* Where your money flows: gross pay (plus employer money) split into take-home, savings, taxes, benefits and other deductions */
function renderFlow(m,y){
  const sec=document.querySelector('section[data-k="flow"]');if(state.tab!=="year"||!m.latest){sec.hidden=true;return}
  const P=["check","year","all"].includes(state.flowP)?state.flowP:"year";document.querySelectorAll("#flowSeg [data-flow]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.flow===P)));
  const ck=state.mode==="cur"?(chosenCheck(m)||m.latest):m.latest,yrs=[...new Set(state.stubs.map(s=>+s.payDate.slice(0,4)))];
  const V=p=>P==="check"?ck.items.filter(p).reduce((a,i)=>a+(+i.cur||0),0):P==="year"?m.val(p,"ytd"):yrs.reduce((a,yy)=>a+model(yy).val(p,"ytd"),0);
  const gross=V(i=>i.sec==="earnings");if(!(gross>0)){sec.hidden=true;return}
  const tx=[["Federal",V(isFed),"--c-fed"],["Social Security",V(isSS),"--c-fica"],["Medicare",V(isMedi),"--c-fica"],["Ohio",V(isOH),"--c-state"],["School district",V(isSD),"--c-state"],["City",V(isCityTax),"--c-state"]];
  const txAll=V(i=>i.sec==="taxes");tx.push(["Other taxes",txAll-tx.reduce((a,x)=>a+x[1],0),"--c-state"]);
  const hl=re=>V(i=>isHealthEE(i)&&re.test(i.label)),mdc=hl(/MED/i),den=hl(/DENT/i),vis=hl(/VIS/i);
  const bn=[["Medical",mdc,"--c-health"],["Dental",den,"--c-health"],["Vision",vis,"--c-health"],["Other insurance",V(isHealthEE)-mdc-den-vis,"--c-health"],["Health FSA",V(isFSA),"--c-fsa"]];
  const sv=[["Your 401(k)",V(isPreRet),"--c-k-you"],["Your Roth 401(k)",V(isRoth),"--c-k-roth"],["Your HSA",V(isHSA),"--c-er-hsa"]];
  const erK=V(isErRet),erH=V(isHSAer),er=[["Employer 401(k)",erK,"--c-k-match"],["Employer HSA",erH,"--c-k-match"]];
  const ded=V(i=>i.sec==="pretax"||i.sec==="posttax"),known=[...bn,...sv].reduce((a,x)=>a+x[1],0),loan=V(isLoan),chd=V(isChild);
  const ot=[["401(k) loan",loan,"--c-loan"],["Child support",chd,"--c-child"],["Other deductions",ded-known-loan-chd,"--c-other"]];
  const keep=a=>a.filter(x=>x[1]>0.5),take=gross-txAll-ded;
  const mids=[["Take-home",[["Take-home",take,"--c-net"]],"--c-net",true],["Savings",keep(sv).concat(keep(er)),"--c-ret"],["Taxes",keep(tx),"--c-fed"],["Benefits",keep(bn),"--c-health"],["Other",keep(ot),"--c-other"]]
    .map(([n,ch,c,leaf])=>({n,ch,c,leaf,v:ch.reduce((a,x)=>a+x[1],0)})).filter(x=>x.v>0.5);
  const ERT=keep(er).reduce((a,x)=>a+x[1],0),lefts=[{n:P==="check"?"Gross pay":"Gross pay",v:gross,c:"--c-gross"}].concat(ERT>0.5?[{n:"From your employer",v:ERT,c:"--c-k-match"}]:[]);
  const el=$("flowChart"),W=Math.max(320,Math.round(el.clientWidth||640)),nw=10,x0=2,x1=Math.round(W*(W<520?0.3:0.36)),x2=Math.round(W*(W<520?0.5:0.6)),gap=8;
  const totL=lefts.reduce((a,x)=>a+x.v,0),HB=Math.max(300,Math.min(460,W*0.8)),k=(HB-gap*4)/totL;
  /* right column: each item gets at least a label's height */
  const rights=[];mids.forEach(mm=>{if(!mm.leaf)mm.ch.forEach(([n,v,c])=>rights.push({n,v,c,mid:mm}))});
  let yR=0;rights.forEach(r=>{r.h=Math.max(1.5,r.v*k);const slot=Math.max(r.h,14);r.y=yR+(slot-r.h)/2;r.ly=yR+slot/2;yR+=slot+3});
  let yM=0;mids.forEach(mm=>{mm.h=mm.v*k;mm.y=yM;yM+=Math.max(mm.h,16)+gap});
  /* line the middle column up with its children on the right when the right side is taller */
  mids.forEach(mm=>{if(mm.leaf)return;const rs=rights.filter(r=>r.mid===mm);if(!rs.length)return;const c=(rs[0].y+rs[rs.length-1].y+rs[rs.length-1].h)/2;mm.y=Math.max(mm.y,c-mm.h/2)});
  for(let i=1;i<mids.length;i++){const p=mids[i-1];mids[i].y=Math.max(mids[i].y,p.y+Math.max(p.h,16)+gap)}
  let yL=0;lefts.forEach(l=>{l.h=l.v*k;l.y=yL;yL+=l.h+gap*3});
  const H=Math.ceil(Math.max(yR,...mids.map(mm=>mm.y+mm.h),yL))+6;
  const band=(xa,ya,ha,xb,yb,hb,c,o)=>{const mx=(xa+xb)/2;return`<path d="M${xa} ${ya}C${mx} ${ya} ${mx} ${yb} ${xb} ${yb}L${xb} ${yb+hb}C${mx} ${yb+hb} ${mx} ${ya+ha} ${xa} ${ya+ha}Z" fill="var(${c})" opacity="${o}"/>`};
  let g="";
  /* left → middle: gross fills every middle node except the employer's share of savings, which comes from the employer node */
  let gy=lefts[0].y;mids.forEach(mm=>{const fromG=mm.n==="Savings"?mm.v-ERT:mm.v;if(fromG<=0.5)return;const h=fromG*k;g+=band(x0+nw,gy,h,x1,mm.y,h,mm.c,.32);gy+=h});
  if(lefts[1]){const sv2=mids.find(mm=>mm.n==="Savings");if(sv2){const h=ERT*k;g+=band(x0+nw,lefts[1].y,h,x1,sv2.y+sv2.h-h,h,"--c-k-match",.4)}}
  /* middle → right */
  mids.forEach(mm=>{if(mm.leaf)return;let my=mm.y;rights.filter(r=>r.mid===mm).forEach(r=>{const h=r.v*k;g+=band(x1+nw,my,h,x2,r.y,r.h,r.c,.3);my+=h})});
  const rect=(x,yy,h,c)=>`<rect x="${x}" y="${yy.toFixed(1)}" width="${nw}" height="${Math.max(1.5,h).toFixed(1)}" rx="2" fill="var(${c})"/>`;
  lefts.forEach(l=>g+=rect(x0,l.y,l.h,l.c));mids.forEach(mm=>g+=rect(x1,mm.y,mm.h,mm.c));rights.forEach(r=>g+=rect(x2,r.y,r.h,r.c));
  const pc=v=>(v/gross*100).toFixed(v/gross<0.1?1:0)+"%",amt=v=>W<480?kfmt(v):fmt0(v);
  rights.forEach(r=>g+=`<text class="fl-lab" x="${x2+nw+5}" y="${(r.ly+4).toFixed(1)}">${esc(r.n)} <tspan class="v">${amt(r.v)} · ${pc(r.v)}</tspan></text>`);
  mids.forEach(mm=>{const cy=mm.y+Math.max(mm.h,16)/2,lx=x1+nw+5;g+=mm.leaf?`<text class="fl-lab mid" x="${lx}" y="${(cy-12).toFixed(1)}">${mm.n}</text><text class="fl-lab" x="${lx}" y="${(cy+3).toFixed(1)}"><tspan class="v">${amt(mm.v)}</tspan></text><text class="fl-lab" x="${lx}" y="${(cy+18).toFixed(1)}"><tspan class="v">${pc(mm.v)}</tspan></text>`
    :`<text class="fl-lab mid" x="${lx}" y="${(cy+4).toFixed(1)}">${mm.n}</text>`});
  lefts.forEach(l=>{const cy=l.y+l.h/2;g+=`<text class="fl-lab mid" x="${x0+nw+5}" y="${(cy-3).toFixed(1)}">${l.n==="Gross pay"?"Gross":"Employer"}</text><text class="fl-lab" x="${x0+nw+5}" y="${(cy+12).toFixed(1)}"><tspan class="v">${amt(l.v)}</tspan></text>`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Where your gross pay goes: ${mids.map(mm=>`${mm.n} ${fmt0(mm.v)}`).join(", ")}">${g}</svg>`;
  const when=P==="check"?`your ${nice(ck.payDate)}${isExtra(ck)?" extra":""} check`:P==="year"?`${y} so far`:`${Math.min(...yrs)}–${Math.max(...yrs)}, every stub loaded`;
  $("flowD").textContent=`For ${when}. Percents are of gross pay. ${ERT>0.5?`Your employer's ${fmt0(ERT)} goes straight into your savings on top of your pay. `:""}Taxable benefits like group life insurance are left out, since they aren't cash.`;
  setSum("flow",`<strong>${pc(take)}</strong> to take-home · <strong>${pc(mids.find(x=>x.n==="Taxes")?.v||0)}</strong> to taxes`);
  sec.hidden=false;
}
$("flowSeg").addEventListener("click",e=>{const b=e.target.closest("[data-flow]");if(!b)return;state.flowP=b.dataset.flow;const y=state.year;renderFlow(model(y),y)});
/* Year-to-date race: each year's running total, check by check, on the same Jan–Dec axis */
function renderRace(m,y){
  const sec=document.querySelector('section[data-k="race"]');if(state.tab!=="year"||!m.latest){sec.hidden=true;return}
  const key=state.raceKey==="gross"?"gross":"net",val=s=>key==="net"?(s.net?+s.net.cur||0:0):s.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+(+i.cur||0),0);
  document.querySelectorAll("#raceSeg [data-race]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.race===key)));
  const doy=iso=>{const d=dObj(iso);return(d-new Date(d.getFullYear(),0,1))/864e5};
  const years=[...new Set(state.stubs.map(s=>+s.payDate.slice(0,4)))].filter(v=>v<=y).sort((a,b)=>a-b);
  const lines=years.map(yr=>{let c=0;const pts=[[0,0]];sortStubs(state.stubs.filter(s=>s.payDate.startsWith(yr+""))).forEach(s=>{c+=val(s);pts.push([doy(s.payDate),c])});return{yr,pts,tot:c}}).filter(l=>l.pts.length>1);
  const cur=lines.find(l=>l.yr===y);if(!cur){sec.hidden=true;return}
  const prev=lines.find(l=>l.yr===y-1);
  /* the rest of this year, if the same check keeps coming */
  let proj=null;if(m.remaining&&m.reg){const per=key==="net"?(m.reg.net?m.reg.net.cur:0):m.reg.items.filter(i=>i.sec==="earnings").reduce((a,i)=>a+i.cur,0);let c=cur.tot;proj=[[cur.pts[cur.pts.length-1][0],c]];
    m.pds.filter(d=>d>m.latest.payDate).forEach(d=>{c+=per;proj.push([doy(d),c])});proj.push([365,c])}
  const el=$("raceChart"),W=Math.max(280,Math.round(el.clientWidth||640)),H=230,L=46,R=40,T=10,B=22,pw=W-L-R,ph=H-T-B;
  const hi=Math.max(...lines.map(l=>l.tot),proj?proj[proj.length-1][1]:0),st=niceStep(hi/4),mx=Math.ceil(hi/st)*st||st;
  const X=d=>L+d/365*pw,Yv=v=>T+ph-v/mx*ph;
  const path=pts=>pts.map((p,i)=>`${i?"H"+X(p[0]).toFixed(1)+"V":"M"+X(p[0]).toFixed(1)+" "}${Yv(p[1]).toFixed(1)}`).join("");
  let g="";for(let k=0;k<=Math.round(mx/st);k++){const v=st*k,yy=Yv(v).toFixed(1);g+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" class="gl"/><text x="${L-6}" y="${(+yy+4).toFixed(1)}" class="ax" text-anchor="end">${kfmt(v)}</text>`}
  const MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  MN.forEach((n,i)=>{if(W<520&&i%2)return;const d=doy(`2025-${String(i+1).padStart(2,"0")}-01`);g+=`<text x="${X(d+15).toFixed(1)}" y="${H-5}" class="ax" text-anchor="middle">${n}</text>`});
  lines.filter(l=>l!==cur&&l!==prev).forEach(l=>{g+=`<path d="${path(l.pts)}H${X(365).toFixed(1)}" class="race-old"/>`});
  if(prev)g+=`<path d="${path(prev.pts)}H${X(365).toFixed(1)}" class="race-prev"/>`;
  if(proj)g+=`<path d="${path(proj)}" class="race-proj"/>`;
  g+=`<path d="${path(cur.pts)}" class="race-cur"/>`;
  /* end labels, nudged apart */
  const labs=[cur,prev].filter(Boolean).map(l=>({l,y:Yv(l===cur&&proj?proj[proj.length-1][1]:l.tot)}));if(labs.length===2&&Math.abs(labs[0].y-labs[1].y)<13){const up=labs[0].y<labs[1].y?0:1;labs[up].y-=7;labs[1-up].y+=7}
  labs.forEach(o=>{g+=`<text x="${X(365)+4}" y="${(o.y+4).toFixed(1)}" class="race-lab ${o.l===cur?"cur":"prev"}">${o.l.yr}</text>`});
  /* marker at today's date (or the selected date), with both years' running totals */
  const lastD=cur.pts[cur.pts.length-1][0],at=(l,d)=>{let v=0;for(const p of l.pts){if(p[0]<=d+0.01)v=p[1];else break}return v};
  const mk=state.raceAt&&state.raceAt.y===y?state.raceAt.d:(m.remaining?lastD:365);
  g+=`<line x1="${X(mk).toFixed(1)}" x2="${X(mk).toFixed(1)}" y1="${T}" y2="${T+ph}" class="race-mk"/><circle cx="${X(mk).toFixed(1)}" cy="${Yv(at(cur,mk)).toFixed(1)}" r="4" class="race-dot"/>`+(prev?`<circle cx="${X(mk).toFixed(1)}" cy="${Yv(at(prev,mk)).toFixed(1)}" r="3.5" class="race-dot prev"/>`:"");
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Running ${key==="net"?"take-home":"gross"} pay by date, ${y} against earlier years">${g}<rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="transparent" id="raceHit" style="cursor:crosshair"/></svg>`;
  const lbl=d=>{const dt=new Date(2025,0,1+Math.round(d));return MN[dt.getMonth()]+" "+dt.getDate()};
  const word=key==="net"?"take-home":"gross pay";
  const a=at(cur,mk),b=prev?at(prev,mk):null,rank=lines.map(l=>({yr:l.yr,v:at(l,mk)})).sort((p,q)=>q.v-p.v),pos=rank.findIndex(r=>r.yr===y)+1;
  $("raceStats").innerHTML=`<div class="stat"><small>${y} ${word} by ${lbl(mk)}</small><b>${fmt0(a)}</b><small>${pos===1?"Best of":`#${pos} of`} ${lines.length} years at this date</small></div>`+
    (prev?`<div class="stat"><small>vs ${y-1} on the same date</small><b class="${a>=b?"up":"down"}">${a>=b?"+":"−"}${fmt0(Math.abs(a-b)).replace("$","$")}</b><small>${b>0?`${a>=b?"+":"−"}${Math.abs((a/b-1)*100).toFixed(1)}% · ${y-1}: ${fmt0(b)}`:""}</small></div>`:"")+
    (proj?`<div class="stat"><small>On pace for</small><b>${fmt0(proj[proj.length-1][1])}</b><small>by Dec 31 if checks stay the same${prev?` · ${y-1} ended at ${fmt0(prev.tot)}`:""}</small></div>`:"");
  $("raceLeg").innerHTML=`<span><i class="sw" style="background:var(--accent)"></i>${y}</span>${proj?`<span><i class="sw" style="background:transparent;border-top:2px dashed var(--accent);height:0;margin-top:6px"></i>Rest of ${y}</span>`:""}${prev?`<span><i class="sw" style="background:var(--info)"></i>${y-1}</span>`:""}${lines.length>2?`<span><i class="sw" style="background:var(--muted);opacity:.35"></i>Earlier years</span>`:""}`;
  $("raceD").textContent=`Each step is a check; bonus checks are the big jumps. Tap the chart to compare any date.`;
  setSum("race",prev?`${a>=b?"Ahead of":"Behind"} ${y-1} by <strong>${fmt0(Math.abs(a-b))}</strong>`:`<strong>${fmt0(a)}</strong> so far`);
  sec.hidden=false;
}
$("raceSeg").addEventListener("click",e=>{const b=e.target.closest("[data-race]");if(!b)return;state.raceKey=b.dataset.race;render()});
$("raceChart").addEventListener("click",e=>{const r=e.target.closest("#raceHit");if(!r)return;const svg=r.ownerSVGElement,bb=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,x=(e.clientX-bb.left)*vb.width/bb.width;
  const L=46,R=40,pw=vb.width-L-R,d=Math.max(0,Math.min(365,(x-L)/pw*365));const y=state.year;state.raceAt={y,d};renderRace(model(y),y)});
/* The app's Ohio and school district estimate for a year (same math as the Ohio & local panel) */
function ohEst(m,y){const LY=(state.settings.loc||{}).y||{},locAt=k=>{const ys=Object.keys(LY).map(Number).filter(x=>x<=y&&LY[x]&&LY[x][k]!=null).sort((a,b)=>b-a);return ys.length?LY[ys[0]][k]:null};
  const st=taxIn(y),f="proj",earn=m.val(i=>i.sec==="earnings"||i.sec==="taxable",f),box1=earn-m.val(i=>i.sec==="pretax",f);
  const se=Math.max(0,+st.seProfit||0),oth=Math.max(0,+st.otherInc||0),seTax=se>=400?se*.9235*.153:0,fagi=box1+oth+se-seTax/2,bid=Math.min(se,250000),ex=ohExempt(fagi);
  const ohT=ohioTax(y,Math.max(0,fagi-bid-ex)),ohW=m.val(isOH,f),sdW=m.val(isSD,f),sdR0=locAt("sdRate"),sdRate=sdR0!=null?+sdR0:(sdW>0&&box1>0?Math.round(sdW/box1*400)/4:null);
  const sdT=sdRate!=null?(locAt("sdBase")==="earned"?box1+se*.9235:Math.max(0,fagi-ex))*sdRate/100:null;return{ohT,ohW,sdT,sdW}}

/* Your returns vs. the app: totals from the Tax History export, next to what this app estimates for the same year */
function renderReturns(){
  const sec=document.querySelector('section[data-k="returns"]');if(state.tab!=="taxes"){sec.hidden=true;return}sec.hidden=false;
  const R=state.settings.ret||{},ys=Object.keys(R).map(Number).filter(y=>state.stubs.some(s=>s.payDate.startsWith(y+""))).sort((a,b)=>b-a);
  $("retClear").hidden=!Object.keys(R).length;
  if(!ys.length){$("retOut").innerHTML="";setSum("returns",Object.keys(R).length?"No matching years":"Not loaded");return}
  const keepL=LIM,keepS=SSR,res=v0=>{if(v0==null)return"—";const v=Math.round(v0);return`<span class="${Math.abs(v)<1?"":v>0?"up":"down"}">${v>0?"+":v<0?"−":""}${fmt0(Math.abs(v))}</span>`},dd=(a,b)=>a==null||b==null?"":`<small class="sub">${Math.abs(a-b)<50?"matches":`${fmt0(Math.abs(b-a))} ${b>a?"high":"low"}`}</small>`;
  const rows=[],miss=[];
  for(const y of ys){const r=R[y];LIM=limFor(y);SSR=LIM.ssRate||.062;const m=model(y);if(!m.latest)continue;const T=taxCalc(m),O=ohEst(m,y);
    const appRes=-T.gap,fedOK=!r.joint;
    if(fedOK&&r.fedResult!=null)miss.push(Math.abs(appRes-r.fedResult));
    const why=[];if(!fedOK)why.push("Filed jointly; the app figures Single, so federal isn't comparable.");
    else{if(r.agi!=null&&Math.abs(r.agi-T.agi)>1000)why.push(`Your return's income (AGI ${fmt0(r.agi)}) is ${fmt0(Math.abs(r.agi-T.agi))} ${r.agi>T.agi?"more":"less"} than the app knows of${r.agi>T.agi?`; add it as other or side-business income for ${y} in Withholding`:""}.`);
      if(r.taxable!=null&&r.agi!=null&&Math.abs((r.agi-r.taxable)-(T.agi-T.taxable))>1000&&(r.agi-r.taxable)>(T.agi-T.taxable))why.push(`Your deductions were ${fmt0((r.agi-r.taxable)-(T.agi-T.taxable))} bigger than the standard deduction the app uses (itemizing or other deductions).`);
      if(r.fedTax!=null&&Math.abs(r.fedTax-T.total)>200&&!why.length)why.push(r.fedTax<T.total?"Credits on the return that the app doesn't know about.":"Other taxes on the return that the app doesn't know about.")}
    if(r.fedWH!=null&&Math.abs(r.fedWH-T.withheld)>50)why.push(`Withholding the app knows of is ${fmt0(Math.abs(r.fedWH-T.withheld))} ${T.withheld<r.fedWH?"less":"more"} than the return; ${T.withheld<r.fedWH?`tax held from a 1099-R (like a 401(k) withdrawal) goes in Other withholding, or ${y}'s last stub may be missing`:"the return may count a W-2 the stubs don't"}.`);
    rows.push({y,r,T,O,appRes,why})}
  LIM=keepL;SSR=keepS;
  const tbl=(lab,f)=>`<tr><td>${lab}</td>${rows.map(o=>`<td class="n">${f(o)}</td>`).join("")}</tr>`;
  const avg=miss.length?miss.reduce((a,b)=>a+b,0)/miss.length:null;
  $("retOut").innerHTML=(avg!=null?`<div class="statline"><div class="stat"><small>Federal refund or owed: app vs. return</small><b>${avg<100?"Within ":"Off by "}${fmt0(avg)}</b><small>average miss over ${miss.length} year${miss.length>1?"s":""}</small></div></div>`:"")+
    `<div class="tbl-wrap"><table class="ret"><thead><tr><th></th>${rows.map(o=>`<th class="n">${o.y}${o.r.joint?"*":""}</th>`).join("")}</tr></thead><tbody>
    <tr class="sec"><td colspan="${rows.length+1}">Federal</td></tr>
    ${tbl("Tax, return",o=>fmt0(o.r.fedTax))}${tbl("Tax, app",o=>fmt0(o.T.total)+dd(o.r.fedTax,o.T.total))}
    ${tbl("Withheld, return",o=>o.r.fedWH!=null?fmt0(o.r.fedWH):"—")}${tbl("Withheld, app",o=>fmt0(o.T.withheld)+dd(o.r.fedWH,o.T.withheld))}
    ${tbl("Result, return",o=>res(o.r.fedResult))}${tbl("Result, app",o=>res(o.appRes))}
    <tr class="sec"><td colspan="${rows.length+1}">Ohio</td></tr>
    ${tbl("Tax, return",o=>fmt0(o.r.ohTax))}${tbl("Tax, app",o=>o.O.ohT!=null?fmt0(o.O.ohT)+dd(o.r.ohTax,o.O.ohT):"—")}
    ${tbl("Result, return",o=>res(o.r.ohRes))}${tbl("Result, app",o=>o.O.ohT!=null?res(o.O.ohW-o.O.ohT):"—")}
    <tr class="sec"><td colspan="${rows.length+1}">School district</td></tr>
    ${tbl("Tax, return",o=>o.r.sdTax!=null?fmt0(o.r.sdTax)+(o.r.sdEst?"*":""):"—")}${tbl("Tax, app",o=>o.O.sdT!=null?fmt0(o.O.sdT)+dd(o.r.sdTax,o.O.sdT):"—")}
    ${tbl("Result, return",o=>res(o.r.sdRes))}${tbl("Result, app",o=>o.O.sdT!=null?res(o.O.sdW-o.O.sdT):"—")}
    </tbody></table></div>`+
    `<div class="btnrow"><button type="button" class="btn small" id="retFill">Fill in from my returns</button></div><p class="note" style="margin:0">Sets each year's side-business profit, other income (like a 401(k) withdrawal), itemized deductions, credits, other taxes (like the 10% early-withdrawal tax) and other withholding (like tax held from a 1099-R) from your returns, so the app's figures line up. ${new Date().getFullYear()} then starts from last year's deductions and credits.</p>`+
    rows.filter(o=>o.why.length).map(o=>`<p class="note" style="margin:0"><b>${o.y}:</b> ${o.why.join(" ")}</p>`).join("")+
    `<p class="note" style="margin:0">+ is a refund, − is owed. The app's figures use each year's stubs and what you entered under Withholding and Ohio &amp; local for that year.${rows.some(o=>o.r.joint)?" * filed jointly.":""}${rows.some(o=>o.r.sdEst)?" School district marked * is an estimate in Tax History.":""}</p>`;
  setSum("returns",avg!=null?`Federal estimate ${avg<100?"within":"off by"} <strong>${fmt0(avg)}</strong> on average`:`${ys.length} years loaded`);
}
$("retFile").addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const msg=$("retMsg");
  let d;try{d=JSON.parse(await f.text())}catch(_){msg.textContent="That file isn't valid JSON.";return}
  if(!d||d.app!=="Tax History"||!d.years||typeof d.years!=="object"){msg.textContent="That doesn't look like a Tax History export, so nothing was changed.";return}
  const n=v=>typeof v==="number"&&isFinite(v)?v:null,out={};
  let joint=[];for(const[y,v]of Object.entries(d.years)){if(!/^\d{4}$/.test(y)||!v)continue;if(v.joint){joint.push(y);continue}const oh=v.oh||{},sd=v.sd||{};
    out[y]={fedTax:n(v.fedTax),fedWH:n(v.fedWH),fedResult:n(v.fedResult),agi:n(v.agi),taxable:n(v.taxable),joint:!!v.joint,ohTax:n(oh.tax),ohRes:n(oh.result),sdTax:n(sd.tax),sdRes:n(sd.result),sdEst:!!sd.est,bizGross:n((v.c||{}).gross),bizRet:n((v.c||{}).returns),bizNet:n((v.c||{}).net)}}
  joint=joint.sort();const jt=joint.length?` Left out ${joint.join(", ")}: filed jointly, and the app figures Single.`:"";
  if(!Object.keys(out).length){msg.textContent=joint.length?`Every year in that file was filed jointly, so nothing was loaded.`:"No tax years found in that file.";return}
  state.settings.ret=out;save();const ks=Object.keys(out);msg.textContent=`Loaded ${ks.length} tax year${ks.length>1?"s":""} (${Math.min(...ks)}–${Math.max(...ks)}).${jt}`;render()});
document.addEventListener("click",e=>{if(!e.target.closest("#retFill"))return;
  const R=state.settings.ret||{},ys=Object.keys(R).map(Number).filter(y=>!R[y].joint&&state.stubs.some(s=>s.payDate.startsWith(y+"")));if(!ys.length)return;
  if(!confirm(`Set side-business profit, other income, itemized deductions, credits, other taxes and other withholding for ${ys.join(", ")} from your returns? Anything you typed for those years in those boxes is replaced.`))return;
  const keepL=LIM,keepS=SSR,T=state.settings.tax=state.settings.tax||{},notes=[];
  for(const y of ys){const r=R[y];LIM=limFor(y);SSR=LIM.ssRate||.062;const m=model(y);if(!m.latest)continue;const cur=Object.assign({},taxIn(y));
    if(r.bizNet!=null){const g=r.bizGross!=null?r.bizGross-(r.bizRet||0):Math.max(0,r.bizNet);cur.seInc=Math.round(g*100)/100;cur.seExp=Math.round((g-r.bizNet)*100)/100;cur.seProfit=Math.max(0,r.bizNet)}
    const base={seProfit:cur.seProfit||0,otherInc:0,itemDed:0,credits:0};
    if(r.agi!=null){const a0=taxCalc(m,base).agi;cur.otherInc=Math.max(0,Math.round(r.agi-a0))}
    const b1=Object.assign({},base,{otherInc:cur.otherInc||0});
    if(r.agi!=null&&r.taxable!=null){const t1=taxCalc(m,b1),need=r.agi-r.taxable-t1.qbi;cur.itemDed=need>LIM.std+1?Math.round(need):0}
    const b2=Object.assign({},b1,{itemDed:cur.itemDed||0});
    if(r.fedTax!=null){const t2=taxCalc(m,Object.assign({},b2,{otherTax:0})),c=Math.round(t2.total-r.fedTax);cur.credits=c>0?c:0;cur.otherTax=c<0?-c:0}
    if(r.fedWH!=null){const t3=taxCalc(m,Object.assign({},b2,{otherWH:0,estPaid:0})),w=Math.round(r.fedWH-t3.withheld);cur.otherWH=w>0?w:0;if(w<-50)notes.push(`${y}: your stubs show ${fmt0(-w)} more withheld than the return`)}
    T[y]=cur}
  LIM=keepL;SSR=keepS;save();$("retMsg").textContent=`Filled in ${ys.join(", ")}.`+(notes.length?` Not covered: ${notes.join("; ")}.`:"");render()});
$("retClear").addEventListener("click",()=>{if(!confirm("Remove the tax return totals from this app?"))return;delete state.settings.ret;save();$("retMsg").textContent="Removed.";render()});
function renderOhio(m,y){
  const sec=document.querySelector('section[data-k="ohtax"]');if(state.tab!=="taxes"||!m.latest){sec.hidden=true;return}
  /* rates are set from a year forward (people move); "paid" is for one year only */
  const LY=(state.settings.loc||{}).y||{},locAt=k=>{const ys=Object.keys(LY).map(Number).filter(x=>x<=y&&LY[x]&&LY[x][k]!=null).sort((a,b)=>b-a);return ys.length?{v:LY[ys[0]][k],from:ys[0]}:null};
  const loc={sdRate:locAt("sdRate")?.v,sdBase:locAt("sdBase")?.v,cityRate:locAt("cityRate")?.v,cityCredit:locAt("cityCredit")?.v},paid={city:(LY[y]||{}).cityPaid},st=taxIn(y),setFrom=["sdRate","sdBase","cityRate","cityCredit"].map(locAt).filter(Boolean).map(x=>x.from);
  const f="proj",earn=m.val(i=>i.sec==="earnings"||i.sec==="taxable",f),box1=earn-m.val(i=>i.sec==="pretax",f),medW=earn-m.val(isSec125,f);
  const se=Math.max(0,+st.seProfit||0),oth=Math.max(0,+st.otherInc||0),seTax=se>=400?se*.9235*.153:0;
  const fagi=box1+oth+se-seTax/2,bid=Math.min(se,250000),ohAGI=fagi-bid,ex=ohExempt(fagi),ohBase=Math.max(0,ohAGI-ex);
  const ohT=ohioTax(y,ohBase),ohW=m.val(isOH,f);
  /* school district rate: what you entered, or what this year's withholding works out to */
  const sdW=m.val(isSD,f),sdInf=sdW>0&&box1>0?Math.round(sdW/box1*400)/4:null,sdRate=loc.sdRate!=null?+loc.sdRate:sdInf,sdBase=loc.sdBase==="earned"?"earned":"trad";
  const sdTaxable=sdBase==="earned"?box1+se*.9235:Math.max(0,fagi-ex),sdT=sdRate!=null?sdTaxable*sdRate/100:null;
  const cityRate=loc.cityRate!=null?+loc.cityRate:null,cityCr=Math.min(100,Math.max(0,+loc.cityCredit||0)),workW=m.val(isCityTax,f),cityPaid=+paid.city||0;
  const cityWages=medW+se,cityGross=cityRate?cityWages*cityRate/100:0,cityT=cityRate!=null?Math.max(0,cityGross-Math.min(workW,cityGross)*cityCr/100):null;
  [["sdRate",sdRate!=null?String(sdRate):""],["cityRate",cityRate!=null?String(cityRate):""],["cityCredit",loc.cityCredit!=null?String(loc.cityCredit):""],["cityPaid",paid.city!=null?String(paid.city):""]].forEach(([id,v])=>{const el=$(id);if(document.activeElement!==el)el.value=v});
  $("sdBase").value=sdBase;
  const rows=[];
  if(ohT!=null)rows.push(["Ohio income tax",ohT,ohW,`${fmt0(ohBase)} after the ${fmt0(ex)} exemption${bid?` and ${fmt0(bid)} business income deduction`:""}`]);
  if(sdT!=null)rows.push(["School district",sdT,sdW,`${sdRate}% of ${fmt0(sdTaxable)} (${sdBase==="earned"?"earned income":"traditional"} base)`]);
  if(cityT!=null&&cityRate>0)rows.push(["City you live in",cityT,cityPaid,`${cityRate}% of ${fmt0(cityWages)}${workW>0&&cityCr?` minus ${cityCr}% credit for ${fmt0(workW)} paid where you work`:""}${cityPaid?" · paid so far":""}`]);
  const diff=r=>r[2]-r[1],tot=rows.reduce((a,r)=>a+diff(r),0);
  $("ohTbl").innerHTML=rows.length?`<thead><tr><th>${y}</th><th class="n">Owed</th><th class="n">${m.remaining?"Withheld*":"Withheld"}</th><th class="n">Refund / owe</th></tr></thead><tbody>`+
    rows.map(r=>{const d=diff(r);return`<tr class="ohr"><td>${r[0].replace("Ohio income tax","Ohio").replace("City you live in","City")}</td><td class="n">${fmt0(r[1])}</td><td class="n">${fmt0(r[2])}</td><td class="n ${Math.abs(d)<25?"":d>0?"up":"down"}">${Math.abs(d)<0.5?"$0":(d>0?"+":"−")+fmt0(Math.abs(d))}</td></tr><tr class="ohd"><td colspan="4">${esc(r[3])}</td></tr>`}).join("")+
    (rows.length>1?`<tr class="total"><td>All</td><td class="n">${fmt0(rows.reduce((a,r)=>a+r[1],0))}</td><td class="n">${fmt0(rows.reduce((a,r)=>a+r[2],0))}</td><td class="n ${tot>=0?"up":"down"}">${(tot>=0?"+":"−")+fmt0(Math.abs(tot))}</td></tr>`:"")+"</tbody>":"";
  /* what to do about a shortfall */
  const n=m.remaining,fx=[],live=n>0||y>=+todayISO.slice(0,4);
  for(const r of rows){const d=diff(r);if(d>-25||!live)continue;const short=-d;
    if(r[0]==="City you live in")fx.push(`<p><b>City:</b> about ${fmt0(short)} due when you file, since nothing is withheld for it. You can ask payroll to withhold it each check (${n?`about ${fmt0(Math.ceil(short/n))} for the ${n} paydays left`:"for next year"}), or pay quarterly estimates to the city.</p>`);
    else fx.push(`<p><b>${r[0]==="Ohio income tax"?"Ohio":"School district"}:</b> short about ${fmt0(short)}. ${n?`Adding about <b class="num">${fmt0(Math.ceil(short/n))}</b> per check of extra ${r[0]==="Ohio income tax"?"Ohio":"school district"} withholding (Ohio form IT 4) for the ${n} paydays left would cover it.`:"Next year, add extra withholding on Ohio form IT 4."}</p>`)}
  $("ohFix").innerHTML=fx.join("");
  $("ohNote").textContent=(ohT==null?`Ohio's tax tables before 2024 aren't built in, so Ohio isn't checked for ${y}. `:"")+
    (m.remaining?`*Withheld by Dec 31 if your checks stay the same; for the city, what you've paid. `:"")+(setFrom.length?`Rates you entered apply from ${Math.min(...setFrom)} on, until you change them in a later year. `:"Rates you enter apply to this year and later years. ")+`Single filer, no credits. Ohio starts from federal adjusted gross income; side-business profit gets Ohio's business income deduction (first $250,000). Cities tax wages before 401(k) (W-2 box 5) plus business profit; each city sets its own rate and its credit for tax paid to the city you work in. School district rate and base: look yours up with The Finder at tax.ohio.gov.${sdInf!=null&&loc.sdRate==null?` The ${sdInf}% shown is what your withholding works out to.`:""}`;
  setSum("ohtax",rows.length?`<strong>${(tot>=0?"+":"−")+fmt0(Math.abs(tot))}</strong> ${tot>=0?"refund":"owed"} for ${y}`:"Add your rates");
  sec.hidden=false}
{const locSet=(k,v)=>{const L=state.settings.loc=state.settings.loc||{},Y=(L.y=L.y||{})[state.year]=(L.y[state.year]||{});const t=String(v).trim();
    if(k==="sdBase")Y.sdBase=t;else if(t===""||!isFinite(+t))delete Y[k];else Y[k]=+t;
    save();keepPos(()=>render())};
  [["sdRate"],["cityRate"],["cityCredit"]].forEach(([k])=>$(k).addEventListener("change",e=>locSet(k,e.target.value)));
  $("sdBase").addEventListener("change",e=>locSet("sdBase",e.target.value));$("cityPaid").addEventListener("change",e=>locSet("cityPaid",e.target.value))}


/* ---------- Side business: what the profit costs in tax, Social Security credit, quarterly estimates ---------- */
function renderSide(m,y){
  const sec=document.querySelector('section[data-k="side"]');if(state.tab!=="taxes"||!m.latest){sec.hidden=true;return}
  const st=taxIn(y),inc=st.seInc!=null?+st.seInc:(+st.seProfit||0),exp=+st.seExp||0,se=Math.max(0,inc-exp),qeOn=state.settings.qe===true;
  [["seInc",st.seInc!=null||st.seProfit?String(inc):""],["seExp",st.seExp!=null?String(exp):""]].forEach(([id,v])=>{const el=$(id);if(document.activeElement!==el)el.value=v});
  $("qeSeg").querySelectorAll("[data-qe]").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.qe==="1")===qeOn)));
  if(!se){$("seStats").innerHTML="";$("seTbl").innerHTML="";$("seQe").innerHTML="";$("seNote").textContent="Enter what your photography business took in and spent this year. The profit flows into the federal check, the Ohio & local check and your Social Security earnings.";setSum("side","No business income entered");sec.hidden=false;return}
  const T=taxCalc(m),T0=taxCalc(m,{seProfit:0}),fedInc=(T.total-T.seTax)-(T0.total-T0.seTax),L=locFor(y,m),ssW=Math.min(m.val(i=>i.sec==="earnings"||i.sec==="taxable","proj")-m.val(isSec125,"proj"),limFor(y).ssBase);
  const nese=se>=400?se*.9235:0,ssPart=Math.min(nese,Math.max(0,limFor(y).ssBase-ssW))*.124,mdPart=nese*.029;
  const ohio=Math.max(0,se-250000)*.03,sd=L.sdRate?(L.sdBase==="earned"?nese:se-T.seTax/2)*L.sdRate/100:0,city=L.cityRate?se*L.cityRate/100:0;
  const rows=[["Social Security (12.4%)",ssPart,ssPart<nese*.124-.5?"only up to the yearly cap, after your wages":"on 92.35% of profit"],["Medicare (2.9%)",mdPart,"on 92.35% of profit"],["Federal income tax",fedInc,`at your ${Math.round(T.top*100)}% bracket, after deducting half the self-employment tax`],["Ohio",ohio,se<=250000?"$0: business income deduction covers the first $250,000":"3% above $250,000"]];
  if(L.sdRate)rows.push(["School district",sd,`${L.sdRate}% (${L.sdBase==="earned"?"earned income":"traditional"} base)`]);
  if(L.cityRate)rows.push(["City you live in",city,`${L.cityRate}% of profit`]);
  const tot=rows.reduce((a,r)=>a+r[1],0),rate=tot/se;
  $("seStats").innerHTML=`<div class="stat"><small>Profit</small><b>${fmt0(se)}</b><small>${fmt0(inc)} in − ${fmt0(exp)} expenses</small></div><div class="stat"><small>Tax on it</small><b>${fmt0(tot)}</b><small>set aside about ${Math.ceil(rate*100)}% of profit</small></div>`;
  $("seTbl").innerHTML=`<tbody>`+rows.map(r=>`<tr class="ohr"><td>${r[0]}</td><td class="n">${fmt0(r[1])}</td></tr><tr class="ohd"><td colspan="2">${esc(r[2])}</td></tr>`).join("")+`<tr class="total"><td>Total</td><td class="n">${fmt0(tot)}</td></tr></tbody>`;
  /* quarterly estimates */
  const due=[[`${y}-04-15`,"Apr 15"],[`${y}-06-15`,"Jun 15"],[`${y}-09-15`,"Sep 15"],[`${y+1}-01-15`,`Jan 15, ${y+1}`]],left=due.filter(d=>d[0]>=todayISO),short=Math.max(0,T.gap);
  $("seQe").innerHTML=qeOn?(short<1000?`<p>Your withholding covers the federal tax, including the business, within $1,000, so no estimated payments are needed for ${y}.</p>`:
      `<p>Federal tax not covered by withholding: about <b class="num">${fmt0(short)}</b>. ${left.length?`Pay about <b class="num">${fmt0(Math.ceil(short/left.length))}</b> by ${left.map(d=>d[1]).join(", ")} (IRS Direct Pay).`:"All of this year's due dates have passed; it's due when you file."}</p>`)+
      `<p class="muted">No underpayment penalty if withholding plus estimates cover 100% of last year's tax (110% if income was over $150,000), or you owe less than $1,000.</p>`:
    `<p>Reminders are off. Without estimated payments, cover the business tax with extra withholding instead: the W-4 fix-it in the federal check already includes it. Withholding counts as if paid evenly through the year, so adding it late in the year still avoids the penalty.</p>`;
  const ssAdd=Math.max(0,Math.min(nese,limFor(y).ssBase-ssW));
  $("seNote").textContent=`Social Security: adds ${fmt0(ssAdd)} to your ${y} earnings (92.35% of profit, up to the cap after your wages), which counts toward your benefit.${ssAdd<nese-1?" Your wages already reach the cap, so the rest doesn't count.":""} Profit is income minus expenses, as on Schedule C. The federal figure already includes the 20% qualified business income deduction.`;
  setSum("side",`<strong>${fmt0(se)}</strong> profit · ${fmt0(tot)} tax on it`);
  sec.hidden=false}
{const seSet=(k,v)=>{const t=state.settings.tax=state.settings.tax||{},cur=Object.assign({},taxIn(state.year)),x=String(v).trim();
    if(x===""||!isFinite(+x))delete cur[k];else cur[k]=+x;
    const inc=cur.seInc!=null?+cur.seInc:0,exp=+cur.seExp||0;cur.seProfit=Math.max(0,inc-exp);t[state.year]=cur;save();keepPos(()=>render())};
  $("seInc").addEventListener("change",e=>seSet("seInc",e.target.value));$("seExp").addEventListener("change",e=>seSet("seExp",e.target.value));
  $("qeSeg").addEventListener("click",e=>{const b=e.target.closest("[data-qe]");if(!b)return;state.settings.qe=b.dataset.qe==="1";save();keepPos(()=>render())})}

/* ---------- Bonus history: target bonus opportunity, payout %, and the check it was paid on ---------- */
/* years 2020 and earlier without entered figures: target = 7.5% of base when the year's base pay is under $100,000, 10% otherwise;
   base = pay without bonus or overtime; every bonus counts toward the year it was paid */
const VCP_AUTO_LAST=2020;
function vcpAuto(V){const pays=[];state.stubs.forEach(s=>s.items.forEach(i=>{if(isBonusE(i)&&(+i.cur||0)>0.005){const y=+s.payDate.slice(0,4);pays.push({py:y,d:s.payDate,v:+i.cur})}}));
  const ys=[...new Set(state.stubs.map(s=>+s.payDate.slice(0,4)))].filter(y=>y<=VCP_AUTO_LAST&&!V[y]);
  return ys.map(y=>{const m=model(y);if(m.partial)return null;const gross=m.val(i=>i.sec==="earnings","ytd"),base=m.val(i=>i.sec==="earnings"&&!isBonusE(i)&&!isOTe(i),"ytd");
    const tPct=base<100000?7.5:10,tgt=base*tPct/100,mine=pays.filter(p=>p.py===y).sort((a,b)=>a.d<b.d?-1:1);
    const amt=mine.reduce((a,p)=>a+p.v,0);return{y,base,gross,tPct,tgt,pay:tgt>0?Math.round(amt/tgt*1000)/10:0,amt,paid:mine.length?amt:null,paidOn:mine.length?mine[0].d:null,paidAll:mine.map(p=>p.d),other:0,auto:true}}).filter(Boolean)}
const vpct=p=>Number.isInteger(p)?String(p):p.toFixed(1);
function vcpRows(){const V=state.settings.vcp||{};return vcpAuto(V).concat(Object.keys(V).map(Number).sort((a,b)=>a-b).map(y=>{const v=V[y],base=+v.base||0,tgt=v.tPct!=null?base*v.tPct/100:+v.tAmt||0,amt=tgt*(+v.pay||0)/100;
  const bs=yearStubs(y).flatMap(s=>s.items.filter(i=>isBonusE(i)&&(+i.cur||0)>0.005).map(i=>({d:s.payDate,v:+i.cur})));
  const hit=bs.find(b=>Math.abs(b.v-amt)<=Math.max(1,amt*0.002)),other=bs.filter(b=>b!==hit).reduce((a,b)=>a+b.v,0);
  return{y,base,tPct:v.tPct,tAmt:v.tAmt,tgt,pay:+v.pay||0,amt,paidOn:hit?hit.d:null,paid:hit?hit.v:null,other}})).sort((a,b)=>a.y-b.y)}
/* typical bonus: latest target x average payout over the years with the same kind of target (fixed $ or % of base) as the latest */
function vcpTypical(){const R=vcpRows().filter(r=>r.tgt>0&&!r.auto);if(!R.length)return null;const last=R[R.length-1],same=R.filter(r=>(r.tPct!=null)===(last.tPct!=null)),avg=same.reduce((a,r)=>a+r.pay,0)/same.length;return{tgt:last.tgt,avg,amt:last.tgt*avg/100,n:same.length,fixed:last.tPct==null}}
function renderVcp(){
  const R=vcpRows(),cur=+todayISO.slice(0,4);
  {const el=$("vcpIn");if(document.activeElement!==el){const V=state.settings.vcp||{};el.value=Object.keys(V).sort().reverse().map(y=>{const v=V[y];return`${y} ${v.base} ${v.tPct!=null?v.tPct+"%":v.tAmt} ${v.pay}`}).join("\n")}}
  if(!R.length){$("vcpStats").innerHTML="";$("vcpBars").innerHTML="";$("vcpTbl").innerHTML="";$("vcpNote").textContent="Add each year's bonus-eligible base, target bonus and payout % below to compare what you were paid with your target.";$("vcpBox").open=true;setSum("yoyVcp","Add your bonus history");return}
  const avg=R.reduce((a,r)=>a+r.pay,0)/R.length,last=R[R.length-1],best=R.reduce((a,r)=>r.pay>a.pay?r:a,R[0]),T=vcpTypical();
  $("vcpStats").innerHTML=`<div class="stat"><small>${last.y} payout</small><b>${vpct(last.pay)}%</b><small>${fmt(last.paid!=null?last.paid:last.amt)} on a ${fmt(last.tgt)} target</small></div>`+
    `<div class="stat"><small>Average payout</small><b>${Math.round(avg)}%</b><small>${R.length} years · best ${vpct(best.pay)}% in ${best.y}</small></div>`;
  const mx=Math.max(...R.map(r=>Math.max(r.tgt,r.amt)))||1,sw=(c,dash)=>`<i style="display:inline-block;width:14px;height:10px;border-radius:3px;vertical-align:-1px;${dash?"border:1.5px dashed var(--muted)":"background:"+c}"></i>`;
  $("vcpBars").innerHTML=[...R].reverse().map(r=>{const fut=!r.paidOn&&r.y>=cur;return`<div class="r"><span>${r.y}</span><div class="tr" title="Target ${fmt(r.tgt)}, paid ${fmt(r.amt)}"><div class="t" style="width:${r.tgt/mx*100}%"></div><div class="p ${r.pay>=100?"up":""} ${fut?"fut":""}" style="width:${r.amt/mx*100}%"></div></div><span class="v"><b>${fmt(r.paid!=null?r.paid:r.amt)}</b> · ${vpct(r.pay)}%${r.auto?"*":""}</span></div>`}).join("")+
    `<div class="legend-row" style="margin:0"><span>${sw("",1)} Target</span><span>${sw("var(--good,#3CC79A)")} At or over target</span><span>${sw("var(--accent)")} Under target</span></div>`;
  /* four columns so it fits a phone: base sits under the target, the paid date and other bonuses under the amount */
  $("vcpTbl").innerHTML=`<thead><tr><th>Year</th><th class="n">Target</th><th class="n">Payout</th><th class="n">Bonus</th></tr></thead><tbody>`+
    [...R].reverse().map(r=>`<tr><td>${r.y}</td><td class="n">${fmt(r.tgt)}<small>${r.tPct!=null?`${r.tPct}% of ${fmt(r.base)}`:"fixed"}${r.auto?`<br>base ${r.base<100000?"under":"over"} $100k`:""}</small></td><td class="n">${vpct(r.pay)}%${r.auto?"*":""}</td><td class="n">${fmt(r.paid!=null?r.paid:r.amt)}<small>${r.paidAll&&r.paidAll.length>1?"paid "+r.paidAll.map(nice).join(" + "):r.paidOn?"paid "+nice(r.paidOn):r.auto?"no bonus":r.y>=cur?"upcoming":"no stub"}${r.other>0.5?`<br>+${fmt(r.other)} other`:""}</small></td></tr>`).join("")+`</tbody>`;
    const nA=R.filter(r=>r.auto).length;
  $("vcpNote").textContent=(nA?`*${VCP_AUTO_LAST} and earlier are worked out from your stubs: target is 7.5% of base pay (pay without bonus or overtime) when that base was under $100,000, 10% when it was $100,000 or more, and payout % = the bonus paid ÷ that target. Each bonus counts toward the year it was paid. Enter a year below to replace its estimate. `:"")+`Bonus = target × payout %. A target written as a percent is that share of the year's bonus-eligible base. "Paid" is the check where your stubs show that amount; other bonuses that year are listed separately and don't count toward the payout.`+
    (T?` Typical bonus for estimates: ${fmt(T.tgt)} target × ${Math.round(T.avg)}% (average payout over the ${T.n} ${T.fixed?"fixed-target":"percent-of-base"} year${T.n>1?"s":""}) = ${fmt(T.amt)}. Paychecks to retirement, Last year and SS benefit use it unless you type your own bonus in Paychecks to retirement.`:"");
  setSum("yoyVcp",`<strong>${vpct(last.pay)}%</strong> payout in ${last.y} · ${Math.round(avg)}% average`)}
$("vcpSave").addEventListener("click",()=>{const V={};let n=0;
  for(const ln of $("vcpIn").value.split(/\n/)){const m=ln.replace(/[$,]/g,"").match(/^\s*((?:19|20)\d\d)\s+([\d.]+)\s+([\d.]+)\s*(%?)\s+([\d.]+)\s*%?\s*$/);if(!m)continue;
    const v={base:+m[2],pay:+m[5]};if(m[4]==="%"||+m[3]<100)v.tPct=+m[3];else v.tAmt=+m[3];V[m[1]]=v;n++}
  state.settings.vcp=V;save();$("vcpBox").open=false;keepPos(()=>render());toast(n?`Saved ${n} year${n>1?"s":""} of bonus history.`:"Bonus history cleared.")});


/* ---------- Year cards: one card per year with labeled number boxes; each box saves when you leave it ---------- */
function yearCards(el,{years,fields,get,set,remove,head,cls}){
  const sig=years.join(",")+"|"+fields.map(f=>f.k).join(",");
  if(el.dataset.sig!==sig){el.dataset.sig=sig;
    el.innerHTML=years.map(y=>`<div class="ycard${cls?" "+cls(y):""}" data-y="${y}"><div class="yh"><b>${y}</b><small>${head?head(y):""}</small>${remove?`<button type="button" data-yrm="${y}" aria-label="Remove ${y}">Remove</button>`:""}</div><div class="ygrid">${fields.map(f=>`<label>${f.label}<input class="money w2in" type="number" inputmode="decimal" step="${f.step||"0.01"}" data-yk="${f.k}" data-y="${y}" placeholder="${f.ph||"0"}"></label>`).join("")}</div></div>`).join("")}
  el.querySelectorAll("input[data-yk]").forEach(i=>{if(document.activeElement===i)return;const v=get(+i.dataset.y,i.dataset.yk);i.value=v==null||v===""?"":String(v)});
  el.querySelectorAll(".ycard").forEach(c=>{const sm=c.querySelector(".yh small");if(sm&&head)sm.textContent=head(+c.dataset.y)});
  if(!el._wired){el._wired=true;
    el.addEventListener("change",e=>{const i=e.target.closest("input[data-yk]");if(!i)return;const t=i.value.trim();el._set(+i.dataset.y,i.dataset.yk,t===""?null:+t);save();yoyCache=null;setTimeout(()=>keepPos(()=>render()),0)});
    el.addEventListener("focusin",e=>{const i=e.target.closest("input[data-yk]");if(i&&i.value)setTimeout(()=>{try{i.select()}catch(x){}},0)});
    el.addEventListener("click",e=>{const b=e.target.closest("[data-yrm]");if(!b)return;const y=b.dataset.yrm;if(b.dataset.armed!=="1"){b.dataset.armed="1";b.textContent="Tap again to remove";setTimeout(()=>{b.dataset.armed="";b.textContent="Remove"},3000);return}
      el._remove(+y);save();yoyCache=null;keepPos(()=>render())})}
  el._set=set;el._remove=remove||(()=>{})}
/* balances: this year on top, earlier years folded away */
const BAL_F=[{k:"k",label:"401(k) balance"},{k:"hc",label:"HSA cash"},{k:"hi",label:"HSA invested"},{k:"sp",label:"Spent from HSA"},{k:"mv",label:"Moved to invested"}];
const balGet=(y,k)=>{const b=(state.settings.bal||{})[y];if(!b)return null;if(k==="hc"&&b.hc==null&&b.hi==null)return b.h!=null?b.h:null;return b[k]!=null?b[k]:null};
const balSet=(y,k,v)=>{const B=state.settings.bal=state.settings.bal||{},b=B[y]=B[y]||{};
  if(k==="hc"&&b.hc==null&&b.hi==null&&b.h!=null)b.hi=0;
  if(v==null)delete b[k];else b[k]=v;
  if(k==="hc"||k==="hi"){if(b.hc!=null||b.hi!=null)b.h=r2((+b.hc||0)+(+b.hi||0))}
  if(y===+todayISO.slice(0,4))b.at=todayISO;
  if(!Object.keys(b).some(x=>x!=="at"&&b[x]!=null&&b[x]!==0))delete B[y]};
function renderBalCards(){
  const B=state.settings.bal||{},cur=+todayISO.slice(0,4),ys=Object.keys(B).map(Number).filter(y=>y<cur).sort((a,b)=>b-a);
  yearCards($("balNow"),{years:[cur],fields:BAL_F,get:balGet,set:balSet,cls:()=>"now",head:()=>{const b=B[cur];return b&&b.at?`as of ${nice(b.at)}`:"enter today's balances"}});
  yearCards($("balCards"),{years:ys,fields:BAL_F,get:balGet,set:balSet,head:()=>"at Dec 31",remove:y=>{delete state.settings.bal[y]}});
  $("balYears").querySelector("summary").textContent=`Earlier years${ys.length?` (${ys.length})`:""}`}
$("balAdd").addEventListener("click",()=>{const B=state.settings.bal=state.settings.bal||{},cur=+todayISO.slice(0,4),ys=Object.keys(B).map(Number).filter(y=>y<cur),y=ys.length?Math.min(...ys)-1:cur-1;B[y]={};
  renderBalCards();const i=$("balCards").querySelector(`input[data-y="${y}"]`);if(i)i.focus()});
/* bonus history: base, target ($ fixed or % of base), payout % */
const VCP_F=[{k:"base",label:"Bonus-eligible base"},{k:"tAmt",label:"Target $ (fixed)"},{k:"tPct",label:"or target % of base",step:"0.1"},{k:"pay",label:"Payout %",step:"0.1"}];
const vcpGet=(y,k)=>{const v=(state.settings.vcp||{})[y];return v&&v[k]!=null?v[k]:null};
const vcpSet=(y,k,val)=>{const V=state.settings.vcp=state.settings.vcp||{},v=V[y]=V[y]||{};if(val==null)delete v[k];else v[k]=val;
  if(k==="tAmt"&&val!=null)delete v.tPct;if(k==="tPct"&&val!=null)delete v.tAmt;if(!Object.keys(v).length)delete V[y]};
function renderVcpCards(){const V=state.settings.vcp||{},ys=Object.keys(V).map(Number).sort((a,b)=>b-a);
  yearCards($("vcpCards"),{years:ys,fields:VCP_F,get:vcpGet,set:vcpSet,head:y=>{const v=V[y]||{},t=v.tPct!=null?(+v.base||0)*v.tPct/100:+v.tAmt||0;return t&&v.pay!=null?`bonus ${fmt(t*v.pay/100)}`:""},remove:y=>{delete state.settings.vcp[y]}})}
$("vcpAdd").addEventListener("click",()=>{const V=state.settings.vcp=state.settings.vcp||{},ys=Object.keys(V).map(Number),y=ys.length?Math.max(...ys)+1:+todayISO.slice(0,4);
  const last=ys.length?V[Math.max(...ys)]:null;V[y]=last?Object.assign({},last.tAmt!=null?{tAmt:last.tAmt}:{tPct:last.tPct}):{};save();$("vcpEdit").open=true;renderVcpCards();const i=$("vcpCards").querySelector(`input[data-y="${y}"]`);if(i)i.focus()});

function renderMain(){
  const years=[...new Set(state.stubs.map(s=>Number(s.payDate.slice(0,4))))].sort();
  /* next year shows up on the Taxes tab, as a forecast, until its first check arrives */
  const FY=years.length?years[years.length-1]+1:null;if(FY&&state.tab==="taxes"&&forecastStub(FY))years.push(FY);
  if(FY&&state.year===FY&&state.tab!=="taxes")state.year=years.filter(y=>y<FY).pop();
  if(!state.year||!years.includes(state.year))state.year=years[years.length-1]||new Date().getFullYear();
  $("yearSel").innerHTML=(years.length?[...years].reverse():[state.year]).map(y=>`<option${y===state.year?" selected":""}>${y}</option>`).join("");
  {const i=years.indexOf(state.year);$("yearPrev").disabled=i<=0;$("yearNext").disabled=i<0||i>=years.length-1}
  const y=state.year;LIM=limFor(y);SSR=LIM.ssRate||.062;const m=model(y);
  renderStubs();
  const panels=document.querySelectorAll(".wrap > section.panel:not(:last-child):not(#emptyNote), .wrap > .grid2");
  const addSec=document.querySelector('section[data-k="add"]');
  if(!m.latest){$("yirBar").hidden=true;panels.forEach(p=>p.hidden=true);$("chkBar").hidden=true;$("yoyView").hidden=true;$("tabBar").hidden=true;$("yearField").hidden=true;$("emptyNote").hidden=false;if(addSec){addSec.hidden=false;applyPanel(addSec,true)}return}
  $("emptyNote").hidden=true;$("tabBar").hidden=false;
  const tab=state.tab,all=tab==="all";
  {const fc=$("fcNote"),v=m.latest&&m.latest.virtual;fc.hidden=!(v&&tab==="taxes");if(v)fc.innerHTML=`<b>${y} is a forecast.</b> No ${y} checks yet, so it repeats your ${nice(m.latest.from)} check${m.latest.raise?` with a ${(m.latest.raise*100).toFixed(1).replace(/\.0$/,"")}% raise (from Plan → Next year)`:""} for all ${m.remaining} paydays, using ${y}'s tax tables. Anything you enter here is saved for ${y}. Bonuses aren't included.`}
  $("tabBar").querySelectorAll("[data-tab]").forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle("on",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  $("yearField").hidden=!(tab==="year"||tab==="plan"||tab==="taxes");$("yoyView").hidden=!all;if(tab!=="year"&&tab!=="taxes")$("chkBar").hidden=true;
  $("stubsBtn").setAttribute("aria-pressed",String(tab==="stubs"));
  panels.forEach(p=>p.hidden=tabOf(p)!==tab);if(addSec)addSec.hidden=tab!=="stubs";
  $("yirBar").hidden=true;
  if(all){applyGroup();renderYoy();fixSolo();return}
  if(tab==="stubs")return;
  $("age").value=ageFor(y)||"";["otherInc","estPaid","otherWH","otherTax"].forEach(k=>{const el=$(k);if(document.activeElement!==el)el.value=taxIn(y)[k]||0});
  {const DC=dedCr(y),t=(state.settings.tax||{})[y]||{};[["itemDed","item"],["credits","cr"]].forEach(([k,dk])=>{const el=$(k);if(document.activeElement===el)return;el.value=t[k]!=null&&t[k]!==""?t[k]:"";el.placeholder=DC[dk].from!=null&&DC[dk].from!==y?`${fmt0(DC[dk].v)} (${DC[dk].from})`:(k==="itemDed"?"Standard":"0")})}$("seShow").textContent=fmt0(+taxIn(y).seProfit||0);
  let ma=m;if(state.mode==="cur"){const ck=chosenCheck(m);if(ck&&ck!==m.latest)ma=model(y,ck)}
  renderCalendar(m,y);renderBreakdown(m);renderChecks(m,y,state.mode==="cur"?chosenCheck(m):null);renderW2(ma,y);renderTax(ma);renderTxSrc(y);renderSide(ma,y);renderOhio(ma,y);renderKeep(ma,y);renderReturns();renderMeters(ma);renderWhatIf(ma,y);renderBonusEst(ma,y);renderYearEnd(m,y);renderChanges(m,y);renderHome(m,y);renderRace(m,y);renderFlow(m,y);
  {const ny=nextYear();$("nyBox").innerHTML=ny;const sec=document.querySelector('section[data-k="nextyr"]');if(!ny)sec.hidden=true;else{const t=sec.querySelector(".tog span");if(t)t.textContent=`Next year, ${y+1}`}}
  if(tab!=="year"&&tab!=="taxes")$("chkBar").hidden=true;
  renderRetire();renderLastYr();renderSsBen();renderSsRec();
  /* Year in review: only once a year is wrapping up (December on) or over. In the newest year it's a link in At a glance; older years keep the button */
  {const cur=+todayISO.slice(0,4),due=y<cur||+todayISO.slice(5,7)>=12,homeOn=!document.querySelector('section[data-k="home"]').hidden;
   $("yirBar").hidden=tab!=="year"||!due||homeOn;$("yirBtn").innerHTML=`<span aria-hidden="true">✦</span> ${y}${y>=cur?" so far":""} in review`}
  if(!$("ssCap").innerHTML.trim())document.querySelector('section[data-k="sscap"]').hidden=true;
  {const asof=ma!==m?` · as of ${nice(ma.latest.payDate)}`:"";$("w2year").textContent=y+asof;
   document.querySelectorAll(".asof").forEach(e=>{e.hidden=!asof;e.textContent=asof?`Showing the year as of the ${nice(ma.latest.payDate)} check, as if it were the latest. Switch to Year to date to see the whole year.`:""})}
}

/* ---------- events ---------- */
function toast(msg,err){const t=$("toast");t.hidden=false;t.className="toast"+(err?" err":"");t.textContent=msg}
function readText(txt,src){
  txt=txt.replace(/^\uFEFF/,"").trim();if(!txt){toast(src?`${src} is empty.`:"Paste a statement first.",true);return}
  if(/^[\[{]/.test(txt)){try{const o=JSON.parse(txt);const raw=Array.isArray(o)?o:o.stubs;if(!Array.isArray(raw))throw 0;const list=raw.filter(okStub);if(raw.length&&!list.length)throw 0;
      if(o.settings)Object.assign(state.settings,o.settings);syncInputs();const r=addStubs(list);toast(`Restored ${r.added+r.replaced} stubs from backup.`);$("pasteBox").value="";return}catch(e){toast("That looks like a backup but couldn't be read.",true);return}}
  const list=parseText(txt);
  if(!list.length){toast("No statement found. Make sure the text includes the Pay Date line and the Earnings and Taxes tables.",true);return}
  const r=addStubs(list);$("pasteBox").value="";
  toast(`Read ${list.length} stub${list.length>1?"s":""}${src?" from "+src:""}: ${list.map(s=>nice(s.payDate)).join(", ")}.`+(r.replaced?` ${r.replaced} replaced an existing copy.`:"")+" See What changed and Stub checks on the Year tab.");
}
$("readBtn").addEventListener("click",()=>readText($("pasteBox").value));
$("txtIn").addEventListener("change",async e=>{
  const files=[...e.target.files];e.target.value="";if(!files.length)return;
  for(const f of files){let t;try{t=await(f.text?f.text():new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsText(f)}))}catch(err){toast(`Couldn't open ${f.name}.`,true);continue}readText(t,f.name)}
});
$("pdfIn").addEventListener("change",async e=>{
  const files=[...e.target.files];if(!files.length)return;toast(`Reading ${files.length} PDF${files.length>1?"s":""}…`);
  const all=[];const fails=[];
  for(const f of files){try{const list=parseText(await pdfToText(f));if(list.length)all.push(...list);else fails.push(f.name)}catch(err){fails.push(f.name)}}
  e.target.value="";
  if(all.length){addStubs(all);toast(`Read ${all.length} stub${all.length>1?"s":""} from PDF.`+(fails.length?` Couldn't read: ${fails.join(", ")}.`:""),!!fails.length)}
  else toast(`Couldn't find statement text in ${fails.join(", ")}. A scanned or photographed PDF has no text layer; print the statement to PDF from the portal instead.`,true);
});
$("stubTbl").addEventListener("click",e=>{const ed=e.target.closest("[data-edit]");if(ed){const s=state.stubs.find(x=>skey(x)===ed.dataset.edit);if(s&&window.PXR_PHOTO)window.PXR_PHOTO.edit(JSON.parse(JSON.stringify(s)));return}
  const b=e.target.closest("[data-del]");if(!b)return;const d=b.dataset.del;
  if(armed===d){memoClear();state.stubs=state.stubs.filter(s=>skey(s)!==d);armed=null;save();render();toast(`Removed ${nice(d.slice(0,10))}.`)}else{armed=d;renderStubs()}});
let clearArmed=false;
$("clearAll").addEventListener("click",()=>{if(!clearArmed){clearArmed=true;$("clearAll").textContent="Confirm clear";return}
  clearArmed=false;$("clearAll").textContent="Clear all stubs";state.stubs=[];save();render();toast("All stubs cleared.")});
function markBackup(){state.settings.lastBackup={at:todayISO,n:state.stubs.length};delete state.settings.bkSnooze;save();renderBackupNote()}
function renderBackupNote(){const el=$("bkNote");if(!state.stubs.length){el.hidden=true;return}
  const lb=state.settings.lastBackup,days=lb?Math.round((new Date(todayISO)-new Date(lb.at))/864e5):null,added=lb?state.stubs.length-lb.n:state.stubs.length;
  const due=!lb||days>30||added>=4,snz=state.settings.bkSnooze&&state.settings.bkSnooze>todayISO;
  el.hidden=!due||!!snz;if(el.hidden)return;
  $("bkMsg").innerHTML=!lb?`<b>No backup saved yet.</b> Your ${state.stubs.length} stubs live only in this browser. Save a backup file so you don't lose them.`:
    `<b>Time for a backup.</b> Last one was ${days===0?"today":days===1?"yesterday":days+" days ago"}${added>0?`, and ${added} stub${added===1?" has":"s have"} been added since`:""}.`}
$("bkGo").addEventListener("click",()=>$("saveBackup").click());
$("bkLater").addEventListener("click",()=>{const d=new Date(todayISO);d.setDate(d.getDate()+7);state.settings.bkSnooze=d.toISOString().slice(0,10);save();renderBackupNote()});
$("saveBackup").addEventListener("click",async()=>{
  if(!state.stubs.length){toast("No stubs to back up yet.",true);return}
  const json=JSON.stringify({stubs:pureStubs(),settings:state.settings,savedAt:new Date().toISOString(),app:"Paycheck X-Ray"});
  const name=`paycheck-xray-backup-${todayISO}.txt`;const yrs=[...new Set(state.stubs.map(s=>s.payDate.slice(0,4)))].sort();
  const msg=`${state.stubs.length} stubs, ${yrs[0]}–${yrs[yrs.length-1]}`;
  let file=null;try{file=new File([json],name,{type:"text/plain"})}catch(e){}
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:"Paycheck X-Ray backup"});markBackup();toast(`Backup ready: ${name} (${msg}). Load it later with Choose text file.`);return}
    catch(e){if(e&&e.name==="AbortError"){toast("Backup not saved.");return}}}
  try{const url=URL.createObjectURL(new Blob([json],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);markBackup();
    toast(`Saved ${name} (${msg}). Load it later with Choose text file.`)}
  catch(e){toast("Couldn't save a file here. Use Copy backup instead.",true)}
});
$("copyBackup").addEventListener("click",()=>{const json=JSON.stringify({stubs:pureStubs(),settings:state.settings});markBackup();const out=$("backupOut");
  const fallback=()=>{out.hidden=false;out.value=json;out.focus();out.select();toast("Select-all is ready. Copy this text and keep it somewhere safe.")};
  try{navigator.clipboard.writeText(json).then(()=>{out.hidden=true;toast("Backup copied. Paste it into the box above to restore.")},fallback)}catch(e){fallback()}});
$("bonusSeg").addEventListener("click",e=>{const b=e.target.closest("[data-nb]");if(!b)return;state.noBonus=b.dataset.nb==="1";setOpen("noBonus",state.noBonus);render()});
state.noBonus=!!ui.noBonus;
$("m-cur").closest(".seg").addEventListener("click",e=>{const b=e.target.closest("[data-mode]");if(!b)return;state.mode=b.dataset.mode;render()});
$("yearSel").addEventListener("change",e=>{keepPos(()=>{state.year=Number(e.target.value);state.checkKey=null;render()})});
const stepYear=d=>{const ys=[...new Set(state.stubs.map(s=>Number(s.payDate.slice(0,4))))].sort((a,b)=>a-b);const n=ys[ys.indexOf(state.year)+d];if(n)keepPos(()=>{state.year=n;state.checkKey=null;render()})};
$("yearPrev").addEventListener("click",()=>stepYear(-1));$("yearNext").addEventListener("click",()=>stepYear(1));
/* keep the screen still: anchor on what's just under the pinned bar, re-render, then put it back at the same height */
function keepPos(fn){
  const bar=$("ctlBar"),top=bar?bar.getBoundingClientRect().bottom+8:80,x=Math.round(window.innerWidth/2);
  let el=null;try{el=document.elementFromPoint?document.elementFromPoint(x,Math.min(top+40,(window.innerHeight||800)-1)):null}catch(e){}
  const pick=e=>{while(e&&e!==document.body){if(e.id&&!e.closest("#ctlBar"))return e;if(e.matches&&e.matches("section.panel"))return e;e=e.parentElement}return null};
  let a=pick(el);const y0=window.scrollY,t0=a?a.getBoundingClientRect().top:0;
  try{fn()}finally{
  if(a&&(!a.isConnected||!a.getClientRects().length))a=null;
  try{if(a){const d=a.getBoundingClientRect().top-t0;if(Math.abs(d)>0.5)window.scrollTo(0,window.scrollY+d)}else if(window.scrollY!==y0)window.scrollTo(0,y0)}catch(e){}}
}
$("checkSel").addEventListener("change",e=>{keepPos(()=>{state.checkKey=e.target.value;render()})});
const stepCheck=d=>{const ys=yearStubs(state.year);const i=ys.findIndex(x=>skey(x)===state.checkKey);const n=ys[i+d];if(n)keepPos(()=>{state.checkKey=skey(n);render()})};
$("chkPrev").addEventListener("click",()=>stepCheck(-1));$("chkNext").addEventListener("click",()=>stepCheck(1));
const pickDay=d=>{const ys=yearStubs(state.year);const s=ys.find(x=>x.payDate===d&&!isExtra(x))||ys.find(x=>x.payDate===d);if(!s)return;
  state.checkKey=skey(s);state.mode="cur";render();const sec=document.querySelector('section[data-k="gross"]');if(sec){applyPanel(sec,true);setOpen("gross",true);sec.scrollIntoView({behavior:"smooth",block:"start"})}};
const pickPill=p=>{if(p.dataset.key){state.checkKey=p.dataset.key;state.mode="cur";render();const sec=document.querySelector('section[data-k="gross"]');if(sec){applyPanel(sec,true);setOpen("gross",true);sec.scrollIntoView({behavior:"smooth",block:"start"})}}else pickDay(p.dataset.chk)};
$("months").addEventListener("click",e=>{const p=e.target.closest("[data-chk],[data-key]");if(p)pickPill(p)});
$("months").addEventListener("keydown",e=>{const p=e.target.closest("[data-chk],[data-key]");if(p&&(e.key==="Enter"||e.key===" ")){e.preventDefault();pickPill(p)}});
function syncInputs(){$("age").value=state.settings.age;$("otherInc").value=state.settings.otherInc;$("estPaid").value=state.settings.estPaid}
const debounce=(fn,ms)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}};
const keepFocus=fn=>{const el=document.activeElement,id=el&&el.id,ss=el&&el.selectionStart,se=el&&el.selectionEnd;fn();if(id){const n=$(id);if(n&&n!==document.activeElement){n.focus();try{n.setSelectionRange(ss,se)}catch(e){}}}};
const renderSoon=debounce(()=>keepFocus(()=>keepPos(()=>render())),350);
$("age").addEventListener("input",e=>{state.settings.age=Number(e.target.value)||0;state.settings.ageYear=state.year;save();renderSoon()});
["itemDed","credits"].forEach(k=>$(k).addEventListener("input",e=>{const t=state.settings.tax=state.settings.tax||{},cur=Object.assign({},taxIn(state.year)),v=String(e.target.value).trim();if(v===""||!isFinite(+v))delete cur[k];else cur[k]=Math.max(0,+v);t[state.year]=cur;save();renderSoon()}));
["otherInc","estPaid","otherWH","otherTax"].forEach(k=>$(k).addEventListener("input",e=>{const t=state.settings.tax=state.settings.tax||{};t[state.year]=Object.assign({},taxIn(state.year),{[k]:Number(e.target.value)||0});save();renderSoon()}));

state.tab=["year","taxes","all","plan","stubs"].includes(ui.tab)?ui.tab:(isOpen("view")?"all":"year");state.view=state.tab==="all"?"all":"year";state.real=isOpen("real");state.yg=typeof ui.yg==="string"?ui.yg:"pay";
window.__applyTheme&&window.__applyTheme();initPanels();
document.querySelectorAll("#yoyView .tbl-wrap").forEach((w,i)=>{const sec=w.closest("section.panel");if(!sec||sec.dataset.k==="yoyTbl")return;
  const t=w.querySelector("table"),key="tbl."+(t&&t.id||i);const b=document.createElement("button");b.type="button";b.className="tblbtn";
  const set=open=>{w.classList.toggle("tbl-off",!open);b.textContent=open?"Hide table ▴":"Show table ▾";b.setAttribute("aria-expanded",String(open))};
  set(!!ui[key]);b.addEventListener("click",()=>{const open=w.classList.contains("tbl-off");set(open);setOpen(key,open)});w.before(b)});
load();syncInputs();render();
/* opened from Tax X-Ray's link: take its results, then drop them from the address */
{const d=txrDecode(decodeURIComponent(location.hash||""));if(d){history.replaceState(null,"",location.pathname+location.search);txrImport(d)}}
window.__pxr={parseText,model,breakdown};
window.PXR={getStubs:()=>state.stubs,addStubs,refresh:()=>render(),removeStub:k=>{const i=state.stubs.findIndex(x=>skey(x)===k);if(i>=0){state.stubs.splice(i,1);save()}},skey,isExtra,fmt,nice,esc,openAdd:()=>{if(state.tab!=="stubs")setTab("stubs");const sec=document.querySelector('section[data-k="add"]');if(sec){applyPanel(sec,true);setOpen("add",true)}}};
})();
