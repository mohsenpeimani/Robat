(()=>{
const sh=a=>a.slice().sort(()=>Math.random()-.5);
document.querySelector('h1').textContent='🤖 کارگاه ساخت ربات — مرحله ۳';
LV.length=0;LV.push([0,'سطح ۱: مبتدی'],[50,'سطح ۲: مقدماتی'],[130,'سطح ۳: متوسط'],[230,'سطح ۴: حرفه‌ای']);
function gq(key,title,q,pts){let a=0,e=0;
$('#v').innerHTML=`<h2>${title}</h2><div id="q"></div>`;
(function n(){const Q=$('#q');if(a>=q.length){S.err[key]=e;fin(key,Math.max(pts-e*3,5));Q.innerHTML=`<div class="card ok">انجام شد ✓ (خطاها: ${e})</div>`;return}
const o=sh(q[a][1].map((t,i)=>[t,i==0]));
Q.innerHTML=`<div class="card"><b>${q[a][0]}</b><div class="col">${o.map(x=>`<button data-ok="${x[1]?1:0}">${x[0]}</button>`).join('')}</div><div id="m"></div><div class="prog" style="margin-top:8px"><i style="width:${a/q.length*100}%"></i></div></div>`;
Q.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.ok=='1'){a++;n()}else{e++;$('#m').innerHTML='<p class="err">نادرست؛ دوباره فکر کنید.</p>'}})})()}
function ord(key,title,B,n,code,pts){let sel=null,pl=Array(n).fill(null),er=0,m='';const tray=sh(B.map((_,i)=>i));
function d(){$('#v').innerHTML=`<h2>${title}</h2><p class="note">بلوک را انتخاب و در مرحلهٔ درست بگذارید؛ بلوک‌های اضافه را کنار بگذارید. برای برداشتن، بلوک جاگذاری‌شده را بزنید.</p><div class="col">${tray.filter(b=>!pl.includes(b)).map(b=>`<button class="${sel===b?'on':''}" data-b="${b}">${B[b]}</button>`).join('')}</div><div class="card">${pl.map((b,i)=>`<button class="slot ${b!==null?'full':''}" style="width:100%;margin:3px 0;font-size:14px" data-s="${i}">${i+1}) ${b!==null?B[b]:'—'}</button>`).join('')}</div><p>${m}</p>`;
document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{sel=+b.dataset.b;m='';d()});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const i=+b.dataset.s;
if(pl[i]!==null){pl[i]=null;m='بلوک برداشته شد.';return d()}
if(sel===null){m='<span class="err">ابتدا یک بلوک انتخاب کنید.</span>';return d()}
if(sel===i){pl[i]=sel;sel=null;m='<span class="ok">درست ✓</span>';if(pl.every(x=>x!==null)){S.err[key]=er;fin(key,Math.max(pts-er*3,10));m='<span class="ok">برنامه کامل شد ✓</span><div class="mono">'+code+'</div>'}}
else{er++;m='<span class="err">ترتیب یا بلوک نادرست است.</span>'}d()})}
d()}

const PT=[['🔋','باتری لیتیومی','ولتاژ اسمی هر سلول حدود ۳٫۷ ولت (عدد تقریبی). از اتصال کوتاه و ضربه دور نگه دارید.'],['🧠','برد کنترلر','مغز ربات؛ سنسورها را می‌خواند و برنامه را اجرا می‌کند. منطق ۵ ولت (فرض).'],['⚙️','درایور موتور','جریان موتور را از باتری می‌گیرد و با فرمان برد کنترل می‌کند؛ برد مستقیم موتور را نمی‌راند.'],['🛞','موتور DC','با ولتاژ بیشتر سریع‌تر می‌چرخد؛ جهت با تعویض قطبیت عوض می‌شود.'],['👁️','سنسور مادون‌قرمز خط','سطح تیره و روشن را از بازتاب نور تشخیص می‌دهد؛ به آستانه (کالیبراسیون) نیاز دارد.'],['📡','سنسور فراصوت','فاصله را از زمان برگشت صوت می‌سنجد؛ برد کاری حدود ۲ تا ۴۰۰ سانتی‌متر (عدد اسمی تقریبی).'],['🔄','سروو','زاویه را با سیگنال PWM تنظیم می‌کند؛ معمولاً ۰ تا ۱۸۰ درجه.'],['🔘','کلید روشن/خاموش','مسیر مثبت باتری را قطع و وصل می‌کند و در تست ایمنی کمک می‌کند.']];
const seen=new Set();
R.parts=()=>{$('#v').innerHTML=`<h2>شناخت قطعات</h2><p class="note">روی هر قطعه بزنید؛ همه را ببینید تا کامل شود.</p><div class="grid">${PT.map((p,i)=>`<button data-i="${i}">${p[0]}<br><small>${p[1]}</small></button>`).join('')}</div><div class="card" id="pd">یک قطعه انتخاب کنید.</div>`;
document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const p=PT[+b.dataset.i];seen.add(+b.dataset.i);b.classList.add('on');$('#pd').innerHTML=`<b>${p[0]} ${p[1]}</b><br>${p[2]}<p class="note">${seen.size}/${PT.length}</p>`;if(seen.size==PT.length)fin('parts',10)})};

R.safety2=()=>gq('safety2','ایمنی پیشرفته',[['باتری لیتیومی را چگونه نگه دارم؟',['دور از اتصال کوتاه، ضربه و گرما','با آچار فشار بدهم']],['لحیم‌کاری در چه شرایطی؟',['با تهویه و عینک ایمنی','نزدیک صورت و بدون محافظ']],['بعد از کار، هویه…',['خاموش و دور از دسترس باشد','روشن بماند']],['اتصال کوتاه رخ داد؛ اولین کار؟',['فوراً برق را قطع کنم','ادامه دهم تا ببینم']],['هنگام تست چرخ‌ها و سروو…',['دست و سیم‌ها را دور نگه دارم','چرخ را با دست نگه دارم']]],20);

R.code2=()=>ord('code2','برنامه‌نویسی بلوکی ربات ۲',['اندازه‌گیری فاصله با سنسور فراصوت','اگر فاصله ≤ آستانه → موتورها را متوقف کن','سروو را بچرخان و فاصلهٔ چپ و راست را بخوان','به سمت آزادتر بپیچ','در غیر این صورت → مستقیم برو','همیشه به راست بپیچ','صبر کن ۱۰ ثانیه'],5,'while True:\n  d=read_ultrasonic()\n  if d<=TH:\n    stop()\n    l,r=scan_servo()\n    turn(left if l>r else right)\n  else: forward()',30);

R.debug2=()=>gq('debug2','عیب‌یابی پیشرفته',[['موتورها می‌چرخند ولی ربات خیلی کند است. علت محتمل؟',['باتری ضعیف یا افت ولتاژ','سنسور خط تمیز است','نقشهٔ مدار رنگی است']],['برد با وصل‌شدن موتور مدام ریست می‌شود. اقدام؟',['تغذیهٔ موتور را از برد جدا و فیلتر کنم','ولتاژ را بیشتر کنم','برنامه را پاک کنم']],['فراصوت مقادیر پرت می‌دهد. اقدام؟',['چند خوانش را میانگین‌گیری کنم','سروو را بردارم','آستانه را صفر کنم']],['سروو می‌لرزد و داغ می‌شود. علت؟',['تغذیهٔ ضعیف یا مشترک با موتور','سنسور خط کثیف است','کلید خاموش است']],['سنسور خط روی سطح روشن هم «خط» می‌دهد. اقدام؟',['آستانه را کالیبره کنم','موتورها را عوض کنم','باتری را شارژ کنم']],['ربات ۲ قبل از مانع نمی‌ایستد. اول چه چیزی را چک کنم؟',['آستانهٔ فاصله و اتصال Echo/Trig','رنگ شاسی','سرعت اینترنت']]],30);

R.calib=()=>{$('#v').innerHTML=`<h2>کالیبراسیون (سطح حرفه‌ای)</h2><div class="card">بهرهٔ کنترل (قراردادی): <b id="gv">3</b><input id="g" type="range" min="1" max="25" value="3" style="width:100%"><p class="note">هدف: میانگین خطا زیر ۱۰ پیکسل و باتری پایان آزمایش حداقل ۴۰٪. بهرهٔ بالاتر دقیق‌تر ولی پرمصرف‌تر است (مدل ساده).</p></div><div id="track"><div id="line"></div><div id="bot">🤖</div></div><div class="card" id="st"></div><button id="go">اجرا</button><button id="stp">توقف</button>`;
$('#g').oninput=e=>$('#gv').textContent=e.target.value;$('#stp').onclick=()=>clearInterval(tm);
$('#go').onclick=()=>{clearInterval(tm);const g=+$('#g').value,w=$('#track').clientWidth-30;let t=0,x=w/2,bat=100,err=0;
tm=setInterval(()=>{t++;const lx=(50+20*Math.sin(t/30))/100*w,dx=lx-x;x+=Math.max(-1,Math.min(1,dx/20))*g;bat-=.1+g*.02;err+=Math.abs(lx-x);
$('#line').style.left=lx+'px';$('#bot').style.left=x+'px';$('#st').innerHTML=`🔋 ${bat.toFixed(0)}% | خطا: ${Math.abs(lx-x).toFixed(0)} px`;
if(t>=150){clearInterval(tm);const a=err/t,ok=a<10&&bat>=40;$('#st').innerHTML+=`<p class="${ok?'ok':'err'}">میانگین خطا ${a.toFixed(1)} px، باتری ${bat.toFixed(0)}%. ${ok?'کالیبراسیون موفق ✓':a>=10?'ردیابی ضعیف؛ بهره را بیشتر کنید.':'مصرف زیاد؛ بهره را کمتر کنید.'}</p>`;if(ok)fin('calib',30)}},100)}};

const i=steps.findIndex(s=>s[0]=='exam');
steps.splice(i,0,['parts','📦 قطعات'],['safety2','🦺 ایمنی۲'],['code2','💻 برنامه۲'],['debug2','🔍 عیب‌یابی۲'],['calib','🎛️ کالیبره']);
head();
})();
