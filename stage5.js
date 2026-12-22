(()=>{
document.querySelector('h1').textContent='🤖 کارگاه ساخت ربات — مرحله ۴';
LV.length=0;LV.push([0,'سطح ۱: مبتدی'],[70,'سطح ۲: مقدماتی'],[180,'سطح ۳: متوسط'],[320,'سطح ۴: حرفه‌ای']);
const W3={title:'ربات ۳ (متعادل‌شونده)',pins:['SDA','SCL','D5','D6','5V','GND','M+'],nets:[['IMU SDA','SDA'],['IMU SCL','SCL'],['IMU VCC','5V'],['GND مشترک','GND'],['درایور IN چپ','D5'],['درایور IN راست','D6'],['باتری + (از کلید)','M+']]};
const P3=[['🔋','باتری','battery','جایگاه باتری'],['🧠','برد کنترلر','mcu','جایگاه برد'],['⚙️','درایور موتور','drv','جایگاه درایور'],['🛞','موتور چپ','ml','موتور چپ'],['🛞','موتور راست','mr','موتور راست'],['📐','سنسور IMU','imu','مرکز بدنه (بالا)'],['🔘','کلید روشن/خاموش','sw','کنار باتری']];
R.r3build=()=>RW.asm('r3build','مونتاژ ربات ۳ (متعادل‌شونده)',P3,30,"'imu mcu .' 'ml drv mr' 'battery sw .'");
R.r3wire=()=>RW.wire('r3wire',W3,30);
R.pidq=()=>RW.gq('pidq','نظریهٔ کنترل PID',[['Kp بزرگ‌تر معمولاً…',['پاسخ را سریع‌تر می‌کند ولی می‌تواند نوسان بسازد','همیشه نوسان را حذف می‌کند']],['Kd چه نقشی دارد؟',['مثل میراگر نوسان را کم می‌کند','سرعت باتری را بالا می‌برد']],['Ki برای چیست؟',['حذف خطای ماندگار','حذف نویز سنسور']],['IMU چه چیزی می‌سنجد؟',['شتاب و سرعت زاویه‌ای برای تخمین شیب','فاصله تا مانع']],['ربات متعادل‌شونده بدون کنترل…',['ناپایدار است و می‌افتد','خودبه‌خود متعادل می‌ماند']]],20);

function sim(ctrl){const dt=.005,N=1000,G=98,DIST=5,LIM=400;let th=.0873,w=0,I=0,fell=false,tr=[],last=0;
for(let k=0;k<N;k++){let u=ctrl(th,I,w);if(!isFinite(u))return{err:'خروجی کنترلر نامعتبر است'};u=Math.max(-LIM,Math.min(LIM,u));
w+=(G*Math.sin(th)-u+DIST)*dt;th+=w*dt;I=Math.max(-50,Math.min(50,I+th*dt));tr.push(th*57.2958);
if(Math.abs(th)>.5236){fell=true;break}if(Math.abs(th)>.0349)last=k*dt}
return{tr,fell,last,final:tr[tr.length-1]}}
function show(box,r,key,pts){if(r.err){box.innerHTML=`<p class="err">${r.err}</p>`;return}
const ok=!r.fell&&Math.abs(r.final)<1&&r.last<3;
const pts_=r.tr.map((a,i)=>`${(i/1000*300).toFixed(1)},${(70-Math.max(-30,Math.min(30,a))*2).toFixed(1)}`).join(' ');
box.innerHTML=`<svg viewBox="0 0 300 140" width="100%" style="background:#0b1220;border-radius:12px"><rect x="0" y="66" width="300" height="8" fill="#166534" opacity=".4"/><line x1="0" y1="70" x2="300" y2="70" stroke="#64748b"/><polyline points="${pts_}" fill="none" stroke="#38bdf8" stroke-width="2"/></svg><p class="note">محور افقی: ۰ تا ۵ ثانیه | باند سبز: ±۲°</p><p class="${ok?'ok':'err'}">${r.fell?'ربات افتاد (زاویه بیش از ۳۰°).':`زاویهٔ نهایی ${r.final.toFixed(2)}° | آخرین خروج از باند: ${r.last.toFixed(2)} ثانیه`} ${ok?'— متعادل شد ✓':'— هنوز متعادل نیست (هدف: زاویهٔ نهایی زیر ۱° و ورود به باند قبل از ۳ ثانیه).'}</p>`;
if(ok)fin(key,pts)}
const NOTE='<p class="note">مدل: آونگ وارونه با فرض g/L=98 s⁻²، اغتشاش ثابت ۵ rad/s²، حد خروجی ±۴۰۰، گام ۵ms، زاویهٔ اولیه ۵°. مدل ساده‌شده و قراردادی است.</p>';

R.pid=()=>{const S3=[['Kp',150,0,300],['Ki',0,0,400],['Kd',0,0,20]];
$('#v').innerHTML=`<h2>تنظیم PID ربات ۳</h2><div class="card">${S3.map(s=>`${s[0]}: <b id="${s[0]}v">${s[1]}</b><input type="range" id="${s[0]}" min="${s[2]}" max="${s[3]}" value="${s[1]}" style="width:100%">`).join('')}${NOTE}</div><button id="go">شبیه‌سازی</button><div id="out"></div>`;
S3.forEach(s=>$('#'+s[0]).oninput=e=>$('#'+s[0]+'v').textContent=e.target.value);
$('#go').onclick=()=>{const Kp=+$('#Kp').value,Ki=+$('#Ki').value,Kd=+$('#Kd').value;show($('#out'),sim((e,I,D)=>Kp*e+Ki*I+Kd*D),'pid',40)}};

const OK=['e','I','D','abs','min','max','sign'];
function compile(src){const ok=new Set(OK),lines=src.split('\n').map(l=>l.replace(/#.*/,'').trim()).filter(Boolean);let code='';
for(const l of lines){const m=l.match(/^([A-Za-z_]\w*)\s*=\s*([^=].*)$/);if(!m)throw 'خط نامعتبر: '+l;
if(OK.includes(m[1])||m[1] in Math)throw 'نام «'+m[1]+'» رزرو است';
if(!/^[\w\s+\-*\/().,%]+$/.test(m[2]))throw 'کاراکتر غیرمجاز در: '+l;
for(const id of m[2].match(/[A-Za-z_]\w*/g)||[])if(!ok.has(id))throw 'نام ناشناخته: '+id;
ok.add(m[1]);code+='var '+m[1]+'='+m[2]+';'}
if(!ok.has('u'))throw 'متغیر u تعریف نشده است';
return new Function('e','I','D','with(Math){'+code+'return u}')}
R.pidcode=()=>{$('#v').innerHTML=`<h2>کدنویسی متنی کنترلر</h2><p class="note">خروجی u را بنویسید. متغیرها: e زاویه (رادیان)، I انتگرال زاویه، D سرعت زاویه‌ای. توابع مجاز: abs, min, max, sign. هر خط به‌شکل نام = عبارت.</p><textarea id="src" rows="8" dir="ltr" spellcheck="false" style="width:100%;background:#0b1220;color:#e2e8f0;border:1px solid #334155;border-radius:10px;padding:8px;font:13px monospace"># کنترلر ربات ۳
Kp = 150
Ki = 0
Kd = 0
u = Kp*e</textarea>${NOTE}<button id="go">اجرای کد</button><div id="out"></div>`;
$('#go').onclick=()=>{try{show($('#out'),sim(compile($('#src').value)),'pidcode',40)}catch(x){$('#out').innerHTML=`<p class="err">خطا: ${x.message||x}</p>`}}};

const i=steps.findIndex(s=>s[0]=='exam');
steps.splice(i,0,['r3build','🔧 ربات۳'],['r3wire','🔌 سیم‌کشی۳'],['pidq','📘 نظریه PID'],['pid','🎚️ PID'],['pidcode','⌨️ کد متنی']);
head();
})();
