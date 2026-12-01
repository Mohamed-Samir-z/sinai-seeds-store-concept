const WA='201000000000'; // رقم واتساب العميل: يتبدّل قبل التسليم النهائي
const A={
tomato:'<circle cx="50" cy="56" r="30" fill="#e0452f"/><ellipse cx="42" cy="46" rx="8" ry="5" fill="#fff" opacity=".25"/><path d="M50 28l-8 6 8-2 8 2zM50 26v-8" stroke="#2f8a3e" stroke-width="5" fill="#2f8a3e"/>',
cucumber:'<rect x="18" y="38" width="64" height="24" rx="12" fill="#3f9a45" transform="rotate(-25 50 50)"/><g stroke="#8fd08a" stroke-width="2" transform="rotate(-25 50 50)"><path d="M32 44v12M44 42v16M56 42v16M68 44v12"/></g>',
pepper:'<path d="M36 30c-12 4-14 40-4 56 6 8 16-6 18-18 2-14 0-34-14-38z" fill="#e8892b"/><path d="M40 28c4-4 10-4 14 0l-2-10h-6z" fill="#2f8a3e"/><ellipse cx="38" cy="54" rx="3" ry="14" fill="#fff" opacity=".25"/>',
eggplant:'<path d="M60 26c16 6 18 30 6 50-8 12-26 14-28-2-2-16 10-30 22-48z" fill="#6a2e87"/><path d="M60 26c-6-6-14-4-16 2 6 0 10 2 12 6z" fill="#2f8a3e"/><ellipse cx="50" cy="60" rx="4" ry="14" fill="#fff" opacity=".2" transform="rotate(20 50 60)"/>',
watermelon:'<path d="M12 44a38 38 0 0076 0z" fill="#2f8a3e"/><path d="M18 44a32 32 0 0064 0z" fill="#e8454f"/><g fill="#222"><ellipse cx="36" cy="54" rx="2" ry="3.5"/><ellipse cx="50" cy="60" rx="2" ry="3.5"/><ellipse cx="64" cy="54" rx="2" ry="3.5"/></g>',
corn:'<path d="M50 14c14 8 18 30 12 52-2 8-22 8-24 0-6-22-2-44 12-52z" fill="#f2c230"/><g fill="#d89e10"><circle cx="44" cy="34" r="3"/><circle cx="56" cy="34" r="3"/><circle cx="42" cy="48" r="3"/><circle cx="50" cy="48" r="3"/><circle cx="58" cy="48" r="3"/><circle cx="44" cy="62" r="3"/><circle cx="56" cy="62" r="3"/></g><path d="M50 90C30 80 28 56 38 52c-2 16 4 28 12 38zM50 90c20-10 22-34 12-38 2 16-4 28-12 38z" fill="#4aa850"/>',
wheat:'<path d="M50 90V32" stroke="#c9961f" stroke-width="4"/><g fill="#e6b53a"><ellipse cx="42" cy="30" rx="5" ry="9" transform="rotate(-25 42 30)"/><ellipse cx="58" cy="30" rx="5" ry="9" transform="rotate(25 58 30)"/><ellipse cx="41" cy="46" rx="5" ry="9" transform="rotate(-25 41 46)"/><ellipse cx="59" cy="46" rx="5" ry="9" transform="rotate(25 59 46)"/><ellipse cx="41" cy="62" rx="5" ry="9" transform="rotate(-25 41 62)"/><ellipse cx="59" cy="62" rx="5" ry="9" transform="rotate(25 59 62)"/><ellipse cx="50" cy="18" rx="5" ry="10"/></g>',
onion:'<path d="M50 20c4 10 28 16 28 40a28 24 0 01-56 0c0-24 24-30 28-40z" fill="#b5547a"/><path d="M50 24c-8 14-10 40-6 56M50 24c8 14 10 40 6 56" stroke="#d98aa9" stroke-width="2" fill="none"/><path d="M50 22v-10" stroke="#6ab04c" stroke-width="5"/>',
carrot:'<path d="M70 22c6 6 4 14-2 20L34 84c-4 6-10 2-8-4l14-40c4-12 20-20 30-18z" fill="#ee7d22"/><path d="M60 24l12-12M66 30l16-8M56 20l2-14" stroke="#3f9a45" stroke-width="5" fill="none"/>',
lettuce:'<circle cx="50" cy="52" r="32" fill="#5cb85c"/><path d="M50 84C30 60 36 36 50 22c14 14 20 38 0 62zM22 56c12-4 20-2 28 10M78 56c-12-4-20-2-28 10" stroke="#a9e5a0" stroke-width="3" fill="none"/>',
melon:'<circle cx="50" cy="54" r="32" fill="#e8d36a"/><g stroke="#c4ad3a" stroke-width="2" fill="none"><path d="M50 22c-14 12-14 52 0 64M50 22c14 12 14 52 0 64M20 44h60M20 66h60"/></g>',
mint:'<path d="M50 90V40" stroke="#2f8a3e" stroke-width="4"/><g fill="#4aa850"><ellipse cx="38" cy="38" rx="14" ry="8" transform="rotate(-30 38 38)"/><ellipse cx="62" cy="38" rx="14" ry="8" transform="rotate(30 62 38)"/><ellipse cx="38" cy="60" rx="14" ry="8" transform="rotate(-30 38 60)"/><ellipse cx="62" cy="60" rx="14" ry="8" transform="rotate(30 62 60)"/><ellipse cx="50" cy="24" rx="8" ry="14"/></g>',
clover:'<path d="M50 90V54" stroke="#2f8a3e" stroke-width="4"/><g fill="#6bbf5a"><circle cx="38" cy="42" r="14"/><circle cx="62" cy="42" r="14"/><circle cx="50" cy="26" r="14"/><circle cx="50" cy="48" r="12" fill="#4aa850"/></g>'};
const art=t=>`<svg viewBox="0 0 100 100">${A[t]}</svg>`;
const CATS=[
 {id:'all',n:'جميع الأصناف',i:null},
 {id:'veg',n:'بذور خضار',i:'tomato',bg:'#fdeae6'},
 {id:'fruit',n:'فاكهة وبطيخ',i:'watermelon',bg:'#fde9ec'},
 {id:'field',n:'محاصيل حقلية',i:'wheat',bg:'#fbf1d4'},
 {id:'herb',n:'أعشاب وأعلاف',i:'mint',bg:'#e3f4df'}];
const P=[
 {id:1,n:'طماطم صنف سيناء ٢٠٢٥',c:'veg',i:'tomato',bg:'#fdeae6',p:[{s:'١٠ جم',v:60},{s:'٥٠ جم',v:260},{s:'٢٥٠ جم',v:1150}],t:'هجين مقاوم للحرارة، ثمار كبيرة متماسكة. مناسب للصوبات والأرض المكشوفة.',inf:['٦٥-٧٥ يوم','حرارة عالية']},
 {id:2,n:'خيار بلدي هجين',c:'veg',i:'cucumber',bg:'#e4f4e2',p:[{s:'١٠ جم',v:55},{s:'٥٠ جم',v:240}],t:'خيار طويل أخضر غامق، محصول مبكر ومنتظم، مناسب للأنفاق والصوب.',inf:['٤٥-٥٥ يوم','صوب وأنفاق']},
 {id:3,n:'فلفل رومي حلو',c:'veg',i:'pepper',bg:'#fdf0df',p:[{s:'١٠ جم',v:70},{s:'٥٠ جم',v:310}],t:'ثمار مكعبة سميكة اللحم، لون أحمر زاهي عند النضج، تحمّل جيد للملوحة.',inf:['٧٠-٨٠ يوم','تحمل ملوحة']},
 {id:4,n:'باذنجان أسود طويل',c:'veg',i:'eggplant',bg:'#efe5f5',p:[{s:'١٠ جم',v:45},{s:'٥٠ جم',v:200}],t:'ثمار لامعة بدون أشواك، إنتاج غزير على مدار الموسم.',inf:['٧٠ يوم','أرض مكشوفة']},
 {id:5,n:'بطيخ جيزة بدون بذور تقريبًا',c:'fruit',i:'watermelon',bg:'#fde9ec',p:[{s:'٥٠ جم',v:150},{s:'٥٠٠ جم',v:1300}],t:'ثمار مستديرة حلوة (بريكس عالي)، لب أحمر مقرمش، تتحمل الشحن.',inf:['٨٠-٩٠ يوم','تربة رملية']},
 {id:6,n:'كانتلوب عسلي',c:'fruit',i:'melon',bg:'#faf3cf',p:[{s:'١٠ جم',v:95},{s:'١٠٠ جم',v:800}],t:'رائحة قوية وحلاوة عالية، قشرة شبكية، مناسب للتصدير المحلي.',inf:['٧٥ يوم','ري بالتنقيط']},
 {id:7,n:'ذرة شامية صفراء',c:'field',i:'corn',bg:'#fcf3cf',p:[{s:'١ كجم',v:90},{s:'٥ كجم',v:410},{s:'٢٥ كجم',v:1900}],t:'هجين عالي المحصول، ساق قوية تقاوم الرقاد، حبوب عميقة صفراء.',inf:['١١٠ يوم','أرض مكشوفة']},
 {id:8,n:'قمح مبكر مقاوم للصدأ',c:'field',i:'wheat',bg:'#fbf1d4',p:[{s:'١٠ كجم',v:380},{s:'٥٠ كجم',v:1800}],t:'تقاوي معتمدة، تتحمل الجفاف وتناسب الأراضي الصحراوية الجديدة.',inf:['١٣٠ يوم','أراضي جديدة']},
 {id:9,n:'بصل أحمر جيزة',c:'field',i:'onion',bg:'#f7e4ec',p:[{s:'١٠٠ جم',v:120},{s:'١ كجم',v:1050}],t:'أبصال متوسطة الحجم، قابلة للتخزين، لون أحمر موحّد.',inf:['١٢٠ يوم','تخزين طويل']},
 {id:10,n:'جزر أحمر طويل',c:'veg',i:'carrot',bg:'#fdeedd',p:[{s:'١٠٠ جم',v:60},{s:'٥٠٠ جم',v:270}],t:'جذور مستقيمة حلوة، لون برتقالي غامق، مناسبة للتربة الخفيفة.',inf:['٩٠ يوم','تربة خفيفة']},
 {id:11,n:'خس رومي أخضر',c:'veg',i:'lettuce',bg:'#e5f5e2',p:[{s:'٢٥ جم',v:35},{s:'١٠٠ جم',v:120}],t:'رؤوس مقرمشة سريعة النمو، تتحمل البرودة الخفيفة.',inf:['٥٠ يوم','موسم شتوي']},
 {id:12,n:'نعناع وريحان أعشاب',c:'herb',i:'mint',bg:'#e3f4df',p:[{s:'٥ جم',v:25},{s:'٥٠ جم',v:190}],t:'أعشاب عطرية سهلة الزراعة، تصلح للمزارع الصغيرة وللمنزل.',inf:['٣٠-٤٥ يوم','سهل']},
 {id:13,n:'برسيم حجازي',c:'herb',i:'clover',bg:'#e4f4de',p:[{s:'٥ كجم',v:340},{s:'٢٥ كجم',v:1600}],t:'علف أخضر عالي البروتين، قطع متعدد، يتحمل الملوحة المتوسطة.',inf:['٤٥ يوم للقطعة','متعدد القطع']}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>n.toLocaleString('ar-EG')+' ج.م';
let cart=JSON.parse(localStorage.getItem('sc')||'[]'),cat='all',query='';
const save=()=>{localStorage.setItem('sc',JSON.stringify(cart));renderCartBadge()};
function catHTML(){return CATS.map(c=>c.i?`<div class="cat ${c.id===cat?'on':''}" data-c="${c.id}"><div class="t" style="background:${c.bg}">${art(c.i)}</div>${c.n}</div>`:`<div class="cat ${c.id===cat?'on':''}" data-c="all"><div class="t all"><svg viewBox="0 0 24 24" style="stroke:none;fill:#1c7a4a;width:34px;height:34px"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg></div>${c.n}</div>`).join('')}
function card(p,k){return `<article class="p" data-id="${p.id}" style="animation-delay:${k*40}ms"><div class="im" style="background:${p.bg}">${art(p.i)}<span class="bd">${CATS.find(c=>c.id===p.c).n}</span></div><h3>${p.n}</h3><small>ابتداءً من ${p.p[0].s}</small><div class="ft"><span class="price">${fmt(p.p[0].v)}</span><button class="add" data-add="${p.id}" aria-label="أضف للسلة"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><path d="M12 8v4M10 10h4"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg></button></div></article>`}
function render(){
 $('#catsRow').innerHTML=catHTML();$('#catsRow2').innerHTML=catHTML();
 $('#featured').innerHTML=P.slice(0,6).map(card).join('');
 const l=P.filter(p=>(cat==='all'||p.c===cat)&&(!query||(p.n+p.t).includes(query)));
 $('#list').innerHTML=l.map(card).join('');$('#empty').hidden=l.length>0;
 $('#catTitle').textContent=CATS.find(c=>c.id===cat).n;$('#catCnt').textContent=l.length+' منتج متاح';
}
function renderCartBadge(){const n=cart.reduce((a,b)=>a+b.q,0);['#cartCnt','#cartCnt2'].forEach(s=>{$(s).hidden=!n;$(s).textContent=n})}
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,1600)}
function addItem(id,si){const p=P.find(x=>x.id==id),s=p.p[si||0];const k=cart.find(x=>x.id==id&&x.si==(si||0));k?k.q++:cart.push({id:p.id,si:si||0,q:1});save();toast('اتضافت للسلة ✓')}
function go(v){$$('.view').forEach(e=>e.hidden=e.id!=='v-'+v);$$('.bar [data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===v));scrollTo({top:0});closeAll()}
function closeAll(){['#scrim','#cartSheet','#prodSheet'].forEach(s=>$(s).hidden=true)}
function openCart(){closeAll();const box=$('#cartItems');
 if(!cart.length)box.innerHTML='<p class="empty">السلة فاضية. ضيف بذورك الأول.</p>';
 else box.innerHTML=cart.map((c,i)=>{const p=P.find(x=>x.id==c.id),s=p.p[c.si];return `<div class="ci"><div class="th" style="background:${p.bg}">${art(p.i)}</div><div class="nm">${p.n}<small>${s.s} · ${fmt(s.v)}</small></div><div class="qty"><button data-q="${i}" data-d="1">+</button><b>${c.q}</b><button data-q="${i}" data-d="-1">−</button></div></div>`}).join('');
 $('#cartTot').textContent=fmt(cart.reduce((a,c)=>a+P.find(x=>x.id==c.id).p[c.si].v*c.q,0));
 $('#scrim').hidden=false;$('#cartSheet').hidden=false}
function openProd(id){closeAll();const p=P.find(x=>x.id==id);let si=0;
 const draw=()=>{$('#prodBody').innerHTML=`<div class="pd"><div class="pd-im" style="background:${p.bg}">${art(p.i)}</div><h3>${p.n}</h3><p>${p.t}</p><div class="spec"><div>مدة النمو<b>${p.inf[0]}</b></div><div>مناسب لـ<b>${p.inf[1]}</b></div></div><b style="font-size:13px">اختار العبوة</b><div class="opts">${p.p.map((o,k)=>`<button class="opt ${k===si?'on':''}" data-o="${k}">${o.s}</button>`).join('')}</div><button class="cta full" data-pa>إضافة للطلب · ${fmt(p.p[si].v)}</button></div>`;
  $$('#prodBody [data-o]').forEach(b=>b.onclick=()=>{si=+b.dataset.o;draw()});$('#prodBody [data-pa]').onclick=()=>{addItem(p.id,si);closeAll()}};
 draw();$('#scrim').hidden=false;$('#prodSheet').hidden=false}
document.addEventListener('click',e=>{
 const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go);return}
 const c=e.target.closest('.cat');if(c){cat=c.dataset.c;render();if($('#v-home').hidden===false)go('cats');return}
 const a=e.target.closest('[data-add]');if(a){e.stopPropagation();addItem(a.dataset.add);return}
 const p=e.target.closest('.p');if(p){openProd(p.dataset.id);return}
 const q=e.target.closest('[data-q]');if(q){const i=+q.dataset.q;cart[i].q+=+q.dataset.d;if(cart[i].q<=0)cart.splice(i,1);save();openCart();return}
 if(e.target.closest('#cartTop,#cartNav'))openCart();
 if(e.target.id==='scrim'||e.target.id==='closeCart')closeAll();
});
['#q','#q2'].forEach(s=>$(s).addEventListener('input',e=>{query=e.target.value.trim();render();if($('#v-cats').hidden)go('cats');$('#q2').value=query;$('#q2').focus()}));
$('#askWa').href=`https://wa.me/${WA}?text=${encodeURIComponent('أهلاً، محتاج ترشيح صنف بذور مناسب لأرضي')}`;
$('#checkout').onclick=()=>{if(!cart.length)return toast('السلة فاضية');
 const lines=cart.map(c=>{const p=P.find(x=>x.id==c.id),s=p.p[c.si];return `• ${p.n} (${s.s}) × ${c.q}`}).join('\n');
 const tot=cart.reduce((a,c)=>a+P.find(x=>x.id==c.id).p[c.si].v*c.q,0);
 const o=JSON.parse(localStorage.getItem('so')||'[]');o.unshift({d:new Date().toLocaleDateString('ar-EG'),n:cart.length,t:tot});localStorage.setItem('so',JSON.stringify(o));
 open(`https://wa.me/${WA}?text=${encodeURIComponent('طلب جديد من بذرة سيناء:\n'+lines+'\nالإجمالي التقريبي: '+tot+' ج.م')}`,'_blank');cart=[];save();closeAll();drawOrders()};
function drawOrders(){const o=JSON.parse(localStorage.getItem('so')||'[]');$('#orderList').innerHTML=o.map(x=>`<div class="ci"><div class="nm">طلب بتاريخ ${x.d}<small>${x.n} صنف · ${fmt(x.t)}</small></div></div>`).join('')}
render();renderCartBadge();drawOrders();
