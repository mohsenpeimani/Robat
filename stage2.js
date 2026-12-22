(()=>{
const sh=a=>a.slice().sort(()=>Math.random()-.5);
S.err=S.err||{};
document.querySelector('h1').textContent='🤖 کارگاه ساخت ربات — مرحله ۲';
LV.length=0;LV.push([0,'سطح ۱: مبتدی'],[40,'سطح ۲: مقدماتی'],[100,'سطح ۳: متوسط'],[170,'سطح ۴: حرفه‌ای']);
const st=document.createElement('style');
st.textContent='.grid3{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}.grid3 button{padding:8px 2px;font-size:20px}small{font-size:11px}.chassis{display:grid;gap:6px;background:#0b1220;border:2px dashed #475569;border-radius:16px;padding:10px;grid-template-columns:repeat(3,1fr)}.slot{min-height:64px;font-size:22px;background:#1e293b;border:1px dashed #64748b}.slot.full{background:#166534;border-style:solid}.slot.hint{border-color:#38bdf8}.mono{font-family:monospace;direction:ltr;text-align:left;white-space:pre;font-size:13px;background:#0b1220;padding:8px;border-radius:8px;overflow-x:auto}svg text{fill:#e2e8f0;font-size:11px}.col{display:grid;gap:8px;margin-top:8px}';
document.head.appendChild(st);

function asm(key,title,P,pts,areas){let sel=null,er=0,pl={},m='';const tray=sh(P.map(p=>p[2]));
function d(){const left=tray.filter(i=>!pl[i]),n=Object.keys(pl).length;
$('#v').innerHTML=`<h2>${title}</h2><p class="note">۱) قطعه را از سبد بزنید ۲) جایگاه درست روی شاسی را بزنید. برای برداشتن قطعه، روی آن در شاسی بزنید.</p><div class="grid3">${left.map(i=>{const p=P.find(q=>q[2]==i);return `<button class="${sel==i?'on':''}" data-p="${i}">${p[0]}<br><small>${p[1]}</small></button>`}).join('')||'<span class="ok">سبد خالی است ✓</span>'}</div><div class="chassis" style="grid-template-areas:${areas}">${P.map(p=>`<button class="slot ${pl[p[2]]?'full':''} ${sel&&!pl[p[2]]?'hint':''}" style="grid-area:${p[2]}" data-s="${p[2]}">${pl[p[2]]?p[0]+'<br><small>'+p[1]+'</small>':'<small>'+p[3]+'</small>'}</button>`).join('')}</div><p>${m}</p><div>اتصال قطعات: ${n}/${P.length} | خطاها: ${er}</div><div class="prog"><i style="width:${n/P.length*100}%"></i></div>`;
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{sel=b.dataset.p;m='';d()});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const k=b.dataset.s;
if(pl[k]){delete pl[k];m='قطعه برداشته شد.';return d()}
if(!sel){m='<span class="err">ابتدا یک قطعه از سبد انتخاب کنید.</span>';return d()}
if(sel==k){pl[k]=1;sel=null;m='<span class="ok">درست جا افتاد ✓</span>';if(Object.keys(pl).length==P.length){S.err[key]=er;fin(key,Math.max(pts-er*3,10));m='<span class="ok">مونتاژ کامل شد ✓</span>'}}
else{er++;m='<span class="err">خطای مونتاژ: این قطعه اینجا نمی‌نشیند.</span>'}d()})}
d()}

function gq(key,title,q,pts){let a=0,e=0;
$('#v').innerHTML=`<h2>${title}</h2><div id="q"></div>`;
(function n(){const Q=$('#q');if(a>=q.length){S.err[key]=e;fin(key,Math.max(pts-e*5,5));Q.innerHTML=`<div class="card ok">انجام شد ✓ (خطاها: ${e})</div>`;return}
const o=sh(q[a][1].map((t,i)=>[t,i==0]));
Q.innerHTML=`<div class="card"><b>${q[a][0]}</b><div class="col">${o.map(x=>`<button data-ok="${x[1]?1:0}">${x[0]}</button>`).join('')}</div><div id="m"></div><div class="prog" style="margin-top:8px"><i style="width:${a/q.length*100}%"></i></div></div>`;
Q.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.ok=='1'){a++;n()}else{e++;$('#m').innerHTML='<p class="err">نادرست؛ دوباره فکر کنید.</p>'}})})()}

const P1=[['🔋','باتری','battery','جایگاه باتری'],['🧠','برد کنترلر','mcu','جایگاه برد'],['⚙️','درایور موتور','drv','جایگاه درایور'],['🛞','موتور چپ','ml','موتور چپ'],['🛞','موتور راست','mr','موتور راست'],['👁️','سنسور خط چپ','sl','سنسور جلو-چپ'],['👁️','سنسور خط راست','sr','سنسور جلو-راست']];
const P2=[['🔋','باتری','battery','جایگاه باتری'],['🧠','برد کنترلر','mcu','جایگاه برد'],['⚙️','درایور موتور','drv','جایگاه درایور'],['🛞','موتور چپ','ml','موتور چپ'],['🛞','موتور راست','mr','موتور راست'],['📡','سنسور فراصوت','us','جلوی ربات'],['🔄','سروو چرخان','servo','زیر سنسور'],['🔘','کلید روشن/خاموش','sw','کنار باتری']];
R.build=()=>asm('build','مونتاژ ربات ۱ (خط‌پیرو)',P1,30,"'sl . sr' 'ml mcu mr' 'battery drv .'");
R.r2build=()=>asm('r2build','مونتاژ ربات ۲ (مانع‌گریز)',P2,30,"'. us .' '. servo .' 'ml mcu mr' 'battery drv sw'");

R.diagram=()=>{const I={sl:'سنسور چپ: خروجی آنالوگ به A0',sr:'سنسور راست: خروجی به A1',mcu:'برد کنترلر: برنامه را اجرا و PWM تولید می‌کند',drv:'درایور: فرمان برد را تقویت و جریان موتور را از باتری می‌دهد',ml:'موتور چپ به خروجی A درایور',mr:'موتور راست به خروجی B درایور',bat:'باتری: انرژی درایور و برد؛ ولتاژ فرضی ۷.۴ ولت'};const seen=new Set();
$('#v').innerHTML=`<h2>دیاگرام مدار ربات ۱</h2><p class="note">روی هر قطعه بزنید (خط قرمز = برق).</p><svg viewBox="0 0 300 232" width="100%"><g stroke="#64748b" stroke-width="2"><line x1="55" y1="40" x2="130" y2="85"/><line x1="245" y1="40" x2="170" y2="85"/><line x1="150" y1="120" x2="150" y2="150"/><line x1="80" y1="167" x2="110" y2="167"/><line x1="190" y1="167" x2="220" y2="167"/><line x1="150" y1="185" x2="150" y2="205" stroke="#f87171"/></g>${[['sl',20,10,70,30,'سنسور چپ'],['sr',210,10,70,30,'سنسور راست'],['mcu',110,85,80,35,'برد کنترلر'],['drv',110,150,80,35,'درایور'],['ml',10,150,70,35,'موتور چپ'],['mr',220,150,70,35,'موتور راست'],['bat',110,205,80,24,'باتری']].map(c=>`<g data-c="${c[0]}"><rect x="${c[1]}" y="${c[2]}" width="${c[3]}" height="${c[4]}" rx="6" fill="#1e293b" stroke="#38bdf8"/><text x="${c[1]+c[3]/2}" y="${c[2]+c[4]/2+4}" text-anchor="middle">${c[5]}</text></g>`).join('')}</svg><div class="card" id="inf">یک قطعه انتخاب کنید.</div>`;
document.querySelectorAll('[data-c]').forEach(g=>g.onclick=()=>{const k=g.dataset.c;seen.add(k);g.querySelector('rect').setAttribute('fill','#166534');$('#inf').innerHTML=I[k]+`<p class="note">${seen.size}/7</p>`;if(seen.size==7)fin('diagram',10)})};

R.code=()=>{const B=['خواندن سنسورها','اگر سنسور چپ روی خط → چرخش به چپ','اگر سنسور راست روی خط → چرخش به راست','در غیر این صورت → حرکت مستقیم','صبر کن ۱۰ ثانیه','همهٔ موتورها را خاموش کن'];
let sel=null,pl=[null,null,null,null],er=0,m='';const tray=sh([0,1,2,3,4,5]);
function d(){$('#v').innerHTML=`<h2>برنامه‌نویسی بلوکی ربات ۱</h2><p class="note">بلوک را انتخاب و در مرحلهٔ درست حلقهٔ برنامه بگذارید (حلقه بی‌نهایت تکرار می‌شود).</p><div class="col">${tray.filter(b=>!pl.includes(b)).map(b=>`<button class="${sel===b?'on':''}" data-b="${b}">${B[b]}</button>`).join('')}</div><div class="card">${pl.map((b,i)=>`<button class="slot ${b!==null?'full':''}" style="width:100%;margin:3px 0;font-size:14px" data-s="${i}">${i+1}) ${b!==null?B[b]:'—'}</button>`).join('')}</div><p>${m}</p>`;
document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{sel=+b.dataset.b;m='';d()});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const i=+b.dataset.s;
if(pl[i]!==null){pl[i]=null;m='بلوک برداشته شد.';return d()}
if(sel===null){m='<span class="err">ابتدا یک بلوک انتخاب کنید.</span>';return d()}
if(sel===i){pl[i]=sel;sel=null;m='<span class="ok">درست ✓</span>';if(pl.every(x=>x!==null)){S.err.code=er;fin('code',Math.max(30-er*3,10));m='<span class="ok">برنامه کامل شد ✓</span><div class="mono">while True:\n  L=read(A0); R=read(A1)\n  if L: turn_left()\n  elif R: turn_right()\n  else: forward()</div>'}}
else{er++;m='<span class="err">ترتیب یا بلوک نادرست است.</span>'}d()})}
d()};

R.debug=()=>gq('debug','عیب‌یابی',[['ربات اصلاً روشن نمی‌شود. محتمل‌ترین علت؟',['اتصال باتری یا کلید قطع است','سنسور کثیف است','سرعت زیاد است']],['ربات همیشه فقط به یک سمت می‌چرخد. علت؟',['سنسور چپ/راست یا جهت موتور جابه‌جاست','باتری شارژ است','برد محکم بسته شده']],['ربات در پیچ‌ها از خط بیرون می‌زند. اقدام درست؟',['سرعت را کم و آستانهٔ سنسور را تنظیم کنم','سنسورها را خاموش کنم','ولتاژ باتری را بالا ببرم']],['ربات مانع‌گریز به دیوار می‌خورد. علت محتمل؟',['آستانهٔ فاصله خیلی کم است','باتری سالم است','عینک ایمنی نداریم']]],30);

R.r2wire=()=>gq('r2wire','سیم‌کشی ربات ۲',[['پایهٔ Trig سنسور فراصوت به…',['خروجی دیجیتال برد','GND']],['پایهٔ Echo به…',['ورودی دیجیتال برد','مثبت مستقیم باتری']],['سیم سیگنال سروو به…',['پایهٔ PWM برد','خروجی موتور درایور']],['کلید روشن/خاموش روی کدام سیم قرار می‌گیرد؟',['مثبت باتری','سیگنال سنسور']]],30);

R.r2test=()=>{$('#v').innerHTML=`<h2>آزمایش ربات ۲ (مانع‌گریز)</h2><div class="card">آستانهٔ توقف: <b id="thv">12</b> سانتی‌متر (قراردادی)<br><input id="th" type="range" min="5" max="40" value="12" style="width:100%"><p class="note">فرض شبیه‌سازی: مسافت ترمز ربات حدود ۱۵ سانتی‌متر است.</p></div><div class="card" id="st">آماده</div><div class="prog"><i id="pg" style="width:0"></i></div><button id="go">شروع / شروع مجدد</button><button id="stp">توقف</button>`;
$('#th').oninput=e=>$('#thv').textContent=e.target.value;$('#stp').onclick=()=>clearInterval(tm);
$('#go').onclick=()=>{clearInterval(tm);const th=+$('#th').value,obs=[100,200,300];let x=0,bat=100,av=0;
tm=setInterval(()=>{x+=2;bat-=.35;const dist=av<3?obs[av]-x:999,near=dist<=th+10;
let h=`🔋 باتری: ${bat.toFixed(0)}% (شبیه‌سازی)<br>📡 فاصله تا مانع: ${dist>300?'—':dist+' cm'}<br>🔄 سروو: ${near?'اسکن ۹۰°':'۰°'}<br>⚙️ موتورها: ${near?'کاهش سرعت':'سرعت عادی'}<br>🚧 مانع عبورشده: ${av}/3`;
$('#pg').style.width=Math.min(x/3,100)+'%';
if(av<3&&dist<=th){if(th<15){clearInterval(tm);$('#st').innerHTML=h+'<p class="err">برخورد با مانع! آستانه کمتر از مسافت ترمز است.</p>';return}av++;x+=6}
if(av>=3){clearInterval(tm);h+='<p class="ok">هر سه مانع دور زده شد ✓</p>';fin('r2test',25)}
$('#st').innerHTML=h},100)}};

R.exam=()=>{fin('exam',20);const tot=Object.values(S.err).reduce((a,b)=>a+b,0),lv=[...LV].reverse().find(l=>S.pts>=l[0])[1],g=tot<=3?'عالی':tot<=8?'خوب':'نیازمند مرور';
$('#v').innerHTML=`<h2>ارزیابی مهارت</h2><div class="card">⭐ امتیاز کل: <b>${S.pts}</b><br>🎓 ${lv}<br>❌ مجموع خطاها: ${tot}<br>📊 ارزیابی: <b>${g}</b></div><div class="card note">هر دو پروژه کامل شد. امتیازها و آستانه‌ها قراردادی‌اند و جای تست روی ربات واقعی را نمی‌گیرند.</div><button onclick="localStorage.removeItem('rw1');location.reload()">شروع دوباره از صفر</button>`};

window.RW={asm,gq,sh};steps.push(['diagram','📐 دیاگرام'],['code','💻 برنامه'],['debug','🔍 عیب‌یابی'],['r2build','🔧 ربات۲'],['r2wire','🔌 سیم‌کشی۲'],['r2test','▶️ آزمایش۲'],['exam','🏆 ارزیابی']);
head();
})();
