import { useState, useEffect } from "react";

// ── CONSTANTS ────────────────────────────────────────────────────────────────
const COURSES = ["B.Tech CSE","B.Tech ECE","B.Tech Mech","B.Tech Civil","MBA","BCA","MCA","B.Sc Physics"];
const CATEGORIES = ["General","OBC","SC","ST","EWS"];
const SOURCES = ["Website","Walk-in","Education Fair","Social Media","Referral","Phone Enquiry"];
const STAGES = ["Enquiry","Applied","Documents Verified","Merit Listed","Offer Sent","Fee Paid","Confirmed","Rejected"];

// Why the applicant is interested in this program, and what they're weighing —
// captured as structured tags instead of free-text notes so it can be
// aggregated per course, not just recalled by whichever counselor spoke to them.
const INTEREST_REASONS = ["Placement record","Fees / affordability","Location / proximity","Faculty & reputation","Specialization fit","Scholarship / financial aid","Campus infrastructure","Family / peer referral","Industry tie-ups","Flexible schedule"];
const PRIORITY_FACTORS = ["Placements","Fees","Location","Reputation / ranking","Specialization","Scholarship","Infrastructure","Peer group / community"];
const STAGE_COLORS = {
  "Enquiry":"#6B3FC8","Applied":"#2563EB","Documents Verified":"#0D9488",
  "Merit Listed":"#D97706","Offer Sent":"#7C3AED","Fee Paid":"#16A34A",
  "Confirmed":"#15803D","Rejected":"#DC2626"
};

const C = {
  navy:"#13194A",purple:"#6B3FC8",blue:"#2563EB",
  paper:"#F8F9FF",white:"#FFFFFF",graphite:"#5B6480",
  line:"#E2E5F0",green:"#16A34A",greenSoft:"#DCFCE7",
  amber:"#D97706",amberSoft:"#FEF3C7",
  red:"#DC2626",redSoft:"#FEE2E2",
  purpleSoft:"#EDE8FA",blueSoft:"#EFF6FF",
  teal:"#0D9488",tealSoft:"#CCFBF1",
};

// ── SEED DATA ────────────────────────────────────────────────────────────────
const SEED_APPLICANTS = [
  {id:"a1",name:"Arjun Mehta",phone:"9876501001",email:"arjun.mehta@gmail.com",course:"B.Tech CSE",category:"General",score:94.5,twelfthPct:88.2,source:"Website",stage:"Confirmed",city:"Pune",state:"Maharashtra",docs:{marksheet:true,transfer:true,photo:true,id:true,category:false},appliedDate:"2025-01-10",notes:"Strong candidate, early applicant",interest:{reasons:["Placement record","Industry tie-ups"],topPriority:"Placements",comparingWith:"COEP, VIT Pune",concerns:"Wants clarity on internship tie-ups before confirming",intentStrength:"High",recommendedAction:"Share placement report + industry tie-up list; confirm within the week"}},
  {id:"a2",name:"Priya Sharma",phone:"9876501002",email:"priya.sharma@gmail.com",course:"B.Tech CSE",category:"OBC",score:91.2,twelfthPct:85.0,source:"Education Fair",stage:"Fee Paid",city:"Nagpur",state:"Maharashtra",docs:{marksheet:true,transfer:true,photo:true,id:true,category:true},appliedDate:"2025-01-12",notes:"",interest:{reasons:["Placement record","Scholarship / financial aid"],topPriority:"Scholarship",comparingWith:"",concerns:"Fees are a stretch without aid",intentStrength:"Medium",recommendedAction:"Send scholarship eligibility details and merit-aid deadline"}},
  {id:"a3",name:"Rahul Nair",phone:"9876501003",email:"rahul.nair@gmail.com",course:"B.Tech ECE",category:"General",score:88.0,twelfthPct:82.5,source:"Referral",stage:"Offer Sent",city:"Kochi",state:"Kerala",docs:{marksheet:true,transfer:false,photo:true,id:true,category:false},appliedDate:"2025-01-15",notes:"Transfer cert pending",interest:{reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""}},
  {id:"a4",name:"Sneha Kulkarni",phone:"9876501004",email:"sneha.k@gmail.com",course:"MBA",category:"General",score:78.4,twelfthPct:79.0,source:"Social Media",stage:"Merit Listed",city:"Bangalore",state:"Karnataka",docs:{marksheet:true,transfer:true,photo:true,id:true,category:false},appliedDate:"2025-01-18",notes:"",interest:{reasons:["Location / proximity","Reputation / ranking"],topPriority:"Location",comparingWith:"Christ University",concerns:"Hostel availability",intentStrength:"Medium",recommendedAction:"Send hostel photos/availability and offer a campus visit slot"}},
  {id:"a5",name:"Vijay Patel",phone:"9876501005",email:"vijay.patel@gmail.com",course:"B.Tech CSE",category:"SC",score:72.0,twelfthPct:74.5,source:"Walk-in",stage:"Documents Verified",city:"Surat",state:"Gujarat",docs:{marksheet:true,transfer:true,photo:true,id:true,category:true},appliedDate:"2025-01-20",notes:"SC category — lower cutoff applicable",interest:{reasons:["Fees / affordability","Scholarship / financial aid"],topPriority:"Fees",comparingWith:"",concerns:"",intentStrength:"High",recommendedAction:"Fast-track fee waiver/scholarship paperwork to convert quickly"}},
  {id:"a6",name:"Meena Iyer",phone:"9876501006",email:"meena.iyer@gmail.com",course:"B.Tech CSE",category:"General",score:96.8,twelfthPct:92.0,source:"Website",stage:"Confirmed",city:"Chennai",state:"Tamil Nadu",docs:{marksheet:true,transfer:true,photo:true,id:true,category:false},appliedDate:"2025-01-08",notes:"Top ranker",interest:{reasons:["Placement record","Faculty & reputation","Specialization fit"],topPriority:"Placements",comparingWith:"BITS Pilani, VIT",concerns:"",intentStrength:"High",recommendedAction:"Highlight faculty credentials and top recruiters vs. BITS/VIT"}},
  {id:"a7",name:"Rohit Yadav",phone:"9876501007",email:"rohit.yadav@gmail.com",course:"B.Tech Mech",category:"OBC",score:69.5,twelfthPct:71.0,source:"Phone Enquiry",stage:"Applied",city:"Jaipur",state:"Rajasthan",docs:{marksheet:true,transfer:false,photo:false,id:true,category:true},appliedDate:"2025-01-22",notes:"",interest:{reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""}},
  {id:"a8",name:"Divya Reddy",phone:"9876501008",email:"divya.reddy@gmail.com",course:"MCA",category:"General",score:82.3,twelfthPct:80.5,source:"Website",stage:"Offer Sent",city:"Hyderabad",state:"Telangana",docs:{marksheet:true,transfer:true,photo:true,id:true,category:false},appliedDate:"2025-01-14",notes:"",interest:{reasons:["Specialization fit","Flexible schedule"],topPriority:"Specialization",comparingWith:"",concerns:"",intentStrength:"Medium",recommendedAction:"Send detailed curriculum/specialization tracks brochure"}},
  {id:"a9",name:"Karan Singh",phone:"9876501009",email:"karan.singh@gmail.com",course:"B.Tech Civil",category:"EWS",score:75.1,twelfthPct:76.0,source:"Education Fair",stage:"Documents Verified",city:"Lucknow",state:"UP",docs:{marksheet:true,transfer:true,photo:true,id:false,category:true},appliedDate:"2025-01-19",notes:"ID proof pending",interest:{reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""}},
  {id:"a10",name:"Anjali Menon",phone:"9876501010",email:"anjali.menon@gmail.com",course:"B.Tech ECE",category:"General",score:90.5,twelfthPct:87.0,source:"Referral",stage:"Fee Paid",city:"Trivandrum",state:"Kerala",docs:{marksheet:true,transfer:true,photo:true,id:true,category:false},appliedDate:"2025-01-11",notes:"",interest:{reasons:["Faculty & reputation","Campus infrastructure"],topPriority:"Reputation / ranking",comparingWith:"",concerns:"",intentStrength:"High",recommendedAction:"Invite for a campus tour; share NAAC/NBA ranking details"}},
  {id:"a11",name:"Suresh Kumar",phone:"9876501011",email:"suresh.k@gmail.com",course:"B.Tech CSE",category:"ST",score:65.0,twelfthPct:68.0,source:"Walk-in",stage:"Enquiry",city:"Bhopal",state:"MP",docs:{marksheet:false,transfer:false,photo:true,id:true,category:true},appliedDate:"2025-01-25",notes:"",interest:{reasons:["Fees / affordability"],topPriority:"Fees",comparingWith:"",concerns:"Undecided, exploring options",intentStrength:"Low",recommendedAction:"Low urgency — send fee structure and check back in 2 weeks"}},
  {id:"a12",name:"Pooja Desai",phone:"9876501012",email:"pooja.desai@gmail.com",course:"MBA",category:"General",score:81.0,twelfthPct:78.0,source:"Social Media",stage:"Rejected",city:"Ahmedabad",state:"Gujarat",docs:{marksheet:true,transfer:true,photo:true,id:true,category:false},appliedDate:"2025-01-16",notes:"Score below cutoff",interest:{reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""}},
];

const SEAT_MATRIX = [
  {course:"B.Tech CSE",total:120,general:60,obc:32,sc:18,st:10,ews:0,filled:89},
  {course:"B.Tech ECE",total:60,general:30,obc:16,sc:9,st:5,ews:0,filled:42},
  {course:"B.Tech Mech",total:60,general:30,obc:16,sc:9,st:5,ews:0,filled:28},
  {course:"B.Tech Civil",total:60,general:30,obc:16,sc:9,st:5,ews:0,filled:35},
  {course:"MBA",total:60,general:36,obc:16,sc:5,st:3,ews:0,filled:31},
  {course:"MCA",total:30,general:18,obc:8,sc:3,st:1,ews:0,filled:18},
  {course:"BCA",total:60,general:36,obc:16,sc:5,st:3,ews:0,filled:12},
];

// ── CONFIGURABLE FORM / DOCS / FEES DEFAULTS ────────────────────────────────
const DOC_LIBRARY = ["marksheet","transfer","photo","id","category","migration","income"];

const DEFAULT_DOC_REQUIREMENTS = Object.fromEntries(
  COURSES.map(c=>[c,["marksheet","transfer","photo","id","category"]])
);

const DEFAULT_FEE_STRUCTURE = {
  "B.Tech CSE":150000,"B.Tech ECE":135000,"B.Tech Mech":120000,"B.Tech Civil":120000,
  "MBA":180000,"BCA":80000,"MCA":95000,"B.Sc Physics":60000,
};

// key, label, type, whether it can be disabled/marked optional by an admin
const DEFAULT_FORM_FIELDS = [
  {key:"name",label:"Full Name",type:"text",options:null,enabled:true,required:true,locked:true},
  {key:"phone",label:"Phone",type:"text",options:null,enabled:true,required:true,locked:true},
  {key:"email",label:"Email",type:"text",options:null,enabled:true,required:false,locked:false},
  {key:"course",label:"Course Applying For",type:"select",options:"COURSES",enabled:true,required:true,locked:true},
  {key:"category",label:"Category",type:"select",options:"CATEGORIES",enabled:true,required:true,locked:false},
  {key:"source",label:"Source",type:"select",options:"SOURCES",enabled:true,required:false,locked:false},
  {key:"score",label:"Entrance Score %",type:"number",options:null,enabled:true,required:false,locked:false},
  {key:"twelfthPct",label:"12th Percentage",type:"number",options:null,enabled:true,required:false,locked:false},
  {key:"city",label:"City",type:"text",options:null,enabled:true,required:false,locked:false},
  {key:"state",label:"State",type:"text",options:null,enabled:true,required:false,locked:false},
  {key:"notes",label:"Notes",type:"textarea",options:null,enabled:true,required:false,locked:false},
];

const DEFAULT_SETTINGS = {
  formFields:DEFAULT_FORM_FIELDS,
  customFields:[],
  docLibrary:[...DOC_LIBRARY],
  docRequirements:DEFAULT_DOC_REQUIREMENTS,
  feeStructure:DEFAULT_FEE_STRUCTURE,
  autoConfirmOnPayment:true,
  autoPromoteWaitlist:true,
};

// ── HELPERS ──────────────────────────────────────────────────────────────────
const uid = () => "a" + Math.random().toString(36).slice(2,9);
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}) : "—";
const addDays = (d,n) => { const dt=new Date(d); dt.setDate(dt.getDate()+n); return dt.toISOString().slice(0,10); };
const daysLeft = d => d ? Math.ceil((new Date(d)-new Date())/86400000) : null;
const fmtMoney = n => "₹" + Number(n||0).toLocaleString("en-IN");
const fmtBytes = n => n==null?"":n<1024?`${n} B`:n<1024*1024?`${(n/1024).toFixed(1)} KB`:`${(n/(1024*1024)).toFixed(1)} MB`;
const docsComplete = (docs,required) => (required||Object.keys(docs)).every(k=>docs[k]);
const docsMissing = (docs,required) => (required||Object.keys(docs)).filter(k=>!docs[k]);

// Fast, rule-based checks that flag a record for a closer look — no AI call needed.
// The AI anomaly check (in Documents) builds on top of these with a fuller narrative.
function localAnomalyFlags(a, required){
  const flags = [];
  if (a.category && a.category!=="General" && a.docs && a.docs.category===false) {
    flags.push("Category claimed but category proof not submitted");
  }
  if (a.score!=null && a.twelfthPct!=null && a.score>0 && a.twelfthPct>0 && Math.abs(a.score-a.twelfthPct)>25) {
    flags.push("Large gap between entrance score and 12th percentage");
  }
  const advancedStages = ["Documents Verified","Merit Listed","Offer Sent","Fee Paid","Confirmed"];
  if (advancedStages.includes(a.stage) && docsMissing(a.docs, required).length>0) {
    flags.push("Stage advanced despite missing required documents");
  }
  if (a.phone && !/^\d{10}$/.test(String(a.phone).trim())) {
    flags.push("Phone number is not a valid 10-digit number");
  }
  if (a.email && !/^\S+@\S+\.\S+$/.test(a.email)) {
    flags.push("Email address format looks invalid");
  }
  return flags;
}

function normalizeApplicant(a){
  const enrolled = ["Fee Paid","Confirmed"].includes(a.stage);
  return {
    ...a,
    offerStatus: a.offerStatus ?? (enrolled?"Accepted":a.stage==="Offer Sent"?"Pending":null),
    offerSentDate: a.offerSentDate ?? ((a.stage==="Offer Sent"||enrolled)?a.appliedDate:null),
    offerDeadline: a.offerDeadline ?? ((a.stage==="Offer Sent"||enrolled)?addDays(a.appliedDate,15):null),
    feeStatus: a.feeStatus ?? (enrolled?"Paid":"Unpaid"),
    feePaidDate: a.feePaidDate ?? (enrolled?a.appliedDate:null),
    feeReceiptNo: a.feeReceiptNo ?? (enrolled?("RC"+a.id.toUpperCase()):null),
    custom: a.custom ?? {},
    docFiles: a.docFiles ?? {},
    interest: a.interest ?? {reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""},
  };
}

// ── INTEREST SIGNAL HELPERS ──────────────────────────────────────────────────
// Turns the structured interest tags captured per-applicant into a per-course
// rollup — this is what lets a high-intake program get the same "what are
// people actually choosing us for" signal a counselor gets naturally on a
// low-intake program from memory alone.
function aggregateInterest(applicants, course){
  const pool = course ? applicants.filter(a=>a.course===course) : applicants;
  const withSignal = pool.filter(a=>(a.interest?.reasons?.length>0)||a.interest?.topPriority);
  const reasonCounts = {};
  withSignal.forEach(a=>(a.interest.reasons||[]).forEach(r=>{reasonCounts[r]=(reasonCounts[r]||0)+1;}));
  const priorityCounts = {};
  withSignal.forEach(a=>{ if(a.interest.topPriority) priorityCounts[a.interest.topPriority]=(priorityCounts[a.interest.topPriority]||0)+1; });
  const comparators = {};
  withSignal.forEach(a=>{
    (a.interest.comparingWith||"").split(",").map(x=>x.trim()).filter(Boolean).forEach(c=>{comparators[c]=(comparators[c]||0)+1;});
  });
  const sortDesc = obj => Object.entries(obj).sort((x,y)=>y[1]-x[1]);

  // Intent-strength distribution overall, and per priority — this is the
  // "which students, not just how many" layer: a counsellor can act on
  // "12 high-intent, placement-driven students" in a way they can't act on
  // a bare count of how many people mentioned placements.
  const intentDistribution = {High:0,Medium:0,Low:0};
  withSignal.forEach(a=>{ if(a.interest.intentStrength) intentDistribution[a.interest.intentStrength]++; });

  const segmentsMap = {};
  withSignal.filter(a=>a.interest.topPriority).forEach(a=>{
    const key=a.interest.topPriority;
    if(!segmentsMap[key]) segmentsMap[key]={priority:key,total:0,High:0,Medium:0,Low:0,unrated:0,applicants:[]};
    segmentsMap[key].total++;
    if(a.interest.intentStrength) segmentsMap[key][a.interest.intentStrength]++; else segmentsMap[key].unrated++;
    segmentsMap[key].applicants.push({name:a.name,intentStrength:a.interest.intentStrength||"Unrated",concerns:a.interest.concerns||"",comparingWith:a.interest.comparingWith||""});
  });
  const segments = Object.values(segmentsMap).sort((a,b)=>b.total-a.total);

  return {
    poolSize: pool.length,
    coverage: withSignal.length,
    reasons: sortDesc(reasonCounts),
    priorities: sortDesc(priorityCounts),
    comparators: sortDesc(comparators),
    intentDistribution,
    segments,
  };
}

// ── AI CALL ──────────────────────────────────────────────────────────────────
// AI calls go through your own backend, not directly to Anthropic — the
// browser has no way to hold an API key safely, and Claude.ai's own preview
// sandbox is the only place a direct browser→api.anthropic.com call works
// (it transparently injects credentials there; nowhere else does).
// Point this at whatever route your Express server exposes.
const AI_ENDPOINT = "/api/ai/claude";

async function callClaude(prompt, system = "") {
  const res = await fetch(AI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system: system || "You are an expert admission counsellor for an Indian engineering college. Be specific, practical, and concise.",
      prompt,
    })
  });
  if (!res.ok) {
    const errBody = await res.text().catch(()=>"");
    throw new Error(`AI request failed (${res.status}): ${errBody || res.statusText}`);
  }
  const data = await res.json();
  return data.text || "No response.";
}

// ── STYLES ───────────────────────────────────────────────────────────────────
const s = {
  app:{display:"flex",minHeight:"100vh",background:C.paper,fontFamily:"Inter,-apple-system,sans-serif",fontSize:13,color:C.navy},
  sidebar:{width:220,background:C.navy,display:"flex",flexDirection:"column",flexShrink:0},
  logoWrap:{padding:"24px 20px 20px",borderBottom:"1px solid rgba(255,255,255,0.08)"},
  logoText:{fontSize:18,fontWeight:800,color:C.white,letterSpacing:"-0.02em"},
  logoGrad:{background:"linear-gradient(90deg,#A78BFA,#60A5FA)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},
  logoSub:{fontSize:9,letterSpacing:"0.08em",textTransform:"uppercase",color:"rgba(255,255,255,0.35)",marginTop:3},
  navSection:{fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",padding:"10px 8px 5px",marginTop:6},
  navItem:(a)=>({display:"flex",alignItems:"center",gap:10,padding:"9px 10px",borderRadius:6,cursor:"pointer",marginBottom:2,background:a?"rgba(107,63,200,0.35)":"transparent",color:a?C.white:"rgba(255,255,255,0.55)",fontWeight:a?600:400,border:a?"1px solid rgba(107,63,200,0.5)":"1px solid transparent"}),
  main:{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"},
  topbar:{background:C.white,borderBottom:`1px solid ${C.line}`,padding:"14px 28px",display:"flex",justifyContent:"space-between",alignItems:"center"},
  content:{flex:1,padding:28,overflowY:"auto"},
  card:{background:C.white,border:`1px solid ${C.line}`,borderRadius:8,padding:20,marginBottom:16},
  aiCard:{background:"linear-gradient(135deg,#F5F0FF,#EFF6FF)",border:"1px solid #C4B5FD",borderRadius:8,padding:20,marginBottom:16},
  btn:(v="primary")=>({fontFamily:"inherit",fontSize:12,fontWeight:600,padding:"8px 16px",borderRadius:6,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,border:"none",transition:"opacity 0.15s",...({
    primary:{background:C.purple,color:C.white},
    ai:{background:`linear-gradient(90deg,${C.purple},${C.blue})`,color:C.white},
    ghost:{background:"transparent",color:C.navy,border:`1px solid ${C.line}`},
    green:{background:C.green,color:C.white},
    red:{background:C.red,color:C.white},
    teal:{background:C.teal,color:C.white},
    secondary:{background:C.blueSoft,color:C.blue,border:`1px solid #BFDBFE`},
  }[v]||{background:C.purple,color:C.white})}),
  badge:(c)=>({fontSize:10,fontWeight:600,padding:"2px 8px",borderRadius:10,display:"inline-block",...({
    green:{background:C.greenSoft,color:C.green},
    amber:{background:C.amberSoft,color:C.amber},
    red:{background:C.redSoft,color:C.red},
    purple:{background:C.purpleSoft,color:C.purple},
    teal:{background:C.tealSoft,color:C.teal},
    blue:{background:C.blueSoft,color:C.blue},
  }[c]||{background:C.blueSoft,color:C.blue})}),
  input:{width:"100%",padding:"8px 10px",border:`1px solid ${C.line}`,borderRadius:6,fontFamily:"inherit",fontSize:12,background:C.paper,boxSizing:"border-box",color:C.navy},
  label:{display:"block",fontSize:11,fontWeight:600,color:C.graphite,marginBottom:4},
  th:{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.07em",color:C.graphite,padding:"8px 12px",textAlign:"left",borderBottom:`1px solid ${C.line}`,background:C.paper,whiteSpace:"nowrap"},
  td:{padding:"10px 12px",borderBottom:`1px solid ${C.line}`,fontSize:12,verticalAlign:"middle"},
};

// ── SHARED COMPONENTS ────────────────────────────────────────────────────────
function StagePill({stage}){
  const color = STAGE_COLORS[stage] || C.graphite;
  return <span style={{fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:10,background:color+"18",color,border:`1px solid ${color}40`}}>{stage}</span>;
}

function Modal({title,onClose,children,width=540}){
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(19,25,74,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}} onClick={onClose}>
      <div style={{background:C.white,borderRadius:10,padding:28,width,maxWidth:"100%",maxHeight:"90vh",overflowY:"auto",boxSizing:"border-box"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <h3 style={{fontSize:16,fontWeight:700,color:C.navy,margin:0}}>{title}</h3>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.graphite,lineHeight:1}}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({label,children}){
  return <div style={{marginBottom:14}}><label style={s.label}>{label}</label>{children}</div>;
}

function AIResult({loading,text,error,label="AI Analysis"}){
  if(!loading&&!text&&!error) return null;
  return(
    <div style={{marginTop:14,paddingTop:14,borderTop:"1px solid #C4B5FD"}}>
      {loading&&<div style={{display:"flex",alignItems:"center",gap:8,color:C.purple,fontSize:12}}><span style={{display:"inline-block",width:14,height:14,border:`2px solid #C4B5FD`,borderTop:`2px solid ${C.purple}`,borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>Generating...</div>}
      {text&&<div style={{fontSize:12.5,color:C.navy,lineHeight:1.7,whiteSpace:"pre-wrap"}}>{text}</div>}
      {error&&<div style={{fontSize:12,color:C.red}}>{error}</div>}
    </div>
  );
}

// Structured capture for "why this program" + "what they're weighing" — tags
// and a single priority pick instead of free text, so it rolls up per course.
// The AI extraction step (paste a call summary → structured fields) is what
// actually removes the manual-entry burden; the chips below it are for the
// counsellor to review/correct, not the primary way this gets filled in.
// `readOnly` renders a compact chip summary (used in list/detail views once
// signal has already been captured elsewhere).
function InterestEditor({interest,onChange,readOnly=false}){
  const val = interest || {reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""};
  const [convo,setConvo]=useState("");
  const [extractAI,setExtractAI]=useState({loading:false,error:""});
  const toggleReason = r => {
    const has = val.reasons.includes(r);
    onChange({...val, reasons: has ? val.reasons.filter(x=>x!==r) : [...val.reasons, r]});
  };

  const extractFromConversation = async()=>{
    if(!convo.trim())return;
    setExtractAI({loading:true,error:""});
    try{
      const text = await callClaude(
        `A college admissions counsellor spoke with an applicant. Extract their program interest signal from these call notes / conversation summary. Only use what is stated or clearly implied — do not invent details.\n\nConversation notes:\n"""${convo}"""\n\nValid values for "reasons" (pick only ones supported by the text, can be empty): ${INTEREST_REASONS.join(", ")}.\nValid values for "topPriority" (pick the single strongest one, or "" if unclear): ${PRIORITY_FACTORS.join(", ")}.\n\nClassify "intentStrength" using this rubric, not general impression:\n- "High": explicit intent to apply/enrol, asks about fees/deadlines/next steps, has narrowed down to a short list including this program, or is comparing final alternatives.\n- "Medium": clear program interest and actively researching or comparing institutions, but has at least one unresolved decision factor (fees, location, family approval, etc.) before committing.\n- "Low": exploratory or early-stage — vague interest, no clear program preference yet, or just gathering general information.\n- "": the notes don't give enough to classify confidently — do not guess.\n\nRespond with ONLY valid JSON, no markdown fences, no preamble, in exactly this shape:\n{"reasons":["..."],"topPriority":"...","comparingWith":"comma-separated other institutions mentioned, or empty string","concerns":"the applicant's stated objection or open question, in their own words, or empty string","intentStrength":"...","recommendedAction":"one concrete, specific next step for the counsellor based on this conversation (what to send/say/do and roughly when) — or empty string if nothing is warranted yet"}`,
        "You are an information-extraction assistant for an admissions CRM. You output ONLY valid JSON matching the requested shape, nothing else. You classify intent strength strictly against the rubric given, not vibes."
      );
      const clean=text.replace(/```json|```/g,"").trim();
      const parsed=JSON.parse(clean);
      onChange({
        reasons: Array.isArray(parsed.reasons) ? parsed.reasons.filter(r=>INTEREST_REASONS.includes(r)) : val.reasons,
        topPriority: PRIORITY_FACTORS.includes(parsed.topPriority) ? parsed.topPriority : "",
        comparingWith: parsed.comparingWith || "",
        concerns: parsed.concerns || "",
        intentStrength: ["High","Medium","Low"].includes(parsed.intentStrength) ? parsed.intentStrength : "",
        recommendedAction: parsed.recommendedAction || "",
      });
      setExtractAI({loading:false,error:""});
    }catch(e){
      setExtractAI({loading:false,error:"Couldn't extract from that text — try again, or fill the fields in manually below."});
    }
  };

  if(readOnly){
    const hasSignal = val.reasons.length>0 || val.topPriority;
    if(!hasSignal) return <div style={{fontSize:11,color:C.graphite,fontStyle:"italic"}}>No interest signal captured yet</div>;
    return(
      <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
        {val.intentStrength&&<span style={s.badge(val.intentStrength==="High"?"green":val.intentStrength==="Medium"?"amber":"red")}>{val.intentStrength} intent</span>}
        {val.topPriority&&<span style={s.badge("purple")}>★ {val.topPriority}</span>}
        {val.reasons.map(r=><span key={r} style={s.badge("blue")}>{r}</span>)}
        {val.comparingWith&&<span style={{fontSize:11,color:C.graphite}}>vs. {val.comparingWith}</span>}
        {val.recommendedAction&&<div style={{width:"100%",fontSize:11,color:C.navy,marginTop:2}}><strong>Next:</strong> {val.recommendedAction}</div>}
      </div>
    );
  }
  return(
    <div>
      <div style={{background:C.purpleSoft,border:`1px solid #DDD6FE`,borderRadius:8,padding:12,marginBottom:14}}>
        <div style={{fontSize:11,fontWeight:700,color:C.purple,marginBottom:6}}>✦ Extract from conversation</div>
        <textarea style={{...s.input,minHeight:64,resize:"vertical"}} value={convo} onChange={e=>setConvo(e.target.value)} placeholder={`Paste or type what the counsellor noted from the call/visit, e.g. "Mainly interested in CSE for placements, also looking at COEP, fees are a concern unless there's a scholarship"`}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
          <div style={{fontSize:10,color:C.graphite}}>AI fills the fields below from this text — review and correct before saving.</div>
          <button style={{...s.btn("ai"),fontSize:11,padding:"6px 12px"}} onClick={extractFromConversation} disabled={extractAI.loading||!convo.trim()}>
            {extractAI.loading?"Extracting...":"✦ Extract"}
          </button>
        </div>
        {extractAI.error&&<div style={{fontSize:10,color:C.red,marginTop:6}}>{extractAI.error}</div>}
      </div>

      <div style={{fontSize:11,fontWeight:600,color:C.graphite,marginBottom:6}}>Why this program? (select all that apply)</div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
        {INTEREST_REASONS.map(r=>(
          <span key={r} onClick={()=>toggleReason(r)} style={{cursor:"pointer",fontSize:11,fontWeight:600,padding:"5px 10px",borderRadius:12,border:`1px solid ${val.reasons.includes(r)?C.purple:C.line}`,background:val.reasons.includes(r)?C.purpleSoft:C.white,color:val.reasons.includes(r)?C.purple:C.graphite}}>
            {val.reasons.includes(r)?"✓ ":""}{r}
          </span>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
        <Field label="Top priority for their decision">
          <select style={s.input} value={val.topPriority} onChange={e=>onChange({...val,topPriority:e.target.value})}>
            <option value="">Not sure yet</option>
            {PRIORITY_FACTORS.map(p=><option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Intent strength">
          <select style={s.input} value={val.intentStrength} onChange={e=>onChange({...val,intentStrength:e.target.value})}>
            <option value="">Not sure yet</option>
            <option>High</option><option>Medium</option><option>Low</option>
          </select>
          <div style={{fontSize:9,color:C.graphite,marginTop:3,lineHeight:1.4}}>High: ready to commit, asking about fees/deadlines. Medium: interested, comparing options. Low: exploratory, early-stage.</div>
        </Field>
        <Field label="Other colleges/programs they're weighing">
          <input style={s.input} value={val.comparingWith} onChange={e=>onChange({...val,comparingWith:e.target.value})} placeholder="e.g. COEP, VIT Pune"/>
        </Field>
      </div>
      <Field label="Objection / concern holding them back">
        <input style={s.input} value={val.concerns} onChange={e=>onChange({...val,concerns:e.target.value})} placeholder="e.g. fees, parent approval, waiting on another offer"/>
      </Field>
      <Field label="Recommended next action">
        <input style={s.input} value={val.recommendedAction} onChange={e=>onChange({...val,recommendedAction:e.target.value})} placeholder="e.g. send scholarship details, follow up in 3 days"/>
      </Field>
    </div>
  );
}

// ── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({applicants,seats}){
  const [predAI,setPredAI]=useState({loading:false,text:"",error:""});

  const total=applicants.length;
  const confirmed=applicants.filter(a=>a.stage==="Confirmed"||a.stage==="Fee Paid").length;
  const pending=applicants.filter(a=>["Applied","Documents Verified","Merit Listed","Offer Sent"].includes(a.stage)).length;
  const rejected=applicants.filter(a=>a.stage==="Rejected").length;
  const totalSeats=seats.reduce((s,c)=>s+c.total,0);
  const filled=seats.reduce((s,c)=>s+c.filled,0);

  const stageBreakdown=STAGES.map(st=>({stage:st,count:applicants.filter(a=>a.stage===st).length})).filter(x=>x.count>0);
  const courseBreakdown=COURSES.map(c=>({course:c,count:applicants.filter(a=>a.course===c).length,confirmed:applicants.filter(a=>a.course===c&&(a.stage==="Confirmed"||a.stage==="Fee Paid")).length})).filter(x=>x.count>0);

  const runPredictor=async()=>{
    setPredAI({loading:true,text:"",error:""});
    const pipelineData=seats.map(c=>{
      const inPipeline=applicants.filter(a=>a.course===c.course&&["Applied","Documents Verified","Merit Listed","Offer Sent","Fee Paid","Confirmed"].includes(a.stage)).length;
      return `${c.course}: ${c.total} seats, ${c.filled} filled, ${inPipeline} in pipeline`;
    }).join("\n");
    try{
      const text=await callClaude(
        `Analyse this admission pipeline for an Indian engineering college and predict enrollment outcomes:\n\n${pipelineData}\n\nTotal applications: ${total}\nConfirmed: ${confirmed}\nPending pipeline: ${pending}\nRejected: ${rejected}\n\nProvide:\n1. Which courses are at risk of under-enrollment?\n2. Predicted final fill rate for each course\n3. Specific actions to improve conversion in the next 2 weeks\n4. Overall admission health assessment\n\nBe specific and practical. Use numbers.`,
        "You are a senior admission consultant for an Indian engineering college. Analyse enrollment data and give specific, actionable predictions and recommendations."
      );
      setPredAI({loading:false,text,error:""});
    }catch(e){
      setPredAI({loading:false,text:"",error:"Prediction failed. Check connection."});
    }
  };

  return(
    <div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}*{box-sizing:border-box}`}</style>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:20}}>
        {[
          {label:"Total Applications",val:total,color:C.purple},
          {label:"Confirmed / Fee Paid",val:confirmed,color:C.green},
          {label:"In Pipeline",val:pending,color:C.blue},
          {label:"Rejected",val:rejected,color:C.red},
          {label:"Seats Filled",val:`${filled}/${totalSeats}`,color:C.amber},
        ].map(({label,val,color})=>(
          <div key={label} style={{...s.card,borderTop:`3px solid ${color}`,margin:0,padding:"16px 18px"}}>
            <div style={{fontSize:26,fontWeight:800,color,letterSpacing:"-0.02em"}}>{val}</div>
            <div style={{fontSize:11,color:C.graphite,marginTop:3}}>{label}</div>
          </div>
        ))}
      </div>

      {/* AI Enrollment Predictor */}
      <div style={s.aiCard}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.navy,marginBottom:3}}>✦ AI Enrollment Predictor</div>
            <div style={{fontSize:12,color:C.graphite}}>Predict final seat fill rates per course and get specific actions to improve conversion before the deadline.</div>
          </div>
          <button style={{...s.btn("ai"),flexShrink:0,marginLeft:16}} onClick={runPredictor} disabled={predAI.loading}>
            {predAI.loading?"Predicting...":"✦ Run Prediction"}
          </button>
        </div>
        <AIResult {...predAI}/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        {/* Pipeline stages */}
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Pipeline Stage Breakdown</div>
          {stageBreakdown.map(({stage,count})=>(
            <div key={stage} style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
              <StagePill stage={stage}/>
              <div style={{flex:1,height:5,background:C.line,borderRadius:3,overflow:"hidden"}}>
                <div style={{width:`${Math.min(100,(count/total)*100)}%`,height:"100%",background:STAGE_COLORS[stage]||C.graphite,borderRadius:3}}/>
              </div>
              <span style={{fontSize:11,fontWeight:600,color:C.navy,minWidth:20,textAlign:"right"}}>{count}</span>
            </div>
          ))}
        </div>

        {/* Course breakdown */}
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Course-wise Applications</div>
          {courseBreakdown.map(({course,count,confirmed})=>(
            <div key={course} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{fontSize:12,fontWeight:500}}>{course}</span>
                <span style={{fontSize:11,color:C.graphite}}>{confirmed}/{count}</span>
              </div>
              <div style={{height:5,background:C.line,borderRadius:3,overflow:"hidden"}}>
                <div style={{width:`${count?Math.min(100,(confirmed/count)*100):0}%`,height:"100%",background:C.green,borderRadius:3}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seat matrix */}
      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Seat Matrix — 2025–26</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Course","Total","General","OBC","SC","ST","EWS","Filled","Vacant","Fill Rate"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {seats.map(c=>{
              const vacant=c.total-c.filled;
              const rate=Math.round((c.filled/c.total)*100);
              return(
                <tr key={c.course}>
                  <td style={{...s.td,fontWeight:600}}>{c.course}</td>
                  <td style={s.td}>{c.total}</td>
                  <td style={s.td}>{c.general}</td>
                  <td style={s.td}>{c.obc}</td>
                  <td style={s.td}>{c.sc}</td>
                  <td style={s.td}>{c.st}</td>
                  <td style={s.td}>{c.ews||"—"}</td>
                  <td style={{...s.td,fontWeight:600,color:C.green}}>{c.filled}</td>
                  <td style={{...s.td,color:vacant>10?C.red:C.amber,fontWeight:600}}>{vacant}</td>
                  <td style={s.td}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <div style={{width:60,height:5,background:C.line,borderRadius:3,overflow:"hidden"}}>
                        <div style={{width:`${rate}%`,height:"100%",background:rate>=80?C.green:rate>=50?C.amber:C.red,borderRadius:3}}/>
                      </div>
                      <span style={{fontSize:11,fontWeight:600,color:rate>=80?C.green:rate>=50?C.amber:C.red}}>{rate}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── ENQUIRIES ────────────────────────────────────────────────────────────────
function Enquiries({applicants,setApplicants,settings}){
  const [showAdd,setShowAdd]=useState(false);
  const [search,setSearch]=useState("");
  const [courseFilter,setCourseFilter]=useState("All");
  const [scoreAI,setScoreAI]=useState({id:"",loading:false,text:"",error:""});
  const [editingInterest,setEditingInterest]=useState(null);
  const emptyForm={name:"",phone:"",email:"",course:COURSES[0],category:CATEGORIES[0],score:"",twelfthPct:"",source:SOURCES[0],city:"",state:"",notes:"",interest:{reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""}};
  const [form,setForm]=useState(emptyForm);

  const enquiries=applicants.filter(a=>["Enquiry","Applied"].includes(a.stage));
  const filtered=enquiries.filter(a=>(courseFilter==="All"||a.course===courseFilter)&&(a.name.toLowerCase().includes(search.toLowerCase())||a.phone.includes(search)));

  const addEnquiry=()=>{
    if(!form.name||!form.phone)return;
    const requiredDocs=(settings?.docRequirements?.[form.course])||["marksheet","transfer","photo","id","category"];
    setApplicants([normalizeApplicant({...form,id:uid(),stage:"Enquiry",docs:Object.fromEntries(requiredDocs.map(d=>[d,false])),appliedDate:new Date().toISOString().slice(0,10),score:parseFloat(form.score)||0,twelfthPct:parseFloat(form.twelfthPct)||0}),...applicants]);
    setShowAdd(false);setForm(emptyForm);
  };

  const updateInterest=(id,interest)=>setApplicants(applicants.map(a=>a.id===id?{...a,interest}:a));

  const fmtInterest = a => {
    const i=a.interest||{};
    const parts=[];
    if(i.topPriority) parts.push(`Top priority: ${i.topPriority}`);
    if(i.reasons?.length) parts.push(`Cited reasons: ${i.reasons.join(", ")}`);
    if(i.comparingWith) parts.push(`Also considering: ${i.comparingWith}`);
    if(i.concerns) parts.push(`Concerns raised: ${i.concerns}`);
    return parts.length?parts.join(" | "):"None captured";
  };

  const scoreEnquiry=async(a)=>{
    setScoreAI({id:a.id,loading:true,text:"",error:""});
    try{
      const text=await callClaude(
        `Score this admission enquiry and assess conversion likelihood for an Indian engineering college:\n\nName: ${a.name}\nCourse: ${a.course}\nCategory: ${a.category}\nEntrance Score: ${a.score}%\n12th Percentage: ${a.twelfthPct}%\nSource: ${a.source}\nCity: ${a.city}, ${a.state}\nNotes: ${a.notes||"None"}\nInterest signals: ${fmtInterest(a)}\n\nProvide:\n1. Conversion Score: X/10\n2. Key strengths of this candidate\n3. Risk factors that might prevent conversion\n4. Recommended follow-up action within 48 hours, personalised to their stated priority/reasons if captured\n5. Suggested scholarship/incentive if applicable\n\nBe brief and actionable.`
      );
      setScoreAI({id:a.id,loading:false,text,error:""});
    }catch(e){
      setScoreAI({id:a.id,loading:false,text:"",error:"Scoring failed."});
    }
  };

  const moveToApplied=id=>setApplicants(applicants.map(a=>a.id===id?{...a,stage:"Applied"}:a));

  return(
    <div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <input style={{...s.input,maxWidth:240}} placeholder="Search name or phone..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <select style={{...s.input,width:"auto"}} value={courseFilter} onChange={e=>setCourseFilter(e.target.value)}>
          <option>All</option>{COURSES.map(c=><option key={c}>{c}</option>)}
        </select>
        <button style={{...s.btn("primary"),marginLeft:"auto"}} onClick={()=>setShowAdd(true)}>+ Add Enquiry</button>
      </div>

      {filtered.map(a=>(
        <div key={a.id} style={{...s.card,marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
            <div>
              <div style={{fontWeight:700,fontSize:14,color:C.navy}}>{a.name}</div>
              <div style={{fontSize:11,color:C.graphite,marginTop:2}}>{a.phone} · {a.email}</div>
              <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
                <span style={s.badge("purple")}>{a.course}</span>
                <span style={s.badge("blue")}>{a.category}</span>
                <span style={s.badge("teal")}>{a.source}</span>
                <span style={{...s.badge("amber")}}>{a.city}, {a.state}</span>
              </div>
              <div style={{display:"flex",gap:16,marginTop:8}}>
                <span style={{fontSize:12,color:C.graphite}}>Entrance: <strong style={{color:C.navy}}>{a.score}%</strong></span>
                <span style={{fontSize:12,color:C.graphite}}>12th: <strong style={{color:C.navy}}>{a.twelfthPct}%</strong></span>
              </div>
              <div style={{marginTop:10}}>
                <InterestEditor interest={a.interest} readOnly onChange={()=>{}}/>
              </div>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <button style={s.btn("ai")} onClick={()=>scoreEnquiry(a)} disabled={scoreAI.id===a.id&&scoreAI.loading}>
                {scoreAI.id===a.id&&scoreAI.loading?"Scoring...":"✦ AI Score"}
              </button>
              <button style={{...s.btn("ghost"),fontSize:11}} onClick={()=>setEditingInterest(editingInterest===a.id?null:a.id)}>
                {editingInterest===a.id?"Close":"Edit Signal"}
              </button>
              {a.stage==="Enquiry"&&<button style={s.btn("teal")} onClick={()=>moveToApplied(a.id)}>Mark Applied →</button>}
            </div>
          </div>
          {editingInterest===a.id&&(
            <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.line}`}}>
              <InterestEditor interest={a.interest} onChange={next=>updateInterest(a.id,next)}/>
            </div>
          )}
          {scoreAI.id===a.id&&(scoreAI.loading||scoreAI.text||scoreAI.error)&&(
            <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.line}`}}>
              <div style={{fontSize:11,fontWeight:700,color:C.purple,marginBottom:6}}>✦ AI Conversion Score</div>
              <AIResult loading={scoreAI.loading} text={scoreAI.text} error={scoreAI.error}/>
            </div>
          )}
        </div>
      ))}

      {filtered.length===0&&<div style={{textAlign:"center",padding:40,color:C.graphite,fontSize:13,fontStyle:"italic"}}>No enquiries found.</div>}

      {showAdd&&(
        <Modal title="Add New Enquiry" onClose={()=>setShowAdd(false)} width={560}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Field label="Full Name *"><input style={s.input} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Applicant full name"/></Field>
            <Field label="Phone *"><input style={s.input} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="10-digit mobile"/></Field>
            <Field label="Email"><input style={s.input} value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="email@gmail.com"/></Field>
            <Field label="Course Interested"><select style={s.input} value={form.course} onChange={e=>setForm({...form,course:e.target.value})}>{COURSES.map(c=><option key={c}>{c}</option>)}</select></Field>
            <Field label="Category"><select style={s.input} value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></Field>
            <Field label="Source"><select style={s.input} value={form.source} onChange={e=>setForm({...form,source:e.target.value})}>{SOURCES.map(c=><option key={c}>{c}</option>)}</select></Field>
            <Field label="Entrance Score %"><input style={s.input} value={form.score} onChange={e=>setForm({...form,score:e.target.value})} placeholder="e.g. 85.5"/></Field>
            <Field label="12th Percentage"><input style={s.input} value={form.twelfthPct} onChange={e=>setForm({...form,twelfthPct:e.target.value})} placeholder="e.g. 78.0"/></Field>
            <Field label="City"><input style={s.input} value={form.city} onChange={e=>setForm({...form,city:e.target.value})} placeholder="City"/></Field>
            <Field label="State"><input style={s.input} value={form.state} onChange={e=>setForm({...form,state:e.target.value})} placeholder="State"/></Field>
            <div style={{gridColumn:"1/-1"}}><Field label="Notes"><textarea style={{...s.input,minHeight:60,resize:"vertical"}} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Any additional notes..."/></Field></div>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
            <button style={s.btn("ghost")} onClick={()=>setShowAdd(false)}>Cancel</button>
            <button style={s.btn("primary")} onClick={addEnquiry}>Add Enquiry</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── APPLICATIONS ─────────────────────────────────────────────────────────────
function Applications({applicants,setApplicants}){
  const [selected,setSelected]=useState(null);
  const [courseFilter,setCourseFilter]=useState("All");
  const [stageFilter,setStageFilter]=useState("All");
  const [screenAI,setScreenAI]=useState({loading:false,text:"",error:""});
  const [commAI,setCommAI]=useState({loading:false,text:"",error:""});
  const [commType,setCommType]=useState("offer");
  const [showShortlist,setShowShortlist]=useState(false);
  const [shortlistAI,setShortlistAI]=useState({loading:false,error:"",result:null});
  const [shortlistPool,setShortlistPool]=useState([]);
  const [shortlistSelected,setShortlistSelected]=useState({});

  const apps=applicants.filter(a=>!["Enquiry"].includes(a.stage));
  const filtered=apps.filter(a=>(courseFilter==="All"||a.course===courseFilter)&&(stageFilter==="All"||a.stage===stageFilter));

  // ── AI Shortlisting ──────────────────────────────────────────────────────
  // Sends the current candidate pool (Applied / Documents Verified) to the AI
  // and asks it to shortlist holistically (score, 12th %, doc readiness,
  // category balance) — not just a raw score cutoff. Admin reviews and applies.
  const runShortlist=async()=>{
    const pool=filtered.filter(a=>["Applied","Documents Verified"].includes(a.stage));
    setShortlistPool(pool);
    setShowShortlist(true);
    if(pool.length===0){
      setShortlistAI({loading:false,error:"No applicants in Applied / Documents Verified stage match the current filters.",result:null});
      return;
    }
    setShortlistAI({loading:true,error:"",result:null});
    const data=pool.map(a=>`${a.name} | ${a.course} | ${a.category} | Score:${a.score}% | 12th:${a.twelfthPct}% | Docs:${docsComplete(a.docs)?"Complete":"Missing "+docsMissing(a.docs).length} | Notes:${a.notes||"-"} | Interest:${a.interest?.topPriority||a.interest?.reasons?.join("/")||"-"}`).join("\n");
    try{
      const text=await callClaude(
        `Shortlist the strongest candidates from this pool of admission applicants for an Indian engineering college. Consider entrance score, 12th percentage, document readiness, and category balance (do not exclude any category entirely if it has viable candidates).\n\nApplicants:\n${data}\n\nRespond with ONLY valid JSON, no markdown fences, no preamble, in exactly this shape:\n{"shortlisted":[{"name":"...","reason":"one short reason"}],"holdback":[{"name":"...","reason":"one short reason"}]}\nEvery applicant listed above must appear in exactly one of the two arrays.`,
        "You are an admissions shortlisting assistant. You output ONLY valid JSON, nothing else — no markdown, no commentary."
      );
      const clean=text.replace(/```json|```/g,"").trim();
      const parsed=JSON.parse(clean);
      setShortlistAI({loading:false,error:"",result:parsed});
      const preselect={};
      (parsed.shortlisted||[]).forEach(x=>{
        const match=pool.find(a=>a.name.toLowerCase()===String(x.name||"").toLowerCase());
        if(match) preselect[match.id]=true;
      });
      setShortlistSelected(preselect);
    }catch(e){
      setShortlistAI({loading:false,error:"Shortlisting failed or returned an unexpected format. Try again.",result:null});
    }
  };

  const toggleShortlistSel=id=>setShortlistSelected(prev=>({...prev,[id]:!prev[id]}));

  const applyShortlist=()=>{
    const ids=Object.keys(shortlistSelected).filter(id=>shortlistSelected[id]);
    if(!ids.length)return;
    setApplicants(applicants.map(a=>ids.includes(a.id)?{...a,stage:"Merit Listed"}:a));
    setShowShortlist(false);
  };

  const updateStage=(id,stage)=>{
    setApplicants(applicants.map(a=>a.id===id?{...a,stage}:a));
    if(selected?.id===id) setSelected({...selected,stage});
  };

  const updateInterest=(id,interest)=>{
    setApplicants(applicants.map(a=>a.id===id?{...a,interest}:a));
    if(selected?.id===id) setSelected({...selected,interest});
  };

  const fmtInterest = a => {
    const i=a.interest||{};
    const parts=[];
    if(i.topPriority) parts.push(`Top priority: ${i.topPriority}`);
    if(i.reasons?.length) parts.push(`Cited reasons: ${i.reasons.join(", ")}`);
    if(i.comparingWith) parts.push(`Also considering: ${i.comparingWith}`);
    if(i.concerns) parts.push(`Concerns raised: ${i.concerns}`);
    return parts.length?parts.join(" | "):"None captured";
  };

  const screenApplication=async(a)=>{
    setScreenAI({loading:true,text:"",error:""});
    const missing=docsMissing(a.docs);
    try{
      const text=await callClaude(
        `Screen this admission application for an Indian engineering college:\n\nApplicant: ${a.name}\nCourse: ${a.course}\nCategory: ${a.category}\nEntrance Score: ${a.score}%\n12th: ${a.twelfthPct}%\nDocuments Complete: ${docsComplete(a.docs)?"Yes":"No — Missing: "+missing.join(", ")}\nCurrent Stage: ${a.stage}\nNotes: ${a.notes||"None"}\nInterest signals: ${fmtInterest(a)}\n\nProvide:\n1. Recommendation: PROCEED / HOLD / REJECT\n2. Reason for recommendation\n3. If HOLD: what needs to be resolved\n4. If PROCEED: next step and priority, personalised to their stated interest/priority if captured\n5. Any red flags or concerns\n\nBe direct and specific.`
      );
      setScreenAI({loading:false,text,error:""});
    }catch(e){
      setScreenAI({loading:false,text:"",error:"Screening failed."});
    }
  };

  const draftComm=async(a,type)=>{
    setCommAI({loading:true,text:"",error:""});
    const prompts={
      offer:`Draft a formal offer letter for this applicant:\nName: ${a.name}\nCourse: ${a.course}\nCategory: ${a.category}\nScore: ${a.score}%\nInclude: congratulations, seat confirmation, fee payment deadline (15 days), documents to submit on day 1, college contact details. Keep it warm but professional. 150-180 words.`,
      followup:`Draft a follow-up message for this applicant who hasn't responded:\nName: ${a.name}\nCourse: ${a.course}\nCurrent stage: ${a.stage}\nDays since last update: 7\nDraft a WhatsApp/SMS message (under 100 words) to re-engage them. Be friendly, create mild urgency about limited seats, and give a clear call to action.`,
      reject:`Draft a compassionate rejection letter:\nName: ${a.name}\nCourse: ${a.course}\nScore: ${a.score}%\n12th: ${a.twelfthPct}%\nReason: score below cutoff for selected category.\nKeep it respectful, thank them for applying, mention they can apply next year or to alternative courses. 100-120 words.`,
      docs:`Draft a document reminder message:\nName: ${a.name}\nMissing documents: ${docsMissing(a.docs).join(", ")||"None"}\nDraft a WhatsApp message (under 80 words) requesting these documents urgently. Mention the submission deadline. Keep it polite but urgent.`,
    };
    try{
      const text=await callClaude(prompts[type]||prompts.offer);
      setCommAI({loading:false,text,error:""});
    }catch(e){
      setCommAI({loading:false,text:"",error:"Draft failed."});
    }
  };

  return(
    <div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <select style={{...s.input,width:"auto"}} value={courseFilter} onChange={e=>setCourseFilter(e.target.value)}>
          <option>All</option>{COURSES.map(c=><option key={c}>{c}</option>)}
        </select>
        <select style={{...s.input,width:"auto"}} value={stageFilter} onChange={e=>setStageFilter(e.target.value)}>
          <option>All</option>{STAGES.filter(s=>s!=="Enquiry").map(s=><option key={s}>{s}</option>)}
        </select>
        <button style={{...s.btn("ai"),marginLeft:"auto"}} onClick={runShortlist}>✦ AI Shortlist</button>
        <span style={{...s.badge("blue"),padding:"6px 12px",fontSize:11}}>{filtered.length} applications</span>
      </div>

      <div style={s.card}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Applicant","Course","Category","Score","12th","Documents","Stage","Actions"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(a=>{
              const missing=docsMissing(a.docs).length;
              return(
                <tr key={a.id} style={{cursor:"pointer"}} onClick={()=>{setSelected(a);setScreenAI({loading:false,text:"",error:""});setCommAI({loading:false,text:"",error:""});}}>
                  <td style={s.td}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontWeight:600}}>{a.name}</span>
                      {(a.interest?.reasons?.length>0||a.interest?.topPriority)&&<span title="Interest signal captured" style={{fontSize:10,color:C.purple}}>●</span>}
                    </div>
                    <div style={{fontSize:10,color:C.graphite}}>{a.phone}</div>
                  </td>
                  <td style={s.td}>{a.course}</td>
                  <td style={s.td}><span style={s.badge("blue")}>{a.category}</span></td>
                  <td style={{...s.td,fontWeight:600,color:a.score>=85?C.green:a.score>=70?C.amber:C.red}}>{a.score}%</td>
                  <td style={s.td}>{a.twelfthPct}%</td>
                  <td style={s.td}>
                    {missing===0
                      ?<span style={s.badge("green")}>Complete</span>
                      :<span style={s.badge("amber")}>{missing} missing</span>
                    }
                  </td>
                  <td style={s.td}><StagePill stage={a.stage}/></td>
                  <td style={s.td} onClick={e=>e.stopPropagation()}>
                    <select style={{...s.input,width:140,padding:"4px 6px"}} value={a.stage} onChange={e=>updateStage(a.id,e.target.value)}>
                      {STAGES.filter(s=>s!=="Enquiry").map(s=><option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Applicant Detail Modal */}
      {selected&&(
        <Modal title={selected.name} onClose={()=>setSelected(null)} width={620}>
          {/* Basic info */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
            {[["Course",selected.course],["Category",selected.category],["Score",`${selected.score}%`],["12th %",`${selected.twelfthPct}%`],["City",`${selected.city}, ${selected.state}`],["Source",selected.source],["Applied",fmtDate(selected.appliedDate)],["Stage",selected.stage]].map(([k,v])=>(
              <div key={k} style={{padding:"8px 10px",background:C.paper,borderRadius:6}}>
                <div style={{fontSize:10,color:C.graphite,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em"}}>{k}</div>
                <div style={{fontSize:12,color:C.navy,fontWeight:500,marginTop:2}}>{v}</div>
              </div>
            ))}
          </div>

          {/* Documents */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:700,color:C.navy,marginBottom:8}}>Documents</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {Object.entries(selected.docs).map(([doc,status])=>(
                <span key={doc} style={s.badge(status?"green":"red")}>{status?"✓":"✗"} {doc.charAt(0).toUpperCase()+doc.slice(1)}</span>
              ))}
            </div>
          </div>

          {/* Interest & shortlisting signals */}
          <div style={{marginBottom:16,padding:14,background:C.paper,borderRadius:8,border:`1px solid ${C.line}`}}>
            <div style={{fontSize:12,fontWeight:700,color:C.navy,marginBottom:10}}>Interest & Shortlisting Signals</div>
            <InterestEditor interest={selected.interest} onChange={next=>updateInterest(selected.id,next)}/>
          </div>

          {/* Stage update */}
          <div style={{marginBottom:16,display:"flex",gap:10,alignItems:"center"}}>
            <div style={{fontSize:12,fontWeight:700,color:C.navy}}>Update Stage:</div>
            <select style={{...s.input,width:"auto"}} value={selected.stage} onChange={e=>updateStage(selected.id,e.target.value)}>
              {STAGES.filter(s=>s!=="Enquiry").map(s=><option key={s}>{s}</option>)}
            </select>
          </div>

          {/* AI Screener */}
          <div style={{...s.aiCard,margin:0,marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontSize:13,fontWeight:700,color:C.navy}}>✦ AI Application Screener</div>
              <button style={s.btn("ai")} onClick={()=>screenApplication(selected)} disabled={screenAI.loading}>
                {screenAI.loading?"Screening...":"✦ Screen Application"}
              </button>
            </div>
            <div style={{fontSize:11,color:C.graphite,marginTop:3}}>AI checks completeness, scores, documents and gives a PROCEED / HOLD / REJECT recommendation.</div>
            <AIResult {...screenAI}/>
          </div>

          {/* AI Communication Drafter */}
          <div style={{...s.aiCard,margin:0}}>
            <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:8}}>✦ AI Communication Drafter</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {[["offer","Offer Letter"],["followup","Follow-up Message"],["docs","Docs Reminder"],["reject","Rejection Letter"]].map(([type,label])=>(
                <button key={type} style={{...s.btn(commType===type?"ai":"ghost"),fontSize:11}} onClick={()=>{setCommType(type);setCommAI({loading:false,text:"",error:""});}}>
                  {label}
                </button>
              ))}
              <button style={{...s.btn("teal"),marginLeft:"auto"}} onClick={()=>draftComm(selected,commType)} disabled={commAI.loading}>
                {commAI.loading?"Drafting...":"✦ Draft"}
              </button>
            </div>
            <AIResult {...commAI}/>
          </div>
        </Modal>
      )}

      {/* AI Shortlisting Modal */}
      {showShortlist&&(
        <Modal title="✦ AI Shortlisting" onClose={()=>setShowShortlist(false)} width={640}>
          <div style={{fontSize:12,color:C.graphite,marginBottom:14}}>
            AI reviews score, 12th %, document readiness and category balance across {shortlistPool.length} candidate{shortlistPool.length===1?"":"s"} in Applied / Documents Verified, then recommends who to move to Merit Listed. Review and adjust the selection before applying.
          </div>
          {shortlistAI.loading&&<div style={{display:"flex",alignItems:"center",gap:8,color:C.purple,fontSize:12,padding:"20px 0"}}><span style={{display:"inline-block",width:14,height:14,border:`2px solid #C4B5FD`,borderTop:`2px solid ${C.purple}`,borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>Shortlisting candidates...</div>}
          {shortlistAI.error&&<div style={{fontSize:12,color:C.red,padding:"12px 0"}}>{shortlistAI.error}</div>}
          {shortlistAI.result&&(
            <div>
              <div style={{fontSize:12,fontWeight:700,color:C.navy,marginBottom:8}}>Recommended to Shortlist ({(shortlistAI.result.shortlisted||[]).length})</div>
              {(shortlistAI.result.shortlisted||[]).map((x,i)=>{
                const match=shortlistPool.find(a=>a.name.toLowerCase()===String(x.name||"").toLowerCase());
                return(
                  <label key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"8px 10px",borderRadius:6,background:C.greenSoft,marginBottom:6,cursor:match?"pointer":"default"}}>
                    <input type="checkbox" style={{marginTop:2}} disabled={!match} checked={!!(match&&shortlistSelected[match.id])} onChange={()=>match&&toggleShortlistSel(match.id)}/>
                    <div>
                      <div style={{fontSize:12,fontWeight:700,color:C.navy}}>{x.name}{!match&&<span style={{color:C.red,fontWeight:400}}> (not matched to a record)</span>}</div>
                      <div style={{fontSize:11,color:C.graphite,marginTop:1}}>{x.reason}</div>
                    </div>
                  </label>
                );
              })}
              {(shortlistAI.result.holdback||[]).length>0&&(
                <>
                  <div style={{fontSize:12,fontWeight:700,color:C.navy,margin:"14px 0 8px"}}>Hold Back ({shortlistAI.result.holdback.length})</div>
                  {shortlistAI.result.holdback.map((x,i)=>(
                    <div key={i} style={{padding:"7px 10px",borderRadius:6,background:C.paper,marginBottom:5}}>
                      <div style={{fontSize:12,fontWeight:600,color:C.navy}}>{x.name}</div>
                      <div style={{fontSize:11,color:C.graphite,marginTop:1}}>{x.reason}</div>
                    </div>
                  ))}
                </>
              )}
              <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:18}}>
                <button style={s.btn("ghost")} onClick={()=>setShowShortlist(false)}>Cancel</button>
                <button style={s.btn("primary")} onClick={applyShortlist} disabled={!Object.values(shortlistSelected).some(Boolean)}>
                  Move Selected to Merit Listed
                </button>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}

// ── INTEREST INSIGHTS ────────────────────────────────────────────────────────
// The direct answer to "high-intake programs run on gut feeling": rolls up the
// structured interest signal captured in Enquiries/Applications into a
// per-course profile, so a 300-applicant program gets the same "what do
// people actually want here" visibility a 20-applicant program gets for free
// from a counsellor's memory.
function InterestInsights({applicants,setApplicants}){
  const courseCounts = COURSES.map(c=>({course:c,count:applicants.filter(a=>a.course===c).length})).sort((a,b)=>b.count-a.count);
  const [courseFilter,setCourseFilter]=useState(courseCounts[0]?.course||COURSES[0]);
  const [msgAI,setMsgAI]=useState({loading:false,text:"",error:""});
  const [queueTarget,setQueueTarget]=useState(null);

  const agg = aggregateInterest(applicants, courseFilter);
  const coveragePct = agg.poolSize ? Math.round((agg.coverage/agg.poolSize)*100) : 0;
  const isHighIntake = agg.poolSize >= 8; // same threshold logic a college would use to flag "too many to know individually"
  const coverageBand =
    coveragePct>=75 ? {label:"Strong program-level signal",color:"green"} :
    coveragePct>=50 ? {label:"Useful for campaign planning",color:"green"} :
    coveragePct>=25 ? {label:"Directional only — use cautiously",color:"amber"} :
    {label:"Too thin to act on",color:"red"};
  const [expandedSegment,setExpandedSegment]=useState(null);

  // ── Capture queue ─────────────────────────────────────────────────────────
  // Coverage alone is a metric you can only watch go up or down. This turns it
  // into something a counsellor can act on: who to capture intent from next,
  // ranked by how far along / how strong a candidate they already are — so
  // capture effort goes to the applicants most worth knowing about first,
  // not in application order.
  const missingSignal = applicants
    .filter(a=>a.course===courseFilter && a.stage!=="Rejected" && !(a.interest?.reasons?.length>0 || a.interest?.topPriority))
    .sort((a,b)=>{
      const stageRank = STAGES.indexOf(b.stage) - STAGES.indexOf(a.stage);
      if(stageRank!==0) return stageRank;
      return (b.score||0)-(a.score||0);
    });
  const queue = missingSignal.slice(0,10);

  const updateInterest=(id,interest)=>setApplicants(applicants.map(a=>a.id===id?{...a,interest}:a));

  const objections = applicants.filter(a=>a.course===courseFilter&&a.interest?.concerns).map(a=>({name:a.name,concern:a.interest.concerns}));

  const Bar=({label,count,max})=>(
    <div style={{marginBottom:8}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:C.navy,marginBottom:3}}>
        <span style={{fontWeight:600}}>{label}</span><span style={{color:C.graphite}}>{count}</span>
      </div>
      <div style={{width:"100%",height:6,background:C.line,borderRadius:3,overflow:"hidden"}}>
        <div style={{width:`${max?Math.round((count/max)*100):0}%`,height:"100%",background:C.purple,borderRadius:3}}/>
      </div>
    </div>
  );

  const generateMessaging=async()=>{
    setMsgAI({loading:true,text:"",error:""});
    try{
      const segmentSummary = agg.segments.map(seg=>`${seg.priority}: ${seg.total} students (High intent:${seg.High}, Medium:${seg.Medium}, Low:${seg.Low}, Unrated:${seg.unrated})`).join("\n");
      const text=await callClaude(
        `You are helping an Indian college design outreach messaging for a specific program, because the counselling team cannot personalise messaging 1:1 at this program's applicant volume the way they can for smaller programs.\n\nProgram: ${courseFilter}\nTotal applicants/enquiries in pipeline: ${agg.poolSize}\nApplicants with a captured interest signal: ${agg.coverage} (${coveragePct}% coverage — ${coverageBand.label})\n\nSegments by top priority, with intent-strength breakdown:\n${segmentSummary||"none captured"}\n\nTop stated reasons for interest: ${agg.reasons.map(([r,c])=>`${r} (${c})`).join(", ")||"none captured"}\nCompetitor institutions mentioned: ${agg.comparators.map(([c,n])=>`${c} (${n})`).join(", ")||"none captured"}\nObjections/concerns raised by applicants: ${objections.map(o=>o.concern).join("; ")||"none captured"}\n\nBased on this, provide:\n1. For each segment above, a distinct messaging angle — prioritise high-intent segments first, and note if a segment is mostly unrated/low-intent and needs nurturing rather than a hard push\n2. The single biggest objection to address in outreach right now, and how to counter it\n3. One line naming which segment to contact first this week and why\n4. If coverage (${coveragePct}%) is below 50%, explicitly say these recommendations are directional only and name what additional signal capture would most improve confidence\n\nBe specific to this program, not generic admissions advice.`
      );
      setMsgAI({loading:false,text,error:""});
    }catch(e){
      setMsgAI({loading:false,text:"",error:"Couldn't generate messaging. Try again."});
    }
  };

  return(
    <div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <select style={{...s.input,width:"auto"}} value={courseFilter} onChange={e=>{setCourseFilter(e.target.value);setMsgAI({loading:false,text:"",error:""});}}>
          {courseCounts.map(c=><option key={c.course} value={c.course}>{c.course} ({c.count})</option>)}
        </select>
        {isHighIntake&&<span style={s.badge("amber")}>High intake — hardest to personalise by memory</span>}
        <span style={{...s.badge(coverageBand.color),marginLeft:"auto"}}>
          {agg.coverage}/{agg.poolSize} captured ({coveragePct}%) — {coverageBand.label}
        </span>
      </div>

      {coveragePct<25&&agg.poolSize>0&&(
        <div style={{fontSize:11,color:C.amber,marginBottom:14,padding:"8px 12px",background:C.amberSoft,borderRadius:6}}>
          ⚠ Coverage is too thin to act on for this program — segments and messaging below are shown for reference only. Capture more signal from Enquiries/Applications (the ✦ Extract from conversation box) before using this to plan outreach.
        </div>
      )}

      <div style={s.card}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>Capture Queue — who to talk to next</div>
            <div style={{fontSize:11,color:C.graphite}}>
              {missingSignal.length} applicant{missingSignal.length===1?"":"s"} in this program have no intent signal yet, ranked by how far along / how strong they are so capture effort goes to the highest-value applicants first.
            </div>
          </div>
          {missingSignal.length>0&&<span style={s.badge("amber")}>{missingSignal.length} to capture</span>}
        </div>
        {queue.length===0
          ? <div style={{fontSize:12,color:C.graphite,fontStyle:"italic",marginTop:10}}>Everyone active in this program has a captured signal. Nice.</div>
          : (
            <table style={{width:"100%",borderCollapse:"collapse",marginTop:10}}>
              <thead><tr>{["Applicant","Stage","Score","Source",""].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
              <tbody>
                {queue.map(a=>(
                  <tr key={a.id}>
                    <td style={s.td}><div style={{fontWeight:600}}>{a.name}</div><div style={{fontSize:10,color:C.graphite}}>{a.phone}</div></td>
                    <td style={s.td}><StagePill stage={a.stage}/></td>
                    <td style={{...s.td,fontWeight:600,color:a.score>=85?C.green:a.score>=70?C.amber:C.red}}>{a.score}%</td>
                    <td style={s.td}>{a.source}</td>
                    <td style={s.td}><button style={{...s.btn("secondary"),fontSize:11,padding:"5px 10px"}} onClick={()=>setQueueTarget(a)}>Capture Signal</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
        {missingSignal.length>10&&<div style={{fontSize:10,color:C.graphite,marginTop:8}}>Showing top 10 of {missingSignal.length} by priority.</div>}
      </div>

      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>Segments — by priority × intent strength</div>
        <div style={{fontSize:11,color:C.graphite,marginBottom:12}}>Who to act on, not just how many mentioned what. Click a segment to see the applicants in it.</div>
        {agg.segments.length===0
          ? <div style={{fontSize:12,color:C.graphite,fontStyle:"italic"}}>No segments yet — capture priority + intent strength for a few applicants first.</div>
          : agg.segments.map(seg=>(
            <div key={seg.priority} style={{marginBottom:8,border:`1px solid ${C.line}`,borderRadius:8,overflow:"hidden"}}>
              <div onClick={()=>setExpandedSegment(expandedSegment===seg.priority?null:seg.priority)} style={{cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 12px",background:C.paper}}>
                <div style={{fontSize:12,fontWeight:700,color:C.navy}}>{seg.priority} — {seg.total} student{seg.total===1?"":"s"}</div>
                <div style={{display:"flex",gap:6}}>
                  {seg.High>0&&<span style={s.badge("green")}>{seg.High} High</span>}
                  {seg.Medium>0&&<span style={s.badge("amber")}>{seg.Medium} Medium</span>}
                  {seg.Low>0&&<span style={s.badge("red")}>{seg.Low} Low</span>}
                  {seg.unrated>0&&<span style={s.badge("blue")}>{seg.unrated} Unrated</span>}
                </div>
              </div>
              {expandedSegment===seg.priority&&(
                <div style={{padding:"8px 12px"}}>
                  {seg.applicants.map((a,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderTop:i>0?`1px solid ${C.line}`:"none"}}>
                      <div style={{fontSize:12,color:C.navy,fontWeight:600}}>{a.name}</div>
                      <div style={{display:"flex",gap:8,alignItems:"center"}}>
                        {a.comparingWith&&<span style={{fontSize:10,color:C.graphite}}>vs. {a.comparingWith}</span>}
                        {a.concerns&&<span style={{fontSize:10,color:C.graphite}}>· {a.concerns}</span>}
                        <span style={s.badge(a.intentStrength==="High"?"green":a.intentStrength==="Medium"?"amber":a.intentStrength==="Low"?"red":"blue")}>{a.intentStrength}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        }
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:12}}>Why applicants want this program</div>
          {agg.reasons.length===0
            ? <div style={{fontSize:12,color:C.graphite,fontStyle:"italic"}}>No reasons captured yet for this program.</div>
            : agg.reasons.map(([r,c])=><Bar key={r} label={r} count={c} max={agg.reasons[0][1]}/>)
          }
        </div>
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:12}}>What they're prioritising in their decision</div>
          {agg.priorities.length===0
            ? <div style={{fontSize:12,color:C.graphite,fontStyle:"italic"}}>No priorities captured yet for this program.</div>
            : agg.priorities.map(([p,c])=><Bar key={p} label={p} count={c} max={agg.priorities[0][1]}/>)
          }
        </div>
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:12}}>Competing institutions mentioned</div>
          {agg.comparators.length===0
            ? <div style={{fontSize:12,color:C.graphite,fontStyle:"italic"}}>No competitors mentioned yet.</div>
            : <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{agg.comparators.map(([name,n])=><span key={name} style={s.badge("blue")}>{name} × {n}</span>)}</div>
          }
        </div>
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:12}}>Objections raised</div>
          {objections.length===0
            ? <div style={{fontSize:12,color:C.graphite,fontStyle:"italic"}}>None captured yet.</div>
            : <div style={{display:"flex",flexDirection:"column",gap:6}}>{objections.map((o,i)=>(
                <div key={i} style={{fontSize:11,padding:"6px 8px",background:C.paper,borderRadius:6}}><strong style={{color:C.navy}}>{o.name}:</strong> <span style={{color:C.graphite}}>{o.concern}</span></div>
              ))}</div>
          }
        </div>
      </div>

      <div style={s.aiCard}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.navy,marginBottom:3}}>✦ AI Program Messaging Assistant</div>
            <div style={{fontSize:12,color:C.graphite}}>Turns the aggregated signal above into applicant segments and a messaging angle for each — built for programs too large to personalise one conversation at a time.</div>
          </div>
          <button style={{...s.btn("ai"),flexShrink:0,marginLeft:16}} onClick={generateMessaging} disabled={msgAI.loading||coveragePct<25}>
            {msgAI.loading?"Generating...":"✦ Generate Messaging"}
          </button>
        </div>
        {coveragePct<25&&<div style={{fontSize:11,color:C.graphite,marginTop:8,fontStyle:"italic"}}>Needs at least 25% coverage on this program before messaging is generated ({agg.coverage}/{agg.poolSize} captured today).</div>}
        <AIResult {...msgAI}/>
      </div>

      {queueTarget&&(
        <Modal title={`Capture Signal — ${queueTarget.name}`} onClose={()=>setQueueTarget(null)} width={620}>
          <div style={{display:"flex",gap:12,marginBottom:14,flexWrap:"wrap"}}>
            <span style={s.badge("blue")}>{queueTarget.course}</span>
            <StagePill stage={queueTarget.stage}/>
            <span style={{fontSize:12,color:C.graphite}}>Score: <strong style={{color:C.navy}}>{queueTarget.score}%</strong></span>
            <span style={{fontSize:12,color:C.graphite}}>Source: {queueTarget.source}</span>
          </div>
          <InterestEditor interest={queueTarget.interest} onChange={next=>{updateInterest(queueTarget.id,next);setQueueTarget({...queueTarget,interest:next});}}/>
          <div style={{display:"flex",justifyContent:"flex-end",marginTop:16}}>
            <button style={s.btn("primary")} onClick={()=>setQueueTarget(null)}>Done</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── MERIT LIST ────────────────────────────────────────────────────────────────
function MeritList({applicants,setApplicants}){
  const [course,setCourse]=useState(COURSES[0]);
  const [meritAI,setMeritAI]=useState({loading:false,text:"",error:""});
  const [cutoffs,setCutoffs]=useState({General:80,OBC:70,SC:60,ST:55,EWS:72});

  const eligible=applicants.filter(a=>a.course===course&&!["Enquiry","Rejected"].includes(a.stage));
  const ranked=[...eligible].sort((a,b)=>b.score-a.score);

  const meritListed=applicants.filter(a=>a.stage==="Merit Listed"&&a.course===course);

  const generateMeritList=()=>{
    const ids=ranked.filter(a=>a.score>=cutoffs[a.category]).map(a=>a.id);
    setApplicants(applicants.map(a=>{
      if(a.course===course&&!["Enquiry","Rejected","Fee Paid","Confirmed"].includes(a.stage)){
        return {...a,stage:ids.includes(a.id)?"Merit Listed":"Rejected"};
      }
      return a;
    }));
  };

  const analyseList=async()=>{
    setMeritAI({loading:true,text:"",error:""});
    const data=ranked.map(a=>`${a.name} | ${a.category} | ${a.score}% | ${a.stage}`).join("\n");
    const seatInfo=SEAT_MATRIX.find(s=>s.course===course);
    try{
      const text=await callClaude(
        `Analyse this merit list for ${course} admissions at an Indian engineering college:\n\nApplicants:\n${data}\n\nSeat Matrix: Total ${seatInfo?.total||60} seats (General: ${seatInfo?.general}, OBC: ${seatInfo?.obc}, SC: ${seatInfo?.sc}, ST: ${seatInfo?.st})\n\nCurrent Cutoffs Applied: ${JSON.stringify(cutoffs)}\n\nProvide:\n1. Merit list health assessment\n2. Category-wise fill analysis — which categories are at risk?\n3. Should cutoffs be adjusted? Specific recommendations per category\n4. Waitlist recommendation — how many to keep on waitlist?\n5. Any diversity/inclusion concerns\n\nBe specific with numbers.`
      );
      setMeritAI({loading:false,text,error:""});
    }catch(e){
      setMeritAI({loading:false,text:"",error:"Analysis failed."});
    }
  };

  return(
    <div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <select style={{...s.input,width:"auto"}} value={course} onChange={e=>{setCourse(e.target.value);setMeritAI({loading:false,text:"",error:""});}}>
          {COURSES.map(c=><option key={c}>{c}</option>)}
        </select>
        <span style={{fontSize:12,color:C.graphite}}>{ranked.length} eligible applicants</span>
        <div style={{marginLeft:"auto",display:"flex",gap:8}}>
          <button style={s.btn("ai")} onClick={analyseList} disabled={meritAI.loading}>✦ AI Analyse</button>
          <button style={s.btn("primary")} onClick={generateMeritList}>Generate Merit List</button>
        </div>
      </div>

      {/* Cutoff settings */}
      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Cutoff Configuration — {course}</div>
        <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
          {CATEGORIES.map(cat=>(
            <div key={cat} style={{flex:1,minWidth:100}}>
              <label style={s.label}>{cat} Cutoff %</label>
              <input type="number" style={s.input} value={cutoffs[cat]} onChange={e=>setCutoffs({...cutoffs,[cat]:parseFloat(e.target.value)||0})} min={0} max={100}/>
            </div>
          ))}
        </div>
        <div style={{fontSize:11,color:C.graphite,marginTop:10}}>Set minimum entrance score required per category. Applicants below cutoff will be marked Rejected when merit list is generated.</div>
      </div>

      {/* AI Analysis */}
      <div style={s.aiCard}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>✦ AI Merit List Analyser</div>
        <div style={{fontSize:12,color:C.graphite,marginBottom:8}}>AI analyses category-wise fill rates, recommends cutoff adjustments, and identifies waitlist requirements.</div>
        <AIResult {...meritAI}/>
        {!meritAI.text&&!meritAI.loading&&<button style={s.btn("ai")} onClick={analyseList}>✦ Run Analysis</button>}
      </div>

      {/* Ranked list */}
      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Ranked Applicants — {course}</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Rank","Name","Category","Entrance Score","12th %","Stage","Cutoff",""].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {ranked.map((a,i)=>{
              const aboveCutoff=a.score>=cutoffs[a.category];
              return(
                <tr key={a.id} style={{background:i%2===0?C.paper:C.white}}>
                  <td style={{...s.td,fontWeight:700,color:C.purple}}>#{i+1}</td>
                  <td style={{...s.td,fontWeight:600}}>{a.name}</td>
                  <td style={s.td}><span style={s.badge("blue")}>{a.category}</span></td>
                  <td style={{...s.td,fontWeight:700,color:aboveCutoff?C.green:C.red}}>{a.score}%</td>
                  <td style={s.td}>{a.twelfthPct}%</td>
                  <td style={s.td}><StagePill stage={a.stage}/></td>
                  <td style={s.td}><span style={s.badge(aboveCutoff?"green":"red")}>{aboveCutoff?"Above":"Below"} ({cutoffs[a.category]}%)</span></td>
                  <td style={s.td}><span style={{fontSize:11,color:C.graphite}}>{a.city}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── REPORTS ───────────────────────────────────────────────────────────────────
function AdmissionReports({applicants}){
  const [reportAI,setReportAI]=useState({loading:false,text:"",error:""});

  const confirmed=applicants.filter(a=>["Confirmed","Fee Paid"].includes(a.stage));
  const byCategory=CATEGORIES.map(c=>({cat:c,count:confirmed.filter(a=>a.category===c).length}));
  const byCourse=COURSES.map(c=>({course:c,apps:applicants.filter(a=>a.course===c).length,confirmed:confirmed.filter(a=>a.course===c).length})).filter(x=>x.apps>0);
  const bySource=SOURCES.map(s=>({source:s,count:applicants.filter(a=>a.source===s).length})).filter(x=>x.count>0);
  const stateWise=[...new Set(applicants.map(a=>a.state))].map(state=>({state,count:applicants.filter(a=>a.state===state).length})).sort((a,b)=>b.count-a.count).slice(0,8);

  const generateNaacReport=async()=>{
    setReportAI({loading:true,text:"",error:""});
    const catData=byCategory.map(x=>`${x.cat}: ${x.count}`).join(", ");
    const courseData=byCourse.map(x=>`${x.course}: ${x.apps} applications, ${x.confirmed} confirmed`).join("; ");
    try{
      const text=await callClaude(
        `Write the NAAC SSR Criterion 2 narrative on student enrolment and profile for this institution:\n\nTotal Applications: ${applicants.length}\nTotal Confirmed/Enrolled: ${confirmed.length}\nConversion Rate: ${Math.round((confirmed.length/applicants.length)*100)}%\n\nCategory-wise enrollment:\n${catData}\n\nCourse-wise:\n${courseData}\n\nState diversity: Students from ${[...new Set(applicants.map(a=>a.state))].length} states\n\nWrite 200-250 words in formal academic language suitable for NAAC SSR Criterion 2.1 (Student Enrolment and Profile). Highlight diversity, demand ratio, category representation, and geographic reach. Use formal third-person narrative style.`,
        "You are writing NAAC SSR documentation for an Indian engineering college. Write in formal academic language suitable for NAAC peer review."
      );
      setReportAI({loading:false,text,error:""});
    }catch(e){
      setReportAI({loading:false,text:"",error:"Report generation failed."});
    }
  };

  return(
    <div>
      <div style={{display:"flex",gap:10,marginBottom:16,justifyContent:"flex-end"}}>
        <button style={s.btn("ghost")} onClick={()=>alert("In production: exports NAAC-formatted enrollment data as PDF.")}>↓ Export PDF</button>
        <button style={s.btn("ghost")} onClick={()=>alert("In production: exports enrollment data as Excel.")}>↓ Export Excel</button>
      </div>

      {/* Summary stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:16}}>
        {[
          {label:"Total Applications",val:applicants.length,color:C.purple},
          {label:"Confirmed Admissions",val:confirmed.length,color:C.green},
          {label:"Conversion Rate",val:`${Math.round((confirmed.length/applicants.length)*100)}%`,color:C.blue},
          {label:"States Represented",val:[...new Set(applicants.map(a=>a.state))].length,color:C.amber},
        ].map(({label,val,color})=>(
          <div key={label} style={{...s.card,margin:0,textAlign:"center",borderTop:`3px solid ${color}`}}>
            <div style={{fontSize:24,fontWeight:800,color}}>{val}</div>
            <div style={{fontSize:11,color:C.graphite,marginTop:4}}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        {/* Category */}
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Enrollment by Category</div>
          {byCategory.filter(x=>x.count>0).map(({cat,count})=>(
            <div key={cat} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{fontSize:12}}>{cat}</span>
                <span style={{fontSize:11,fontWeight:600,color:C.purple}}>{count}</span>
              </div>
              <div style={{height:5,background:C.line,borderRadius:3,overflow:"hidden"}}>
                <div style={{width:`${confirmed.length?Math.min(100,(count/confirmed.length)*100):0}%`,height:"100%",background:`linear-gradient(90deg,${C.purple},${C.blue})`,borderRadius:3}}/>
              </div>
            </div>
          ))}
        </div>

        {/* Source */}
        <div style={s.card}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Applications by Source</div>
          {bySource.map(({source,count})=>(
            <div key={source} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{fontSize:12}}>{source}</span>
                <span style={{fontSize:11,fontWeight:600,color:C.teal}}>{count}</span>
              </div>
              <div style={{height:5,background:C.line,borderRadius:3,overflow:"hidden"}}>
                <div style={{width:`${applicants.length?Math.min(100,(count/applicants.length)*100):0}%`,height:"100%",background:C.teal,borderRadius:3}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course table */}
      <div style={{...s.card,marginBottom:16}}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Course-wise Enrollment Report</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Course","Applications","Confirmed","Conversion Rate","Status"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {byCourse.map(({course,apps,confirmed:conf})=>{
              const rate=Math.round((conf/apps)*100);
              return(
                <tr key={course}>
                  <td style={{...s.td,fontWeight:600}}>{course}</td>
                  <td style={s.td}>{apps}</td>
                  <td style={{...s.td,fontWeight:600,color:C.green}}>{conf}</td>
                  <td style={s.td}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <div style={{width:60,height:5,background:C.line,borderRadius:3,overflow:"hidden"}}>
                        <div style={{width:`${rate}%`,height:"100%",background:rate>=50?C.green:C.amber,borderRadius:3}}/>
                      </div>
                      <span style={{fontSize:11,fontWeight:600}}>{rate}%</span>
                    </div>
                  </td>
                  <td style={s.td}><span style={s.badge(rate>=50?"green":rate>=30?"amber":"red")}>{rate>=50?"On Track":rate>=30?"Needs Attention":"At Risk"}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* AI NAAC Narrative */}
      <div style={s.aiCard}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.navy,marginBottom:3}}>✦ AI NAAC SSR Narrative Generator</div>
            <div style={{fontSize:12,color:C.graphite}}>Auto-generate the Criterion 2.1 student enrolment narrative from your admission data — ready to paste into your SSR.</div>
          </div>
          <button style={{...s.btn("ai"),flexShrink:0,marginLeft:16}} onClick={generateNaacReport} disabled={reportAI.loading}>
            {reportAI.loading?"Generating...":"✦ Generate SSR Narrative"}
          </button>
        </div>
        {(reportAI.loading||reportAI.text||reportAI.error)&&(
          <div style={{marginTop:14,paddingTop:14,borderTop:"1px solid #C4B5FD"}}>
            {reportAI.loading&&<div style={{color:C.purple,fontSize:12}}>Writing NAAC Criterion 2.1 narrative...</div>}
            {reportAI.text&&(
              <div>
                <div style={{fontSize:12.5,color:C.navy,lineHeight:1.75,fontStyle:"italic",border:"1px solid #C4B5FD",borderRadius:6,padding:16,background:C.white}}>{reportAI.text}</div>
                <div style={{fontSize:11,color:C.graphite,marginTop:8}}>✓ Ready to paste into NAAC SSR Criterion 2.1</div>
              </div>
            )}
            {reportAI.error&&<div style={{color:C.red,fontSize:12}}>{reportAI.error}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

// ── NEW ADMISSION FORM (configurable) ────────────────────────────────────────
const OPTION_SOURCES = {COURSES,CATEGORIES,SOURCES};

function NewAdmission({applicants,setApplicants,settings,goTo}){
  const fields=settings.formFields.filter(f=>f.enabled);
  const requiredDocs=t=>settings.docRequirements[t]||[];

  const buildEmptyForm=()=>{
    const base={};
    fields.forEach(f=>{ base[f.key]= f.type==="select" ? OPTION_SOURCES[f.options][0] : ""; });
    const custom={}; settings.customFields.forEach(f=>{custom[f.key]="";});
    return {...base,custom,docs:Object.fromEntries(requiredDocs(base.course||COURSES[0]).map(d=>[d,false])),docFiles:{}};
  };

  const [form,setForm]=useState(buildEmptyForm);
  const [interest,setInterest]=useState({reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""});
  const [stage,setStage]=useState("Applied");
  const [errors,setErrors]=useState({});
  const [uploadErrors,setUploadErrors]=useState({});
  const [reviewAI,setReviewAI]=useState({loading:false,text:"",error:""});
  const [submitted,setSubmitted]=useState(null);
  const [submitting,setSubmitting]=useState(false);

  const setField=(k,v)=>{
    const next={...form,[k]:v};
    if(k==="course") next.docs=Object.fromEntries(requiredDocs(v).map(d=>[d,form.docs?.[d]||false]));
    setForm(next);
  };
  const setCustomField=(k,v)=>setForm({...form,custom:{...form.custom,[k]:v}});
  const toggleDoc=k=>setForm({...form,docs:{...form.docs,[k]:!form.docs[k]}});

  // ── Document upload ──────────────────────────────────────────────────────
  const MAX_FILE_MB=5;
  const ACCEPTED_TYPES=["application/pdf","image/jpeg","image/jpg","image/png"];

  const uploadFile=(doc,fileList)=>{
    const file=fileList?.[0];
    if(!file)return;
    if(!ACCEPTED_TYPES.includes(file.type)){
      setUploadErrors(prev=>({...prev,[doc]:"Only PDF, JPG or PNG files are accepted"}));
      return;
    }
    if(file.size>MAX_FILE_MB*1024*1024){
      setUploadErrors(prev=>({...prev,[doc]:`File is too large — max ${MAX_FILE_MB}MB`}));
      return;
    }
    setUploadErrors(prev=>({...prev,[doc]:""}));
    const reader=new FileReader();
    reader.onload=()=>{
      setForm(prev=>({
        ...prev,
        docs:{...prev.docs,[doc]:true},
        docFiles:{...prev.docFiles,[doc]:{name:file.name,size:file.size,type:file.type,dataUrl:reader.result}},
      }));
    };
    reader.onerror=()=>setUploadErrors(prev=>({...prev,[doc]:"Couldn't read that file — try again"}));
    reader.readAsDataURL(file);
  };

  const removeFile=doc=>{
    setForm(prev=>{
      const docFiles={...prev.docFiles}; delete docFiles[doc];
      return {...prev,docFiles,docs:{...prev.docs,[doc]:false}};
    });
    setUploadErrors(prev=>({...prev,[doc]:""}));
  };

  const viewFile=doc=>{
    const f=form.docFiles?.[doc];
    if(!f)return;
    const w=window.open();
    if(w) w.document.write(f.type==="application/pdf"?`<iframe src="${f.dataUrl}" style="width:100%;height:100%;border:none"></iframe>`:`<img src="${f.dataUrl}" style="max-width:100%"/>`);
  };

  const validate=()=>{
    const e={};
    fields.forEach(f=>{
      const v=form[f.key];
      if(f.required&&(v===undefined||v===null||String(v).trim()==="")) e[f.key]=`${f.label} is required`;
    });
    if(form.phone&&!/^\d{10}$/.test(String(form.phone).trim())) e.phone="Enter a valid 10-digit phone number";
    if(form.email&&!/^\S+@\S+\.\S+$/.test(form.email)) e.email="Enter a valid email address";
    if(form.score!==undefined&&form.score!==""&&(isNaN(form.score)||form.score<0||form.score>100)) e.score="Score must be 0–100";
    if(form.twelfthPct!==undefined&&form.twelfthPct!==""&&(isNaN(form.twelfthPct)||form.twelfthPct<0||form.twelfthPct>100)) e.twelfthPct="Percentage must be 0–100";
    settings.customFields.forEach(f=>{
      if(f.required&&!String(form.custom[f.key]||"").trim()) e[`custom_${f.key}`]=`${f.label} is required`;
    });
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const reviewApplication=async()=>{
    if(!validate())return;
    setReviewAI({loading:true,text:"",error:""});
    const summary=fields.map(f=>`${f.label}: ${form[f.key]||"Not provided"}`).join("\n");
    const customSummary=settings.customFields.map(f=>`${f.label}: ${form.custom[f.key]||"Not provided"}`).join("\n");
    try{
      const text=await callClaude(
        `Review this new admission form for an Indian engineering college before it is submitted:\n\n${summary}\n${customSummary}\nDocuments checked as submitted: ${Object.entries(form.docs||{}).filter(([,v])=>v).map(([k])=>k).join(", ")||"None"}\n\nProvide:\n1. Data quality check — anything missing or inconsistent\n2. Likely eligibility for the selected course/category based on score\n3. Documents still required before this application can proceed\n4. One-line recommendation on how to proceed\n\nBe brief and practical.`
      );
      setReviewAI({loading:false,text,error:""});
    }catch(e){
      setReviewAI({loading:false,text:"",error:"Review failed. Check connection."});
    }
  };

  const submitApplication=()=>{
    if(submitting)return;
    if(!validate())return;
    setSubmitting(true);
    const newApplicant=normalizeApplicant({
      name:"",phone:"",email:"",course:COURSES[0],category:CATEGORIES[0],source:SOURCES[0],
      city:"",state:"",notes:"",
      ...form,
      docs:form.docs||{},
      docFiles:form.docFiles||{},
      id:uid(),
      stage,
      score:parseFloat(form.score)||0,
      twelfthPct:parseFloat(form.twelfthPct)||0,
      appliedDate:new Date().toISOString().slice(0,10),
      interest,
    });
    setApplicants([newApplicant,...applicants]);
    setSubmitted(newApplicant);
    setForm(buildEmptyForm());
    setStage("Applied");
    setInterest({reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""});
    setReviewAI({loading:false,text:"",error:""});
    setUploadErrors({});
    setSubmitting(false);
  };

  if(submitted){
    return(
      <div>
        <div style={{...s.card,textAlign:"center",padding:"40px 24px"}}>
          <div style={{fontSize:32,marginBottom:8}}>✓</div>
          <div style={{fontSize:16,fontWeight:700,color:C.navy,marginBottom:6}}>Admission record created</div>
          <div style={{fontSize:12,color:C.graphite,marginBottom:20}}>
            {submitted.name} has been added to <StagePill stage={submitted.stage}/> for {submitted.course}.
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"center"}}>
            <button style={s.btn("ghost")} onClick={()=>setSubmitted(null)}>+ Add Another</button>
            <button style={s.btn("primary")} onClick={()=>goTo?.("applications")}>View in Applications</button>
          </div>
        </div>
      </div>
    );
  }

  return(
    <div>
      <div style={s.card}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy}}>Applicant Details</div>
          <button style={{...s.btn("ghost"),fontSize:11}} onClick={()=>goTo?.("settings")}>⚙ Configure Form</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {fields.filter(f=>f.type!=="textarea").map(f=>(
            <Field key={f.key} label={f.label+(f.required?" *":"")}>
              {f.type==="select"
                ? <select style={s.input} value={form[f.key]} onChange={e=>setField(f.key,e.target.value)}>{OPTION_SOURCES[f.options].map(o=><option key={o}>{o}</option>)}</select>
                : <input style={s.input} value={form[f.key]} onChange={e=>setField(f.key,e.target.value)} placeholder={f.label}/>
              }
              {errors[f.key]&&<div style={{fontSize:10,color:C.red,marginTop:3}}>{errors[f.key]}</div>}
            </Field>
          ))}
          {settings.customFields.map(f=>(
            <Field key={f.key} label={f.label+(f.required?" *":"")}>
              <input style={s.input} value={form.custom[f.key]||""} onChange={e=>setCustomField(f.key,e.target.value)} placeholder={f.label}/>
              {errors[`custom_${f.key}`]&&<div style={{fontSize:10,color:C.red,marginTop:3}}>{errors[`custom_${f.key}`]}</div>}
            </Field>
          ))}
          <Field label="Starting Stage">
            <select style={s.input} value={stage} onChange={e=>setStage(e.target.value)}>
              {STAGES.filter(st=>st!=="Rejected").map(st=><option key={st}>{st}</option>)}
            </select>
          </Field>
        </div>
        {fields.filter(f=>f.type==="textarea").map(f=>(
          <div key={f.key} style={{marginTop:4}}>
            <Field label={f.label}>
              <textarea style={{...s.input,minHeight:60,resize:"vertical"}} value={form[f.key]} onChange={e=>setField(f.key,e.target.value)} placeholder={`Any additional ${f.label.toLowerCase()}...`}/>
            </Field>
          </div>
        ))}
      </div>

      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>Interest & Shortlisting Signals</div>
        <div style={{fontSize:11,color:C.graphite,marginBottom:14}}>Optional — capture what the applicant said about why they want this program and what they're weighing. This feeds the Interest Insights page for the program.</div>
        <InterestEditor interest={interest} onChange={setInterest}/>
      </div>

      <div style={s.card}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy}}>Documents — {form.course||COURSES[0]}</div>
          <span style={s.badge(requiredDocs(form.course||COURSES[0]).every(d=>form.docs?.[d])?"green":"amber")}>
            {requiredDocs(form.course||COURSES[0]).filter(d=>form.docs?.[d]).length} / {requiredDocs(form.course||COURSES[0]).length} received
          </span>
        </div>
        <div style={{fontSize:11,color:C.graphite,marginBottom:14}}>Upload a scan (PDF, JPG or PNG, max 5MB) for each document, or mark it as received if it was verified physically. Required documents are configured per course in Settings.</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {requiredDocs(form.course||COURSES[0]).map(doc=>{
            const file=form.docFiles?.[doc];
            const inputId=`doc-upload-${doc}`;
            return(
              <div key={doc} style={{border:`1px solid ${file?"#BBF7D0":C.line}`,borderRadius:8,padding:"10px 12px",background:file?C.greenSoft:C.paper}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:12,fontWeight:600,color:C.navy}}>{doc.charAt(0).toUpperCase()+doc.slice(1)}</span>
                  {form.docs?.[doc]&&<span style={s.badge("green")}>✓ Received</span>}
                </div>

                {file ? (
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8,gap:8}}>
                    <div style={{minWidth:0}}>
                      <div style={{fontSize:11,color:C.navy,fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",maxWidth:160}}>📎 {file.name}</div>
                      <div style={{fontSize:10,color:C.graphite}}>{fmtBytes(file.size)}</div>
                    </div>
                    <div style={{display:"flex",gap:6,flexShrink:0}}>
                      <button type="button" style={{...s.btn("ghost"),fontSize:10,padding:"4px 8px"}} onClick={()=>viewFile(doc)}>View</button>
                      <button type="button" style={{...s.btn("ghost"),fontSize:10,padding:"4px 8px",color:C.red}} onClick={()=>removeFile(doc)}>Remove</button>
                    </div>
                  </div>
                ) : (
                  <div style={{marginTop:8,display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                    <input id={inputId} type="file" accept=".pdf,.jpg,.jpeg,.png" style={{display:"none"}} onChange={e=>{uploadFile(doc,e.target.files);e.target.value="";}}/>
                    <label htmlFor={inputId} style={{...s.btn("secondary"),fontSize:11,padding:"6px 10px",cursor:"pointer"}}>⬆ Upload File</label>
                    <label style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:C.graphite,cursor:"pointer"}}>
                      <input type="checkbox" checked={!!form.docs?.[doc]} onChange={()=>toggleDoc(doc)}/>
                      Mark as received
                    </label>
                  </div>
                )}
                {uploadErrors[doc]&&<div style={{fontSize:10,color:C.red,marginTop:6}}>{uploadErrors[doc]}</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Pre-submission Review */}
      <div style={s.aiCard}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.navy,marginBottom:3}}>✦ AI Application Review</div>
            <div style={{fontSize:12,color:C.graphite}}>Check data quality, likely eligibility and outstanding documents before submitting.</div>
          </div>
          <button style={{...s.btn("ai"),flexShrink:0,marginLeft:16}} onClick={reviewApplication} disabled={reviewAI.loading}>
            {reviewAI.loading?"Reviewing...":"✦ Review Before Submit"}
          </button>
        </div>
        <AIResult {...reviewAI}/>
      </div>

      {requiredDocs(form.course||COURSES[0]).some(d=>!form.docs?.[d])&&(
        <div style={{fontSize:11,color:C.amber,marginBottom:10,padding:"8px 12px",background:C.amberSoft,borderRadius:6}}>
          ⚠ {requiredDocs(form.course||COURSES[0]).filter(d=>!form.docs?.[d]).length} document(s) not yet received. You can still submit and collect them later from the Documents page.
        </div>
      )}

      <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
        <button style={s.btn("ghost")} onClick={()=>{setForm(buildEmptyForm());setStage("Applied");setInterest({reasons:[],topPriority:"",comparingWith:"",concerns:"",intentStrength:"",recommendedAction:""});setErrors({});setUploadErrors({});setReviewAI({loading:false,text:"",error:""});}}>Clear Form</button>
        <button style={s.btn("primary")} onClick={submitApplication} disabled={submitting}>
          {submitting?"Submitting...":"Submit Admission"}
        </button>
      </div>
    </div>
  );
}

// ── DOCUMENT COLLECTION ───────────────────────────────────────────────────────
function Documents({applicants,setApplicants,settings}){
  const [courseFilter,setCourseFilter]=useState("All");
  const [onlyMissing,setOnlyMissing]=useState(true);
  const [reminderAI,setReminderAI]=useState({id:"",loading:false,text:"",error:""});
  const [anomalyAI,setAnomalyAI]=useState({id:"",loading:false,text:"",error:""});

  const tracked=applicants.filter(a=>!["Enquiry","Rejected"].includes(a.stage));
  const withMissing=tracked.map(a=>{
    const required=settings.docRequirements[a.course]||[];
    return {a,required,missing:docsMissing(a.docs,required)};
  });
  const filtered=withMissing.filter(({a,missing})=>
    (courseFilter==="All"||a.course===courseFilter) && (!onlyMissing||missing.length>0)
  );

  const toggleDoc=(id,doc)=>setApplicants(applicants.map(a=>a.id===id?{...a,docs:{...a.docs,[doc]:!a.docs[doc]}}:a));

  const draftReminder=async(a,missing)=>{
    setReminderAI({id:a.id,loading:true,text:"",error:""});
    try{
      const text=await callClaude(
        `Draft a document reminder message for an admission applicant:\nName: ${a.name}\nCourse: ${a.course}\nMissing documents: ${missing.join(", ")||"None"}\nDraft a WhatsApp message (under 80 words) requesting these documents urgently, polite but with a clear deadline sense.`
      );
      setReminderAI({id:a.id,loading:false,text,error:""});
    }catch(e){
      setReminderAI({id:a.id,loading:false,text:"",error:"Draft failed."});
    }
  };

  const checkAnomalies=async(a,required,missing)=>{
    setAnomalyAI({id:a.id,loading:true,text:"",error:""});
    try{
      const text=await callClaude(
        `Review this admission applicant's record for anomalies or red flags an admission officer should verify before confirming documents, for an Indian engineering college:\n\nName: ${a.name}\nCourse: ${a.course}\nCategory: ${a.category}\nEntrance Score: ${a.score}%\n12th Percentage: ${a.twelfthPct}%\nSource: ${a.source}\nCity/State: ${a.city}, ${a.state}\nStage: ${a.stage}\nApplied Date: ${a.appliedDate}\nDocuments required: ${required.join(", ")}\nDocuments submitted: ${required.filter(d=>a.docs[d]).join(", ")||"None"}\nDocuments missing: ${missing.join(", ")||"None"}\nNotes: ${a.notes||"None"}\n\nCheck for anomalies such as: an implausible gap between entrance score and 12th percentage, a category claimed without category proof, the applicant's stage advancing despite missing mandatory documents, inconsistent or malformed contact details, or anything else unusual for this record.\n\nRespond with:\n1. Anomaly Risk: LOW / MEDIUM / HIGH\n2. Flagged issues (bullet list, or "None found")\n3. Recommended verification step\n\nBe specific and brief.`
      );
      setAnomalyAI({id:a.id,loading:false,text,error:""});
    }catch(e){
      setAnomalyAI({id:a.id,loading:false,text:"",error:"Anomaly check failed."});
    }
  };

  const totalMissingDocs=withMissing.reduce((sum,{missing})=>sum+missing.length,0);
  const totalFlagged=withMissing.filter(({a,required})=>localAnomalyFlags(a,required).length>0).length;

  return(
    <div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <select style={{...s.input,width:"auto"}} value={courseFilter} onChange={e=>setCourseFilter(e.target.value)}>
          <option>All</option>{COURSES.map(c=><option key={c}>{c}</option>)}
        </select>
        <label style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:C.navy,cursor:"pointer"}}>
          <input type="checkbox" checked={onlyMissing} onChange={e=>setOnlyMissing(e.target.checked)}/>
          Show only incomplete
        </label>
        <span style={{...s.badge(totalMissingDocs?"amber":"green"),marginLeft:"auto",padding:"6px 12px"}}>{totalMissingDocs} documents pending across {tracked.length} applicants</span>
        <span style={{...s.badge(totalFlagged?"red":"green"),padding:"6px 12px"}}>{totalFlagged} record{totalFlagged===1?"":"s"} with anomaly flags</span>
      </div>

      {filtered.map(({a,required,missing})=>{
        const flags=localAnomalyFlags(a,required);
        return(
        <div key={a.id} style={{...s.card,marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{fontWeight:700,fontSize:14,color:C.navy}}>{a.name}</div>
                {flags.length>0&&<span style={s.badge("red")}>⚠ {flags.length} anomaly flag{flags.length>1?"s":""}</span>}
              </div>
              <div style={{fontSize:11,color:C.graphite,marginTop:2}}>{a.course} · {a.phone}</div>
              <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
                {required.map(doc=>{
                  const file=a.docFiles?.[doc];
                  return(
                    <span key={doc} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,padding:"3px 8px",borderRadius:10,background:a.docs[doc]?C.greenSoft:C.redSoft,color:a.docs[doc]?C.green:C.red,fontWeight:600}}>
                      <label style={{display:"flex",alignItems:"center",gap:5,cursor:"pointer"}}>
                        <input type="checkbox" checked={!!a.docs[doc]} onChange={()=>toggleDoc(a.id,doc)}/>
                        {doc.charAt(0).toUpperCase()+doc.slice(1)}
                      </label>
                      {file&&<span title={file.name} style={{cursor:"pointer",textDecoration:"underline"}} onClick={()=>{const w=window.open();if(w)w.document.write(file.type==="application/pdf"?`<iframe src="${file.dataUrl}" style="width:100%;height:100%;border:none"></iframe>`:`<img src="${file.dataUrl}" style="max-width:100%"/>`);}}>📎 view</span>}
                    </span>
                  );
                })}
              </div>
              {flags.length>0&&(
                <ul style={{margin:"8px 0 0 16px",padding:0,fontSize:11,color:C.red}}>
                  {flags.map((f,i)=><li key={i} style={{marginBottom:2}}>{f}</li>)}
                </ul>
              )}
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
              {missing.length===0
                ? <span style={s.badge("green")}>Complete</span>
                : <button style={s.btn("ai")} onClick={()=>draftReminder(a,missing)} disabled={reminderAI.id===a.id&&reminderAI.loading}>
                    {reminderAI.id===a.id&&reminderAI.loading?"Drafting...":"✦ Draft Reminder"}
                  </button>
              }
              <button style={s.btn("secondary")} onClick={()=>checkAnomalies(a,required,missing)} disabled={anomalyAI.id===a.id&&anomalyAI.loading}>
                {anomalyAI.id===a.id&&anomalyAI.loading?"Checking...":"✦ Check Anomalies"}
              </button>
            </div>
          </div>
          {reminderAI.id===a.id&&(reminderAI.loading||reminderAI.text||reminderAI.error)&&(
            <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.line}`}}>
              <div style={{fontSize:11,fontWeight:700,color:C.purple,marginBottom:4}}>✦ Document Reminder</div>
              <AIResult loading={reminderAI.loading} text={reminderAI.text} error={reminderAI.error}/>
            </div>
          )}
          {anomalyAI.id===a.id&&(anomalyAI.loading||anomalyAI.text||anomalyAI.error)&&(
            <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.line}`}}>
              <div style={{fontSize:11,fontWeight:700,color:C.purple,marginBottom:4}}>✦ AI Anomaly Check</div>
              <AIResult loading={anomalyAI.loading} text={anomalyAI.text} error={anomalyAI.error}/>
            </div>
          )}
        </div>
        );
      })}
      {filtered.length===0&&<div style={{textAlign:"center",padding:40,color:C.graphite,fontSize:13,fontStyle:"italic"}}>Nothing to show — try clearing filters.</div>}
    </div>
  );
}

// ── OFFER MANAGEMENT ─────────────────────────────────────────────────────────
function Offers({applicants,setApplicants}){
  const [courseFilter,setCourseFilter]=useState("All");
  const [draftAI,setDraftAI]=useState({id:"",loading:false,text:"",error:""});
  const [commTone,setCommTone]=useState("Warm");
  const [commChannel,setCommChannel]=useState("Email");
  const [yieldMap,setYieldMap]=useState({}); // id -> {loading,pct,text,error}
  const [bulkYieldLoading,setBulkYieldLoading]=useState(false);

  const inScope=applicants.filter(a=>["Merit Listed","Offer Sent"].includes(a.stage)||(a.stage!=="Enquiry"&&a.offerStatus));
  const filtered=inScope.filter(a=>courseFilter==="All"||a.course===courseFilter);
  const pendingOffers=filtered.filter(a=>a.offerStatus==="Pending");
  const predictedEnrollments=pendingOffers.reduce((sum,a)=>{
    const y=yieldMap[a.id];
    return sum + (y&&y.pct!=null ? y.pct/100 : 0);
  },0);
  const yieldsComputed=pendingOffers.filter(a=>yieldMap[a.id]&&yieldMap[a.id].pct!=null).length;

  const sendOffer=id=>{
    const today=new Date().toISOString().slice(0,10);
    setApplicants(applicants.map(a=>a.id===id?{...a,stage:"Offer Sent",offerStatus:"Pending",offerSentDate:today,offerDeadline:addDays(today,15)}:a));
  };
  const markAccepted=id=>setApplicants(applicants.map(a=>a.id===id?{...a,offerStatus:"Accepted"}:a));
  const markDeclined=id=>setApplicants(applicants.map(a=>a.id===id?{...a,offerStatus:"Declined",stage:"Rejected"}:a));

  // ── Personalised Offer Communication ────────────────────────────────────
  // Uses more of the applicant's context (city, source, category, seat scarcity,
  // days left to deadline) and a chosen tone/channel, instead of one fixed letter.
  const draftOffer=async a=>{
    setDraftAI({id:a.id,loading:true,text:"",error:""});
    const left=daysLeft(a.offerDeadline);
    const seatInfo=SEAT_MATRIX.find(c=>c.course===a.course);
    const vacant=seatInfo?seatInfo.total-seatInfo.filled:null;
    const channelSpec={
      Email:"a formal email with a subject line, 150-180 words",
      WhatsApp:"a WhatsApp message, under 100 words, warm and personal, can use light formatting",
      SMS:"an SMS, under 320 characters, crisp with one clear call to action",
    }[commChannel]||"a formal email with a subject line, 150-180 words";
    try{
      const text=await callClaude(
        `Draft a personalised ${commChannel} offer communication for this applicant, in a ${commTone.toLowerCase()} tone, for an Indian engineering college:\n\nName: ${a.name}\nCourse: ${a.course}\nCategory: ${a.category}\nScore: ${a.score}%\nCity/State: ${a.city}, ${a.state}\nHow they found us: ${a.source}\nOffer deadline: ${fmtDate(a.offerDeadline)}${left!=null?` (${left} day${left===1?"":"s"} left)`:""}\n${vacant!=null?`Seats remaining in this course: ${vacant}`:""}\n${a.category!=="General"?`Note: mention that ${a.category} category applicants should check with admissions about any applicable fee/timeline relaxation.`:""}\n\nRequirements:\n- Personalise using their name, course, city and situation naturally — it should not read like a generic template\n- Include: congratulations, seat confirmation, the fee payment deadline, documents to bring on day 1, and a college contact\n- Create a natural, non-pushy sense of urgency using the actual days left / seat scarcity\n- Format as ${channelSpec}\n- Tone: ${commTone}`
      );
      setDraftAI({id:a.id,loading:false,text,error:""});
    }catch(e){
      setDraftAI({id:a.id,loading:false,text:"",error:"Draft failed."});
    }
  };

  // ── Yield Prediction ─────────────────────────────────────────────────────
  // Predicts the probability that an offer-holder actually accepts and pays,
  // so counsellors can prioritise follow-up on high-value, low-yield cases.
  const predictYield=async a=>{
    setYieldMap(prev=>({...prev,[a.id]:{loading:true,pct:prev[a.id]?.pct??null,text:"",error:""}}));
    const left=daysLeft(a.offerDeadline);
    try{
      const text=await callClaude(
        `Predict the enrollment yield for this admitted applicant — the likelihood they accept the offer and pay fees — for an Indian engineering college:\n\nName: ${a.name}\nCourse: ${a.course}\nCategory: ${a.category}\nEntrance Score: ${a.score}%\nSource: ${a.source}\nCity/State: ${a.city}, ${a.state}\nOffer Status: ${a.offerStatus||"Not yet sent"}\nDays left to offer deadline: ${left ?? "N/A"}\nDocuments Complete: ${docsComplete(a.docs)?"Yes":"No"}\n\nRespond in this exact format:\nYield Probability: NN%\nKey Factors: (2-3 short bullet points)\nRecommended Action: (one line, only if probability is below 70%, else write "None needed")`,
        "You are an admissions yield-prediction assistant for an Indian engineering college. Be calibrated and realistic, not optimistic by default."
      );
      const m=text.match(/Yield Probability:\s*(\d{1,3})\s*%/i)||text.match(/(\d{1,3})\s*%/);
      const pct=m?Math.max(0,Math.min(100,parseInt(m[1],10))):null;
      setYieldMap(prev=>({...prev,[a.id]:{loading:false,pct,text,error:""}}));
    }catch(e){
      setYieldMap(prev=>({...prev,[a.id]:{loading:false,pct:prev[a.id]?.pct??null,text:"",error:"Yield prediction failed."}}));
    }
  };

  const predictYieldForAllPending=async()=>{
    setBulkYieldLoading(true);
    for(const a of pendingOffers){
      // eslint-disable-next-line no-await-in-loop
      await predictYield(a);
    }
    setBulkYieldLoading(false);
  };

  const yieldColor=pct=>pct==null?C.graphite:pct>=70?C.green:pct>=40?C.amber:C.red;

  return(
    <div>
      {/* Yield summary */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:16}}>
        {[
          {label:"Pending Offers",val:pendingOffers.length,color:C.amber},
          {label:"Predicted Enrollments (AI Yield)",val:yieldsComputed?Math.round(predictedEnrollments*10)/10:"—",color:C.purple},
          {label:"Yield Predictions Run",val:`${yieldsComputed}/${pendingOffers.length}`,color:C.blue},
        ].map(({label,val,color})=>(
          <div key={label} style={{...s.card,margin:0,textAlign:"center",borderTop:`3px solid ${color}`}}>
            <div style={{fontSize:22,fontWeight:800,color}}>{val}</div>
            <div style={{fontSize:11,color:C.graphite,marginTop:4}}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <select style={{...s.input,width:"auto"}} value={courseFilter} onChange={e=>setCourseFilter(e.target.value)}>
          <option>All</option>{COURSES.map(c=><option key={c}>{c}</option>)}
        </select>
        <span style={{fontSize:11,fontWeight:700,color:C.graphite,marginLeft:8}}>Personalise as:</span>
        <select style={{...s.input,width:"auto"}} value={commTone} onChange={e=>setCommTone(e.target.value)}>
          {["Warm","Formal","Urgent"].map(t=><option key={t}>{t}</option>)}
        </select>
        <select style={{...s.input,width:"auto"}} value={commChannel} onChange={e=>setCommChannel(e.target.value)}>
          {["Email","WhatsApp","SMS"].map(c=><option key={c}>{c}</option>)}
        </select>
        <button style={{...s.btn("ai"),marginLeft:"auto"}} onClick={predictYieldForAllPending} disabled={bulkYieldLoading||pendingOffers.length===0}>
          {bulkYieldLoading?"Predicting Yield...":"✦ Predict Yield for All Pending"}
        </button>
        <span style={{...s.badge("blue"),padding:"6px 12px"}}>{filtered.length} in offer pipeline</span>
      </div>

      <div style={s.card}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Applicant","Course","Score","Stage","Offer Status","Deadline","Yield","Actions"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(a=>{
              const left=daysLeft(a.offerDeadline);
              const y=yieldMap[a.id];
              return(
                <tr key={a.id}>
                  <td style={s.td}><div style={{fontWeight:600}}>{a.name}</div><div style={{fontSize:10,color:C.graphite}}>{a.category}</div></td>
                  <td style={s.td}>{a.course}</td>
                  <td style={{...s.td,fontWeight:600}}>{a.score}%</td>
                  <td style={s.td}><StagePill stage={a.stage}/></td>
                  <td style={s.td}>
                    {a.offerStatus
                      ? <span style={s.badge(a.offerStatus==="Accepted"?"green":a.offerStatus==="Declined"?"red":"amber")}>{a.offerStatus}</span>
                      : <span style={{fontSize:11,color:C.graphite}}>Not sent</span>}
                  </td>
                  <td style={s.td}>
                    {a.offerDeadline
                      ? <span style={{fontSize:11,color:left<0?C.red:left<=3?C.amber:C.graphite}}>{fmtDate(a.offerDeadline)}{left!==null&&(left<0?" (overdue)":` (${left}d left)`)}</span>
                      : "—"}
                  </td>
                  <td style={s.td}>
                    {a.offerStatus==="Pending"?(
                      y&&y.loading?<span style={{fontSize:11,color:C.purple}}>...</span>
                      :y&&y.pct!=null?<span style={{fontSize:12,fontWeight:700,color:yieldColor(y.pct)}}>{y.pct}%</span>
                      :<button style={{...s.btn("secondary"),fontSize:10,padding:"4px 8px"}} onClick={()=>predictYield(a)}>✦ Predict</button>
                    ):<span style={{fontSize:11,color:C.graphite}}>—</span>}
                  </td>
                  <td style={s.td}>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                      {a.stage==="Merit Listed"&&<button style={{...s.btn("primary"),fontSize:11,padding:"5px 10px"}} onClick={()=>sendOffer(a.id)}>Send Offer</button>}
                      {a.stage==="Offer Sent"&&a.offerStatus==="Pending"&&<>
                        <button style={{...s.btn("green"),fontSize:11,padding:"5px 10px"}} onClick={()=>markAccepted(a.id)}>Accepted</button>
                        <button style={{...s.btn("red"),fontSize:11,padding:"5px 10px"}} onClick={()=>markDeclined(a.id)}>Declined</button>
                      </>}
                      <button style={{...s.btn("ai"),fontSize:11,padding:"5px 10px"}} onClick={()=>draftOffer(a)} disabled={draftAI.id===a.id&&draftAI.loading}>
                        {draftAI.id===a.id&&draftAI.loading?"...":"✦ Personalize"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length===0&&<div style={{textAlign:"center",padding:40,color:C.graphite,fontSize:13,fontStyle:"italic"}}>No applicants in the offer pipeline yet — send offers from the Merit List.</div>}
      </div>

      {draftAI.text&&!draftAI.loading&&(
        <div style={s.aiCard}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:8}}>✦ Personalised Offer Communication ({commChannel} · {commTone})</div>
          <AIResult {...draftAI}/>
        </div>
      )}

      {Object.entries(yieldMap).some(([id,y])=>y.text&&!y.loading)&&(
        <div style={s.aiCard}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:8}}>✦ Latest Yield Prediction</div>
          {Object.entries(yieldMap).filter(([id,y])=>y.text&&!y.loading).slice(-1).map(([id,y])=>{
            const a=filtered.find(x=>x.id===id);
            return <div key={id}><div style={{fontSize:12,fontWeight:700,color:C.navy,marginBottom:6}}>{a?a.name:id}</div><AIResult {...y}/></div>;
          })}
        </div>
      )}
    </div>
  );
}

// ── FEE COLLECTION ───────────────────────────────────────────────────────────
function Fees({applicants,setApplicants,settings}){
  const [courseFilter,setCourseFilter]=useState("All");
  const [payModal,setPayModal]=useState(null);
  const [payForm,setPayForm]=useState({amount:"",receiptNo:""});
  const [reminderAI,setReminderAI]=useState({id:"",loading:false,text:"",error:""});

  const inScope=applicants.filter(a=>a.offerStatus==="Accepted"||["Fee Paid","Confirmed"].includes(a.stage));
  const filtered=inScope.filter(a=>courseFilter==="All"||a.course===courseFilter);

  const dueAmount=a=>settings.feeStructure[a.course]||0;
  const totalCollected=inScope.filter(a=>a.feeStatus==="Paid").reduce((sum,a)=>sum+dueAmount(a),0);
  const totalPending=inScope.filter(a=>a.feeStatus!=="Paid").reduce((sum,a)=>sum+dueAmount(a),0);

  const openPay=a=>{setPayModal(a);setPayForm({amount:String(dueAmount(a)),receiptNo:"RC"+a.id.toUpperCase()});};

  const recordPayment=()=>{
    if(!payModal)return;
    const today=new Date().toISOString().slice(0,10);
    setApplicants(applicants.map(a=>a.id===payModal.id?{
      ...a,
      feeStatus:"Paid",
      feePaidDate:today,
      feeReceiptNo:payForm.receiptNo||a.feeReceiptNo,
      stage:a.stage==="Offer Sent"?"Fee Paid":a.stage,
    }:a));
    setPayModal(null);
  };

  const draftFeeReminder=async a=>{
    setReminderAI({id:a.id,loading:true,text:"",error:""});
    try{
      const text=await callClaude(
        `Draft a fee payment reminder for an admission applicant:\nName: ${a.name}\nCourse: ${a.course}\nAmount due: ₹${dueAmount(a)}\nOffer deadline: ${fmtDate(a.offerDeadline)}\nDraft a polite but firm WhatsApp/SMS message (under 90 words) reminding them to pay the fee before the deadline to confirm their seat.`
      );
      setReminderAI({id:a.id,loading:false,text,error:""});
    }catch(e){
      setReminderAI({id:a.id,loading:false,text:"",error:"Draft failed."});
    }
  };

  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:16}}>
        <div style={{...s.card,margin:0,borderTop:`3px solid ${C.green}`}}>
          <div style={{fontSize:22,fontWeight:800,color:C.green}}>{fmtMoney(totalCollected)}</div>
          <div style={{fontSize:11,color:C.graphite,marginTop:3}}>Fees Collected</div>
        </div>
        <div style={{...s.card,margin:0,borderTop:`3px solid ${C.amber}`}}>
          <div style={{fontSize:22,fontWeight:800,color:C.amber}}>{fmtMoney(totalPending)}</div>
          <div style={{fontSize:11,color:C.graphite,marginTop:3}}>Fees Pending</div>
        </div>
        <div style={{...s.card,margin:0,borderTop:`3px solid ${C.blue}`}}>
          <div style={{fontSize:22,fontWeight:800,color:C.blue}}>{inScope.filter(a=>a.feeStatus==="Paid").length}/{inScope.length}</div>
          <div style={{fontSize:11,color:C.graphite,marginTop:3}}>Applicants Paid</div>
        </div>
      </div>

      <div style={{display:"flex",gap:10,marginBottom:16}}>
        <select style={{...s.input,width:"auto"}} value={courseFilter} onChange={e=>setCourseFilter(e.target.value)}>
          <option>All</option>{COURSES.map(c=><option key={c}>{c}</option>)}
        </select>
      </div>

      <div style={s.card}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Applicant","Course","Amount Due","Status","Paid On","Receipt No.","Actions"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(a=>(
              <tr key={a.id}>
                <td style={s.td}><div style={{fontWeight:600}}>{a.name}</div><div style={{fontSize:10,color:C.graphite}}>{a.phone}</div></td>
                <td style={s.td}>{a.course}</td>
                <td style={{...s.td,fontWeight:600}}>{fmtMoney(dueAmount(a))}</td>
                <td style={s.td}><span style={s.badge(a.feeStatus==="Paid"?"green":"amber")}>{a.feeStatus}</span></td>
                <td style={s.td}>{fmtDate(a.feePaidDate)}</td>
                <td style={s.td}>{a.feeReceiptNo||"—"}</td>
                <td style={s.td}>
                  <div style={{display:"flex",gap:6}}>
                    {a.feeStatus!=="Paid"&&<button style={{...s.btn("primary"),fontSize:11,padding:"5px 10px"}} onClick={()=>openPay(a)}>Record Payment</button>}
                    {a.feeStatus!=="Paid"&&<button style={{...s.btn("ai"),fontSize:11,padding:"5px 10px"}} onClick={()=>draftFeeReminder(a)} disabled={reminderAI.id===a.id&&reminderAI.loading}>
                      {reminderAI.id===a.id&&reminderAI.loading?"...":"✦ Remind"}
                    </button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length===0&&<div style={{textAlign:"center",padding:40,color:C.graphite,fontSize:13,fontStyle:"italic"}}>No applicants to collect fees from yet — accept an offer first.</div>}
      </div>

      {reminderAI.text&&!reminderAI.loading&&(
        <div style={s.aiCard}>
          <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:8}}>✦ Drafted Fee Reminder</div>
          <AIResult {...reminderAI}/>
        </div>
      )}

      {payModal&&(
        <Modal title={`Record Payment — ${payModal.name}`} onClose={()=>setPayModal(null)} width={440}>
          <Field label="Amount Received (₹)">
            <input style={s.input} value={payForm.amount} onChange={e=>setPayForm({...payForm,amount:e.target.value})}/>
          </Field>
          <Field label="Receipt Number">
            <input style={s.input} value={payForm.receiptNo} onChange={e=>setPayForm({...payForm,receiptNo:e.target.value})}/>
          </Field>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:16}}>
            <button style={s.btn("ghost")} onClick={()=>setPayModal(null)}>Cancel</button>
            <button style={s.btn("green")} onClick={recordPayment}>Confirm Payment</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── SETTINGS ──────────────────────────────────────────────────────────────────
function Settings({settings,setSettings}){
  const [newDocType,setNewDocType]=useState("");
  const [newField,setNewField]=useState({label:"",required:false});

  const toggleFormField=(key,prop)=>setSettings({...settings,formFields:settings.formFields.map(f=>f.key===key?{...f,[prop]:!f[prop]}:f)});

  const addCustomField=()=>{
    if(!newField.label.trim())return;
    const key="custom_"+newField.label.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_");
    setSettings({...settings,customFields:[...settings.customFields,{key,label:newField.label.trim(),required:newField.required}]});
    setNewField({label:"",required:false});
  };
  const removeCustomField=key=>setSettings({...settings,customFields:settings.customFields.filter(f=>f.key!==key)});

  const toggleCourseDoc=(course,doc)=>{
    const current=settings.docRequirements[course]||[];
    const next=current.includes(doc)?current.filter(d=>d!==doc):[...current,doc];
    setSettings({...settings,docRequirements:{...settings.docRequirements,[course]:next}});
  };
  const addDocType=()=>{
    if(!newDocType.trim())return;
    const key=newDocType.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_");
    if(!settings.docLibrary.includes(key))setSettings({...settings,docLibrary:[...settings.docLibrary,key]});
    setNewDocType("");
  };

  const setFee=(course,val)=>setSettings({...settings,feeStructure:{...settings.feeStructure,[course]:parseFloat(val)||0}});

  return(
    <div>
      {/* Form Builder */}
      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>Application Form Builder</div>
        <div style={{fontSize:11,color:C.graphite,marginBottom:14}}>Toggle which fields appear on the New Admission form and which ones are required. Locked fields are always on.</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Field","Type","Enabled","Required",""].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {settings.formFields.map(f=>(
              <tr key={f.key}>
                <td style={s.td}>{f.label}{f.locked&&<span style={{...s.badge("purple"),marginLeft:8}}>Locked</span>}</td>
                <td style={{...s.td,color:C.graphite,fontSize:11}}>{f.type}</td>
                <td style={s.td}><input type="checkbox" checked={f.enabled} disabled={f.locked} onChange={()=>toggleFormField(f.key,"enabled")}/></td>
                <td style={s.td}><input type="checkbox" checked={f.required} disabled={f.locked} onChange={()=>toggleFormField(f.key,"required")}/></td>
                <td style={s.td}></td>
              </tr>
            ))}
            {settings.customFields.map(f=>(
              <tr key={f.key}>
                <td style={s.td}>{f.label}<span style={{...s.badge("teal"),marginLeft:8}}>Custom</span></td>
                <td style={{...s.td,color:C.graphite,fontSize:11}}>text</td>
                <td style={s.td}>—</td>
                <td style={s.td}>{f.required?"Yes":"No"}</td>
                <td style={s.td}><button style={{...s.btn("ghost"),fontSize:10,padding:"3px 8px"}} onClick={()=>removeCustomField(f.key)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{display:"flex",gap:8,marginTop:14,alignItems:"flex-end",flexWrap:"wrap"}}>
          <div style={{minWidth:200}}>
            <label style={s.label}>New custom field label</label>
            <input style={s.input} value={newField.label} onChange={e=>setNewField({...newField,label:e.target.value})} placeholder="e.g. Sports Quota ID"/>
          </div>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:12,marginBottom:8}}>
            <input type="checkbox" checked={newField.required} onChange={e=>setNewField({...newField,required:e.target.checked})}/> Required
          </label>
          <button style={s.btn("primary")} onClick={addCustomField}>+ Add Field</button>
        </div>
      </div>

      {/* Document Requirements */}
      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>Document Requirements by Course</div>
        <div style={{fontSize:11,color:C.graphite,marginBottom:14}}>Choose which documents are required to complete an application, per course.</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th style={s.th}>Course</th>{settings.docLibrary.map(d=><th key={d} style={s.th}>{d.charAt(0).toUpperCase()+d.slice(1)}</th>)}</tr></thead>
          <tbody>
            {COURSES.map(course=>(
              <tr key={course}>
                <td style={{...s.td,fontWeight:600}}>{course}</td>
                {settings.docLibrary.map(doc=>(
                  <td key={doc} style={s.td}>
                    <input type="checkbox" checked={(settings.docRequirements[course]||[]).includes(doc)} onChange={()=>toggleCourseDoc(course,doc)}/>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{display:"flex",gap:8,marginTop:14,alignItems:"flex-end"}}>
          <div style={{minWidth:200}}>
            <label style={s.label}>Add a new document type</label>
            <input style={s.input} value={newDocType} onChange={e=>setNewDocType(e.target.value)} placeholder="e.g. Medical Certificate"/>
          </div>
          <button style={s.btn("primary")} onClick={addDocType}>+ Add Document Type</button>
        </div>
      </div>

      {/* Fee Structure */}
      <div style={s.card}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>Fee Structure</div>
        <div style={{fontSize:11,color:C.graphite,marginBottom:14}}>Annual fee amount charged per course, used across Offers and Fee Collection.</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {COURSES.map(course=>(
            <div key={course}>
              <label style={s.label}>{course}</label>
              <input type="number" style={s.input} value={settings.feeStructure[course]||0} onChange={e=>setFee(course,e.target.value)}/>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-Enroll */}
      <div style={s.aiCard}>
        <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:4}}>✦ Auto-Enroll Rules</div>
        <div style={{fontSize:11,color:C.graphite,marginBottom:14}}>Automate stage transitions so staff don't have to move applicants manually.</div>
        <label style={{display:"flex",alignItems:"center",gap:8,fontSize:12,color:C.navy,marginBottom:10,cursor:"pointer"}}>
          <input type="checkbox" checked={settings.autoConfirmOnPayment} onChange={e=>setSettings({...settings,autoConfirmOnPayment:e.target.checked})}/>
          Auto-confirm admission once offer is accepted and fee is paid
        </label>
        <label style={{display:"flex",alignItems:"center",gap:8,fontSize:12,color:C.navy,cursor:"pointer"}}>
          <input type="checkbox" checked={settings.autoPromoteWaitlist} onChange={e=>setSettings({...settings,autoPromoteWaitlist:e.target.checked})}/>
          Auto-send an offer to the next highest-ranked waitlisted applicant when a seat is declined or vacated
        </label>
      </div>
    </div>
  );
}

// ── APP ROOT ──────────────────────────────────────────────────────────────────
const NAV = [
  {id:"new-admission",label:"New Admission",icon:"➕"},
  {id:"dashboard",label:"Dashboard",icon:"▦"},
  {id:"enquiries",label:"Enquiries",icon:"📞"},
  {id:"applications",label:"Applications",icon:"📝"},
  {id:"insights",label:"Interest Insights",icon:"🎯"},
  {id:"documents",label:"Documents",icon:"📎"},
  {id:"merit",label:"Merit List",icon:"🏆"},
  {id:"offers",label:"Offers",icon:"📩"},
  {id:"fees",label:"Fees",icon:"💳"},
  {id:"reports",label:"Reports",icon:"📊"},
  {id:"settings",label:"Settings",icon:"⚙"},
];

const TITLES = {
  "new-admission":{title:"New Admission",sub:"Register a new applicant · AI pre-submission review"},
  dashboard:{title:"Admission Dashboard",sub:"Pipeline overview · AI enrollment prediction · Seat matrix"},
  enquiries:{title:"Enquiry Management",sub:"Track leads · AI conversion scoring · Move to application"},
  applications:{title:"Applications",sub:"Screen applications · AI shortlisting · Stage management · Communication drafts"},
  insights:{title:"Interest Insights",sub:"Per-program rollup of student intent · AI messaging assistant for high-intake programs"},
  documents:{title:"Document Collection",sub:"Track required documents per applicant · AI reminders · AI anomaly check"},
  merit:{title:"Merit List Generator",sub:"Rank applicants · Set cutoffs · AI list analysis"},
  offers:{title:"Offer Management",sub:"Send offers · AI yield prediction · Personalised offer communications"},
  fees:{title:"Fee Collection",sub:"Track dues and payments · Record receipts · AI reminders"},
  reports:{title:"Admission Reports",sub:"Enrollment data · NAAC Criterion 2 · AI SSR narrative"},
  settings:{title:"Settings",sub:"Configurable form fields · Document rules · Fee structure · Auto-enroll"},
};

export default function AdmissionModule(){
  const [page,setPage]=useState("new-admission");
  const [applicants,setApplicants]=useState(()=>SEED_APPLICANTS.map(normalizeApplicant));
  const [seats]=useState(SEAT_MATRIX);
  const [settings,setSettings]=useState(DEFAULT_SETTINGS);
  const {title,sub}=TITLES[page];

  // ── Auto-enroll engine ──────────────────────────────────────────────────
  // 1) Offer accepted + fee paid → auto-confirm.
  // 2) Applicant rejected/declined → auto-send an offer to the next highest
  //    scoring Merit Listed applicant in the same course who hasn't had one yet.
  useEffect(()=>{
    let changed=false;
    let next=applicants.map(a=>{
      if(settings.autoConfirmOnPayment&&a.offerStatus==="Accepted"&&a.feeStatus==="Paid"&&a.stage!=="Confirmed"){
        changed=true;
        return {...a,stage:"Confirmed"};
      }
      return a;
    });
    if(settings.autoPromoteWaitlist){
      const declinedOrRejected=next.filter(a=>a.stage==="Rejected"||a.offerStatus==="Declined");
      const coursesToCheck=[...new Set(declinedOrRejected.map(a=>a.course))];
      coursesToCheck.forEach(course=>{
        const waiting=next.filter(a=>a.course===course&&a.stage==="Merit Listed"&&!a.offerSentDate).sort((x,y)=>y.score-x.score);
        const justVacated=declinedOrRejected.some(a=>a.course===course);
        if(justVacated&&waiting.length){
          const promoteId=waiting[0].id;
          next=next.map(a=>a.id===promoteId?{...a,stage:"Offer Sent",offerStatus:"Pending",offerSentDate:new Date().toISOString().slice(0,10),offerDeadline:addDays(new Date().toISOString().slice(0,10),15)}:a);
          changed=true;
        }
      });
    }
    if(changed)setApplicants(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[applicants,settings.autoConfirmOnPayment,settings.autoPromoteWaitlist]);

  return(
    <div style={s.app}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}*{box-sizing:border-box;margin:0;padding:0}`}</style>

      {/* Sidebar */}
      <div style={s.sidebar}>
        <div style={s.logoWrap}>
          <div style={s.logoText}>QuestPod<span style={s.logoGrad}>AI</span></div>
          <div style={s.logoSub}>Academic Intelligence</div>
        </div>
        <div style={{flex:1,padding:"16px 12px"}}>
          <div style={s.navSection}>Admission Module</div>
          {NAV.map(n=>(
            <div key={n.id} style={s.navItem(page===n.id)} onClick={()=>setPage(n.id)}>
              <span style={{fontSize:14}}>{n.icon}</span>
              <span style={{flex:1}}>{n.label}</span>
              <span style={{fontSize:9,background:"linear-gradient(90deg,#A78BFA,#60A5FA)",borderRadius:3,padding:"1px 5px",color:"white",fontWeight:700}}>AI</span>
            </div>
          ))}
          <div style={s.navSection}>Other Modules</div>
          {["Attendance","Faculty Dev.","Placements","Report Cards"].map(m=>(
            <div key={m} style={{...s.navItem(false),opacity:0.4}}>
              <span style={{fontSize:12}}>○</span><span>{m}</span>
            </div>
          ))}
        </div>
        <div style={{padding:"16px 20px",borderTop:"1px solid rgba(255,255,255,0.07)"}}>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.25)",letterSpacing:"0.04em"}}>AY 2025–26 · Demo Mode</div>
        </div>
      </div>

      {/* Main */}
      <div style={s.main}>
        <div style={s.topbar}>
          <div>
            <div style={{fontSize:17,fontWeight:700,color:C.navy,letterSpacing:"-0.01em"}}>{title}</div>
            <div style={{fontSize:12,color:C.graphite,marginTop:2}}>{sub}</div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <span style={{...s.badge("purple"),padding:"5px 10px"}}>✦ AI-Powered</span>
            <span style={s.badge("green")}>NAAC Criterion 2</span>
            <div style={{width:32,height:32,borderRadius:"50%",background:`linear-gradient(135deg,${C.purple},${C.blue})`,display:"flex",alignItems:"center",justifyContent:"center",color:C.white,fontSize:13,fontWeight:700}}>A</div>
          </div>
        </div>
        <div style={s.content}>
          {page==="new-admission"&&<NewAdmission applicants={applicants} setApplicants={setApplicants} settings={settings} goTo={setPage}/>}
          {page==="dashboard"&&<Dashboard applicants={applicants} seats={seats}/>}
          {page==="enquiries"&&<Enquiries applicants={applicants} setApplicants={setApplicants} settings={settings}/>}
          {page==="applications"&&<Applications applicants={applicants} setApplicants={setApplicants}/>}
          {page==="insights"&&<InterestInsights applicants={applicants} setApplicants={setApplicants}/>}
          {page==="documents"&&<Documents applicants={applicants} setApplicants={setApplicants} settings={settings}/>}
          {page==="merit"&&<MeritList applicants={applicants} setApplicants={setApplicants}/>}
          {page==="offers"&&<Offers applicants={applicants} setApplicants={setApplicants}/>}
          {page==="fees"&&<Fees applicants={applicants} setApplicants={setApplicants} settings={settings}/>}
          {page==="reports"&&<AdmissionReports applicants={applicants}/>}
          {page==="settings"&&<Settings settings={settings} setSettings={setSettings}/>}
        </div>
      </div>
    </div>
  );
}
