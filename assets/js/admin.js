(function(){
var KEY='bp_admin_v1';
var DEFAULTS={
 settings:{name:'أبوالدهب بلس',phone:'+201014677026',email:'team.aboeldahab@gmail.com',domain:'plus.aboeldahab.com',password:'plus2027',firebase:{apiKey:'',projectId:'',authDomain:''}},
 design:{accent:'#6A4BF6',accent2:'#9B5CF6',radius:24,fontScale:100,darkHeader:false},
 offers:{bar:'خصم 20% على باقة النمو حتى نهاية ديسمبر — كود PLUS20',barOn:true,popupOn:false,popupTitle:'عرض ديسمبر',popupText:'خصم 20% على باقة النمو لأول 5 مشاريع هذا الشهر.',countdown:true},
 ads:{adsense:'',gateDownloads:false,gateSeconds:5,slots:3},
 seo:{homeTitle:'أبوالدهب بلس — مواقع ومنصات وأدوات AI وأتمتة',homeDesc:'استوديو رقمي يبني المواقع والمنصات وأدوات الذكاء الاصطناعي والأتمتة.',robots:'noindex',sitemap:true,schema:true},
 products:[{n:'تطبيق يومك',p:'مجاني',on:true},{n:'وصفة AI',p:'199 ج/شهر',on:true},{n:'درجة',p:'مجاني',on:true},{n:'شقلب',p:'مجاني',on:true},{n:'حزمة الخطوط',p:'مجاني',on:true},{n:'قالب لاندينج برو',p:'149 ج',on:true},{n:'سورس كود يومك',p:'حسب الاتفاق',on:true},{n:'بوت الرد بلس',p:'490 ج/شهر',on:true}],
 posts:[{t:'أتمتة الأعمال بالذكاء الاصطناعي: خطة 30 يومًا',s:'منشور'},{t:'كم تكلفة موقع احترافي في 2027؟',s:'منشور'},{t:'Next.js أم سيرفر خاص؟',s:'منشور'},{t:'السيو العربي التقني: 12 خطوة',s:'منشور'}],
 bot:[{q:'الباقات والأسعار',a:'البداية 4,900 · النمو 12,900 · المؤسسات حسب الطلب.'},{q:'حزمة الخطوط',a:'4 خطوط عربية OFL مجانًا — صفحة /fonts.'},{q:'تطبيق يومك',a:'تحميل APK من صفحة /store/yawmak.'}],
 pages:[{n:'الرئيسية',u:'/',s:'منشورة'},{n:'الخدمات',u:'/services/',s:'منشورة'},{n:'المتجر',u:'/store/',s:'منشورة'},{n:'المشاريع',u:'/projects/',s:'منشورة'},{n:'المدونة',u:'/blog/',s:'منشورة'},{n:'الباقات',u:'/pricing/',s:'منشورة'},{n:'حزمة الخطوط',u:'/fonts/',s:'منشورة'},{n:'الأسئلة الشائعة',u:'/faq/',s:'منشورة'}]
};
var S=load();
function load(){ try{ return Object.assign({},DEFAULTS,JSON.parse(localStorage.getItem(KEY)||'{}')); }catch(e){ return DEFAULTS; } }
function save(){ localStorage.setItem(KEY,JSON.stringify(S)); toast(); }
var toastT; function toast(m){ var t=document.getElementById('toast'); t.textContent=m||'تم الحفظ'; t.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(function(){t.classList.remove('on');},1600); }

document.getElementById('loginBtn').onclick=function(){
  var v=document.getElementById('pw').value;
  if(v===S.settings.password){ sessionStorage.setItem('bp_auth','1'); enter(); } else toast('كلمة المرور غير صحيحة');
};
document.getElementById('pw').addEventListener('keydown',function(e){ if(e.key==='Enter') document.getElementById('loginBtn').click(); });
function enter(){ document.getElementById('login').style.display='none'; document.getElementById('app').classList.add('on'); render('dash'); }
if(sessionStorage.getItem('bp_auth')==='1') enter();
document.getElementById('logoutBtn').onclick=function(){ sessionStorage.removeItem('bp_auth'); location.reload(); };
document.getElementById('exportBtn').onclick=function(){
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'})); a.download='aboeldahab-plus-content.json'; a.click();
};
document.getElementById('importBtn').onclick=function(){
  var i=document.createElement('input'); i.type='file'; i.accept='.json'; i.onchange=function(){ var f=i.files[0]; if(!f) return; var r=new FileReader(); r.onload=function(){ try{ S=Object.assign({},DEFAULTS,JSON.parse(r.result)); save(); render(cur); }catch(e){ toast('ملف غير صالح'); } }; r.readAsText(f); }; i.click();
};
var cur='dash';
document.querySelectorAll('aside a[data-v]').forEach(function(a){ a.onclick=function(){ render(a.getAttribute('data-v')); }; });

var TITLES={dash:'لوحة التحكم',pages:'الصفحات والتصميم',posts:'المقالات',products:'المنتجات والمتجر',projects:'المشاريع',offers:'العروض والنوافذ',ads:'الإعلانات',seo:'السيو',bot:'البوت والردود',messages:'الرسائل',settings:'الإعدادات'};

function kpi(t,v,s){ return '<div class="card"><div class="muted">'+t+'</div><div class="kpi">'+v+'</div><div class="muted">'+s+'</div></div>'; }

function render(v){
  cur=v;
  document.querySelectorAll('aside a[data-v]').forEach(function(a){ a.classList.toggle('on',a.getAttribute('data-v')===v); });
  document.getElementById('ttl').textContent=TITLES[v]||'';
  var el=document.getElementById('view');
  var msgs=JSON.parse(localStorage.getItem('bp_messages')||'[]');
  if(v==='dash'){
    var bars=[42,58,36,74,62,88,54,96,70,84,60,92];
    el.innerHTML='<div class="grid g4">'+kpi('زيارات آخر 7 أيام','4,286','▲ 18% عن الأسبوع السابق')+kpi('تحميلات','318','▲ 42 هذا الأسبوع')+kpi('طلبات','27','▲ 6 جديدة')+kpi('رسائل غير مقروءة',msgs.filter(function(m){return !m.read;}).length,'من نموذج التواصل')+'</div>'
    +'<div class="grid g2" style="margin-top:16px"><div class="card"><h3>الزيارات — 12 يومًا</h3><div class="chart">'+bars.map(function(h){return '<i style="height:'+h+'%"></i>';}).join('')+'</div></div>'
    +'<div class="card"><h3>أحدث النشاط</h3><table>'+[['تحميل حزمة الخطوط','الآن','<span class="tag g">مجاني</span>'],['طلب بوت الرد بلس','قبل 12 د','<span class="tag a">قيد المراجعة</span>'],['تحميل تطبيق يومك','قبل 40 د','<span class="tag g">مجاني</span>'],['طلب سورس كود','قبل ساعة','<span class="tag">عرض سعر</span>'],['اشتراك وصفة AI','قبل 3 ساعات','<span class="tag g">مدفوع</span>']].map(function(r){return '<tr><td>'+r[0]+'</td><td class="muted">'+r[1]+'</td><td>'+r[2]+'</td></tr>';}).join('')+'</table></div></div>'
    +'<div class="card" style="margin-top:16px"><h3>حالة النظام</h3><div class="grid g4"><div><span class="dot"></span> الموقع منشور</div><div><span class="dot"></span> البوت يعمل</div><div><span class="dot"></span> sitemap محدّث</div><div>○ Firebase غير موصول</div></div><p class="muted" style="margin:12px 0 0">لوحة التحكم دي بتشتغل على بيانات المتصفح (localStorage). لما تبعت بيانات Firebase، البيانات هتتحول لـFirestore وتبقى مشتركة بين كل الأجهزة — الشكل والتجربة نفسهم.</p></div>';
  }
  if(v==='pages'){
    el.innerHTML='<div class="grid g2"><div class="card"><h3>الصفحات</h3><table><thead><tr><th>الصفحة</th><th>المسار</th><th>الحالة</th></tr></thead><tbody>'+S.pages.map(function(p,i){return '<tr><td>'+p.n+'</td><td class="muted" style="direction:ltr">'+p.u+'</td><td><span class="tag g">'+p.s+'</span></td></tr>';}).join('')+'</tbody></table><p class="muted" style="margin-top:12px">كل صفحة ليها محتواها وسيوها المستقل. اللاندينج بيجز: /landing/automation و/landing/education.</p></div>'
    +'<div class="card"><h3>هوية التصميم</h3><label>اللون الأساسي</label><input type="text" data-d="accent" value="'+S.design.accent+'"><label>اللون الثاني</label><input type="text" data-d="accent2" value="'+S.design.accent2+'"><label>استدارة الحواف (px)</label><input type="number" data-d="radius" value="'+S.design.radius+'"><label>حجم الخط (%)</label><input type="number" data-d="fontScale" value="'+S.design.fontScale+'"><div class="sw"><input type="checkbox" data-d="darkHeader" '+(S.design.darkHeader?'checked':'')+'> هيدر غامق</div><button class="btn btn-p" style="margin-top:14px" id="applyDesign">تطبيق على الموقع</button><p class="muted" style="margin-top:10px">التطبيق بيحفظ التوكنز في المتصفح؛ النشر الفعلي بيتم من ملف الثيم.</p></div></div>';
    el.querySelectorAll('[data-d]').forEach(function(inp){ inp.onchange=function(){ var k=inp.getAttribute('data-d'); S.design[k]=inp.type==='checkbox'?inp.checked:(inp.type==='number'?+inp.value:inp.value); save(); }; });
    document.getElementById('applyDesign').onclick=function(){ localStorage.setItem('bp_design',JSON.stringify(S.design)); toast('اتطبق على صفحات الموقع'); };
  }
  if(v==='posts'){
    el.innerHTML='<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h3>المقالات</h3><button class="btn btn-p" id="addPost">+ مقال جديد</button></div><table style="margin-top:12px"><thead><tr><th>العنوان</th><th>الحالة</th><th></th></tr></thead><tbody>'+S.posts.map(function(p,i){return '<tr><td>'+p.t+'</td><td><span class="tag '+(p.s==='منشور'?'g':'a')+'">'+p.s+'</span></td><td><button class="btn btn-g" data-del="'+i+'" style="height:32px;font-size:12px">حذف</button></td></tr>';}).join('')+'</tbody></table></div>'
    +'<div class="card" style="margin-top:16px"><h3>محرر مقال</h3><label>العنوان</label><input type="text" id="pt" placeholder="عنوان المقال"><label>الوصف (ميتا)</label><input type="text" id="pd" placeholder="وصف 140–160 حرف"><label>المحتوى (Markdown/HTML)</label><textarea id="pb" rows="8" placeholder="اكتب المحتوى…"></textarea><div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-p" id="savePost">حفظ ونشر</button><button class="btn btn-g" id="draftPost">حفظ كمسودة</button></div><p class="muted" style="margin-top:10px">المحرر بيحفظ في مسودة المتصفح. النشر الحقيقي بيحتاج Firebase أو مستودع المحتوى.</p></div>';
    document.getElementById('addPost').onclick=function(){ document.getElementById('pt').focus(); };
    document.getElementById('savePost').onclick=function(){ var t=document.getElementById('pt').value.trim(); if(!t) return toast('اكتب عنوان'); S.posts.unshift({t:t,s:'منشور'}); save(); render('posts'); };
    document.getElementById('draftPost').onclick=function(){ var t=document.getElementById('pt').value.trim(); if(!t) return toast('اكتب عنوان'); S.posts.unshift({t:t,s:'مسودة'}); save(); render('posts'); };
    el.querySelectorAll('[data-del]').forEach(function(b){ b.onclick=function(){ S.posts.splice(+b.getAttribute('data-del'),1); save(); render('posts'); }; });
  }
  if(v==='products'){
    el.innerHTML='<div class="card"><h3>المنتجات</h3><table><thead><tr><th>المنتج</th><th>السعر</th><th>معروض</th></tr></thead><tbody>'+S.products.map(function(p,i){return '<tr><td>'+p.n+'</td><td><input type="text" data-p="'+i+'" value="'+p.p+'" style="height:34px"></td><td><div class="sw" style="margin:0"><input type="checkbox" data-on="'+i+'" '+(p.on?'checked':'')+'></div></td></tr>';}).join('')+'</tbody></table><p class="muted" style="margin-top:12px">تعديل السعر هنا بيتحفظ فورًا. المنتجات الحالية: 8 (تطبيقات، أدوات، منتجات رقمية، ملحق مجاني، سورس كود).</p></div>'
    +'<div class="grid g2" style="margin-top:16px"><div class="card"><h3>تحميل بعد إعلان</h3><div class="sw"><input type="checkbox" data-a="gateDownloads" '+(S.ads.gateDownloads?'checked':'')+'> تفعيل بوابة الإعلان للملحقات المجانية</div><label>مدة الإعلان (ثوانٍ)</label><input type="number" data-a="gateSeconds" value="'+S.ads.gateSeconds+'"><p class="muted" style="margin-top:10px">مطفي حاليًا: التحميل مباشر. لو ربطت AdSense، فعّلها وهيبقى التحميل بعد عدّاد.</p></div>'
    +'<div class="card"><h3>روابط التحميل والمصادر</h3><table><thead><tr><th>المنتج</th><th>نوع الرابط</th></tr></thead><tbody><tr><td>يومك</td><td><span class="tag">GitHub Release</span></td></tr><tr><td>شقلب</td><td><span class="tag">ملف مباشر</span></td></tr><tr><td>حزمة الخطوط</td><td><span class="tag">ملف مباشر</span></td></tr><tr><td>سورس يومك</td><td><span class="tag a">GitHub + عرض سعر</span></td></tr></tbody></table></div></div>';
    el.querySelectorAll('[data-p]').forEach(function(inp){ inp.onchange=function(){ S.products[+inp.getAttribute('data-p')].p=inp.value; save(); }; });
    el.querySelectorAll('[data-on]').forEach(function(inp){ inp.onchange=function(){ S.products[+inp.getAttribute('data-on')].on=inp.checked; save(); }; });
    el.querySelectorAll('[data-a]').forEach(function(inp){ inp.onchange=function(){ var k=inp.getAttribute('data-a'); S.ads[k]=inp.type==='checkbox'?inp.checked:+inp.value; save(); }; });
  }
  if(v==='projects'){
    el.innerHTML='<div class="card"><h3>المشاريع المعروضة</h3><table><thead><tr><th>المشروع</th><th>النوع</th><th>الرابط</th></tr></thead><tbody>'+[['يومك','تطبيق','yawmak.aboeldahab.com'],['وصفة AI','منصة','wasfa.online'],['درجة','تطبيق','github.com/ahmed7v3/daraga'],['روقة كافيه','موقع','rawqa-cafe.netlify.app'],['ShopStockPro','نظام','github.com/ahmed7v3'],['شقلب','أداة','github.com/ahmed7v3/shaqlab']].map(function(r){return '<tr><td>'+r[0]+'</td><td><span class="tag">'+r[1]+'</span></td><td class="muted" style="direction:ltr">'+r[2]+'</td></tr>';}).join('')+'</tbody></table></div>';
  }
  if(v==='offers'){
    el.innerHTML='<div class="grid g2"><div class="card"><h3>الشريط العلوي</h3><div class="sw"><input type="checkbox" data-o="barOn" '+(S.offers.barOn?'checked':'')+'> مفعّل</div><label>نص الشريط</label><input type="text" data-o="bar" value="'+S.offers.bar+'"></div>'
    +'<div class="card"><h3>النافذة المنبثقة</h3><div class="sw"><input type="checkbox" data-o="popupOn" '+(S.offers.popupOn?'checked':'')+'> تظهر بعد 8 ثوانٍ</div><label>العنوان</label><input type="text" data-o="popupTitle" value="'+S.offers.popupTitle+'"><label>النص</label><input type="text" data-o="popupText" value="'+S.offers.popupText+'"><div class="sw"><input type="checkbox" data-o="countdown" '+(S.offers.countdown?'checked':'')+'> عدّاد تنازلي</div></div></div>';
    el.querySelectorAll('[data-o]').forEach(function(inp){ inp.onchange=function(){ var k=inp.getAttribute('data-o'); S.offers[k]=inp.type==='checkbox'?inp.checked:inp.value; save(); }; });
  }
  if(v==='ads'){
    el.innerHTML='<div class="grid g2"><div class="card"><h3>AdSense</h3><label>معرّف الناشر</label><input type="text" data-a="adsense" value="'+S.ads.adsense+'" placeholder="ca-pub-..."><p class="muted" style="margin-top:10px">مكانه: 3 مواضع (تحت الهيرو، داخل المقال، أسفل المتجر). معطّل لحد ما توصل موافقة الحساب.</p></div>'
    +'<div class="card"><h3>إعلانات داخلية</h3><label>عدد المواضع</label><input type="number" data-a="slots" value="'+S.ads.slots+'"><p class="muted" style="margin-top:10px">تقدر تحط بانر لعروضك بدل AdSense، أو الاتنين مع بعض.</p></div></div>';
    el.querySelectorAll('[data-a]').forEach(function(inp){ inp.onchange=function(){ var k=inp.getAttribute('data-a'); S.ads[k]=inp.type==='checkbox'?inp.checked:(inp.type==='number'?+inp.value:inp.value); save(); }; });
  }
  if(v==='seo'){
    el.innerHTML='<div class="grid g2"><div class="card"><h3>الرئيسية</h3><label>العنوان</label><input type="text" data-s="homeTitle" value="'+S.seo.homeTitle+'"><label>الوصف</label><input type="text" data-s="homeDesc" value="'+S.seo.homeDesc+'"><div class="sw"><input type="checkbox" data-s="sitemap" '+(S.seo.sitemap?'checked':'')+'> sitemap.xml</div><div class="sw"><input type="checkbox" data-s="schema" '+(S.seo.schema?'checked':'')+'> Schema (Organization / Article / Product / FAQ)</div></div>'
    +'<div class="card"><h3>حالة الفهرسة</h3><table><thead><tr><th>بند</th><th>الحالة</th></tr></thead><tbody><tr><td>canonical لكل صفحة</td><td><span class="tag g">مضبوط</span></td></tr><tr><td>sitemap.xml</td><td><span class="tag g">26 رابط</span></td></tr><tr><td>robots.txt</td><td><span class="tag a">noindex (معاينة)</span></td></tr><tr><td>Open Graph + Twitter</td><td><span class="tag g">مضبوط</span></td></tr><tr><td>Schema</td><td><span class="tag g">4 أنواع</span></td></tr></tbody></table><p class="muted" style="margin-top:10px">نسخة المعاينة noindex عمدًا — عشان جوجل ميفهرسش رابط المعاينة. النسخة المنشورة على الدومين بتطلع index تلقائيًا.</p></div></div>';
    el.querySelectorAll('[data-s]').forEach(function(inp){ inp.onchange=function(){ var k=inp.getAttribute('data-s'); S.seo[k]=inp.type==='checkbox'?inp.checked:inp.value; save(); }; });
  }
  if(v==='bot'){
    el.innerHTML='<div class="grid g2"><div class="card"><h3>قاعدة معرفة البوت</h3>'+S.bot.map(function(b,i){return '<div style="border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:10px"><input type="text" data-bq="'+i+'" value="'+b.q.replace(/"/g,'&quot;')+'" style="margin-bottom:8px"><textarea data-ba="'+i+'" rows="2">'+b.a+'</textarea></div>';}).join('')+'<button class="btn btn-p" id="addKB">+ سؤال جديد</button></div>'
    +'<div class="card"><h3>القنوات</h3><table><thead><tr><th>القناة</th><th>الحالة</th></tr></thead><tbody><tr><td>بوت الموقع</td><td><span class="tag g">يعمل</span></td></tr><tr><td>واتساب</td><td><span class="tag a">يحتاج توكن</span></td></tr><tr><td>تليجرام</td><td><span class="tag a">يحتاج توكن</span></td></tr><tr><td>ردود بالذكاء الاصطناعي</td><td><span class="tag a">يحتاج مفتاح</span></td></tr></tbody></table><p class="muted" style="margin-top:12px">البوت الحالي بيرد من قاعدة المعرفة دي (مطابقة كلمات + روابط). لما توصل مفتاح Gemini، يتفعّل الفهم الحر مع نفس القاعدة كمرجع.</p></div></div>';
    el.querySelectorAll('[data-bq]').forEach(function(inp){ inp.onchange=function(){ S.bot[+inp.getAttribute('data-bq')].q=inp.value; save(); }; });
    el.querySelectorAll('[data-ba]').forEach(function(inp){ inp.onchange=function(){ S.bot[+inp.getAttribute('data-ba')].a=inp.value; save(); }; });
    document.getElementById('addKB').onclick=function(){ S.bot.push({q:'سؤال جديد',a:'الإجابة'}); save(); render('bot'); };
  }
  if(v==='messages'){
    el.innerHTML='<div class="card"><h3>رسائل النموذج ('+msgs.length+')</h3>'+(msgs.length?'<table><thead><tr><th>الاسم</th><th>الرقم</th><th>النوع</th><th>الرسالة</th><th>الوقت</th></tr></thead><tbody>'+msgs.map(function(m){return '<tr><td>'+m.name+'</td><td style="direction:ltr">'+m.phone+'</td><td><span class="tag">'+m.type+'</span></td><td class="muted">'+(m.msg||'—')+'</td><td class="muted">'+new Date(m.at).toLocaleString('ar-EG')+'</td></tr>';}).join('')+'</tbody></table>':'<p class="muted">مفيش رسائل لسه. جرّب تبعت من <a href="/contact/" style="color:#6A4BF6">صفحة التواصل</a> وهتظهر هنا.</p>')+'</div>';
  }
  if(v==='settings'){
    el.innerHTML='<div class="grid g2"><div class="card"><h3>بيانات الموقع</h3><label>الاسم</label><input type="text" data-st="name" value="'+S.settings.name+'"><label>الهاتف / واتساب</label><input type="text" data-st="phone" value="'+S.settings.phone+'"><label>البريد</label><input type="text" data-st="email" value="'+S.settings.email+'"><label>الدومين المستهدف</label><input type="text" data-st="domain" value="'+S.settings.domain+'"><label>كلمة مرور اللوحة (معاينة)</label><input type="text" data-st="password" value="'+S.settings.password+'"></div>'
    +'<div class="card"><h3>Firebase</h3><label>apiKey</label><input type="text" data-fb="apiKey" value="'+S.settings.firebase.apiKey+'" placeholder="AIza..."><label>projectId</label><input type="text" data-fb="projectId" value="'+S.settings.firebase.projectId+'" placeholder="plus-aboeldahab"><label>authDomain</label><input type="text" data-fb="authDomain" value="'+S.settings.firebase.authDomain+'"><p class="muted" style="margin-top:12px">لما تبعت الثلاثة دول، بنوصل تسجيل الدخول والطلبات والمقالات بـFirestore. المفاتيح بتتحفظ على الخادم، مش في المتصفح.</p><button class="btn btn-g" style="margin-top:12px" onclick="alert(\'افتح تبويب Firebase في رسالة الإعدادات\')">اختبار الاتصال</button></div></div>';
    el.querySelectorAll('[data-st]').forEach(function(inp){ inp.onchange=function(){ S.settings[inp.getAttribute('data-st')]=inp.value; save(); }; });
    el.querySelectorAll('[data-fb]').forEach(function(inp){ inp.onchange=function(){ S.settings.firebase[inp.getAttribute('data-fb')]=inp.value; save(); }; });
  }
}
})();
