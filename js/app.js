// =====================================================================
//  متابعة النطاقات والمحافظات للنشاط الطلابي — التطبيق
// =====================================================================
import { firebaseConfig } from "./firebase-config.js";
import * as F from "./fb.js";

/* ------------------------------------------------------------------ */
/*  أدوات عامة                                                          */
/* ------------------------------------------------------------------ */
const I={
 dots:'<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 15l2.5 2.5L16 13"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 inbox:'<path d="M4 13l2.5-7h11L20 13v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M14 9l2 2"/>',
 weeks:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h2M11 13h2M15 13h2M7 17h2M11 17h2"/>',
 star:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
 pdf:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
 check:'<path d="M5 12l5 5 9-10"/>',
 chevL:'<path d="M15 6l-6 6 6 6"/>',
 chevR:'<path d="M9 6l6 6-6 6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
 alert:'<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.01"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 school:'<path d="M3 10l9-6 9 6-9 6z"/><path d="M7 12.5V17c3 2 7 2 10 0v-4.5M21 10v6"/>',
 moon:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
 spec:'<circle cx="12" cy="7" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="M15.5 14.5l1.5 1.5 3-3"/>',
 lead:'<circle cx="9" cy="7" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M17 4l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/>'
};
const ic=(n,a='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${I[n]}</svg>`;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ar=n=>Number(n||0).toLocaleString('ar-SA');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAYN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const P=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const gd=s=>P(s).toLocaleDateString('ar-SA-u-ca-gregory',{day:'numeric',month:'long'});
const hj=s=>{try{return P(s).toLocaleDateString('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long'})}catch(e){return ''}};
const hjy=s=>{try{return P(s).toLocaleDateString('ar-SA-u-ca-islamic-umalqura',{year:'numeric'})}catch(e){return ''}};
const today=()=>{const t=new Date();t.setHours(0,0,0,0);return t};
const TD=()=>iso(today());
const nowIso=()=>new Date().toISOString();
const pct=(a,b)=>b?Math.round(a/b*100):0;
const first=s=>String(s||'؟').trim()[0]||'؟';
const ROLE={specialist:'أخصائي نشاط',leader:'رائد نشاط'};
const ADMIN_TITLE='مشرف النشاط الطلابي للإدارة';
const EMAIL_DOMAIN='nashat.app';
const MAX_MB=20;
const FIELDS=[
  {k:'noor',t:'لقطة من نظام نور',h:'صورة (لقطة شاشة) من نظام نور',accept:'image/*',kind:'img'},
  {k:'plan',t:'ملف خطة النشاط',h:'ملف PDF',accept:'application/pdf,.pdf',kind:'pdf'},
  {k:'cards',t:'ملف بطاقات التنفيذ',h:'ملف PDF أو صورة',accept:'application/pdf,.pdf,image/*',kind:'any'},
  {k:'comp',t:'ملف بطاقات تنفيذ المسابقات',h:'ملف PDF أو صورة',accept:'application/pdf,.pdf,image/*',kind:'any'}
];

// أرقام الجوال: يقبل الأرقام العربية والهندية و+966
function normPhone(v){
  let s=String(v||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g,'');
  if(s.startsWith('00966'))s='0'+s.slice(5);else if(s.startsWith('966'))s='0'+s.slice(3);else if(s.length===9&&s.startsWith('5'))s='0'+s;
  return /^05\d{8}$/.test(s)?s:'';
}
const digits=v=>String(v||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
const synthEmail=(phone,ver)=>`${phone}.v${ver}@${EMAIL_DOMAIN}`;
const phoneFromEmail=e=>{const m=String(e||'').match(/^(05\d{8})\.v\d+@/);return m?m[1]:''};
const waLink=(phone,text='')=>`https://wa.me/966${phone.slice(1)}${text?`?text=${encodeURIComponent(text)}`:''}`;

/* ------------------------------------------------------------------ */
/*  الأسابيع الدراسية (افتراضيًا تقويم 1448هـ، والمشرف يعدّلها)         */
/* ------------------------------------------------------------------ */
function makeWeeks(term,startIso,endIso,skip=[]){
  const out=[];let d=P(startIso);d=add(d,-d.getDay());let n=0;
  while(iso(d)<=endIso){const s=iso(d);if(!skip.includes(s)){n++;out.push({id:`t${term}w${String(n).padStart(2,'0')}`,term,start:s})}d=add(d,7)}
  return out;
}
const DEFAULT_WEEKS=()=>[
  ...makeWeeks(1,'2026-08-23','2027-01-03',['2026-11-22']),  // إجازة الخريف
  ...makeWeeks(2,'2027-01-17','2027-06-20')
];
const TERMS={1:'الفصل الدراسي الأول',2:'الفصل الدراسي الثاني',3:'الفصل الدراسي الثالث'};
function weeksOfTerm(t){return ST.weeks.filter(w=>w.term===t).sort((a,b)=>a.start.localeCompare(b.start)).map((w,i)=>({...w,n:i+1}))}
function allWeeksNumbered(){return Object.keys(TERMS).map(Number).flatMap(weeksOfTerm)}
const wEnd=w=>iso(add(P(w.start),4));
const wLabel=w=>`الأسبوع ${ar(w.n)}`;
const wRange=w=>`${DAYN[0]} ${gd(w.start)} – ${DAYN[4]} ${gd(wEnd(w))}`;
const wStatus=(w,done)=>done?'done':w.start>TD()?'future':iso(add(P(w.start),6))>=TD()?'cur':'late';
const currentWeek=()=>allWeeksNumbered().find(w=>wStatus(w,false)==='cur');
const dueWeeks=()=>allWeeksNumbered().filter(w=>w.start<=TD());

/* ------------------------------------------------------------------ */
/*  تهيئة Firebase                                                      */
/* ------------------------------------------------------------------ */
const configured=!Object.values(firebaseConfig).some(v=>String(v).includes('ضع_هنا'));
let auth,db,storage;
if(configured){const app=F.initializeApp(firebaseConfig);auth=F.getAuth(app);db=F.getFirestore(app);storage=F.getStorage(app)}
const col=(...p)=>F.collection(db,...p);
const dref=(...p)=>F.doc(db,...p);
const docs=snap=>snap.docs.map(d=>({id:d.id,...d.data(),__path:d.ref?.path}));
const getAll=async(...p)=>docs(await F.getDocs(col(...p)));
async function commit(ops){const b=F.writeBatch(db);ops.forEach(([t,r,d])=>t==='set'?b.set(r,d):t==='merge'?b.set(r,d,{merge:true}):t==='update'?b.update(r,d):b.delete(r));await b.commit()}

/* ------------------------------------------------------------------ */
/*  الحالة                                                              */
/* ------------------------------------------------------------------ */
const ST={user:null,role:null,me:null,phone:null,weeks:[]};
let page=null,PD={},menuOpen=false,busyAuth=false;
const PREF={theme:null};
try{Object.assign(PREF,JSON.parse(localStorage.getItem('nashat-pref'))||{})}catch(e){}
function applyPref(){const r=document.documentElement;PREF.theme==='light'?r.setAttribute('data-theme','light'):r.removeAttribute('data-theme');try{localStorage.setItem('nashat-pref',JSON.stringify(PREF))}catch(e){}}
applyPref();

function errMsg(e){
  const c=e?.code||'';
  if(c.includes('invalid-credential')||c.includes('wrong-password')||c.includes('user-not-found')||c.includes('invalid-email'))return 'رقم الجوال أو كلمة المرور غير صحيحة';
  if(c.includes('too-many-requests'))return 'محاولات كثيرة، انتظر قليلًا ثم حاول مرة ثانية';
  if(c.includes('email-already-in-use'))return 'هذا الحساب موجود مسبقًا';
  if(c.includes('weak-password'))return 'كلمة المرور لازم تكون ٦ أحرف أو أكثر';
  if(c.includes('permission-denied')||c.includes('unauthorized'))return 'ما عندك صلاحية لهذا الإجراء';
  if(c.includes('unavailable')||c.includes('network')||c.includes('retry-limit'))return 'تعذر الاتصال، تأكد من الإنترنت وحاول مرة ثانية';
  if(c.includes('operation-not-allowed'))return 'فعّل تسجيل الدخول بالبريد وكلمة المرور من Firebase Console';
  if(c.includes('storage/'))return 'تعذر رفع الملف، حاول مرة ثانية';
  return e?.message&&!c?e.message:'حدث خطأ، حاول مرة ثانية';
}
const userErr=m=>Object.assign(new Error(m),{user:true});
async function run(fn,okMsg){
  document.body.classList.add('busy');
  try{const r=await fn();if(okMsg)toast(okMsg);return r}
  catch(e){console.error(e);toast(errMsg(e),true);throw e}
  finally{document.body.classList.remove('busy')}
}
const quiet=p=>Promise.resolve(p).catch(()=>{});

/* ================================================================== */
/*  شاشات الدخول                                                        */
/* ================================================================== */
let AV={view:'home',role:null,tab:'login',err:'',setupAvail:false};
let REG=null;
const authShell=inner=>`<div class="auth"><div class="auth-body"><div class="lcard">${inner.includes('class="hero"')?'':'<div class="auth-mini"><img src="assets/logo.png" alt="وزارة التعليم"></div>'}${inner}</div></div></div>`;
const brand=()=>`<div class="brand"><img src="assets/logo.png" alt="وزارة التعليم"><div class="bt"><b>متابعة النطاقات والمحافظات</b><small>للنشاط الطلابي</small></div></div>`;
const errBox=()=>AV.err?`<div class="err">${esc(AV.err)}</div>`:'';
function setAV(o){Object.assign(AV,o);renderAuth()}

function renderConfigMissing(){$('#root').innerHTML=authShell(`<div class="note">الموقع غير مربوط بمشروع Firebase. عدّل الملف <b>js/firebase-config.js</b> حسب ملف README.</div>`)}

async function renderAuth(){
  if(AV.view==='register')return renderRegister();
  if(AV.view==='forgot')return renderForgot();
  if(AV.view==='code')return renderCode();
  if(AV.view==='setup')return renderSetup();
  const r=AV.role;
  $('#root').innerHTML=authShell(`
   <div class="hero"><img src="assets/logo.png" alt="وزارة التعليم"><h1>متابعة النطاقات والمحافظات للنشاط الطلابي</h1><p>اختر صفتك للمتابعة</p></div>
   <div class="roles"><button class="role" data-role="specialist" aria-pressed="${r==='specialist'}"><span class="ri">${ic('spec')}</span>أخصائي نشاط</button><button class="role" data-role="leader" aria-pressed="${r==='leader'}"><span class="ri">${ic('lead')}</span>رائد نشاط</button></div>
   ${r?`<div class="panel"><div class="panel-b" style="display:flex;flex-direction:column;gap:14px">
    <div class="tabs2"><button data-tab="login" aria-pressed="${AV.tab==='login'}">تسجيل الدخول</button><button data-tab="new" aria-pressed="${AV.tab==='new'}">حساب جديد</button></div>
    ${errBox()}
    ${AV.tab==='login'?`<form id="lf"><label>رقم الجوال<input id="l-p" type="tel" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" autocomplete="username" required></label>
      <label>كلمة المرور<input id="l-w" type="password" autocomplete="current-password" required></label>
      <button class="btn b-pri lg" type="submit" id="l-b">دخول</button>
      <button type="button" class="link" id="forgot" style="align-self:center">نسيت كلمة المرور؟</button></form>`
    :`<p style="margin:0;color:var(--muted);font-size:14px">تسجيل جديد بصفة <b style="color:var(--ink)">${ROLE[r]}</b>، في ثلاث خطوات. بعدها يراجع مشرف النشاط طلبك ويفعّل حسابك.</p>
      <button class="btn b-pri lg" id="startReg">ابدأ التسجيل</button>`}
   </div></div>`:''}
   <div class="foot-links"><button class="link" id="adminLogin" style="font-weight:500">دخول ${ADMIN_TITLE}</button>${AV.setupAvail?`<button class="link" id="goSetup">إعداد أول مرة</button>`:''}</div>`);
  $$('[data-role]').forEach(b=>b.onclick=()=>setAV({role:b.dataset.role,err:''}));
  $$('[data-tab]').forEach(b=>b.onclick=()=>setAV({tab:b.dataset.tab,err:''}));
  $('#adminLogin').onclick=()=>setAV({role:'admin',tab:'login',err:''});
  const gs=$('#goSetup');if(gs)gs.onclick=()=>setAV({view:'setup',err:''});
  const sr=$('#startReg');if(sr)sr.onclick=()=>{REG={role:r,step:1,leaderAssigned:null};setAV({view:'register',err:''})};
  const fg=$('#forgot');if(fg)fg.onclick=()=>setAV({view:'forgot',err:''});
  if(r==='admin'){$$('.role').forEach(x=>x.setAttribute('aria-pressed','false'));const t=$('.tabs2');if(t)t.outerHTML=`<div style="font-family:var(--ruqaa);font-weight:700;font-size:24px">دخول ${ADMIN_TITLE}</div>`}
  const lf=$('#lf');if(lf)lf.onsubmit=async e=>{
    e.preventDefault();const b=$('#l-b');b.disabled=true;b.textContent='جاري الدخول...';AV.err='';
    try{
      const phone=normPhone($('#l-p').value);if(!phone)throw userErr('اكتب رقم جوال صحيح يبدأ بـ 05');
      const pd=await F.getDoc(dref('phones',phone));
      if(!pd.exists()||pd.data().deleted)throw userErr('هذا الرقم غير مسجل. سجّل حساب جديد أولًا');
      await F.signInWithEmailAndPassword(auth,pd.data().email,$('#l-w').value);
    }catch(err){err.user||console.error(err);setAV({err:err.user?err.message:errMsg(err)})}
  };
  if(!AV.checkedSetup){AV.checkedSetup=true;try{const m=await F.getDoc(dref('nashat_meta','setup'));if(!m.exists()&&!ST.user){AV.setupAvail=true;renderAuth()}}catch(e){}}
}

/* ---------- التسجيل بثلاث خطوات ---------- */
function regVal(id){const el=$('#'+id);return el?el.value.trim():''}
function renderRegister(){
  const R=REG,step=R.step;
  const titles=['','البيانات الشخصية','بيانات المدرسة','مراجعة البيانات'];
  let body='';
  if(step===1)body=`<form id="rf">
    <label>الاسم الكامل<input id="r-name" required value="${esc(R.name||'')}" autocomplete="name"></label>
    <label>رقم الجوال<input id="r-phone" type="tel" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" required value="${esc(R.phone||'')}"></label>
    <div class="fr"><label>كلمة المرور<input id="r-pw" type="password" minlength="6" required autocomplete="new-password" value="${esc(R.pw||'')}"></label>
    <label>تأكيد كلمة المرور<input id="r-pw2" type="password" minlength="6" required autocomplete="new-password" value="${esc(R.pw||'')}"></label></div>
    <button class="btn b-pri lg" type="submit" id="r-next">التالي</button></form>`;
  if(step===2)body=`<form id="rf">
    <label>اسم المدرسة<input id="r-school" required value="${esc(R.schoolName||'')}"></label>
    <div class="fr"><label>اسم المدير<input id="r-pname" required value="${esc(R.principalName||'')}"></label>
    <label>الرقم الوزاري<input id="r-mno" inputmode="numeric" dir="ltr" required value="${esc(R.ministryNo||'')}"></label></div>
    <label>رقم جوال المدير<input id="r-pphone" type="tel" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" required value="${esc(R.principalPhone||'')}"></label>
    <div class="q"><span>هل تم تكليف رائد نشاط؟</span><div class="seg"><button type="button" data-la="yes" aria-pressed="${R.leaderAssigned===true}">نعم</button><button type="button" data-la="no" aria-pressed="${R.leaderAssigned===false}">لا</button></div></div>
    <div id="leaderBox" ${R.leaderAssigned?'':'hidden'} style="display:flex;flex-direction:column;gap:14px">
     <label>اسم رائد النشاط<input id="r-lname" value="${esc(R.leaderName||'')}"></label>
     <label>رقم جوال رائد النشاط<input id="r-lphone" type="tel" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" value="${esc(R.leaderPhone||'')}"></label></div>
    <div class="fr"><button class="btn b-sec lg" type="button" id="r-back">السابق</button><button class="btn b-pri lg" type="submit">التالي</button></div></form>`;
  if(step===3)body=`<div class="panel" style="box-shadow:none"><div class="kv">
    <div>الصفة</div><div>${ROLE[R.role]}</div><div>الاسم</div><div>${esc(R.name)}</div><div>رقم الجوال</div><div dir="ltr" style="text-align:right">${esc(R.phone)}</div>
    <div>اسم المدرسة</div><div>${esc(R.schoolName)}</div><div>الرقم الوزاري</div><div>${esc(R.ministryNo)}</div><div>اسم المدير</div><div>${esc(R.principalName)}</div><div>جوال المدير</div><div dir="ltr" style="text-align:right">${esc(R.principalPhone)}</div>
    <div>تكليف رائد نشاط</div><div>${R.leaderAssigned?'نعم':'لا'}</div>${R.leaderAssigned?`<div>اسم رائد النشاط</div><div>${esc(R.leaderName)}</div><div>جوال رائد النشاط</div><div dir="ltr" style="text-align:right">${esc(R.leaderPhone)}</div>`:''}
   </div></div>
   <div class="fr"><button class="btn b-sec lg" id="r-back">تعديل</button><button class="btn b-pri lg" id="r-create">إنشاء الحساب</button></div>`;
  $('#root').innerHTML=authShell(`<button class="back" id="r-home">${ic('chevR')}رجوع</button>
   <div><div class="steps">${[1,2,3].map(i=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>
   <div class="ph" style="margin-bottom:6px"><div><h1>${titles[step]}</h1><div class="sub">الخطوة ${ar(step)} من ٣ · ${ROLE[R.role]}</div></div></div></div>
   ${errBox()}<div class="panel"><div class="panel-b">${body}</div></div>`);
  $('#r-home').onclick=()=>{REG=null;setAV({view:'home',tab:'new',err:''})};
  const back=$('#r-back');if(back)back.onclick=()=>{saveStep();R.step--;AV.err='';renderRegister()};
  $$('[data-la]').forEach(b=>b.onclick=()=>{R.leaderAssigned=b.dataset.la==='yes';$$('[data-la]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#leaderBox').hidden=!R.leaderAssigned});
  function saveStep(){
    if(step===1){R.name=regVal('r-name');R.phone=regVal('r-phone');R.pw=$('#r-pw')?.value||''}
    if(step===2){R.schoolName=regVal('r-school');R.principalName=regVal('r-pname');R.ministryNo=regVal('r-mno');R.principalPhone=regVal('r-pphone');R.leaderName=regVal('r-lname');R.leaderPhone=regVal('r-lphone')}
  }
  const rf=$('#rf');if(rf)rf.onsubmit=async e=>{
    e.preventDefault();saveStep();AV.err='';
    try{
      if(step===1){
        const ph=normPhone(R.phone);if(!ph)throw userErr('اكتب رقم جوال صحيح يبدأ بـ 05');
        if(R.pw.length<6)throw userErr('كلمة المرور لازم تكون ٦ أحرف أو أكثر');
        if(R.pw!==$('#r-pw2').value)throw userErr('كلمتا المرور غير متطابقتين');
        $('#r-next').disabled=true;
        const pd=await F.getDoc(dref('phones',ph));
        if(pd.exists()&&!pd.data().deleted)throw userErr('هذا الرقم مسجل مسبقًا. سجّل دخول، أو استخدم «نسيت كلمة المرور»');
        R.phone=ph;R.prevVer=pd.exists()?(pd.data().ver||0):0;
      }
      if(step===2){
        R.ministryNo=digits(R.ministryNo);if(!R.ministryNo)throw userErr('اكتب الرقم الوزاري (أرقام فقط)');
        const pp=normPhone(R.principalPhone);if(!pp)throw userErr('رقم جوال المدير غير صحيح');R.principalPhone=pp;
        if(R.leaderAssigned===null)throw userErr('اختر: هل تم تكليف رائد نشاط؟');
        if(R.leaderAssigned){if(!R.leaderName)throw userErr('اكتب اسم رائد النشاط');const lp=normPhone(R.leaderPhone);if(!lp)throw userErr('رقم جوال رائد النشاط غير صحيح');R.leaderPhone=lp}
        else{R.leaderName='';R.leaderPhone=''}
      }
      R.step++;renderRegister();
    }catch(err){err.user||console.error(err);AV.err=err.user?err.message:errMsg(err);renderRegister()}
  };
  const cr=$('#r-create');if(cr)cr.onclick=async()=>{
    cr.disabled=true;cr.textContent='جاري الإنشاء...';AV.err='';busyAuth=true;let created=null;
    try{
      const ver=(R.prevVer||0)+1,email=synthEmail(R.phone,ver);
      const c=await F.createUserWithEmailAndPassword(auth,email,R.pw);created=c.user;
      await commit([
        ['set',dref('phones',R.phone),{email,ver,at:nowIso()}],
        ['set',dref('profiles',R.phone),{uid:c.user.uid,ver,role:R.role,name:R.name,phone:R.phone,schoolName:R.schoolName,ministryNo:R.ministryNo,principalName:R.principalName,principalPhone:R.principalPhone,leaderAssigned:!!R.leaderAssigned,leaderName:R.leaderName||'',leaderPhone:R.leaderPhone||'',status:'pending',createdAt:nowIso()}]
      ]);
      REG=null;AV={...AV,view:'home',err:''};busyAuth=false;await resolveUser(c.user);
    }catch(err){err.user||console.error(err);if(created)await quiet(F.deleteUser(created));busyAuth=false;AV.err=err.code?.includes('email-already-in-use')?'هذا الرقم مسجل مسبقًا':errMsg(err);renderRegister()}
  };
}

/* ---------- نسيت كلمة المرور ---------- */
function renderForgot(){
  $('#root').innerHTML=authShell(`<button class="back" id="bk">${ic('chevR')}رجوع</button>
   <div class="ph"><div><h1>نسيت كلمة المرور</h1><div class="sub">اكتب رقم جوالك ونرسل طلبك لمشرف النشاط، وهو يرسل لك رمز استعادة.</div></div></div>
   ${errBox()}${AV.sent?`<div class="banner ok">${ic('check')}<span>${esc(AV.sent)}</span></div>`:''}
   <div class="panel"><div class="panel-b"><form id="ff"><label>رقم الجوال<input id="f-p" type="tel" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" required></label>
   <button class="btn b-pri lg" type="submit" id="f-b">إرسال الطلب</button></form></div></div>
   <div class="panel"><div class="panel-b" style="display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap"><span>وصلك رمز الاستعادة من المشرف؟</span><button class="btn b-navy" id="haveCode">${ic('key')}عندي رمز</button></div></div>`);
  $('#bk').onclick=()=>setAV({view:'home',err:'',sent:''});
  $('#haveCode').onclick=()=>setAV({view:'code',err:'',sent:''});
  $('#ff').onsubmit=async e=>{
    e.preventDefault();$('#f-b').disabled=true;AV.err='';AV.sent='';
    try{
      const phone=normPhone($('#f-p').value);if(!phone)throw userErr('اكتب رقم جوال صحيح يبدأ بـ 05');
      const pd=await F.getDoc(dref('phones',phone));
      if(!pd.exists()||pd.data().deleted)throw userErr('هذا الرقم غير مسجل');
      const email=pd.data().email;
      if(!email.endsWith('@'+EMAIL_DOMAIN)){await F.sendPasswordResetEmail(auth,email);AV.sent='أرسلنا رابط تغيير كلمة المرور إلى بريدك الإلكتروني.'}
      else{await F.setDoc(dref('resetRequests',phone),{phone,at:nowIso()});AV.sent='وصل طلبك لمشرف النشاط. بيرسل لك رمز الاستعادة على جوالك، وبعدها اضغط «عندي رمز».'}
      renderForgot();
    }catch(err){err.user||console.error(err);setAV({err:err.user?err.message:errMsg(err)})}
  };
}
function renderCode(){
  $('#root').innerHTML=authShell(`<button class="back" id="bk">${ic('chevR')}رجوع</button>
   <div class="ph"><div><h1>تعيين كلمة مرور جديدة</h1><div class="sub">اكتب الرمز اللي أرسله لك مشرف النشاط.</div></div></div>${errBox()}
   <div class="panel"><div class="panel-b"><form id="cf"><label>رقم الجوال<input id="c-p" type="tel" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" required></label>
   <label>رمز الاستعادة<input id="c-c" inputmode="numeric" dir="ltr" maxlength="6" required placeholder="______" style="letter-spacing:.3em;font-size:20px;text-align:center"></label>
   <div class="fr"><label>كلمة المرور الجديدة<input id="c-w" type="password" minlength="6" required autocomplete="new-password"></label><label>تأكيدها<input id="c-w2" type="password" minlength="6" required autocomplete="new-password"></label></div>
   <button class="btn b-pri lg" type="submit" id="c-b">حفظ والدخول</button></form></div></div>`);
  $('#bk').onclick=()=>setAV({view:'forgot',err:''});
  $('#cf').onsubmit=async e=>{
    e.preventDefault();const b=$('#c-b');b.disabled=true;AV.err='';busyAuth=true;let created=null;
    try{
      const phone=normPhone($('#c-p').value),code=digits($('#c-c').value),pw=$('#c-w').value;
      if(!phone)throw userErr('اكتب رقم جوال صحيح');if(code.length!==6)throw userErr('الرمز ٦ أرقام');
      if(pw.length<6)throw userErr('كلمة المرور لازم تكون ٦ أحرف أو أكثر');if(pw!==$('#c-w2').value)throw userErr('كلمتا المرور غير متطابقتين');
      const pd=await F.getDoc(dref('phones',phone));if(!pd.exists()||pd.data().deleted)throw userErr('هذا الرقم غير مسجل');
      const ver=(pd.data().ver||0)+1,email=synthEmail(phone,ver);
      try{const c=await F.createUserWithEmailAndPassword(auth,email,pw);created=c.user}
      catch(x){if(x.code?.includes('email-already-in-use'))throw userErr('الرمز منتهي، اطلب رمز جديد من المشرف');throw x}
      try{await commit([['update',dref('profiles',phone),{uid:created.uid,ver,resetCode:code}],['set',dref('phones',phone),{email,ver,at:nowIso()}]])}
      catch(x){throw userErr('الرمز غير صحيح أو منتهي، تأكد منه أو اطلب رمز جديد')}
      busyAuth=false;AV.view='home';await resolveUser(created);toast('تم تغيير كلمة المرور ✓');
    }catch(err){err.user||console.error(err);if(created)await quiet(F.deleteUser(created));busyAuth=false;setAV({err:err.user?err.message:errMsg(err)})}
  };
}

/* ---------- الإعداد الأول (حساب المشرف) ---------- */
function renderSetup(){
  $('#root').innerHTML=authShell(`<button class="back" id="bk">${ic('chevR')}رجوع</button>
   <div class="ph"><div><h1>${ADMIN_TITLE}</h1><div class="sub">الإعداد الأول: هذا الحساب الوحيد للمشرف، ومنه توافق على حسابات الأخصائيين والرواد. يظهر هذا النموذج مرة واحدة فقط.</div></div></div>${errBox()}
   <div class="panel"><div class="panel-b"><form id="sf"><label>الاسم<input id="s-n" required></label>
   <label>رقم الجوال (للدخول)<input id="s-p" type="tel" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" required></label>
   <label>البريد الإلكتروني (لاستعادة كلمة المرور)<input id="s-e" type="email" dir="ltr" required></label>
   <div class="fr"><label>كلمة المرور<input id="s-w" type="password" minlength="6" required autocomplete="new-password"></label><label>تأكيدها<input id="s-w2" type="password" minlength="6" required autocomplete="new-password"></label></div>
   <button class="btn b-pri lg" type="submit" id="s-b">إنشاء الحساب والدخول</button></form></div></div>`);
  $('#bk').onclick=()=>setAV({view:'home',err:''});
  $('#sf').onsubmit=async e=>{
    e.preventDefault();$('#s-b').disabled=true;AV.err='';busyAuth=true;let created=null;
    try{
      const phone=normPhone($('#s-p').value);if(!phone)throw userErr('اكتب رقم جوال صحيح يبدأ بـ 05');
      if($('#s-w').value!==$('#s-w2').value)throw userErr('كلمتا المرور غير متطابقتين');
      const email=$('#s-e').value.trim().toLowerCase();
      const c=await F.createUserWithEmailAndPassword(auth,email,$('#s-w').value);created=c.user;
      await commit([['set',dref('nashat_meta','setup'),{by:c.user.uid,at:nowIso()}],
        ['set',dref('admins',c.user.uid),{name:$('#s-n').value.trim(),phone,email,title:ADMIN_TITLE,createdAt:nowIso()}],
        ['set',dref('phones',phone),{email,ver:0,admin:true,at:nowIso()}]]);
      busyAuth=false;AV={view:'home',err:'',setupAvail:false,checkedSetup:true};await resolveUser(c.user);toast('أهلًا بك، ابدأ بمراجعة الأسابيع الدراسية');
    }catch(err){err.user||console.error(err);if(created)await quiet(F.deleteUser(created));busyAuth=false;setAV({err:err.user?err.message:errMsg(err)})}
  };
}

/* ---------- بانتظار الموافقة ---------- */
function renderPending(){
  const p=ST.me;
  $('#root').innerHTML=authShell(`<div class="hero"><img src="assets/logo.png" alt="وزارة التعليم"><h1>طلبك قيد المراجعة</h1><p>استلمنا تسجيلك بصفة ${ROLE[p.role]}، وبيفعّل مشرف النشاط حسابك قريبًا إن شاء الله.</p></div>
   <div class="panel"><div class="kv"><div>الاسم</div><div>${esc(p.name)}</div><div>المدرسة</div><div>${esc(p.schoolName)}</div><div>الرقم الوزاري</div><div>${esc(p.ministryNo)}</div></div></div>
   <div class="fr"><button class="btn b-pri lg" id="rf">تحديث</button><button class="btn b-sec lg" id="lo">تسجيل الخروج</button></div>`);
  $('#rf').onclick=()=>run(()=>resolveUser(auth.currentUser));
  $('#lo').onclick=()=>F.signOut(auth);
}

/* ------------------------------------------------------------------ */
/*  تحديد المستخدم                                                      */
/* ------------------------------------------------------------------ */
async function loadWeeks(){
  try{const w=await F.getDoc(dref('settings','weeks'));ST.weeks=w.exists()&&Array.isArray(w.data().weeks)&&w.data().weeks.length?w.data().weeks:DEFAULT_WEEKS();ST.weeksSaved=w.exists()}
  catch(e){ST.weeks=DEFAULT_WEEKS()}
}
async function resolveUser(user){
  ST.user=user;PD={};menuOpen=false;
  const ad=await F.getDoc(dref('admins',user.uid));
  if(ad.exists()){ST.role='admin';ST.me={id:ad.id,...ad.data()};ST.phone=ST.me.phone;await loadWeeks();page=null;return render()}
  const phone=phoneFromEmail(user.email);
  if(!phone)throw userErr('هذا الحساب غير مسجل في المنصة');
  let pd;
  try{pd=await F.getDoc(dref('profiles',phone))}
  catch(e){if(e.code?.includes('permission'))throw userErr('تم تغيير كلمة المرور لهذا الحساب، ادخل بكلمة المرور الجديدة');throw e}
  if(!pd.exists())throw userErr('لا يوجد حساب فعّال لهذا الرقم (قد يكون الطلب مرفوضًا). تقدر تسجل من جديد');
  if(pd.data().uid!==user.uid)throw userErr('تم تغيير كلمة المرور لهذا الحساب، ادخل بكلمة المرور الجديدة');
  ST.me={id:pd.id,...pd.data()};ST.phone=phone;ST.role='member';
  if(ST.me.status!=='approved')return renderPending();
  await loadWeeks();page=null;render();
}

/* ================================================================== */
/*  الإطار                                                              */
/* ================================================================== */
const MEMBER_NAV=[['me','user','معلوماتي'],['weekly','cal','التسجيل الأسبوعي'],['settings','gear','الإعدادات']];
const ADMIN_NAV=[['dash','grid','لوحة المتابعة'],['requests','inbox','طلبات الحسابات'],['resets','key','استعادة كلمات المرور'],['weeks','weeks','الأسابيع الدراسية'],['me','user','معلوماتي'],['settings','gear','الإعدادات']];
const navOf=()=>ST.role==='admin'?ADMIN_NAV:MEMBER_NAV;
let BADGES={};
function go(p,extra={}){page=p;PD={...extra};menuOpen=false;try{history.replaceState(null,'','#'+p)}catch(e){}render();window.scrollTo(0,0)}
addEventListener('hashchange',()=>{const p=location.hash.slice(1);if(ST.role&&navOf().some(n=>n[0]===p)&&p!==page)go(p)});
let renderSeq=0;
async function render(){
  if(!ST.role)return renderAuth();
  const keys=navOf().map(n=>n[0]);
  if(!keys.includes(page)&&!['week','member'].includes(page)){const h=location.hash.slice(1);page=keys.includes(h)?h:keys[0]}
  const isA=ST.role==='admin',me=ST.me,tot=Object.values(BADGES).reduce((a,b)=>a+b,0);
  $('#root').innerHTML=`<div class="shell ${menuOpen?'open':''}" id="shell"><header class="top"><div class="top-in">
    <button class="burger" id="menuBtn" aria-label="القائمة" aria-expanded="${menuOpen}"><span></span>${tot?`<span class="dot">${ar(tot)}</span>`:''}</button>
    ${brand()}<span class="sp"></span></div></header>
   <div class="scrim" id="scrim"></div>
   <aside class="drawer" aria-label="القائمة"><div class="dr-head"><button class="dr-close" id="drClose" aria-label="إغلاق">×</button><img src="assets/logo-white.png" alt="وزارة التعليم">
     <div class="dr-who"><b>${esc(me.name)}</b><small>${isA?ADMIN_TITLE:ROLE[me.role]+' · '+esc(me.schoolName)}</small></div></div>
    <nav class="dr-nav">${navOf().map(([k,i,t])=>`<button class="dd ${k===page||(k==='weekly'&&page==='week')||(k==='dash'&&page==='member')?'on':''}" data-k="${k}">${ic(i)}<span>${t}</span>${BADGES[k]?`<span class="cnt">${ar(BADGES[k])}</span>`:''}</button>`).join('')}</nav>
    <div class="dr-foot"><button class="dd out" id="logout">${ic('out')}تسجيل الخروج</button></div></aside>
   <main id="page" class="${isA&&page!=='me'&&page!=='settings'?'wide':'narrow'}"><div class="loading"><div class="spin"></div></div></main></div>`;
  const setMenu=o=>{menuOpen=o;$('#shell').classList.toggle('open',o);$('#menuBtn').setAttribute('aria-expanded',String(o))};
  $('#menuBtn').onclick=e=>{e.stopPropagation();setMenu(!menuOpen)};
  $('#scrim').onclick=()=>setMenu(false);$('#drClose').onclick=()=>setMenu(false);
  $$('.dd[data-k]').forEach(b=>b.onclick=()=>go(b.dataset.k));
  const lo=$('#logout');if(lo)lo.onclick=()=>F.signOut(auth);
  await renderPage();
}
async function renderPage(){
  const seq=++renderSeq,pg=PAGES[page];
  try{
    if(PD.__page!==page)PD={...PD,__page:page,__loaded:false};
    if(pg.load&&!PD.__loaded){const d=(await pg.load())||{};if(seq!==renderSeq)return;PD={...PD,...d,__page:page,__loaded:true}}
    if(seq!==renderSeq)return;
    $('#page').innerHTML=pg.view();
    pg.bind&&pg.bind();
  }catch(e){
    console.error(e);if(seq!==renderSeq)return;
    $('#page').innerHTML=`<div class="panel"><div class="empty">${esc(errMsg(e))}<br><br><button class="btn b-sec" id="retry">إعادة المحاولة</button></div></div>`;
    $('#retry').onclick=()=>{PD.__loaded=false;renderPage()};
  }
}
const refresh=()=>{PD.__loaded=false;return renderPage()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen){menuOpen=false;const sh=$('#shell');if(sh)sh.classList.remove('open')}});
const head=(t,sub='',acts='')=>`<div class="ph"><div><h1>${t}</h1>${sub?`<div class="sub">${sub}</div>`:''}</div>${acts?`<div class="acts">${acts}</div>`:''}</div>`;
const kvRows=rows=>`<div class="kv">${rows.filter(Boolean).map(([k,v,ltr])=>`<div>${k}</div><div ${ltr?'dir="ltr" style="text-align:right"':''}>${v}</div>`).join('')}</div>`;
const telCell=p=>p?`<a href="tel:${esc(p)}" dir="ltr">${esc(p)}</a>`:'—';
function profileRows(p){return [
  ['الصفة',ROLE[p.role]||''],['الاسم',esc(p.name)],['رقم الجوال',telCell(p.phone),1],
]}
function schoolRows(p){return [['اسم المدرسة',esc(p.schoolName)],['الرقم الوزاري',esc(p.ministryNo)],['اسم المدير',esc(p.principalName)],['جوال المدير',telCell(p.principalPhone),1]]}
function leaderRows(p){return [['تم تكليف رائد نشاط',p.leaderAssigned?'<span class="pill ok">نعم</span>':'<span class="pill mute">لا</span>'],p.leaderAssigned&&['اسم رائد النشاط',esc(p.leaderName)],p.leaderAssigned&&['جوال رائد النشاط',telCell(p.leaderPhone),1]]}

/* ================================================================== */
/*  صفحات أخصائي/رائد النشاط                                            */
/* ================================================================== */
async function loadMySubs(){const s=await getAll('profiles',ST.phone,'subs');return Object.fromEntries(s.map(x=>[x.id,x]))}
const pMe={
  async load(){return ST.role==='admin'?{}:{subs:await loadMySubs()}},
  view(){
    const p=ST.me;
    if(ST.role==='admin')return head('معلوماتي',ADMIN_TITLE,`<button class="btn b-sec" id="edit">تعديل الاسم</button>`)+`<div class="panel">${kvRows([['الاسم',esc(p.name)],['الصفة',ADMIN_TITLE],['رقم الجوال',esc(p.phone),1],['البريد الإلكتروني',esc(p.email),1]])}</div>`;
    const due=dueWeeks(),done=due.filter(w=>PD.subs[w.id]?.done).length,cw=currentWeek();
    return head('معلوماتي',`${ROLE[p.role]} · ${esc(p.schoolName)}`,`<button class="btn b-sec" id="edit">تعديل البيانات</button>`)+
    (cw&&!PD.subs[cw.id]?.done?`<div class="banner warn">${ic('alert')}<span>ما سجّلت ${wLabel(cw)} (${wRange(cw)}) للحين. <button class="link" id="goCur">سجّله الحين</button></span></div>`:'')+
    `<div class="hero-card"><small>الأسابيع المسجلة حتى الآن</small><div class="big">${ar(done)} <span style="font-size:22px">من ${ar(due.length)}</span></div><div class="meter"><i style="width:${pct(done,due.length)}%"></i></div>
     <button class="btn" id="goWeekly">${ic('cal')}التسجيل الأسبوعي</button></div>
    <div class="panel"><div class="panel-h"><h2>${ic('user')}البيانات الشخصية</h2></div>${kvRows(profileRows(p))}</div>
    <div class="panel"><div class="panel-h"><h2>${ic('school')}بيانات المدرسة</h2></div>${kvRows(schoolRows(p))}</div>
    <div class="panel"><div class="panel-h"><h2>${ic('lead')}رائد النشاط</h2></div>${kvRows(leaderRows(p))}</div>`;
  },
  bind(){
    const g=$('#goWeekly');if(g)g.onclick=()=>go('weekly');
    const c=$('#goCur');if(c)c.onclick=()=>go('week',{wid:currentWeek().id});
    $('#edit').onclick=()=>ST.role==='admin'?editAdmin():editProfile();
  }
};
function editAdmin(){
  modal(`<div class="mh"><h3>تعديل الاسم</h3><button class="x" data-close aria-label="إغلاق">×</button></div>
  <form class="mb" id="f"><label>الاسم<input id="e-n" required value="${esc(ST.me.name)}"></label><button class="btn b-pri" type="submit">حفظ</button></form>`);
  $('#f').onsubmit=e=>{e.preventDefault();const name=$('#e-n').value.trim();run(async()=>{await F.updateDoc(dref('admins',ST.user.uid),{name});ST.me.name=name;hide();render()},'تم الحفظ')};
}
function editProfile(){
  const p=ST.me;let la=!!p.leaderAssigned;
  modal(`<div class="mh"><h3>تعديل البيانات</h3><button class="x" data-close aria-label="إغلاق">×</button></div>
  <form class="mb" id="f"><label>الاسم الكامل<input id="e-n" required value="${esc(p.name)}"></label>
   <label>اسم المدرسة<input id="e-s" required value="${esc(p.schoolName)}"></label>
   <div class="fr"><label>اسم المدير<input id="e-pn" required value="${esc(p.principalName)}"></label><label>الرقم الوزاري<input id="e-m" inputmode="numeric" dir="ltr" required value="${esc(p.ministryNo)}"></label></div>
   <label>رقم جوال المدير<input id="e-pp" type="tel" dir="ltr" required value="${esc(p.principalPhone)}"></label>
   <div class="q"><span>هل تم تكليف رائد نشاط؟</span><div class="seg"><button type="button" data-la="yes" aria-pressed="${la}">نعم</button><button type="button" data-la="no" aria-pressed="${!la}">لا</button></div></div>
   <div id="lb" ${la?'':'hidden'} style="display:flex;flex-direction:column;gap:14px"><label>اسم رائد النشاط<input id="e-ln" value="${esc(p.leaderName)}"></label><label>رقم جوال رائد النشاط<input id="e-lp" type="tel" dir="ltr" value="${esc(p.leaderPhone)}"></label></div>
   <div class="note">رقم الجوال والصفة ما تتغير من هنا. لتغييرها تواصل مع مشرف النشاط.</div>
   <button class="btn b-pri" type="submit">حفظ</button></form>`);
  $$('[data-la]').forEach(b=>b.onclick=()=>{la=b.dataset.la==='yes';$$('[data-la]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#lb').hidden=!la});
  $('#f').onsubmit=e=>{e.preventDefault();
    const v={name:$('#e-n').value.trim(),schoolName:$('#e-s').value.trim(),principalName:$('#e-pn').value.trim(),ministryNo:digits($('#e-m').value),principalPhone:normPhone($('#e-pp').value),leaderAssigned:la,leaderName:la?$('#e-ln').value.trim():'',leaderPhone:la?normPhone($('#e-lp').value):'',updatedAt:nowIso()};
    if(!v.ministryNo){toast('الرقم الوزاري أرقام فقط',true);return}if(!v.principalPhone){toast('رقم جوال المدير غير صحيح',true);return}
    if(la&&(!v.leaderName||!v.leaderPhone)){toast('اكتب اسم رائد النشاط ورقم جواله الصحيح',true);return}
    run(async()=>{await F.updateDoc(dref('profiles',ST.phone),v);Object.assign(ST.me,v);hide();refresh()},'تم حفظ البيانات')};
}

/* ---------- التسجيل الأسبوعي ---------- */
let wTerm=null;
const pWeekly={
  async load(){return {subs:await loadMySubs()}},
  view(){
    const terms=Object.keys(TERMS).map(Number).filter(t=>weeksOfTerm(t).length);
    if(!terms.length)return head('التسجيل الأسبوعي')+'<div class="panel"><div class="empty">ما فيه أسابيع دراسية مضافة بعد.</div></div>';
    const cw=currentWeek();if(!wTerm||!terms.includes(wTerm))wTerm=cw?.term||terms[0];
    const list=weeksOfTerm(wTerm),done=list.filter(w=>PD.subs[w.id]?.done).length;
    return head('التسجيل الأسبوعي',`اختر الأسبوع وارفق ملفاته. سجّلت ${ar(done)} من ${ar(list.length)} أسابيع في ${TERMS[wTerm]}.`)+
    (terms.length>1?`<div class="tabs2" style="margin-bottom:14px">${terms.map(t=>`<button data-term="${t}" aria-pressed="${t===wTerm}">${TERMS[t]}</button>`).join('')}</div>`:'')+
    `<div class="panel weeks">${list.map(w=>{const s=wStatus(w,PD.subs[w.id]?.done);
      const pill={done:'<span class="pill ok">'+ic('check','width="13" height="13"')+' تم</span>',cur:'<span class="pill tq">الأسبوع الحالي</span>',late:'<span class="pill warn">لم يُسجَّل</span>',future:'<span class="pill mute">قادم</span>'}[s];
      return `<button class="wk ${s}" data-w="${w.id}" ${s==='future'?'disabled':''}><span class="num">${ar(w.n)}</span><span class="t"><b>${wLabel(w)}</b><small>${wRange(w)} · ${hj(w.start)}</small></span>${pill}${s==='future'?'':ic('chevL','class="chev"')}</button>`}).join('')}</div>`;
  },
  bind(){
    $$('[data-term]').forEach(b=>b.onclick=()=>{wTerm=+b.dataset.term;renderPage()});
    $$('[data-w]').forEach(b=>b.onclick=()=>go('week',{wid:b.dataset.w}));
  }
};
let WF=null;
const pWeek={
  async load(){
    const w=allWeeksNumbered().find(x=>x.id===PD.wid);if(!w)throw userErr('الأسبوع غير موجود');
    const s=await F.getDoc(dref('profiles',ST.phone,'subs',w.id));const sub=s.exists()?s.data():null;
    WF={wid:w.id,files:{},existing:sub?.files||{},leaderAssigned:sub?sub.leaderAssigned:(ST.me.leaderAssigned??null),leaderName:sub?.leaderName??ST.me.leaderName??'',leaderPhone:sub?.leaderPhone??ST.me.leaderPhone??''};
    return {w,sub};
  },
  view(){
    const {w,sub}=PD;
    const att=f=>{const nf=WF.files[f.k],ex=WF.existing[f.k],has=nf||ex;
      const thumb=nf&&nf.type.startsWith('image/')?`<img src="${URL.createObjectURL(nf)}" alt="">`:ex&&ex.type?.startsWith('image/')?`<img src="${esc(ex.url)}" alt="">`:ic(f.kind==='img'?'img':'pdf');
      return `<div class="att ${has?'has':''}" id="att-${f.k}"><span class="ai">${thumb}</span><span class="at"><b>${f.t}</b><small>${nf?esc(nf.name):ex?esc(ex.name):f.h}</small><div class="bar" hidden><i></i></div></span>
       <span class="att-acts">${ex&&!nf?`<a class="btn sm b-sec" href="${esc(ex.url)}" target="_blank" rel="noopener">${ic('eye')}عرض</a>`:''}<label class="btn sm ${has?'b-sec':'b-pri'}" style="flex-direction:row;cursor:pointer;color:${has?'var(--ink)':'#fff'}">${has?'استبدال':'إرفاق'}<input type="file" accept="${f.accept}" data-f="${f.k}" hidden></label></span></div>`};
    return `<button class="back" id="bk">${ic('chevR')}التسجيل الأسبوعي</button>`+
    head(wLabel(w),`${TERMS[w.term]} · ${wRange(w)} · ${hj(w.start)} ${hjy(w.start)}`,sub?.done?'<span class="pill ok" style="font-size:14px;padding:4px 14px">'+ic('check','width="15" height="15"')+' تم تسجيل هذا الأسبوع</span>':'')+
    `<div class="panel"><div class="panel-b"><div class="files">
      ${att(FIELDS[0])}
      <div class="q" style="padding:6px 2px"><span>تكليف رائد نشاط: هل تم تكليف رائد نشاط؟</span><div class="seg"><button type="button" data-la="yes" aria-pressed="${WF.leaderAssigned===true}">نعم</button><button type="button" data-la="no" aria-pressed="${WF.leaderAssigned===false}">لا</button></div>
       <div id="lb" ${WF.leaderAssigned?'':'hidden'} class="fr" style="margin-top:6px"><label>اسم رائد النشاط<input id="w-ln" value="${esc(WF.leaderName)}"></label><label>جوال رائد النشاط<input id="w-lp" type="tel" dir="ltr" value="${esc(WF.leaderPhone)}"></label></div></div>
      ${FIELDS.slice(1).map(att).join('')}
     </div>
     <button class="btn b-pri lg" id="done" style="margin-top:18px">${ic('check')}تم</button>
     <div class="cell-sub" style="text-align:center;margin-top:8px">أقصى حجم للملف ${ar(MAX_MB)} ميجا. الصور تُصغَّر تلقائيًا.</div></div></div>`;
  },
  bind(){
    $('#bk').onclick=()=>go('weekly');
    $$('[data-la]').forEach(b=>b.onclick=()=>{WF.leaderAssigned=b.dataset.la==='yes';$$('[data-la]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#lb').hidden=!WF.leaderAssigned});
    const keepLeader=()=>{const n=$('#w-ln'),p=$('#w-lp');if(n)WF.leaderName=n.value.trim();if(p)WF.leaderPhone=p.value.trim()};
    $$('[data-f]').forEach(inp=>inp.onchange=()=>{const f=inp.files[0];if(!f)return;const def=FIELDS.find(x=>x.k===inp.dataset.f);
      const isPdf=f.type==='application/pdf'||/\.pdf$/i.test(f.name),isImg=f.type.startsWith('image/');
      if(def.kind==='img'&&!isImg){toast('ارفق صورة (لقطة شاشة)',true);return}
      if(def.kind==='pdf'&&!isPdf){toast('ارفق ملف PDF',true);return}
      if(def.kind==='any'&&!isPdf&&!isImg){toast('ارفق ملف PDF أو صورة',true);return}
      if(f.size>MAX_MB*1024*1024&&!isImg){toast(`حجم الملف أكبر من ${ar(MAX_MB)} ميجا`,true);return}
      keepLeader();WF.files[def.k]=f;renderPage().then(()=>{})});
    $('#done').onclick=()=>{keepLeader();submitWeek()};
    // لا نعيد التحميل عند إعادة الرسم بعد اختيار ملف
    PD.__loaded=true;
  }
};
async function compressImage(file){
  if(!file.type.startsWith('image/')||file.size<1.2*1024*1024||file.type==='image/gif')return file;
  try{
    const bmp=await createImageBitmap(file);const max=2000,s=Math.min(1,max/Math.max(bmp.width,bmp.height));
    const c=document.createElement('canvas');c.width=Math.round(bmp.width*s);c.height=Math.round(bmp.height*s);
    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));
    return blob&&blob.size<file.size?new File([blob],file.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'}):file;
  }catch(e){return file}
}
function uploadOne(file,path,onProg){
  return new Promise((res,rej)=>{
    const t=F.uploadBytesResumable(F.ref(storage,path),file,{contentType:file.type||'application/octet-stream'});
    t.on('state_changed',s=>onProg(s.totalBytes?s.bytesTransferred/s.totalBytes:0),rej,async()=>{try{res(await F.getDownloadURL(t.snapshot.ref))}catch(e){rej(e)}});
  });
}
async function submitWeek(){
  const missing=FIELDS.filter(f=>!WF.files[f.k]&&!WF.existing[f.k]);
  if(missing.length){toast('باقي: '+missing.map(f=>f.t).join('، '),true);return}
  if(WF.leaderAssigned===null){toast('اختر: هل تم تكليف رائد نشاط؟',true);return}
  let lp='';if(WF.leaderAssigned){lp=normPhone(WF.leaderPhone);if(!WF.leaderName||!lp){toast('اكتب اسم رائد النشاط ورقم جواله الصحيح',true);return}}
  const btn=$('#done');btn.disabled=true;btn.textContent='جاري الرفع...';
  try{
    const files={...WF.existing};
    for(const f of FIELDS){
      let file=WF.files[f.k];if(!file)continue;
      file=await compressImage(file);
      if(file.size>MAX_MB*1024*1024)throw userErr(`حجم «${f.t}» أكبر من ${ar(MAX_MB)} ميجا`);
      const ext=(file.name.match(/\.(\w+)$/)||[,file.type==='application/pdf'?'pdf':'jpg'])[1].toLowerCase();
      const path=`subs/${ST.phone}/${WF.wid}/${f.k}-${Date.now()}.${ext}`;
      const box=$(`#att-${f.k} .bar`);if(box){box.hidden=false}
      const url=await uploadOne(file,path,p=>{const i=$(`#att-${f.k} .bar i`);if(i)i.style.width=Math.round(p*100)+'%'});
      files[f.k]={url,path,name:file.name,size:file.size,type:file.type||''};
    }
    await F.setDoc(dref('profiles',ST.phone,'subs',WF.wid),{phone:ST.phone,week:WF.wid,files,leaderAssigned:WF.leaderAssigned,leaderName:WF.leaderAssigned?WF.leaderName:'',leaderPhone:WF.leaderAssigned?lp:'',done:true,at:nowIso(),by:ST.user.uid});
    toast('تم تسجيل الأسبوع ✓');WF=null;go('weekly');
  }catch(e){console.error(e);toast(e.user?e.message:errMsg(e),true);btn.disabled=false;btn.innerHTML=ic('check')+'تم'}
}

/* ---------- الإعدادات ---------- */
const pSettings={
  view(){
    return head('الإعدادات')+`<div class="panel"><div class="panel-h"><h2>${ic('moon')}المظهر</h2></div><div class="panel-b"><label class="chk"><input type="checkbox" id="dk" ${PREF.theme==='light'?'checked':''}>الوضع الفاتح</label></div></div>
    <div class="panel"><div class="panel-h"><h2>${ic('info')}أضف الموقع لشاشة الجوال</h2></div><div class="panel-b" style="font-size:14px;line-height:2">
     <b>آيفون (سفاري):</b> اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية».<br><b>أندرويد (كروم):</b> اضغط ⋮ ثم «إضافة إلى الشاشة الرئيسية».<br><b>الكمبيوتر (كروم أو إيدج):</b> اضغط أيقونة التثبيت في شريط العنوان.</div></div>
    <div class="panel"><div class="panel-b"><button class="btn b-dan" id="lo" style="width:100%">${ic('out')}تسجيل الخروج</button></div></div>
    <div class="note" style="margin-top:14px">نسيت كلمة المرور؟ سجّل خروج واضغط «نسيت كلمة المرور» في صفحة الدخول.</div>`;
  },
  bind(){
    $('#dk').onchange=e=>{PREF.theme=e.target.checked?'light':null;applyPref()};
    $('#lo').onclick=()=>F.signOut(auth);
  }
};

/* ================================================================== */
/*  صفحات المشرف                                                        */
/* ================================================================== */
async function loadAdminData(){
  const [profiles,subs,reqs]=await Promise.all([getAll('profiles'),docs(await F.getDocs(F.collectionGroup(db,'subs'))),getAll('resetRequests')]);
  const by={};subs.forEach(s=>{const ph=s.phone||String(s.__path||'').split('/')[1];(by[ph]||={})[s.week||s.id]=s});
  BADGES={requests:profiles.filter(p=>p.status==='pending').length,resets:reqs.length};
  queueMicrotask(updateDot);
  return {profiles,subsBy:by,reqs};
}
let dRole='',dQ='',dWeek=null;
const pDash={
  load:loadAdminData,
  view(){
    const act=PD.profiles.filter(p=>p.status==='approved');
    const due=dueWeeks(),cw=currentWeek();
    if(!dWeek||!allWeeksNumbered().some(w=>w.id===dWeek))dWeek=(cw||due[due.length-1]||allWeeksNumbered()[0])?.id;
    const W=allWeeksNumbered().find(w=>w.id===dWeek);
    const doneW=p=>!!PD.subsBy[p.phone]?.[dWeek]?.done;
    const list=act.filter(p=>(!dRole||p.role===dRole)&&(!dQ||[p.name,p.schoolName,p.ministryNo,p.phone].some(x=>String(x||'').includes(dQ)))).sort((a,b)=>Number(doneW(a))-Number(doneW(b))||a.name.localeCompare(b.name,'ar'));
    const dn=act.filter(doneW).length;
    return head('لوحة المتابعة',ADMIN_TITLE,`<button class="btn b-sec" id="csv">${ic('dl')}تصدير Excel</button>`)+
    (BADGES.requests?`<div class="banner info">${ic('inbox')}<span>عندك ${ar(BADGES.requests)} ${BADGES.requests>2?'طلبات':'طلب'} حساب بانتظار موافقتك. <button class="link" data-go="requests">راجعها</button></span></div>`:'')+
    (BADGES.resets?`<div class="banner warn">${ic('key')}<span>عندك ${ar(BADGES.resets)} ${BADGES.resets>2?'طلبات':'طلب'} استعادة كلمة مرور. <button class="link" data-go="resets">افتحها</button></span></div>`:'')+
    `<div class="kpis"><div class="kpi"><small>أخصائيو النشاط</small><b>${ar(act.filter(p=>p.role==='specialist').length)}</b></div><div class="kpi"><small>رواد النشاط</small><b>${ar(act.filter(p=>p.role==='leader').length)}</b></div>
     <div class="kpi ok"><small>سجّلوا ${W?wLabel(W):'الأسبوع'}</small><b>${ar(dn)}</b><span class="hint">من ${ar(act.length)} (${ar(pct(dn,act.length))}٪)</span></div><div class="kpi ${act.length-dn?'bad':''}"><small>ما سجّلوا</small><b>${ar(act.length-dn)}</b></div></div>
    <div class="panel"><div class="filters">
      <select id="dw" aria-label="الأسبوع">${Object.keys(TERMS).map(Number).map(t=>{const ws=weeksOfTerm(t);return ws.length?`<optgroup label="${TERMS[t]}">${ws.map(w=>`<option value="${w.id}" ${w.id===dWeek?'selected':''}>${wLabel(w)} · ${gd(w.start)}${w.id===cw?.id?' (الحالي)':''}</option>`).join('')}</optgroup>`:''}).join('')}</select>
      <select id="dr" aria-label="الصفة"><option value="">الكل</option><option value="specialist" ${dRole==='specialist'?'selected':''}>أخصائي نشاط</option><option value="leader" ${dRole==='leader'?'selected':''}>رائد نشاط</option></select>
      <input id="dq" placeholder="بحث بالاسم أو المدرسة أو الرقم الوزاري..." value="${esc(dQ)}"></div>
    <div class="tbl-wrap"><table><thead><tr><th>الاسم</th><th>الصفة</th><th>المدرسة</th><th>الرقم الوزاري</th><th>الجوال</th><th>الأسابيع المسجلة</th><th>${W?wLabel(W):''}</th></tr></thead><tbody>
    ${list.map(p=>{const n=due.filter(w=>PD.subsBy[p.phone]?.[w.id]?.done).length;return `<tr class="click" data-m="${p.phone}"><td class="n"><b style="font-weight:600">${esc(p.name)}</b></td><td class="n">${ROLE[p.role]}</td><td>${esc(p.schoolName)}</td><td>${esc(p.ministryNo)}</td><td dir="ltr" style="text-align:right" class="n">${esc(p.phone)}</td><td class="n">${ar(n)} / ${ar(due.length)}</td><td>${doneW(p)?'<span class="pill ok">تم</span>':W&&W.start>TD()?'<span class="pill mute">قادم</span>':'<span class="pill bad">لم يسجل</span>'}</td></tr>`}).join('')||'<tr><td colspan="7" class="empty">لا توجد حسابات مفعّلة بعد.</td></tr>'}
    </tbody></table></div></div>`;
  },
  bind(){
    $('#dw').onchange=e=>{dWeek=e.target.value;renderPage()};$('#dr').onchange=e=>{dRole=e.target.value;renderPage()};
    const q=$('#dq');let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{dQ=q.value.trim();renderPage().then(()=>{const n=$('#dq');n.focus();n.setSelectionRange(n.value.length,n.value.length)})},250)};
    $$('[data-m]').forEach(r=>r.onclick=()=>go('member',{phone:r.dataset.m}));
    $$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
    $('#csv').onclick=()=>{const ws=dueWeeks();const act=PD.profiles.filter(p=>p.status==='approved');
      csvDownload('متابعة_التسجيل_الأسبوعي.csv',[['الاسم','الصفة','الجوال','المدرسة','الرقم الوزاري','اسم المدير','جوال المدير','تكليف رائد نشاط','اسم رائد النشاط','جوال رائد النشاط','الأسابيع المسجلة',...ws.map(w=>`${TERMS[w.term].replace('الفصل الدراسي ','ف ')} - ${wLabel(w)}`)],
       ...act.map(p=>[p.name,ROLE[p.role],p.phone,p.schoolName,p.ministryNo,p.principalName,p.principalPhone,p.leaderAssigned?'نعم':'لا',p.leaderName,p.leaderPhone,ws.filter(w=>PD.subsBy[p.phone]?.[w.id]?.done).length,...ws.map(w=>PD.subsBy[p.phone]?.[w.id]?.done?'تم':'')])])};
  }
};
const pMember={
  async load(){
    const pd=await F.getDoc(dref('profiles',PD.phone));if(!pd.exists())throw userErr('الحساب غير موجود');
    const subs=await getAll('profiles',PD.phone,'subs');return {p:{id:pd.id,...pd.data()},subs:Object.fromEntries(subs.map(s=>[s.id,s]))};
  },
  view(){
    const p=PD.p,ws=allWeeksNumbered();
    return `<button class="back" id="bk">${ic('chevR')}لوحة المتابعة</button>`+head(esc(p.name),`${ROLE[p.role]} · ${esc(p.schoolName)}`,
      `<a class="btn b-sec" href="${waLink(p.phone)}" target="_blank" rel="noopener">${ic('wa')}واتساب</a><button class="btn b-sec" id="rc">${ic('key')}رمز استعادة</button><button class="btn b-dan" id="del">${ic('trash')}حذف الحساب</button>`)+
    `<div class="panel"><div class="panel-h"><h2>${ic('user')}البيانات</h2></div>${kvRows([...profileRows(p),...schoolRows(p),...leaderRows(p),['تاريخ التسجيل',gd(String(p.createdAt).slice(0,10))]])}</div>
    <div class="panel"><div class="panel-h"><h2>${ic('cal')}التسجيل الأسبوعي</h2></div>
    ${ws.filter(w=>w.start<=TD()||PD.subs[w.id]).map(w=>{const s=PD.subs[w.id];return `<div class="wk ${wStatus(w,s?.done)}" style="flex-wrap:wrap"><span class="num">${ar(w.n)}</span><span class="t"><b>${wLabel(w)} · <span class="cell-sub" style="font-size:13px">${TERMS[w.term]}</span></b><small>${wRange(w)}${s?` · سُجّل ${gd(String(s.at).slice(0,10))}`:''}${s?` · تكليف رائد: ${s.leaderAssigned?esc(s.leaderName)+' <span dir="ltr">'+esc(s.leaderPhone)+'</span>':'لا'}`:''}</small>
      ${s?`<span style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${FIELDS.map(f=>s.files?.[f.k]?`<a class="flink" href="${esc(s.files[f.k].url)}" target="_blank" rel="noopener">${ic(f.kind==='img'?'img':'pdf')}${f.t.replace('ملف ','')}</a>`:'').join('')}</span>`:''}</span>
      ${s?.done?'<span class="pill ok">تم</span>':'<span class="pill bad">لم يسجل</span>'}</div>`}).join('')||'<div class="empty">ما فيه أسابيع مستحقة بعد.</div>'}</div>`;
  },
  bind(){
    $('#bk').onclick=()=>go('dash');
    $('#rc').onclick=()=>issueCode(PD.p.phone,PD.p.name);
    $('#del').onclick=()=>confirmBox(`حذف حساب ${esc(PD.p.name)}؟`,'يُحذف من القائمة ولا يقدر يدخل، ويقدر يسجل من جديد بنفس الرقم. تبقى ملفاته المرفوعة محفوظة في Firebase.','حذف',()=>run(()=>removeAccount(PD.p.phone),'تم حذف الحساب').then(()=>go('dash')));
  }
};
async function removeAccount(phone){
  const pd=await F.getDoc(dref('phones',phone));
  await commit([['delete',dref('profiles',phone)],['set',dref('phones',phone),{email:pd.exists()?pd.data().email:'',ver:pd.exists()?(pd.data().ver||1):1,deleted:true,at:nowIso()}]]);
}
async function issueCode(phone,name){
  await run(async()=>{
    const pd=await F.getDoc(dref('phones',phone));if(!pd.exists()||pd.data().deleted)throw userErr('الرقم غير مسجل');
    const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0');
    await commit([['set',dref('resets',phone),{code,ver:(pd.data().ver||0)+1,at:nowIso()}],['delete',dref('resetRequests',phone)]]);
    const msg=`رمز استعادة كلمة المرور لموقع متابعة النشاط الطلابي: ${code}\nافتح الموقع ← نسيت كلمة المرور ← عندي رمز.`;
    modal(`<div class="mh"><div><h3>رمز الاستعادة</h3><span class="cell-sub">${esc(name||'')} · <span dir="ltr">${esc(phone)}</span></span></div><button class="x" data-close aria-label="إغلاق">×</button></div>
     <div class="mb" style="display:flex;flex-direction:column;gap:14px"><div class="code">${code}</div>
     <p style="margin:0;color:var(--muted);font-size:14px">أرسل الرمز لصاحب الرقم. يكتبه في «نسيت كلمة المرور ← عندي رمز» ويختار كلمة مرور جديدة. الرمز يشتغل مرة وحدة.</p>
     <a class="btn b-ok" href="${waLink(phone,msg)}" target="_blank" rel="noopener">${ic('wa')}إرسال عبر واتساب</a><button class="btn b-sec" id="cp">${ic('copy')}نسخ الرسالة</button></div>`);
    $('#cp').onclick=()=>copy(msg);
    BADGES.resets=Math.max(0,(BADGES.resets||0)-1);
  });
}
const pRequests={
  load:loadAdminData,
  view(){
    const L=PD.profiles.filter(p=>p.status==='pending').sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
    return head('طلبات الحسابات','راجع بيانات كل طلب، ووافق عليه عشان يقدر يدخل ويسجل أسابيعه.')+
    (L.map(p=>`<div class="panel"><div class="panel-h"><h2><span class="av" style="width:32px;height:32px;font-size:13px">${esc(first(p.name))}</span>${esc(p.name)} <span class="pill tq">${ROLE[p.role]}</span></h2><span class="cell-sub">${gd(String(p.createdAt).slice(0,10))}</span></div>
     ${kvRows([['رقم الجوال',telCell(p.phone),1],...schoolRows(p),...leaderRows(p)])}
     <div class="panel-b" style="display:flex;gap:10px;border-top:1px solid var(--line)"><button class="btn b-pri" data-ok="${p.phone}" style="flex:1">${ic('check')}قبول</button><button class="btn b-dan" data-no="${p.phone}" style="flex:1">رفض</button></div></div>`).join('')||'<div class="panel"><div class="empty">ما فيه طلبات جديدة 👍</div></div>');
  },
  bind(){
    $$('[data-ok]').forEach(b=>b.onclick=()=>run(async()=>{await F.updateDoc(dref('profiles',b.dataset.ok),{status:'approved',approvedAt:nowIso()});await refresh();render()},'تم قبول الحساب'));
    $$('[data-no]').forEach(b=>b.onclick=()=>{const p=PD.profiles.find(x=>x.phone===b.dataset.no);confirmBox(`رفض طلب ${esc(p.name)}؟`,'يُحذف الطلب، ويقدر يسجل من جديد لاحقًا.','رفض',()=>run(async()=>{await removeAccount(p.phone);await refresh();render()},'تم رفض الطلب'))});
  }
};
const pResets={
  load:loadAdminData,
  view(){
    const byP=Object.fromEntries(PD.profiles.map(p=>[p.phone,p]));
    return head('استعادة كلمات المرور','لما أحد ينسى كلمة مروره، يوصلك طلبه هنا. أنشئ له رمز وأرسله على جواله.')+
    `<div class="panel">${PD.reqs.sort((a,b)=>String(b.at).localeCompare(String(a.at))).map(r=>{const p=byP[r.phone];return `<div class="wk"><span class="av">${esc(first(p?.name||'؟'))}</span><span class="t"><b>${esc(p?.name||'رقم غير مسجل')}</b><small><span dir="ltr">${esc(r.phone)}</span>${p?' · '+ROLE[p.role]+' · '+esc(p.schoolName):''} · ${gd(String(r.at).slice(0,10))}</small></span>
      ${p?`<button class="btn sm b-pri" data-code="${r.phone}">${ic('key')}إنشاء رمز</button>`:''}<button class="btn sm b-sec" data-rm="${r.phone}">تجاهل</button></div>`}).join('')||'<div class="empty">ما فيه طلبات استعادة.</div>'}</div>
    <div class="note" style="margin-top:14px">تقدر بعد تنشئ رمز لأي شخص من صفحته في لوحة المتابعة. ولو نسيت كلمة مرورك أنت، استخدم «نسيت كلمة المرور» ويوصلك رابط على بريدك.</div>`;
  },
  bind(){
    $$('[data-code]').forEach(b=>b.onclick=()=>{const p=PD.profiles.find(x=>x.phone===b.dataset.code);issueCode(p.phone,p.name).then(()=>{PD.reqs=PD.reqs.filter(r=>r.phone!==p.phone);renderPage();render()})});
    $$('[data-rm]').forEach(b=>b.onclick=()=>run(async()=>{await F.deleteDoc(dref('resetRequests',b.dataset.rm));await refresh();render()}));
  }
};

/* ---------- الأسابيع الدراسية ---------- */
let WE=null;
const pWeeks={
  load(){WE=JSON.parse(JSON.stringify(ST.weeks));return {}},
  view(){
    const terms=Object.keys(TERMS).map(Number);
    const ofT=t=>WE.filter(w=>w.term===t).sort((a,b)=>a.start.localeCompare(b.start));
    return head('الأسابيع الدراسية','الأسابيع اللي تطلع للأخصائيين والرواد في التسجيل الأسبوعي. كل أسبوع من الأحد إلى الخميس.',`<button class="btn b-sec" id="gen">${ic('weeks')}توليد أسابيع</button><button class="btn b-pri" id="save">${ic('check')}حفظ</button>`)+
    (!ST.weeksSaved?`<div class="banner info">${ic('info')}<span>هذي أسابيع مبدئية من تقويم ١٤٤٨هـ: الفصل الأول ١٩ أسبوعًا (بدون أسبوع إجازة الخريف)، والفصل الثاني ٢٣ أسبوعًا. احذف أسابيع الإجازات واضغط «حفظ».</span></div>`:'')+
    terms.map(t=>{const L=ofT(t);if(!L.length&&t===3)return '';return `<div class="panel"><div class="panel-h"><h2>${TERMS[t]} <span class="pill mute">${ar(L.length)} أسبوع</span></h2><button class="btn sm b-sec" data-add="${t}">${ic('plus')}إضافة أسبوع</button></div>
      ${L.map((w,i)=>`<div class="wk"><span class="num">${ar(i+1)}</span><span class="t" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><input type="date" value="${w.start}" data-st="${w.id}" style="width:auto" aria-label="بداية الأسبوع"><small>${DAYN[P(w.start).getDay()]} ${gd(w.start)} – ${gd(wEnd(w))} · ${hj(w.start)}</small></span><button class="btn sm b-dan" data-del="${w.id}" aria-label="حذف">${ic('trash')}</button></div>`).join('')||'<div class="empty">ما فيه أسابيع.</div>'}</div>`}).join('');
  },
  bind(){
    $$('[data-st]').forEach(i=>i.onchange=()=>{const w=WE.find(x=>x.id===i.dataset.st);let d=P(i.value);d=add(d,-d.getDay());w.start=iso(d);renderPage()});
    $$('[data-del]').forEach(b=>b.onclick=()=>{WE=WE.filter(w=>w.id!==b.dataset.del);renderPage()});
    $$('[data-add]').forEach(b=>b.onclick=()=>{const t=+b.dataset.add;const L=WE.filter(w=>w.term===t).sort((a,c)=>a.start.localeCompare(c.start));let s=L.length?add(P(L[L.length-1].start),7):today();s=add(s,-s.getDay());WE.push({id:`t${t}x${Date.now().toString(36)}`,term:t,start:iso(s)});renderPage()});
    $('#save').onclick=()=>run(async()=>{const seen=new Set();for(const w of WE){const k=w.term+w.start;if(seen.has(k))throw userErr('فيه أسبوعين بنفس التاريخ في نفس الفصل');seen.add(k)}
      await F.setDoc(dref('settings','weeks'),{weeks:WE,updatedAt:nowIso()});ST.weeks=JSON.parse(JSON.stringify(WE));ST.weeksSaved=true;renderPage()},'تم حفظ الأسابيع');
    $('#gen').onclick=()=>{modal(`<div class="mh"><h3>توليد أسابيع</h3><button class="x" data-close aria-label="إغلاق">×</button></div>
      <form class="mb" id="f"><label>الفصل<select id="g-t">${Object.entries(TERMS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
      <div class="fr"><label>بداية أول أسبوع<input type="date" id="g-s" required></label><label>عدد الأسابيع<input type="number" id="g-n" min="1" max="30" value="18" required></label></div>
      <div class="note">يستبدل أسابيع هذا الفصل كلها. بعدها تقدر تحذف أسابيع الإجازات.</div><button class="btn b-pri" type="submit">توليد</button></form>`);
      $('#f').onsubmit=e=>{e.preventDefault();const t=+$('#g-t').value,n=+$('#g-n').value;let d=P($('#g-s').value);d=add(d,-d.getDay());
        const stamp=Date.now().toString(36);WE=WE.filter(w=>w.term!==t);for(let i=0;i<n;i++)WE.push({id:`t${t}g${stamp}${i}`,term:t,start:iso(add(d,7*i))});hide();renderPage();toast('تم التوليد، اضغط «حفظ» لاعتماده')}};
  }
};

function updateDot(){const b=$('#menuBtn');if(!b)return;const tot=Object.values(BADGES).reduce((x,y)=>x+y,0);let d=b.querySelector('.dot');if(!tot){d&&d.remove();return}if(!d){d=document.createElement('span');d.className='dot';b.appendChild(d)}d.textContent=ar(tot)}
const PAGES={me:pMe,weekly:pWeekly,week:pWeek,settings:pSettings,dash:pDash,member:pMember,requests:pRequests,resets:pResets,weeks:pWeeks};

/* ------------------------------------------------------------------ */
/*  نوافذ وأدوات                                                         */
/* ------------------------------------------------------------------ */
function modal(h){$('#modal').innerHTML=h;$('#ov').hidden=false;$$('#modal [data-close]').forEach(b=>b.onclick=hide)}
function hide(){$('#ov').hidden=true;$('#modal').innerHTML=''}
function confirmBox(t,msg,label,fn){modal(`<div class="mh"><h3>${t}</h3><button class="x" data-close aria-label="إغلاق">×</button></div>${msg?`<div class="mb" style="color:var(--muted)">${msg}</div>`:''}<div class="mf"><button class="btn b-dan" id="ok">${label}</button><button class="btn b-sec" data-close>تراجع</button></div>`);$('#ok').onclick=()=>{hide();quiet(fn())}}
$('#ov').onclick=e=>{if(e.target.id==='ov')hide()};
addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
function copy(t){const ok=()=>toast('تم النسخ ✓');try{navigator.clipboard.writeText(t).then(ok,()=>toast('انسخ الرمز يدويًا',true))}catch(e){toast('انسخ الرمز يدويًا',true)}}
function csvDownload(name,rows){
  const csv='﻿'+rows.map(r=>r.map(v=>{const s=String(v??'');return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
}
let tt;function toast(m,err){if(!m)return;const t=$('#toast');t.textContent=m;t.classList.toggle('err',!!err);t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),err?4200:2600)}

/* ------------------------------------------------------------------ */
/*  التشغيل                                                             */
/* ------------------------------------------------------------------ */
if(!configured)renderConfigMissing();
else F.onAuthStateChanged(auth,async user=>{
  if(busyAuth)return;
  if(user&&auth.currentUser?.uid!==user.uid)return; // حدث قديم
  if(!user){ST.user=null;ST.role=null;ST.me=null;BADGES={};page=null;hide();try{history.replaceState(null,'',location.pathname)}catch(e){}renderAuth();return}
  try{await resolveUser(user)}
  catch(e){console.error(e);AV.err=e.user?e.message:errMsg(e);ST.role=null;quiet(F.signOut(auth))}
});
