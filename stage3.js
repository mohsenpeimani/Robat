(()=>{
const st=document.createElement('style');
st.textContent='.tabs{flex-wrap:wrap;overflow:visible}.tabs button{flex:1 0 22%;min-width:0;font-size:12px;padding:8px 2px}#line,#bot{left:50%}#st:empty::before{content:"برای شروع، دکمهٔ شروع را بزنید"}svg g{cursor:pointer}';
document.head.appendChild(st);
const COL=['#f87171','#fb923c','#facc15','#4ade80','#38bdf8','#a78bfa','#f472b6','#e2e8f0'];
const W1={title:'ربات ۱ (خط‌پیرو)',pins:['A0','A1','D5','D6','5V','GND','M+'],nets:[['سنسور چپ OUT','A0'],['سنسور راست OUT','A1'],['درایور IN چپ','D5'],['درایور IN راست','D6'],['سنسورها VCC','5V'],['GND مشترک','GND'],['باتری + (از کلید)','M+']]};
const W2={title:'ربات ۲ (مانع‌گریز)',pins:['D5','D6','D7','D8','D9','5V','GND','M+'],nets:[['Trig فراصوت','D7'],['Echo فراصوت','D8'],['سیگنال سروو','D9'],['درایور IN چپ','D5'],['درایور IN راست','D6'],['VCC سنسور و سروو','5V'],['GND مشترک','GND'],['باتری + (از کلید)','M+']]};
function svg(W,conn,sel){const rows=Math.max(W.nets.length,W.pins.length),H=rows*34+10,y=i=>22+i*34;
return `<svg viewBox="0 0 300 ${H}" width="100%">`+
W.nets.map((t,i)=>conn[i]!=null?`<path d="M118 ${y(i)} C155 ${y(i)},155 ${y(conn[i])},192 ${y(conn[i])}" stroke="${COL[i%8]}" stroke-width="3" fill="none"/>`:'').join('')+
W.nets.map((t,i)=>`<g data-n="${i}"><rect x="4" y="${y(i)-13}" width="114" height="26" rx="6" fill="${sel===i?'#0369a1':'#1e293b'}" stroke="${COL[i%8]}"/><text x="61" y="${y(i)+4}" text-anchor="middle">${t[0]}</text></g>`).join('')+
W.pins.map((t,j)=>`<g data-p="${j}"><rect x="192" y="${y(j)-13}" width="104" height="26" rx="6" fill="#1e293b" stroke="#64748b"/><text x="244" y="${y(j)+4}" text-anchor="middle">${t}</text></g>`).join('')+'</svg>'}
function wire(key,W,pts){let conn=W.nets.map(()=>null),sel=null,er=0,m='';
function d(){$('#v').innerHTML=`<h2>سیم‌کشی ${W.title}</h2><p class="note">یک سیم را از ستون چپ انتخاب کنید، سپس پایهٔ درست را در ستون راست بزنید. برای جداکردن، سیم وصل‌شده را بزنید.</p>${svg(W,conn,sel)}<p>${m}</p><div>اتصال‌ها: ${conn.filter(x=>x!=null).length}/${W.nets.length} | خطاها: ${er}</div>`;
document.querySelectorAll('[data-n]').forEach(g=>g.onclick=()=>{const i=+g.dataset.n;if(conn[i]!=null){conn[i]=null;m='سیم جدا شد.';sel=null}else{sel=i;m=''}d()});
document.querySelectorAll('[data-p]').forEach(g=>g.onclick=()=>{const j=+g.dataset.p;if(sel===null){m='<span class="err">ابتدا یک سیم را انتخاب کنید.</span>';return d()}
if(W.pins[j]==W.nets[sel][1]){conn[sel]=j;sel=null;m='<span class="ok">اتصال درست ✓</span>';if(conn.every(x=>x!=null)){S.err[key]=er;fin(key,Math.max(pts-er*3,10));m='<span class="ok">سیم‌کشی کامل شد ✓</span>'}}else{er++;m='<span class="err">اتصال نادرست؛ این پایه مناسب این سیم نیست.</span>'}d()})}
d()}
window.RW.wire=wire;R.wire=()=>wire('wire',W1,30);
R.r2wire=()=>wire('r2wire',W2,30);
R.diagram=()=>{let w=W1;function d(){const conn=w.nets.map(n=>w.pins.indexOf(n[1]));
$('#v').innerHTML=`<h2>دیاگرام سیم‌کشی</h2><div class="grid"><button class="${w==W1?'on':''}" id="a">ربات ۱</button><button class="${w==W2?'on':''}" id="b">ربات ۲</button></div>${svg(w,conn,null)}<div class="card note">هر رنگ یک سیم است: سمت چپ منبع سیگنال یا برق، سمت راست پایهٔ مقصد روی برد یا درایور. شمارهٔ پایه‌ها و ولتاژها فرضی‌اند و باید با دیتاشیت قطعهٔ واقعی تطبیق داده شوند.</div>`;
$('#a').onclick=()=>{w=W1;d()};$('#b').onclick=()=>{w=W2;d()};fin('diagram',10)}d()};
head();
})();
