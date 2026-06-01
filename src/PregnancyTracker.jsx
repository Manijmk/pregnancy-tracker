import { useState, useEffect, useRef, useMemo } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// CONFIG  — edit these defaults freely
// ─────────────────────────────────────────────────────────────────────────────
const DEFAULT_SETTINGS = {
  mum:  "Abarna",
  dad:  "Manigandan J",
  baby: "",              // nickname e.g. "Peanut"
  due:  "2026-12-26",
};

// ─────────────────────────────────────────────────────────────────────────────
// PALETTE  (original design colours)
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  bg:"#FDF6EF", card:"#FFFCF8",
  rose:"#D4677A", roseMid:"#E8899A", roseLight:"#FBE8EC", roseDark:"#B0485D",
  sage:"#6B9E7A", sageDark:"#4D7A5A", sageLight:"#E8F4EC",
  gold:"#C08040", goldLight:"#FBF0E0",
  text:"#3A2828", muted:"#8B7070", border:"#EEE0DC",
  peach:"#E8916A", peachLight:"#FEEEE6",
  t1:"#D4677A", t2:"#6B9E7A", t3:"#9B7BC8",
};

// ─────────────────────────────────────────────────────────────────────────────
// WEEK DATA  (weeks 1–40)
// ─────────────────────────────────────────────────────────────────────────────
const W = {
  1:  {f:"Poppy Seed",    e:"🌱",l:"0.1cm", w:"<1g",  d:"Fertilization occurs! Your tiny baby begins as a single cell and starts its incredible journey.",                           pt:"Support her with prenatal vitamins and a calm, loving environment."},
  2:  {f:"Poppy Seed",    e:"🌱",l:"0.1cm", w:"<1g",  d:"The egg is released and fertilized. The blastocyst begins traveling to the uterus.",                                        pt:"Reduce her stress where you can — peace matters right now."},
  3:  {f:"Poppy Seed",    e:"🌱",l:"0.15cm",w:"<1g",  d:"Implantation! The tiny embryo nestles into the uterine lining and the placenta begins forming.",                            pt:"Watch for implantation spotting — totally normal, but stay close."},
  4:  {f:"Poppy Seed",    e:"🌱",l:"0.2cm", w:"<1g",  d:"The embryo forms three layers — ectoderm, mesoderm, endoderm — the blueprint for all organs.",                              pt:"Offer to handle smells that turn her stomach — cooking, bins, strong perfume."},
  5:  {f:"Sesame Seed",   e:"🫘",l:"0.4cm", w:"<1g",  d:"The neural tube (future brain & spinal cord) begins forming. Heart tubes are developing.",                                  pt:"Pick up a prenatal vitamin run so she never has to think about it."},
  6:  {f:"Lentil",        e:"🫘",l:"0.6cm", w:"<1g",  d:"The heart begins beating! Arm and leg buds appear. The face starts taking shape with tiny eye spots.",                      pt:"Be the calm one — early hormones can make moods swing fast."},
  7:  {f:"Blueberry",     e:"🫐",l:"1cm",   w:"<1g",  d:"Brain growing at 100 new cells per minute! Webbed fingers and toes are starting to form.",                                  pt:"Keep crackers and ginger by the bed for morning queasiness."},
  8:  {f:"Raspberry",     e:"🍓",l:"1.6cm", w:"1g",   d:"All major organs have begun forming. Fingers and toes are distinct. Baby can already move!",                                pt:"Take over a chore she usually does — fatigue this trimester is real."},
  9:  {f:"Cherry",        e:"🍒",l:"2.3cm", w:"2g",   d:"Officially a fetus now! Muscles developing, eyes visible under closed lids, ears forming beautifully.",                      pt:"Come along to the first scan if you can — it's a moment you'll both treasure."},
  10: {f:"Strawberry",    e:"🍓",l:"3.1cm", w:"4g",   d:"Critical organ formation is nearly complete. Tiny fingernails forming. Baby swallows amniotic fluid.",                      pt:"Start a shared note of questions for midwife appointments."},
  11: {f:"Lime",          e:"🍋",l:"4.1cm", w:"7g",   d:"Baby can open and close tiny fists. Tooth buds forming. Head makes up half the body length.",                               pt:"Plan a gentle date night — energy may be low, so keep it cosy."},
  12: {f:"Plum",          e:"🍑",l:"5.4cm", w:"14g",  d:"End of 1st trimester! Reflexes developing rapidly. You may hear the heartbeat on a Doppler now!",                           pt:"Celebrate the end of the first trimester together — it's a big milestone."},
  13: {f:"Peach",         e:"🍑",l:"7.4cm", w:"23g",  d:"2nd trimester begins! Unique fingerprints forming. Baby looks fully human — tiny but perfect.",                              pt:"Help research and shortlist an antenatal class together."},
  14: {f:"Lemon",         e:"🍋",l:"8.7cm", w:"43g",  d:"Fine lanugo hair covers the body for warmth. Baby can squint, frown, grimace and make faces.",                              pt:"Energy often returns now — plan something fun to enjoy the boost."},
  15: {f:"Apple",         e:"🍎",l:"10.1cm",w:"70g",  d:"Taste buds forming. Legs now longer than arms. Baby is very active, practicing all movements.",                              pt:"Start talking and reading aloud — hearing is beginning to develop."},
  16: {f:"Avocado",       e:"🥑",l:"11.6cm",w:"100g", d:"Eyes can move behind closed lids. You might feel the first flutters — magical quickening!",                                  pt:"Feel for movements together in the evening — flutters may start soon."},
  17: {f:"Pear",          e:"🍐",l:"13cm",  w:"140g", d:"Fat forming under skin for warmth. Skeleton changing from cartilage to solid bone.",                                          pt:"Begin a small baby-fund jar or savings plan together."},
  18: {f:"Bell Pepper",   e:"🫑",l:"14.2cm",w:"190g", d:"Anatomy scan week! Baby yawning, hiccupping & swallowing. Unique fingerprints set forever.",                                 pt:"Book the anomaly scan and clear your calendar to be there."},
  19: {f:"Mango",         e:"🥭",l:"15.3cm",w:"240g", d:"Vernix coating protects baby's skin. Sensory regions of the brain are rapidly developing.",                                  pt:"Suggest a gentle prenatal massage or run her a warm (not hot) bath."},
  20: {f:"Banana",        e:"🍌",l:"25cm",  w:"300g", d:"Halfway milestone! Baby swallowing amniotic fluid, practicing for breast milk feeding.",                                      pt:"Mark the halfway point with something special — a photo, a meal, a memory."},
  21: {f:"Carrot",        e:"🥕",l:"26.7cm",w:"360g", d:"Baby responds to touch on your belly. Eyebrows and eyelids fully formed and beautiful.",                                     pt:"Put your hand on the bump often — your touch and voice are soothing."},
  22: {f:"Papaya",        e:"🍈",l:"27.8cm",w:"430g", d:"Sense of touch developing rapidly. Lips well-defined. Baby may be sucking thumb already.",                                   pt:"Start sketching out a nursery plan together — keep it playful."},
  23: {f:"Grapefruit",    e:"🍊",l:"28.9cm",w:"500g", d:"Baby can hear your voice and will recognise it at birth! Blood vessels in the lungs forming.",                               pt:"Read or sing the same little tune each night — baby will learn it."},
  24: {f:"Corn",          e:"🌽",l:"30cm",  w:"600g", d:"Viability milestone! Baby's face is fully formed. Taste buds are working — baby has preferences!",                          pt:"Help with comfort — extra pillows can make sleeping much easier now."},
  25: {f:"Turnip",        e:"🥔",l:"34.6cm",w:"660g", d:"Baby gaining fat, looking more newborn-like. Hair may be visible on ultrasound.",                                             pt:"Talk to the bump at the same time daily — baby loves the routine."},
  26: {f:"Scallion",      e:"🧅",l:"35.6cm",w:"760g", d:"Eyes open for the first time! Baby blinks and becomes sensitive to light.",                                                   pt:"Tour the birth centre or hospital together so it feels familiar."},
  27: {f:"Cauliflower",   e:"🥦",l:"36.6cm",w:"875g", d:"Brain tissue growing rapidly. Baby sleeps and wakes on regular cycles — just like a newborn.",                               pt:"Start the hospital bag list — no rush, but it eases the mind."},
  28: {f:"Eggplant",      e:"🍆",l:"37.6cm",w:"1kg",  d:"3rd trimester begins! Baby may dream during REM sleep. Eyes partially open in the womb.",                                    pt:"Take a birth-prep class together so you know how to support her."},
  29: {f:"Butternut",     e:"🎃",l:"38.6cm",w:"1.15kg",d:"Muscles and lungs maturing fast. Head growing bigger to accommodate the rapidly developing brain.",                          pt:"Practise the route to hospital and a back-up plan, just in case."},
  30: {f:"Cabbage",       e:"🥬",l:"39.9cm",w:"1.3kg", d:"Baby grips strongly. Bone marrow takes over red blood cell production from the liver.",                                      pt:"Set up the car seat early and get it checked — it can be fiddly."},
  31: {f:"Coconut",       e:"🥥",l:"41.1cm",w:"1.5kg", d:"All five senses are working! You can see baby's kicks and rolls from outside your belly.",                                   pt:"Take on more of the heavy lifting and bending tasks around home."},
  32: {f:"Squash",        e:"🎃",l:"42.4cm",w:"1.7kg", d:"Baby practicing breathing movements by inhaling amniotic fluid. Toenails fully grown.",                                     pt:"Pre-cook and freeze a few meals for the early newborn days."},
  33: {f:"Pineapple",     e:"🍍",l:"43.7cm",w:"1.9kg", d:"Detects light through the belly. Bones hardening — except skull, which stays soft for delivery.",                           pt:"Help finalise the birth plan and write down her preferences."},
  34: {f:"Cantaloupe",    e:"🍈",l:"45cm",  w:"2.1kg", d:"Central nervous system and lungs maturing. Fingernails have reached the tiny fingertips.",                                  pt:"Install and wash the baby essentials — clothes, bedding, bottles."},
  35: {f:"Honeydew",      e:"🍈",l:"46.2cm",w:"2.4kg", d:"Most babies head-down now. Kidneys and liver are fully functional and ready.",                                              pt:"Keep the bag by the door and your phone charged from now on."},
  36: {f:"Romaine",       e:"🥬",l:"47.4cm",w:"2.6kg", d:"Early term! Shedding vernix and lanugo. Digestive system is fully ready for milk.",                                         pt:"Be ready to drop everything — full term is just around the corner."},
  37: {f:"Swiss Chard",   e:"🍃",l:"48.6cm",w:"2.9kg", d:"Full term! Head may drop lower into pelvis — called lightening. Almost there!",                                             pt:"Keep her relaxed and rested — your calm presence matters most now."},
  38: {f:"Leek",          e:"🧅",l:"49.8cm",w:"3.1kg", d:"Brain and lungs continuing to mature. Most lanugo has disappeared. Baby is plumping up.",                                   pt:"Double-check the bag, the car seat and the contact list."},
  39: {f:"Watermelon",    e:"🍉",l:"50.7cm",w:"3.3kg", d:"Baby is ready! Skull bones not fused — this helps with the journey through the birth canal.",                               pt:"Stay close, stay reachable, and keep reassuring her — almost there."},
  40: {f:"Pumpkin",       e:"🎃",l:"51cm",  w:"3.5kg", d:"Due date week! Nails may be long enough to scratch. Full term and ready to meet you both!",                                 pt:"Breathe. You've got this — be her steady hand through it all. ♥"},
};

const MILESTONES = [
  {week:6,  icon:"💗",title:"First Heartbeat",   desc:"Baby's heart begins to beat (~110 bpm!)"},
  {week:10, icon:"👶",title:"Fetal Stage",        desc:"Officially a fetus — embryo phase complete"},
  {week:12, icon:"🌟",title:"1st Trimester End",  desc:"Miscarriage risk drops significantly"},
  {week:13, icon:"🌸",title:"2nd Trimester",       desc:"The golden trimester begins"},
  {week:16, icon:"🦶",title:"First Flutters",     desc:"Quickening — may feel baby move"},
  {week:18, icon:"📷",title:"Anatomy Scan",       desc:"Detailed anomaly scan scheduled"},
  {week:20, icon:"🎉",title:"Halfway There!",     desc:"20 weeks — the midpoint of pregnancy"},
  {week:24, icon:"💪",title:"Viability",          desc:"Baby can survive outside with support"},
  {week:28, icon:"🌙",title:"3rd Trimester",      desc:"Final stretch — the home straight!"},
  {week:37, icon:"✨",title:"Full Term!",         desc:"Baby is considered full term"},
  {week:40, icon:"🎊",title:"Due Date",           desc:"Baby's estimated arrival — December 26!"},
];

const SYMPTOMS = ["Nausea","Morning Sickness","Fatigue","Breast Tenderness","Mood Swings","Frequent Urination",
  "Food Cravings","Headache","Dizziness","Bloating","Heartburn","Back Pain","Leg Cramps",
  "Shortness of Breath","Insomnia","Swelling","Pelvic Pressure","Braxton Hicks","Round Ligament Pain","Vivid Dreams"];

const TIPS = {
  1:["Take folic acid 400mcg daily","Avoid alcohol, smoking & raw fish","Schedule first prenatal appointment","Rest as much as needed"],
  default1:["Take prenatal vitamins daily","Eat small frequent meals for nausea","Rest when you feel tired","Avoid raw/undercooked foods","Stay hydrated"],
  default2:["Enjoy this energy boost!","Sleep on your left side","Do gentle prenatal yoga","Eat iron-rich foods","Schedule anatomy scan at 18-20 weeks"],
  default3:["Sleep on your left side","Practice pelvic floor exercises","Pack your hospital bag","Attend birth preparation classes","Track baby's movements daily"],
};

const MOODS = [["😴","Tired"],["🙂","Okay"],["😍","Glowing"],["🤢","Queasy"],["😣","Sore"]];

const DEFAULT_BAG = ["ID & hospital notes","Comfy nightwear","Toiletries & lip balm","Phone charger (long cable)","Snacks & drinks","Going-home outfit for baby","Newborn nappies","Muslin cloths"];

const DEFAULT_APPTS = [
  {id:1,title:"First Prenatal Visit", date:"2026-04-12",doctor:"OB/GYN",     note:"Blood tests, urine, confirmation",          done:true},
  {id:2,title:"Dating Scan",          date:"2026-05-10",doctor:"Sonologist",  note:"Confirm gestational age & due date",        done:true},
  {id:3,title:"NT Scan",              date:"2026-06-18",doctor:"Sonologist",  note:"Nuchal translucency screening",             done:false},
  {id:4,title:"Anatomy Scan",         date:"2026-08-05",doctor:"Sonologist",  note:"Detailed anomaly scan (18–20 wks)",         done:false},
  {id:5,title:"Glucose Tolerance Test",date:"2026-09-15",doctor:"Lab",        note:"Screen for gestational diabetes",           done:false},
];

// ─────────────────────────────────────────────────────────────────────────────
// STORAGE  (artifact window.storage → in-memory fallback)
// ─────────────────────────────────────────────────────────────────────────────
const _mem = {};
const HAS = typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";
async function dbGet(k){ if(HAS){ try{ const r = await window.storage.get(k,false); return r ? JSON.parse(r.value) : null; }catch(e){ return null; } } return k in _mem ? _mem[k] : null; }
async function dbSet(k,v){ const s=JSON.stringify(v); if(HAS){ try{ await window.storage.set(k,s,false); return; }catch(e){} } _mem[k]=v; }
async function dbDel(k){ if(HAS){ try{ await window.storage.delete(k,false); }catch(e){} } delete _mem[k]; }

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────
const todayKey = () => new Date().toISOString().slice(0,10);
const fmtDate  = (d) => new Date(d+"T12:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"});
const fmtFull  = (d) => new Date(d+"T12:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});
function resizeImg(file){ return new Promise(res => { const r=new FileReader(); r.onload=()=>{ const img=new Image(); img.onload=()=>{ const max=900,sc=Math.min(1,max/Math.max(img.width,img.height)); const c=document.createElement("canvas"); c.width=img.width*sc; c.height=img.height*sc; c.getContext("2d").drawImage(img,0,0,c.width,c.height); res(c.toDataURL("image/jpeg",0.72)); }; img.src=r.result; }; r.readAsDataURL(file); }); }

// ─────────────────────────────────────────────────────────────────────────────
// CSS  (fonts + keyframes)
// ─────────────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
input,textarea,select{font-family:'DM Sans',sans-serif;}
::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#E8899A;border-radius:4px}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.fadeUp{animation:fadeUp 0.4s ease forwards}
.heart-pulse{animation:pulse 2s ease-in-out infinite;display:inline-block}
`;

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function PregnancyTracker() {
  // ── settings & navigation ──
  const [settings, setSettings]   = useState(DEFAULT_SETTINGS);
  const [tab, setTab]             = useState("home");
  const [weekView, setWeekView]   = useState(null);

  // ── symptom journal ──
  const [notes, setNotes]         = useState([]);
  const [newNote, setNewNote]     = useState("");
  const [selSym, setSelSym]       = useState([]);

  // ── love notes ──
  const [loveNotes, setLoveNotes] = useState([]);
  const [loveText, setLoveText]   = useState("");

  // ── gallery ──
  const [photos, setPhotos]       = useState([]);
  const [gCap, setGCap]           = useState("");

  // ── kick & mood ──
  const [kicks, setKicks]         = useState({});
  const [moods, setMoods]         = useState({});

  // ── appointments ──
  const [appts, setAppts]         = useState(DEFAULT_APPTS);
  const [apptForm, setApptForm]   = useState({title:"",date:"",doctor:"",note:""});
  const [showApptForm, setShowApptForm] = useState(false);

  // ── hospital bag & names ──
  const [bag, setBag]             = useState([]);
  const [bagInput, setBagInput]   = useState("");
  const [names, setNames]         = useState([]);
  const [nameInput, setNameInput] = useState("");

  // ── settings draft ──
  const [draft, setDraft]         = useState(DEFAULT_SETTINGS);

  // ── reports ──
  const [reports, setReports]       = useState([]);
  const [analyzing, setAnalyzing]   = useState(false);
  const [activeReport, setActiveReport] = useState(null);

  // ── toast ──
  const [toast, setToast]         = useState("");
  const confRef                   = useRef(null);

  // ── load from storage ──
  useEffect(() => {
    (async () => {
      const s  = (await dbGet("settings"))    || DEFAULT_SETTINGS;
      const n  = (await dbGet("symNotes"))    || [];
      const ln = (await dbGet("loveNotes"))   || [];
      const k  = (await dbGet("kicks"))       || {};
      const m  = (await dbGet("moods"))       || {};
      const a  = (await dbGet("appts"))       || DEFAULT_APPTS;
      let   b  = (await dbGet("bag"));
      if(!b){ b=DEFAULT_BAG.map((t,i)=>({id:i,t,done:false})); await dbSet("bag",b); }
      const nm = (await dbGet("names"))       || [];
      const idx= (await dbGet("photoIndex"))  || [];
      const ph = [];
      for(const p of idx){ const data=await dbGet("photo:"+p.id); ph.push({...p,data}); }
      const rp = (await dbGet("reports")) || [];
      setSettings(s); setDraft(s);
      setNotes(n); setLoveNotes(ln); setKicks(k); setMoods(m);
      setAppts(a); setBag(b); setNames(nm); setPhotos(ph); setReports(rp);
    })();
  }, []);

  // ── computed from settings ──
  const due      = settings.due ? new Date(settings.due+"T00:00:00") : null;
  const lmpDate  = due ? new Date(due.getTime() - 280*86400000) : null;
  const now      = (() => { const d=new Date(); d.setHours(0,0,0,0); return d; })();
  const daysToGo = due ? Math.max(0, Math.round((due - now)/86400000)) : 280;
  const dfl      = Math.max(0, 280 - daysToGo);
  const cw       = Math.floor(dfl/7);
  const diw      = dfl % 7;
  const wi       = Math.min(40, Math.max(1, cw+1));
  const progress = Math.min(100, Math.round((dfl/280)*100));
  const triNo    = wi<=13 ? 1 : wi<=26 ? 2 : 3;
  const triName  = ["First","Second","Third"][triNo-1];
  const triColor = [C.t1,C.t2,C.t3][triNo-1];
  const wdata    = W[Math.min(Math.max(wi,1),40)];
  const tips     = triNo===1 ? TIPS.default1 : triNo===2 ? TIPS.default2 : TIPS.default3;
  const nextM    = MILESTONES.find(m => m.week > cw);
  const babyName = settings.baby || "Little One";
  const todayKicks = kicks[todayKey()] || 0;
  const todayMood  = moods[todayKey()];

  // ── toast helper ──
  const showToast = (msg) => { setToast(msg); clearTimeout(showToast._t); showToast._t=setTimeout(()=>setToast(""),2400); };

  // ── confetti ──
  const fireConfetti = () => {
    const c=confRef.current; if(!c) return;
    const ctx=c.getContext("2d"); c.width=window.innerWidth; c.height=window.innerHeight;
    const cols=[C.rose,C.sage,C.gold,"#F3D6CB",C.roseDark];
    let P=Array.from({length:110},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.3,r:4+Math.random()*6,c:cols[~~(Math.random()*cols.length)],vy:2+Math.random()*3,vx:-2+Math.random()*4,a:Math.random()*6}));
    let t=0;
    const f=()=>{ ctx.clearRect(0,0,c.width,c.height); t++; P.forEach(p=>{ p.y+=p.vy; p.x+=p.vx; p.a+=.1; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.a); ctx.fillStyle=p.c; ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6); ctx.restore(); }); if(t<130) requestAnimationFrame(f); else ctx.clearRect(0,0,c.width,c.height); };
    f();
  };

  // ── mutations ──
  const toggleSym  = (s) => setSelSym(p => p.includes(s) ? p.filter(x=>x!==s) : [...p,s]);

  const saveNote = async () => {
    if(!newNote.trim() && !selSym.length) return;
    const entry={id:Date.now(),text:newNote,symptoms:[...selSym],date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),week:wi};
    const list=[entry,...notes]; setNotes(list); await dbSet("symNotes",list);
    setNewNote(""); setSelSym([]); showToast("Entry saved ✨");
  };

  const saveLove = async () => {
    if(!loveText.trim()) return;
    const entry={id:Date.now(),text:loveText,date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),week:wi};
    const list=[entry,...loveNotes]; setLoveNotes(list); await dbSet("loveNotes",list);
    setLoveText(""); showToast("Letter saved ♥");
  };

  const delLove = async (id) => { const list=loveNotes.filter(e=>e.id!==id); setLoveNotes(list); await dbSet("loveNotes",list); };

  const addPhoto = async (e) => {
    const f=e.target.files&&e.target.files[0]; if(!f) return; showToast("Adding photo…");
    const data=await resizeImg(f); const id=Date.now();
    await dbSet("photo:"+id,data);
    const meta={id,wk:wi,cap:gCap.trim()};
    const idx=(await dbGet("photoIndex"))||[]; await dbSet("photoIndex",[...idx,meta]);
    setPhotos([...photos,{...meta,data}]); setGCap(""); e.target.value=""; showToast("Photo added ♥");
  };

  const delPhoto = async (id) => {
    await dbDel("photo:"+id);
    const idx=((await dbGet("photoIndex"))||[]).filter(p=>p.id!==id); await dbSet("photoIndex",idx);
    setPhotos(photos.filter(p=>p.id!==id));
  };

  const addKick  = async () => { const k={...kicks,[todayKey()]:(kicks[todayKey()]||0)+1}; setKicks(k); await dbSet("kicks",k); if(k[todayKey()]%10===0) fireConfetti(); };
  const resetKick= async () => { const k={...kicks,[todayKey()]:0}; setKicks(k); await dbSet("kicks",k); showToast("Reset for today"); };
  const setMood  = async (i) => { const m={...moods,[todayKey()]:i}; setMoods(m); await dbSet("moods",m); showToast("Mood logged!"); };

  const addAppt = async () => {
    if(!apptForm.title||!apptForm.date) return;
    const list=[...appts,{...apptForm,id:Date.now(),done:false}].sort((a,b)=>a.date.localeCompare(b.date));
    setAppts(list); await dbSet("appts",list); setApptForm({title:"",date:"",doctor:"",note:""}); setShowApptForm(false);
  };
  const toggleAppt = async (id) => { const list=appts.map(a=>a.id===id?{...a,done:!a.done}:a); setAppts(list); await dbSet("appts",list); };

  const toggleBag = async (id) => { const b=bag.map(x=>x.id===id?{...x,done:!x.done}:x); setBag(b); await dbSet("bag",b); };
  const addBag    = async () => { if(!bagInput.trim()) return; const b=[...bag,{id:Date.now(),t:bagInput.trim(),done:false}]; setBag(b); await dbSet("bag",b); setBagInput(""); };

  const addName   = async () => { if(!nameInput.trim()) return; const a=[...names,{id:Date.now(),t:nameInput.trim(),fav:false}]; setNames(a); await dbSet("names",a); setNameInput(""); };
  const favName   = async (id) => { const a=names.map(n=>n.id===id?{...n,fav:!n.fav}:n); setNames(a); await dbSet("names",a); };
  const rmName    = async (id) => { const a=names.filter(n=>n.id!==id); setNames(a); await dbSet("names",a); };

  // ── analyse report via Claude API ──
  const fileToBase64 = (file) => new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });

  const analyzeReport = async (file) => {
    setAnalyzing(true);
    showToast("Analysing report… this may take a moment ✨");
    try {
      const b64full = await fileToBase64(file);
      const b64data = b64full.split(",")[1];
      const isPDF   = file.type === "application/pdf";
      const isImage = file.type.startsWith("image/");
      const mediaType = isPDF ? "application/pdf" : file.type;

      const prompt = `You are a compassionate medical assistant helping an expectant mother named ${settings.mum || "Abarna"} (${wi} weeks pregnant, due ${settings.due || "26 Dec 2026"}) understand her pregnancy medical report.

Analyse the uploaded ${isPDF ? "PDF document" : "image"} carefully and respond ONLY with a valid JSON object — no markdown fences, no preamble. Use this exact schema:
{
  "reportType": "e.g. Blood Test / Ultrasound Scan / Urine Test / etc.",
  "date": "date from report if visible, else null",
  "summary": "2-3 warm, plain-English sentences summarising the overall result",
  "keyFindings": ["short finding 1", "short finding 2"],
  "normalFindings": ["reassuring normal result 1"],
  "watchOut": ["anything to discuss with doctor — empty array if nothing"],
  "urgent": false,
  "weekContext": "1-2 sentences on why this test matters at week ${wi}",
  "disclaimer": "AI analysis for informational purposes only. Always discuss results with your healthcare provider."
}

Be warm, clear, and non-alarming. Flag only genuinely concerning values as watchOut items.`;

      const msgContent = isPDF
        ? [{ type:"document", source:{ type:"base64", media_type:"application/pdf", data:b64data }},{ type:"text", text:prompt }]
        : isImage
        ? [{ type:"image",    source:{ type:"base64", media_type:mediaType, data:b64data }},{ type:"text", text:prompt }]
        : [{ type:"text", text:"Could not read file type. " + prompt }];

      const res  = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{ role:"user", content:msgContent }] })
      });
      const data = await res.json();
      const raw  = data.content?.find(b=>b.type==="text")?.text || "{}";
      const clean = raw.replace(/```json|```/g,"").trim();
      let analysis;
      try { analysis = JSON.parse(clean); }
      catch(e) { analysis = { reportType:"Report", summary:clean, keyFindings:[], normalFindings:[], watchOut:[], urgent:false, weekContext:"", disclaimer:"AI analysis only." }; }

      const entry = { id:Date.now(), name:file.name, week:wi, date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}), analysis };
      const list  = [entry, ...reports];
      setReports(list); await dbSet("reports", list);
      setActiveReport(entry);
      showToast("Report analysed ✅");
    } catch(err) {
      showToast("Analysis failed — please try again.");
      console.error(err);
    }
    setAnalyzing(false);
  };

  const deleteReport = async (id) => {
    const list = reports.filter(r=>r.id!==id); setReports(list); await dbSet("reports", list);
    if(activeReport?.id===id) setActiveReport(null);
  };

  const saveSettings = async () => {
    await dbSet("settings",draft); setSettings(draft); showToast("Saved ♥"); fireConfetti();
  };

  // ── mood chart data ──
  const moodSeries = useMemo(()=>Object.entries(moods).map(([d,v])=>({d,v})).sort((a,b)=>a.d<b.d?-1:1).slice(-10),[moods]);

  // ─────────────────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div style={{minHeight:"100vh",background:`linear-gradient(160deg,#FDF6EF 0%,#FDE8ED 40%,#EDF6EE 100%)`,fontFamily:"'DM Sans',sans-serif",color:C.text,paddingBottom:80}}>
      <style>{CSS}</style>
      <canvas ref={confRef} style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:60}} />

      {/* ── HEADER ── */}
      <div style={{background:`linear-gradient(135deg,${C.roseDark} 0%,${C.rose} 50%,#E8916A 100%)`,padding:"28px 20px 36px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-30,right:-30,width:160,height:160,borderRadius:"50%",background:"rgba(255,255,255,0.08)"}}/>
        <div style={{position:"absolute",bottom:-40,left:-20,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div>
              <p style={{color:"rgba(255,255,255,0.75)",fontSize:12,fontWeight:500,letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>Pregnancy Journal</p>
              <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:700,color:"#fff",lineHeight:1.2}}>
                {settings.mum}'s Journey <span className="heart-pulse">🤱</span>
              </h1>
              {settings.dad && <p style={{color:"rgba(255,255,255,0.7)",fontSize:13,marginTop:3}}>by {settings.dad}</p>}
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{background:"rgba(255,255,255,0.2)",backdropFilter:"blur(8px)",borderRadius:12,padding:"8px 14px",border:"1px solid rgba(255,255,255,0.3)"}}>
                <p style={{color:"rgba(255,255,255,0.8)",fontSize:10,letterSpacing:1,textTransform:"uppercase"}}>Week</p>
                <p style={{color:"#fff",fontSize:26,fontWeight:700,lineHeight:1}}>{wi}</p>
              </div>
            </div>
          </div>
          <div style={{marginTop:20,background:"rgba(255,255,255,0.15)",borderRadius:16,padding:"14px 16px",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.2)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <p style={{color:"rgba(255,255,255,0.85)",fontSize:13}}>
                  <span style={{fontSize:20,marginRight:6}}>{wdata.e}</span>
                  Size of a <strong style={{color:"#fff"}}>{wdata.f}</strong>
                </p>
                <p style={{color:"rgba(255,255,255,0.7)",fontSize:12,marginTop:3}}>{wdata.l} · {wdata.w} · {cw} wks {diw} days</p>
              </div>
              <div style={{textAlign:"right"}}>
                <p style={{color:"#fff",fontSize:22,fontWeight:700}}>{daysToGo}</p>
                <p style={{color:"rgba(255,255,255,0.75)",fontSize:11}}>days to go</p>
              </div>
            </div>
            <div style={{marginTop:12}}>
              <div style={{height:6,background:"rgba(255,255,255,0.2)",borderRadius:999}}>
                <div style={{height:"100%",width:`${progress}%`,background:"#fff",borderRadius:999,transition:"width 0.8s ease"}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
                <span style={{color:"rgba(255,255,255,0.7)",fontSize:10}}>LMP: {lmpDate ? lmpDate.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}) : "—"}</span>
                <span style={{color:"rgba(255,255,255,0.9)",fontSize:10,fontWeight:600}}>{progress}% complete</span>
                <span style={{color:"rgba(255,255,255,0.7)",fontSize:10}}>Due: {settings.due ? fmtDate(settings.due) : "—"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{padding:"16px 16px 0",maxWidth:600,margin:"0 auto"}}>

        {/* ════════════════════ HOME ════════════════════ */}
        {tab==="home" && (
          <div className="fadeUp">
            {/* Trimester badges */}
            <div style={{display:"flex",gap:10,marginBottom:16}}>
              {[1,2,3].map(t=>(
                <div key={t} style={{flex:1,textAlign:"center",padding:"10px 6px",borderRadius:12,background:triNo===t?[C.t1,C.t2,C.t3][t-1]:C.card,border:`1px solid ${triNo===t?"transparent":C.border}`,transition:"all 0.3s"}}>
                  <p style={{fontSize:11,fontWeight:600,color:triNo===t?"#fff":C.muted,letterSpacing:0.5}}>{["1ST","2ND","3RD"][t-1]} TRIM</p>
                  <p style={{fontSize:10,color:triNo===t?"rgba(255,255,255,0.8)":C.muted,marginTop:2}}>{["1–13","14–26","27–40"][t-1]}</p>
                  {triNo===t && <div style={{width:20,height:2,background:"rgba(255,255,255,0.6)",margin:"6px auto 0",borderRadius:999}}/>}
                </div>
              ))}
            </div>

            {/* Baby development */}
            <Card style={{marginBottom:14}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <div style={{width:44,height:44,borderRadius:12,background:C.roseLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{wdata.e}</div>
                <div>
                  <p style={{fontSize:11,color:C.muted,fontWeight:500,letterSpacing:0.5,textTransform:"uppercase"}}>Week {wi} · Baby Development</p>
                  <p style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:600,color:C.text}}>Your baby is a {wdata.f}</p>
                </div>
              </div>
              <p style={{fontSize:14,lineHeight:1.6,color:C.muted,marginBottom:12}}>{wdata.d}</p>
              <div style={{display:"flex",gap:10,marginBottom:12}}>
                <Pill icon="📏" label="Length" val={wdata.l} color={C.roseLight}/>
                <Pill icon="⚖️" label="Weight" val={wdata.w} color={C.sageLight}/>
                <Pill icon="📅" label="Trimester" val={triName} color={C.goldLight}/>
              </div>
              <div style={{padding:"10px 12px",background:`${C.sageLight}`,borderRadius:10,borderLeft:`3px solid ${C.sage}`}}>
                <p style={{fontSize:12,color:C.sageDark,fontWeight:600,marginBottom:2}}>💡 For you, {settings.dad?settings.dad.split(" ")[0]:"partner"}:</p>
                <p style={{fontSize:13,color:C.muted,lineHeight:1.5}}>{wdata.pt}</p>
              </div>
            </Card>

            {/* Stats row */}
            <div style={{display:"flex",gap:10,marginBottom:14}}>
              <StatCard icon="🗓️" val={daysToGo} label="Days Left"  color={C.rose}/>
              <StatCard icon="🤰" val={`${cw}w ${diw}d`} label="Pregnant" color={C.sage}/>
              <StatCard icon="🎂" val={settings.due ? new Date(settings.due+"T12:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"}) : "—"} label="Due Date" color={C.gold}/>
            </div>

            {/* Next milestone */}
            {nextM && (
              <Card style={{marginBottom:14,background:`linear-gradient(135deg,${C.goldLight},#FFF8F0)`,border:`1px solid #F0D8B0`}}>
                <p style={{fontSize:11,color:C.gold,fontWeight:600,letterSpacing:0.5,textTransform:"uppercase",marginBottom:6}}>⭐ Next Milestone</p>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <p style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:600}}>{nextM.icon} {nextM.title}</p>
                    <p style={{fontSize:13,color:C.muted,marginTop:2}}>{nextM.desc}</p>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <p style={{fontSize:22,fontWeight:700,color:C.gold}}>Wk {nextM.week}</p>
                    <p style={{fontSize:11,color:C.muted}}>{Math.max(0,(nextM.week-cw-1)*7+(7-diw))} days</p>
                  </div>
                </div>
              </Card>
            )}

            {/* Weekly tips */}
            <Card style={{marginBottom:14}}>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,marginBottom:10}}>💡 This Week's Tips</p>
              {tips.map((t,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:8}}>
                  <div style={{width:22,height:22,borderRadius:"50%",background:C.sageLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11,fontWeight:700,color:C.sage}}>{i+1}</div>
                  <p style={{fontSize:13,color:C.muted,lineHeight:1.5,paddingTop:2}}>{t}</p>
                </div>
              ))}
            </Card>

            {/* Due date card */}
            <Card style={{background:"linear-gradient(135deg,#F0EBF8,#F8F0FC)",border:"1px solid #E0D0F0",marginBottom:14}}>
              <p style={{fontSize:11,color:"#9B7BC8",fontWeight:600,letterSpacing:0.5,textTransform:"uppercase",marginBottom:4}}>🎊 Estimated Due Date</p>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#6A4A9A"}}>{settings.due ? fmtFull(settings.due) : "—"}</p>
              <p style={{fontSize:13,color:"#9B7BC8",marginTop:4}}>A Christmas miracle is on its way! 🎄</p>
            </Card>
          </div>
        )}

        {/* ════════════════════ BABY ════════════════════ */}
        {tab==="baby" && (
          <div className="fadeUp">
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,marginBottom:16}}>Baby's Growth Journey 👶</p>
            {weekView !== null ? (
              <div>
                <button onClick={()=>setWeekView(null)} style={{marginBottom:12,background:"none",border:`1px solid ${C.border}`,padding:"6px 14px",borderRadius:999,fontSize:13,cursor:"pointer",color:C.muted}}>← All weeks</button>
                <Card>
                  <div style={{textAlign:"center",padding:"10px 0 20px"}}>
                    <div style={{fontSize:56}}>{W[weekView].e}</div>
                    <p style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,marginTop:8}}>Week {weekView}</p>
                    <p style={{color:C.rose,fontSize:15,fontWeight:500,marginTop:4}}>Your baby is a {W[weekView].f}</p>
                  </div>
                  <div style={{display:"flex",gap:10,marginBottom:16}}>
                    <Pill icon="📏" label="Length" val={W[weekView].l} color={C.roseLight}/>
                    <Pill icon="⚖️" label="Weight" val={W[weekView].w} color={C.sageLight}/>
                  </div>
                  <p style={{fontSize:14,lineHeight:1.8,color:C.muted,marginBottom:12}}>{W[weekView].d}</p>
                  <div style={{padding:"10px 12px",background:C.sageLight,borderRadius:10,borderLeft:`3px solid ${C.sage}`}}>
                    <p style={{fontSize:12,color:C.sageDark,fontWeight:600,marginBottom:2}}>💡 Partner tip:</p>
                    <p style={{fontSize:13,color:C.muted}}>{W[weekView].pt}</p>
                  </div>
                  {weekView<wi && <div style={{marginTop:10,padding:"8px 12px",background:C.sageLight,borderRadius:8}}><p style={{fontSize:12,color:C.sage}}>✓ You've passed this week!</p></div>}
                  {weekView===wi && <div style={{marginTop:10,padding:"8px 12px",background:C.roseLight,borderRadius:8}}><p style={{fontSize:12,color:C.rose}}>🌸 You are here — Week {wi}</p></div>}
                </Card>
              </div>
            ) : (
              <div>
                {[1,2,3].map(t=>{
                  const range=t===1?[1,13]:t===2?[14,26]:[27,40];
                  const tc=[C.t1,C.t2,C.t3][t-1];
                  const tname=["First Trimester (Wks 1–13)","Second Trimester (Wks 14–26)","Third Trimester (Wks 27–40)"][t-1];
                  return (
                    <div key={t} style={{marginBottom:20}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                        <div style={{height:2,flex:1,background:`${tc}30`}}/>
                        <p style={{fontSize:12,fontWeight:600,color:tc,letterSpacing:0.5,textTransform:"uppercase",whiteSpace:"nowrap"}}>{tname}</p>
                        <div style={{height:2,flex:1,background:`${tc}30`}}/>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                        {Array.from({length:range[1]-range[0]+1},(_,i)=>range[0]+i).map(wk=>{
                          const wd=W[wk]; const isPast=wk<wi; const isCurrent=wk===wi;
                          return (
                            <button key={wk} onClick={()=>setWeekView(wk)} style={{background:isCurrent?`linear-gradient(135deg,${tc}20,${tc}10)`:C.card,border:`1.5px solid ${isCurrent?tc:isPast?`${tc}40`:C.border}`,borderRadius:12,padding:"10px 6px",cursor:"pointer",textAlign:"center",transition:"all 0.2s",position:"relative",overflow:"hidden"}}>
                              {isCurrent && <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:tc}}/>}
                              <div style={{fontSize:20}}>{wd.e}</div>
                              <p style={{fontSize:11,fontWeight:700,color:isCurrent?tc:isPast?C.muted:C.text,marginTop:2}}>Wk {wk}</p>
                              <p style={{fontSize:9,color:C.muted,marginTop:1,lineHeight:1.3}}>{wd.f}</p>
                              {isPast && <div style={{position:"absolute",top:4,right:4,fontSize:8,color:C.sage}}>✓</div>}
                              {isCurrent && <div style={{marginTop:4,background:tc,color:"#fff",fontSize:8,borderRadius:999,padding:"1px 6px",fontWeight:600}}>NOW</div>}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ════════════════════ MILESTONES ════════════════════ */}
        {tab==="miles" && (
          <div className="fadeUp">
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,marginBottom:16}}>Pregnancy Milestones 🎯</p>
            <div style={{position:"relative"}}>
              <div style={{position:"absolute",left:19,top:0,bottom:0,width:2,background:`linear-gradient(to bottom,${C.rose},${C.sage})`,opacity:0.3}}/>
              {MILESTONES.map((m,i)=>{
                const isPast=m.week<=cw; const isCurrent=m.week===wi||(i>0&&MILESTONES[i-1].week<=cw&&m.week>cw);
                return (
                  <div key={m.week} style={{display:"flex",gap:14,marginBottom:14,position:"relative"}}>
                    <div style={{width:40,height:40,borderRadius:"50%",background:isPast?C.sage:isCurrent?C.rose:C.card,border:`2px solid ${isPast?C.sage:isCurrent?C.rose:C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:isPast?16:20,flexShrink:0,zIndex:1,transition:"all 0.3s",boxShadow:isCurrent?`0 0 0 4px ${C.roseLight}`:"none"}}>
                      {isPast?"✓":m.icon}
                    </div>
                    <div style={{flex:1,background:isCurrent?C.roseLight:C.card,border:`1px solid ${isCurrent?C.roseMid:C.border}`,borderRadius:12,padding:"10px 14px"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <p style={{fontSize:14,fontWeight:600,color:isPast?C.sage:isCurrent?C.rose:C.text}}>{m.title}</p>
                        <span style={{fontSize:11,color:isPast?C.sage:C.muted,fontWeight:600,background:isPast?C.sageLight:`${C.border}50`,padding:"2px 8px",borderRadius:999}}>Wk {m.week}</span>
                      </div>
                      <p style={{fontSize:12,color:C.muted,marginTop:3}}>{m.desc}</p>
                      {isPast && <p style={{fontSize:11,color:C.sage,marginTop:4,fontWeight:500}}>✓ Completed</p>}
                      {isCurrent && <p style={{fontSize:11,color:C.rose,marginTop:4,fontWeight:500}}>← You're here now!</p>}
                      {!isPast && !isCurrent && <p style={{fontSize:11,color:C.muted,marginTop:4}}>In {Math.max(0,(m.week-cw-1))} weeks {7-diw} days</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════ JOURNAL ════════════════════ */}
        {tab==="journal" && (
          <div className="fadeUp">

            {/* Mood check-in */}
            <Card style={{marginBottom:14}}>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,marginBottom:8}}>How are you feeling, {settings.mum}? 🌸</p>
              <div style={{display:"flex",justifyContent:"space-between",gap:6,marginBottom:10}}>
                {MOODS.map((m,i)=>(
                  <div key={i} onClick={()=>setMood(i)} style={{flex:1,border:`1.5px solid ${todayMood===i?C.rose:C.border}`,background:todayMood===i?C.roseLight:"#fff",borderRadius:12,padding:"10px 4px",cursor:"pointer",textAlign:"center",fontSize:"1.5rem",transition:"all 0.2s"}}>
                    {m[0]}<div style={{fontSize:10,color:C.muted,marginTop:3}}>{m[1]}</div>
                  </div>
                ))}
              </div>
              {moodSeries.length>0 && <MoodChart data={moodSeries}/>}
            </Card>

            {/* Kick counter */}
            <Card style={{marginBottom:14,textAlign:"center"}}>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,marginBottom:4}}>Kick Counter 🦵</p>
              <p style={{fontSize:13,color:C.muted,marginBottom:14}}>Tap each time you feel a little flutter.</p>
              <button onClick={addKick} style={{width:160,height:160,borderRadius:"50%",border:"none",cursor:"pointer",color:"#fff",fontFamily:"'Playfair Display',serif",background:`radial-gradient(circle at 35% 30%,#F0A892,${C.roseDark})`,boxShadow:`0 16px 34px -14px ${C.rose}99`,fontSize:"1rem"}}>
                <b style={{display:"block",fontSize:"3rem",fontWeight:700,lineHeight:1}}>{todayKicks}</b>kicks today
              </button>
              <button onClick={resetKick} style={{marginTop:12,background:"none",border:`1px solid ${C.border}`,borderRadius:999,padding:"7px 18px",fontSize:12,color:C.muted,cursor:"pointer"}}>Reset today</button>
            </Card>

            {/* Symptom journal */}
            <Card style={{marginBottom:14}}>
              <p style={{fontSize:12,fontWeight:600,color:C.muted,letterSpacing:0.5,textTransform:"uppercase",marginBottom:10}}>Today's Symptom Log · Week {wi}</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:12}}>
                {SYMPTOMS.map(s=>(
                  <button key={s} onClick={()=>toggleSym(s)} style={{padding:"5px 10px",borderRadius:999,fontSize:11,fontWeight:500,cursor:"pointer",border:`1.5px solid ${selSym.includes(s)?C.rose:C.border}`,background:selSym.includes(s)?C.roseLight:"#fff",color:selSym.includes(s)?C.rose:C.muted,transition:"all 0.15s"}}>{s}</button>
                ))}
              </div>
              <textarea value={newNote} onChange={e=>setNewNote(e.target.value)} placeholder="Add a note, memory, or feeling… 💭" style={{width:"100%",border:`1.5px solid ${C.border}`,borderRadius:10,padding:"10px 12px",fontSize:13,lineHeight:1.6,resize:"none",height:80,color:C.text,outline:"none",background:"#FFFCFA"}}/>
              <button onClick={saveNote} style={{marginTop:10,width:"100%",background:`linear-gradient(135deg,${C.rose},${C.roseDark})`,color:"#fff",border:"none",borderRadius:10,padding:11,fontSize:14,fontWeight:600,cursor:"pointer"}}>Save Entry ✨</button>
              {notes.length>0 && notes.map(n=>(
                <div key={n.id} style={{border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 14px",marginTop:10,background:"#FFFDF9"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <p style={{fontSize:12,fontWeight:600,color:C.rose}}>Week {n.week}</p>
                    <p style={{fontSize:11,color:C.muted}}>{n.date}</p>
                  </div>
                  {n.symptoms.length>0 && <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:6}}>{n.symptoms.map(s=><span key={s} style={{fontSize:10,padding:"2px 8px",borderRadius:999,background:C.roseLight,color:C.rose,fontWeight:500}}>{s}</span>)}</div>}
                  {n.text && <p style={{fontSize:13,color:C.muted,lineHeight:1.6}}>{n.text}</p>}
                </div>
              ))}
            </Card>

            {/* Letters to baby */}
            <Card style={{marginBottom:14}}>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,marginBottom:4}}>Letters to {babyName} 💌</p>
              <p style={{fontSize:13,color:C.muted,marginBottom:12}}>Leave a wish, a feeling, a tiny moment to remember.</p>
              <textarea value={loveText} onChange={e=>setLoveText(e.target.value)} placeholder={`Dear ${babyName}, today…`} style={{width:"100%",border:`1.5px solid ${C.border}`,borderRadius:10,padding:"10px 12px",fontSize:13,lineHeight:1.6,resize:"none",height:88,color:C.text,outline:"none",background:"#FFFCFA"}}/>
              <button onClick={saveLove} style={{marginTop:10,width:"100%",background:`linear-gradient(135deg,${C.rose},${C.roseDark})`,color:"#fff",border:"none",borderRadius:10,padding:11,fontSize:14,fontWeight:600,cursor:"pointer"}}>Save Letter ♥</button>
              {loveNotes.length===0 && <p style={{textAlign:"center",color:C.muted,fontStyle:"italic",fontFamily:"'Playfair Display',serif",padding:"20px 0 4px"}}>No letters yet — {settings.dad?settings.dad.split(" ")[0]+"'s":"your"} first letter is waiting.</p>}
              {loveNotes.map(n=>(
                <div key={n.id} style={{border:`1px solid #F0D8C2`,borderRadius:12,padding:"12px 14px",marginTop:10,background:"linear-gradient(135deg,#FBEDE3,#F6E6D4)",position:"relative"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <p style={{fontSize:12,fontWeight:600,color:C.roseDark}}>Week {n.week} · {n.date}</p>
                    <button onClick={()=>delLove(n.id)} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:12}}>remove</button>
                  </div>
                  <p style={{fontFamily:"'Playfair Display',serif",fontSize:14,lineHeight:1.6,color:"#6A3A40",whiteSpace:"pre-wrap"}}>{n.text}</p>
                </div>
              ))}
            </Card>

            {/* Bump gallery */}
            <Card style={{marginBottom:14}}>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,marginBottom:4}}>Bump Gallery 📸</p>
              <p style={{fontSize:13,color:C.muted,marginBottom:12}}>A photo a week — watch the journey unfold.</p>
              <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
                <label style={{background:`linear-gradient(135deg,${C.rose},${C.roseDark})`,color:"#fff",border:"none",borderRadius:999,padding:"8px 16px",fontSize:13,fontWeight:600,cursor:"pointer"}}>Add Photo
                  <input type="file" accept="image/*" hidden onChange={addPhoto}/>
                </label>
                <input value={gCap} onChange={e=>setGCap(e.target.value)} placeholder="Caption (optional)" style={{flex:1,minWidth:120,border:`1px solid ${C.border}`,borderRadius:10,padding:"8px 12px",fontSize:13,color:C.text,outline:"none"}}/>
              </div>
              {photos.length===0 ? (
                <p style={{textAlign:"center",color:C.muted,fontStyle:"italic",padding:"14px 0"}}>No photos yet — add your first bump pic above.</p>
              ) : (
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10}}>
                  {photos.slice().reverse().map(p=>(
                    <div key={p.id} style={{borderRadius:14,overflow:"hidden",border:`1px solid ${C.border}`,background:"#fff",position:"relative"}}>
                      <img src={p.data||""} alt="" style={{width:"100%",height:140,objectFit:"cover",display:"block"}}/>
                      <div style={{padding:"6px 10px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <b style={{fontFamily:"'Playfair Display',serif",color:C.rose,fontSize:12}}>Wk {p.wk||"—"}</b>
                        <span style={{fontSize:11,color:C.muted}}>{p.cap||""}</span>
                      </div>
                      <button onClick={()=>delPhoto(p.id)} style={{position:"absolute",top:6,right:6,width:24,height:24,borderRadius:"50%",border:"none",background:"rgba(255,255,255,0.9)",color:C.rose,cursor:"pointer",fontWeight:700,boxShadow:"0 2px 6px rgba(0,0,0,0.15)"}}>×</button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}

        {/* ════════════════════ CARE ════════════════════ */}
        {tab==="care" && (
          <div className="fadeUp">

            {/* Appointments */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700}}>Appointments 📅</p>
              <button onClick={()=>setShowApptForm(p=>!p)} style={{background:C.rose,color:"#fff",border:"none",borderRadius:999,padding:"7px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>+ Add</button>
            </div>
            {showApptForm && (
              <Card style={{marginBottom:14,border:`1.5px solid ${C.roseMid}`}}>
                <p style={{fontSize:13,fontWeight:600,marginBottom:10,color:C.rose}}>New Appointment</p>
                {[["title","Appointment Title","text"],["date","Date","date"],["doctor","Doctor / Clinic","text"],["note","Notes (optional)","text"]].map(([k,ph,type])=>(
                  <input key={k} type={type} placeholder={ph} value={apptForm[k]} onChange={e=>setApptForm(p=>({...p,[k]:e.target.value}))} style={{width:"100%",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:13,marginBottom:8,color:C.text,outline:"none",background:"#FFFCFA"}}/>
                ))}
                <div style={{display:"flex",gap:8}}>
                  <button onClick={addAppt} style={{flex:1,background:C.rose,color:"#fff",border:"none",borderRadius:8,padding:10,fontSize:13,fontWeight:600,cursor:"pointer"}}>Save</button>
                  <button onClick={()=>setShowApptForm(false)} style={{flex:1,background:"none",border:`1px solid ${C.border}`,borderRadius:8,padding:10,fontSize:13,color:C.muted,cursor:"pointer"}}>Cancel</button>
                </div>
              </Card>
            )}
            {appts.map(a=>(
              <Card key={a.id} style={{marginBottom:10,opacity:a.done?0.7:1,border:`1px solid ${a.done?C.border:`${C.roseMid}60`}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:8,height:8,borderRadius:"50%",background:a.done?C.sage:C.rose,flexShrink:0}}/>
                      <p style={{fontSize:14,fontWeight:600,color:a.done?C.muted:C.text,textDecoration:a.done?"line-through":"none"}}>{a.title}</p>
                    </div>
                    {a.doctor && <p style={{fontSize:12,color:C.muted,marginTop:3,marginLeft:16}}>👩‍⚕️ {a.doctor}</p>}
                    {a.note && <p style={{fontSize:12,color:C.muted,marginTop:2,marginLeft:16}}>{a.note}</p>}
                  </div>
                  <div style={{textAlign:"right",flexShrink:0,marginLeft:10}}>
                    <p style={{fontSize:12,fontWeight:600,color:a.done?C.muted:C.rose}}>{fmtDate(a.date)}</p>
                    <button onClick={()=>toggleAppt(a.id)} style={{fontSize:10,color:a.done?C.sage:C.muted,background:"none",border:`1px solid ${a.done?C.sage:C.border}`,cursor:"pointer",marginTop:4,padding:"2px 8px",borderRadius:999}}>
                      {a.done?"✓ Done":"Mark done"}
                    </button>
                  </div>
                </div>
              </Card>
            ))}

            {/* Hospital bag */}
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:600,margin:"20px 0 12px"}}>Hospital Bag 🧳</p>
            <Card style={{marginBottom:14}}>
              {bag.map(it=>(
                <div key={it.id} onClick={()=>toggleBag(it.id)} style={{display:"flex",alignItems:"center",gap:11,padding:"10px 4px",borderBottom:`1px solid ${C.border}`,cursor:"pointer"}}>
                  <div style={{width:22,height:22,borderRadius:7,border:`2px solid ${it.done?C.sage:C.border}`,flexShrink:0,display:"grid",placeItems:"center",background:it.done?C.sage:"transparent",color:"#fff",fontSize:12,transition:"all 0.2s"}}>{it.done?"✓":""}</div>
                  <span style={{fontSize:14,color:it.done?C.muted:C.text,textDecoration:it.done?"line-through":"none"}}>{it.t}</span>
                </div>
              ))}
              <div style={{display:"flex",gap:8,marginTop:12}}>
                <input value={bagInput} onChange={e=>setBagInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addBag()} placeholder="Add an item…" style={{flex:1,border:`1px solid ${C.border}`,borderRadius:10,padding:"9px 12px",fontSize:13,color:C.text,outline:"none"}}/>
                <button onClick={addBag} style={{background:C.sage,color:"#fff",border:"none",borderRadius:10,padding:"9px 16px",fontSize:13,fontWeight:600,cursor:"pointer"}}>Add</button>
              </div>
            </Card>

            {/* Baby names */}
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:600,margin:"20px 0 12px"}}>Baby Name Shortlist 💛</p>
            <Card style={{marginBottom:14}}>
              {names.length===0 && <p style={{fontSize:13,color:C.muted,fontStyle:"italic",paddingBottom:8}}>No names yet — add a few you love.</p>}
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:names.length?12:0}}>
                {names.map(n=>(
                  <span key={n.id} style={{display:"inline-flex",alignItems:"center",gap:8,background:"#FFFDFA",border:`1px solid ${C.border}`,borderRadius:999,padding:"7px 8px 7px 14px",fontSize:13}}>
                    {n.t}
                    <span onClick={()=>favName(n.id)} style={{cursor:"pointer",fontSize:"1rem",opacity:n.fav?1:0.35,color:C.rose,transition:"all 0.2s"}}>♥</span>
                    <button onClick={()=>rmName(n.id)} style={{border:"none",background:"none",color:C.muted,cursor:"pointer",fontSize:14}}>×</button>
                  </span>
                ))}
              </div>
              <div style={{display:"flex",gap:8}}>
                <input value={nameInput} onChange={e=>setNameInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addName()} placeholder="A name you love…" style={{flex:1,border:`1px solid ${C.border}`,borderRadius:10,padding:"9px 12px",fontSize:13,color:C.text,outline:"none"}}/>
                <button onClick={addName} style={{background:C.rose,color:"#fff",border:"none",borderRadius:10,padding:"9px 16px",fontSize:13,fontWeight:600,cursor:"pointer"}}>Add</button>
              </div>
            </Card>

            {/* Settings */}
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:600,margin:"20px 0 12px"}}>Settings ⚙️</p>
            <Card style={{marginBottom:14}}>
              {[["Mum's name","mum","text"],["Partner's name","dad","text"],["Baby's nickname","baby","text"],["Due date","due","date"]].map(([label,key,type])=>(
                <div key={key}>
                  <p style={{fontSize:12,fontWeight:600,color:C.muted,margin:"10px 0 5px"}}>{label}</p>
                  <input type={type} value={draft[key]} onChange={e=>setDraft(p=>({...p,[key]:e.target.value}))} style={{width:"100%",border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 12px",fontSize:14,color:C.text,outline:"none",background:"#FFFCFA"}}/>
                </div>
              ))}
              <button onClick={saveSettings} style={{marginTop:14,width:"100%",background:`linear-gradient(135deg,${C.rose},${C.roseDark})`,color:"#fff",border:"none",borderRadius:10,padding:12,fontSize:14,fontWeight:600,cursor:"pointer"}}>Save Settings ♥</button>
            </Card>
          </div>
        )}

      </div>

        {/* ════════════════════ REPORTS ════════════════════ */}
        {tab==="reports" && (
          <div className="fadeUp">
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,marginBottom:6}}>Medical Reports & Scans 🔬</p>
            <p style={{fontSize:13,color:"#8B7070",marginBottom:16}}>Upload a report or scan image — Claude will explain it in plain language.</p>

            {/* Upload area */}
            {!analyzing ? (
              <label style={{display:"block",border:`2px dashed ${C.roseMid}`,borderRadius:18,padding:"28px 20px",textAlign:"center",cursor:"pointer",background:C.roseLight,marginBottom:16,transition:"all 0.2s"}}>
                <div style={{fontSize:36,marginBottom:8}}>📋</div>
                <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,color:C.roseDark,marginBottom:4}}>Upload a Report or Scan</p>
                <p style={{fontSize:12,color:C.muted}}>PDF, JPG, PNG — blood tests, ultrasounds, lab results</p>
                <input type="file" accept=".pdf,image/*" hidden onChange={e=>{ const f=e.target.files&&e.target.files[0]; if(f) analyzeReport(f); e.target.value=""; }}/>
              </label>
            ) : (
              <div style={{border:`2px solid ${C.roseMid}`,borderRadius:18,padding:"32px 20px",textAlign:"center",background:C.roseLight,marginBottom:16}}>
                <div style={{fontSize:36,marginBottom:8,animation:"pulse 1.5s ease-in-out infinite",display:"inline-block"}}>🔍</div>
                <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,color:C.roseDark,marginBottom:4}}>Analysing your report…</p>
                <p style={{fontSize:13,color:C.muted}}>Claude is reading the document carefully for {settings.mum||"you"}.</p>
                <div style={{marginTop:14,height:4,background:"#F0C8C8",borderRadius:999,overflow:"hidden"}}>
                  <div style={{height:"100%",width:"60%",background:`linear-gradient(90deg,${C.rose},${C.roseDark})`,borderRadius:999,animation:"shimmer 1.6s linear infinite",backgroundSize:"200% auto"}}/>
                </div>
              </div>
            )}

            {/* Active report detail */}
            {activeReport && (
              <Card style={{marginBottom:14,border:`1.5px solid ${C.roseMid}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                  <div>
                    <p style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:600}}>{activeReport.analysis.reportType || activeReport.name}</p>
                    <p style={{fontSize:12,color:C.muted,marginTop:2}}>Week {activeReport.week} · {activeReport.date}</p>
                  </div>
                  {activeReport.analysis.urgent && (
                    <span style={{background:"#FEE2E2",color:"#DC2626",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:999,border:"1px solid #FCA5A5"}}>⚠️ See Doctor</span>
                  )}
                </div>

                {/* Summary */}
                <div style={{background:`linear-gradient(135deg,${C.goldLight},#FFF8F0)`,borderRadius:12,padding:"12px 14px",border:`1px solid #F0D8B0`,marginBottom:12}}>
                  <p style={{fontSize:12,fontWeight:600,color:C.gold,marginBottom:4}}>📋 SUMMARY</p>
                  <p style={{fontSize:14,lineHeight:1.7,color:C.text}}>{activeReport.analysis.summary}</p>
                </div>

                {/* Key findings */}
                {activeReport.analysis.keyFindings?.length>0 && (
                  <div style={{marginBottom:12}}>
                    <p style={{fontSize:12,fontWeight:600,color:C.muted,letterSpacing:0.5,textTransform:"uppercase",marginBottom:8}}>Key Findings</p>
                    {activeReport.analysis.keyFindings.map((f,i)=>(
                      <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start",marginBottom:6}}>
                        <span style={{width:6,height:6,borderRadius:"50%",background:C.rose,flexShrink:0,marginTop:6}}/>
                        <p style={{fontSize:13,color:C.text,lineHeight:1.5}}>{f}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Normal findings */}
                {activeReport.analysis.normalFindings?.length>0 && (
                  <div style={{background:C.sageLight,borderRadius:10,padding:"10px 12px",marginBottom:12}}>
                    <p style={{fontSize:12,fontWeight:600,color:C.sageDark,marginBottom:6}}>✅ Normal / Reassuring</p>
                    {activeReport.analysis.normalFindings.map((f,i)=>(
                      <p key={i} style={{fontSize:13,color:"#4D7A5A",lineHeight:1.5,marginBottom:3}}>• {f}</p>
                    ))}
                  </div>
                )}

                {/* Watch out */}
                {activeReport.analysis.watchOut?.length>0 && (
                  <div style={{background:"#FEF3C7",borderRadius:10,padding:"10px 12px",border:"1px solid #FDE68A",marginBottom:12}}>
                    <p style={{fontSize:12,fontWeight:600,color:"#92400E",marginBottom:6}}>💬 Discuss with your Doctor</p>
                    {activeReport.analysis.watchOut.map((f,i)=>(
                      <p key={i} style={{fontSize:13,color:"#78350F",lineHeight:1.5,marginBottom:3}}>• {f}</p>
                    ))}
                  </div>
                )}

                {/* Week context */}
                {activeReport.analysis.weekContext && (
                  <div style={{background:C.sageLight,borderRadius:10,padding:"10px 12px",marginBottom:12,borderLeft:`3px solid ${C.sage}`}}>
                    <p style={{fontSize:12,fontWeight:600,color:C.sageDark,marginBottom:4}}>🤰 Why this matters at Week {activeReport.week}</p>
                    <p style={{fontSize:13,color:C.muted,lineHeight:1.5}}>{activeReport.analysis.weekContext}</p>
                  </div>
                )}

                {/* Disclaimer */}
                <p style={{fontSize:11,color:C.muted,fontStyle:"italic",lineHeight:1.5,padding:"8px 10px",background:"#F9F4F0",borderRadius:8}}>{activeReport.analysis.disclaimer}</p>
              </Card>
            )}

            {/* Report history */}
            {reports.length>0 && (
              <div>
                <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,marginBottom:10}}>Report History</p>
                {reports.map(r=>(
                  <div key={r.id} onClick={()=>setActiveReport(r)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",background:activeReport?.id===r.id?C.roseLight:C.card,border:`1px solid ${activeReport?.id===r.id?C.roseMid:C.border}`,borderRadius:12,marginBottom:8,cursor:"pointer",transition:"all 0.2s"}}>
                    <div>
                      <p style={{fontSize:14,fontWeight:600,color:C.text}}>{r.analysis.reportType||r.name}</p>
                      <p style={{fontSize:12,color:C.muted,marginTop:2}}>Week {r.week} · {r.date}</p>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      {r.analysis.urgent && <span style={{fontSize:10,background:"#FEE2E2",color:"#DC2626",padding:"2px 8px",borderRadius:999,fontWeight:600}}>⚠️</span>}
                      <button onClick={e=>{e.stopPropagation();deleteReport(r.id);}} style={{background:"none",border:`1px solid ${C.border}`,color:C.muted,borderRadius:999,padding:"3px 10px",fontSize:11,cursor:"pointer"}}>remove</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {reports.length===0 && !analyzing && (
              <p style={{textAlign:"center",color:C.muted,fontStyle:"italic",fontFamily:"'Playfair Display',serif",padding:"20px 0"}}>No reports yet — upload your first one above.</p>
            )}
          </div>
        )}

     

      {/* ── BOTTOM NAV ── */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:"rgba(255,252,248,0.95)",backdropFilter:"blur(12px)",borderTop:`1px solid ${C.border}`,display:"flex",padding:"8px 0 10px",zIndex:100,overflowX:"auto",scrollbarWidth:"none"}}>
        {[["home","🏠","Home"],["baby","👶","Baby"],["miles","🎯","Milestones"],["journal","📔","Journal"],["care","🌿","Care"],["reports","🔬","Reports"]].map(([id,icon,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{flex:1,background:"none",border:"none",cursor:"pointer",padding:"4px 0",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
            <span style={{fontSize:20,transition:"transform 0.2s",transform:tab===id?"scale(1.2)":"scale(1)"}}>{icon}</span>
            <span style={{fontSize:10,fontWeight:tab===id?600:400,color:tab===id?C.rose:C.muted,transition:"color 0.2s"}}>{label}</span>
            {tab===id && <div style={{width:16,height:2,borderRadius:999,background:C.rose}}/>}
          </button>
        ))}
      </div>

      {/* ── TOAST ── */}
      <div style={{position:"fixed",left:"50%",bottom:80,transform:`translateX(-50%) translateY(${toast?"0":"40px"})`,background:C.text,color:"#FDF6EC",padding:"11px 20px",borderRadius:999,fontSize:13,fontWeight:600,zIndex:200,opacity:toast?1:0,transition:"all 0.35s",pointerEvents:"none"}}>
        {toast}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
function Card({ children, style={} }) {
  return (
    <div style={{background:C.card,borderRadius:16,padding:"14px 16px",border:`1px solid ${C.border}`,boxShadow:"0 1px 8px rgba(0,0,0,0.04)",...style}}>
      {children}
    </div>
  );
}

function StatCard({ icon, val, label, color }) {
  return (
    <div style={{flex:1,background:C.card,borderRadius:14,padding:"12px 10px",textAlign:"center",border:`1px solid ${C.border}`,boxShadow:"0 1px 6px rgba(0,0,0,0.04)"}}>
      <span style={{fontSize:20}}>{icon}</span>
      <p style={{fontSize:17,fontWeight:700,color,marginTop:4,lineHeight:1}}>{val}</p>
      <p style={{fontSize:10,color:C.muted,marginTop:3,fontWeight:500}}>{label}</p>
    </div>
  );
}

function Pill({ icon, label, val, color }) {
  return (
    <div style={{flex:1,background:color,borderRadius:10,padding:"8px 10px",textAlign:"center"}}>
      <p style={{fontSize:9,color:C.muted,fontWeight:600,letterSpacing:0.4,textTransform:"uppercase"}}>{icon} {label}</p>
      <p style={{fontSize:13,fontWeight:700,color:C.text,marginTop:2}}>{val}</p>
    </div>
  );
}

function MoodChart({ data }) {
  const W=320, H=80, pad=16, n=data.length;
  const x=(i)=>pad+(n===1?(W-2*pad)/2:i*(W-2*pad)/(n-1));
  const y=(v)=>H-pad-(v/4)*(H-2*pad);
  const pts=data.map((p,i)=>`${x(i)},${y(p.v)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{marginTop:6}}>
      <polyline points={pts} fill="none" stroke={C.sage} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      {data.map((p,i)=><circle key={i} cx={x(i)} cy={y(p.v)} r="4" fill={C.rose}/>)}
    </svg>
  );
}