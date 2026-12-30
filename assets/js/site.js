(function(){
  // nav
  var b=document.getElementById('burger'), m=document.getElementById('mnav');
  if(b&&m) b.onclick=function(){ m.classList.toggle('open'); };

  // reveal
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el,i){ el.style.transitionDelay=(i%4)*60+'ms'; io.observe(el); });
  } else { els.forEach(function(el){el.classList.add('in');}); }

  // counters
  document.querySelectorAll('[data-count]').forEach(function(el){
    var target=+el.getAttribute('data-count'), started=false;
    var obs=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting&&!started){ started=true; var t0=performance.now();
      (function step(t){ var p=Math.min(1,(t-t0)/1200); el.textContent=Math.round(target*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); })(t0);
    }});},{threshold:.4}); obs.observe(el);
  });

  // store filters
  var f=document.getElementById('filters'), grid=document.getElementById('grid');
  if(f&&grid){
    var q=new URLSearchParams(location.search).get('c');
    function apply(cat){
      grid.querySelectorAll('[data-cat]').forEach(function(c){ c.style.display=(cat==='all'||c.getAttribute('data-cat')===cat)?'':'none'; });
      f.querySelectorAll('button').forEach(function(btn){
        var on=btn.getAttribute('data-cat')===cat;
        btn.style.background=on?'#F1ECFF':''; btn.style.borderColor=on?'#DCD3FA':''; btn.style.color=on?'#5B3FD6':'';
      });
    }
    f.addEventListener('click',function(e){ var btn=e.target.closest('button'); if(!btn) return; apply(btn.getAttribute('data-cat')); history.replaceState(null,'','?c='+btn.getAttribute('data-cat')); });
    apply(q||'all');
  }

  // contact form -> localStorage
  var cf=document.getElementById('contactForm');
  if(cf) cf.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(cf), o={id:Date.now(),name:d.get('name'),phone:d.get('phone'),type:d.get('type'),msg:d.get('msg'),at:new Date().toISOString(),read:false};
    var all=JSON.parse(localStorage.getItem('bp_messages')||'[]'); all.unshift(o); localStorage.setItem('bp_messages',JSON.stringify(all));
    cf.innerHTML='<div style="text-align:center;padding:26px 0"><div style="font-size:40px">✅</div><h3 style="margin:10px 0">وصلنا طلبك</h3><p style="color:#6C6880">هتلاقيه في لوحة الإدارة ← الرسائل. في النسخة الحقيقية هيتبعت على واتساب والإيميل فورًا.</p></div>';
  });

  // bot
  var KB=[
    {k:['سعر','اسعار','باقة','باقات','تكلفة','كام'],a:'الباقات: البداية 4,900 ج · النمو 12,900 ج · المؤسسات حسب الطلب. الأسعار استرشادية وتُثبَّت في عرض مكتوب. <a href="/pricing/">شوف الباقات</a>'},
    {k:['سيو','جوجل','ظهور','فهرسة'],a:'السيو عندنا من أول سطر: عنوان ووصف لكل صفحة، Schema، sitemap، روابط داخلية، وسرعة عالية. <a href="/blog/arabic-technical-seo/">اقرأ دليل السيو</a>'},
    {k:['يومك','تطبيق','قرآن','صلاة'],a:'تطبيق يومك: أذان وقرآن وأذكار وسبحة وقبلة. <a href="/store/yawmak/">صفحة التطبيق والتحميل</a>'},
    {k:['وصفة','روشتة','دواء'],a:'وصفة AI يقرأ الروشتات ويحللها مع بحث دوائي وبوت واتساب. <a href="/store/wasfa/">تفاصيل وصفة</a>'},
    {k:['خط','خطوط','فونت'],a:'حزمة الخطوط العربية مجانية بالكامل (4 خطوط OFL). <a href="/fonts/">تحميل الحزمة</a>'},
    {k:['اتمتة','أتمتة','بوت','رد'],a:'الأتمتة هي تخصصنا: ربط واتساب والشيتات والموقع في سير عمل واحد. <a href="/services/#automation">الخدمات</a>'},
    {k:['سيرفر','استضافة','فايربيس','firebase'],a:'بنشر على شبكة توزيع عالمية بدل سيرفر خاص، والبيانات في Firebase — مفيش جهاز واحد يقدر يوقف الموقع. <a href="/about/">التفاصيل</a>'},
    {k:['تواصل','واتساب','رقم','ايميل','بريد'],a:'واتساب: +20 101 467 7026 · البريد: team.aboeldahab@gmail.com · <a href="/contact/">نموذج سريع</a>'},
    {k:['مدة','وقت','تسليم'],a:'لاندينج 5–7 أيام، موقع كامل 10–14 يومًا، منصات وأتمتة حسب النطاق.'},
    {k:['سورس','كود','شراء'],a:'سورس كود يومك متاح للبيع بترخيص استخدام. <a href="/store/yawmak-source/">التفاصيل</a>'}
  ];
  var bb=document.getElementById('botBtn'), bot=document.getElementById('bot'), body=document.getElementById('botBody'),
      form=document.getElementById('botForm'), input=document.getElementById('botInput'), quick=document.getElementById('botQuick');
  if(!bb||!bot) return;
  function add(txt,who){ var d=document.createElement('div'); d.className='msg '+who; d.innerHTML=txt; body.appendChild(d); body.scrollTop=body.scrollHeight; return d; }
  function answer(q){
    var s=q.toLowerCase(), best=null, score=0;
    KB.forEach(function(item){ var sc=0; item.k.forEach(function(k){ if(s.indexOf(k)>-1) sc+=k.length; }); if(sc>score){score=sc;best=item;} });
    return best?best.a:'مش لاقي إجابة دقيقة للسؤال ده. ممكن أساعدك في: الباقات، السيو، تطبيق يومك، وصفة AI، حزمة الخطوط، أو الأتمتة. أو كلّمنا على <a href="https://wa.me/201014677026">واتساب</a>.';
  }
  var greeted=false;
  bb.onclick=function(){
    bot.classList.toggle('open');
    if(!greeted&&bot.classList.contains('open')){
      greeted=true;
      add('أهلًا 👋 أنا مساعد أبوالدهب بلس. اسألني عن الأسعار، السيو، التطبيقات، أو الأتمتة.','bot');
      ['الباقات','حزمة الخطوط','تطبيق يومك','الأتمتة'].forEach(function(t){ var b2=document.createElement('button'); b2.textContent=t; b2.onclick=function(){ send(t); }; quick.appendChild(b2); });
    }
  };
  function send(text){
    if(!text.trim()) return;
    add(text,'me'); input.value='';
    var tp=document.createElement('div'); tp.className='typing'; tp.innerHTML='<i></i><i></i><i></i>'; body.appendChild(tp); body.scrollTop=body.scrollHeight;
    setTimeout(function(){ tp.remove(); add(answer(text),'bot'); },520);
  }
  form.addEventListener('submit',function(e){ e.preventDefault(); send(input.value); });
})();
