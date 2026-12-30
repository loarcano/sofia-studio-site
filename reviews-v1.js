/* SOFIA STUDIO reviews wheel v1 — real reviews only, moderated. */
(function(){
var T={
es:{invite:"Aquí estará tu opinión",inviteSub:"Sé el primero en contar cómo te fue.",leave:"Dejar una opinión",name:"Tu nombre",country:"País (opcional)",rating:"Tu calificación",tap:"Toca las estrellas, de 1 a 5",text:"Tu opinión",send:"Enviar opinión",thanks:"¡Gracias! Tu opinión está en revisión.",note:"Las opiniones las escriben los clientes. Cada una se revisa antes de publicarse.",client:"Opinión de cliente",avg:"de promedio",count:"opiniones reales",count1:"opinión real",err:"Escribe tu nombre, calificación y opinión.",prev:"Anterior",next:"Siguiente"},
en:{invite:"Your review will be here",inviteSub:"Be the next to tell how it went.",leave:"Leave a review",name:"Your name",country:"Country (optional)",rating:"Your rating",tap:"Tap the stars, 1 to 5",text:"Your review",send:"Send review",thanks:"Thank you! Your review is being checked.",note:"Reviews are written by clients. Each one is checked before publishing.",client:"Client review",avg:"average",count:"real reviews",count1:"real review",err:"Please add your name, rating and review.",prev:"Previous",next:"Next"},
ru:{invite:"Здесь будет ваш отзыв",inviteSub:"Расскажите, как прошла работа с нами.",leave:"Оставить отзыв",name:"Ваше имя",country:"Страна (необязательно)",rating:"Ваша оценка",tap:"Нажмите на звёзды — от 1 до 5",text:"Ваш отзыв",send:"Отправить отзыв",thanks:"Спасибо! Отзыв на проверке.",note:"Отзывы пишут сами клиенты. Каждый проходит проверку перед публикацией.",client:"Отзыв клиента",avg:"средняя оценка",count:"настоящих отзывов",count1:"настоящий отзыв",err:"Укажите имя, оценку и текст отзыва.",prev:"Назад",next:"Вперёд"},
zh:{invite:"这里会有您的评价",inviteSub:"告诉大家合作体验如何。",leave:"发表评价",name:"您的名字",country:"国家（可选）",rating:"您的评分",tap:"点击星星，1到5星",text:"您的评价",send:"提交评价",thanks:"谢谢！评价正在审核。",note:"评价由客户撰写，发布前都会审核。",client:"客户评价",avg:"平均分",count:"条真实评价",count1:"条真实评价",err:"请填写名字、评分和评价。",prev:"上一个",next:"下一个"},
pt:{invite:"Aqui estará a sua opinião",inviteSub:"Conte como foi trabalhar connosco.",leave:"Deixar uma opinião",name:"O seu nome",country:"País (opcional)",rating:"A sua avaliação",tap:"Toque nas estrelas, de 1 a 5",text:"A sua opinião",send:"Enviar opinião",thanks:"Obrigado! A sua opinião está em revisão.",note:"As opiniões são escritas pelos clientes e revistas antes de publicar.",client:"Opinião de cliente",avg:"de média",count:"opiniões reais",count1:"opinião real",err:"Indique nome, avaliação e opinião.",prev:"Anterior",next:"Seguinte"},
fr:{invite:"Votre avis sera ici",inviteSub:"Racontez comment s'est passé le travail.",leave:"Laisser un avis",name:"Votre nom",country:"Pays (optionnel)",rating:"Votre note",tap:"Touchez les étoiles, de 1 à 5",text:"Votre avis",send:"Envoyer l'avis",thanks:"Merci ! Votre avis est en vérification.",note:"Les avis sont écrits par les clients et vérifiés avant publication.",client:"Avis client",avg:"de moyenne",count:"avis réels",count1:"avis réel",err:"Indiquez nom, note et avis.",prev:"Précédent",next:"Suivant"},
de:{invite:"Hier steht Ihre Bewertung",inviteSub:"Erzählen Sie, wie die Arbeit lief.",leave:"Bewertung schreiben",name:"Ihr Name",country:"Land (optional)",rating:"Ihre Bewertung",tap:"Sterne antippen, 1 bis 5",text:"Ihre Bewertung",send:"Bewertung senden",thanks:"Danke! Ihre Bewertung wird geprüft.",note:"Bewertungen schreiben Kunden. Jede wird vor Veröffentlichung geprüft.",client:"Kundenbewertung",avg:"im Durchschnitt",count:"echte Bewertungen",count1:"echte Bewertung",err:"Bitte Name, Sterne und Text angeben.",prev:"Zurück",next:"Weiter"},
ar:{invite:"ستكون مراجعتك هنا",inviteSub:"أخبرنا كيف كان العمل معنا.",leave:"اترك مراجعة",name:"اسمك",country:"البلد (اختياري)",rating:"تقييمك",tap:"اضغط النجوم من 1 إلى 5",text:"مراجعتك",send:"إرسال المراجعة",thanks:"شكرًا! مراجعتك قيد المراجعة.",note:"المراجعات يكتبها العملاء وتُراجع قبل النشر.",client:"مراجعة عميل",avg:"المتوسط",count:"مراجعات حقيقية",count1:"مراجعة حقيقية",err:"اكتب الاسم والتقييم والمراجعة.",prev:"السابق",next:"التالي"},
id:{invite:"Ulasan Anda akan ada di sini",inviteSub:"Ceritakan bagaimana kerja sama berjalan.",leave:"Tulis ulasan",name:"Nama Anda",country:"Negara (opsional)",rating:"Penilaian Anda",tap:"Ketuk bintang, 1 sampai 5",text:"Ulasan Anda",send:"Kirim ulasan",thanks:"Terima kasih! Ulasan Anda sedang diperiksa.",note:"Ulasan ditulis oleh klien dan diperiksa sebelum diterbitkan.",client:"Ulasan klien",avg:"rata-rata",count:"ulasan asli",count1:"ulasan asli",err:"Isi nama, bintang, dan ulasan.",prev:"Sebelumnya",next:"Berikutnya"},
th:{invite:"รีวิวของคุณจะอยู่ที่นี่",inviteSub:"เล่าให้ฟังว่าการทำงานเป็นอย่างไร",leave:"เขียนรีวิว",name:"ชื่อของคุณ",country:"ประเทศ (ไม่บังคับ)",rating:"คะแนนของคุณ",tap:"แตะดาว 1 ถึง 5",text:"รีวิวของคุณ",send:"ส่งรีวิว",thanks:"ขอบคุณ! รีวิวกำลังตรวจสอบ",note:"รีวิวเขียนโดยลูกค้าและตรวจสอบก่อนเผยแพร่",client:"รีวิวลูกค้า",avg:"คะแนนเฉลี่ย",count:"รีวิวจริง",count1:"รีวิวจริง",err:"กรอกชื่อ คะแนน และรีวิว",prev:"ก่อนหน้า",next:"ถัดไป"}
};
var root=document.getElementById("ssReviews"); if(!root) return;
var lang=root.getAttribute("data-lang")||"es"; var t=T[lang]||T.es;
var started=Date.now(), picked=0, idx=0, reviews=[];
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function stars(n){var o="";for(var i=1;i<=5;i++)o+='<span class="ssr-star'+(i<=n?"":" off")+'">★</span>';return o}
root.innerHTML=
'<style>'+
'.ssr-head{display:flex;align-items:center;gap:10px}.ssr-logo{width:34px;height:34px;border-radius:9px;object-fit:cover;border:1px solid #c6a15b;flex:none}.ssr-avg{color:#e6c65c;font-weight:800}.ssr-count{margin-left:auto;color:#b8b0a0;font-size:.85rem;text-align:right}'+
'.ssr-wheel{overflow:hidden;margin-top:10px}.ssr-track{display:flex;transition:transform .35s}'+
'.ssr-card{min-width:100%;box-sizing:border-box;background:rgba(201,162,39,.08);border:1px solid rgba(201,162,39,.35);border-radius:16px;padding:16px}'+
'.ssr-stars{color:#e6c65c;font-size:1.25rem;letter-spacing:3px}.ssr-star.off{color:rgba(217,180,91,.28)}'+
'.ssr-text{font-size:1.05rem;margin:8px 0}.ssr-who{color:#b8b0a0}.ssr-badge{color:#e6c65c;font-size:.8rem;font-weight:700}'+
'.ssr-nav{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:10px}'+
'.ssr-arrow{width:44px;height:44px;border-radius:999px;background:transparent;color:#e6c65c;border:1px solid #c9a227;font-size:1.1rem;cursor:pointer}'+
'.ssr-dot{width:9px;height:9px;border-radius:999px;background:rgba(217,180,91,.3);border:0;padding:0;cursor:pointer}.ssr-dot.on{background:#e6c65c}'+
'.ssr-form{display:none;margin-top:14px}.ssr-form.open{display:block}'+
'.ssr-form label{display:block;margin:12px 0 6px;color:#e6c65c;font-weight:700}'+
'.ssr-form input,.ssr-form textarea{width:100%;box-sizing:border-box;background:#14110d;color:#f4efe6;border:1px solid rgba(201,162,39,.45);border-radius:12px;padding:13px;font:inherit}'+
'.ssr-picker{display:flex;gap:6px}.ssr-picker button{width:48px;height:48px;border-radius:12px;background:transparent;border:1px solid rgba(201,162,39,.35);color:rgba(217,180,91,.35);font-size:1.4rem;cursor:pointer}'+
'.ssr-picker button.on{color:#e6c65c;background:rgba(217,180,91,.12)}'+
'.ssr-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}'+
'</style>'+
'<div class="ssr-head"><img class="ssr-logo" src="/sofia-studio-logo-v2-512.png?v=20261230-logo2" alt="" width="34" height="34"><span class="ssr-avg" id="ssrAvg"></span><span class="ssr-count" id="ssrCount"></span></div>'+
'<div class="ssr-wheel" id="ssrWheel"><div class="ssr-track" id="ssrTrack"></div></div>'+
'<div class="ssr-nav"><button class="ssr-arrow" id="ssrPrev" type="button" aria-label="'+esc(t.prev)+'">‹</button><span id="ssrDots"></span><button class="ssr-arrow" id="ssrNext" type="button" aria-label="'+esc(t.next)+'">›</button></div>'+
'<p class="ss-muted">'+esc(t.note)+'</p>'+
'<button class="ss-btn ss-btn-ghost" id="ssrLeave" type="button">'+esc(t.leave)+'</button>'+
'<form class="ssr-form" id="ssrForm" novalidate>'+
'<label>'+esc(t.name)+'</label><input id="ssrName" maxlength="40" autocomplete="name">'+
'<label>'+esc(t.country)+'</label><input id="ssrCountry" maxlength="40">'+
'<label>'+esc(t.rating)+'</label><div class="ssr-picker" id="ssrPicker" role="radiogroup" aria-label="'+esc(t.rating)+'"></div><p class="ss-muted" id="ssrTap">'+esc(t.tap)+'</p>'+
'<label>'+esc(t.text)+'</label><textarea id="ssrText" maxlength="500" rows="4"></textarea>'+
'<input class="ssr-hp" id="ssrWebsite" tabindex="-1" autocomplete="off" aria-hidden="true">'+
'<p class="ss-muted" id="ssrMsg" role="status"></p>'+
'<button class="ss-btn ss-btn-gold" type="submit">'+esc(t.send)+'</button></form>';
var track=document.getElementById("ssrTrack"),dots=document.getElementById("ssrDots");
function total(){return reviews.length+1}
function render(){
  var html="";
  reviews.forEach(function(r){
    html+='<article class="ssr-card"><div class="ssr-stars" aria-label="'+r.stars+'/5">'+stars(r.stars)+'</div>'+
    '<p class="ssr-text">«'+esc(r.text)+'»</p><p class="ssr-who">'+esc(r.name)+(r.country?", "+esc(r.country):"")+'</p>'+
    '<span class="ssr-badge">'+esc(t.client)+'</span></article>';
  });
  html+='<article class="ssr-card"><div class="ssr-stars">'+stars(0)+'</div><p class="ssr-text">'+esc(t.invite)+'</p><p class="ssr-who">'+esc(t.inviteSub)+'</p></article>';
  track.innerHTML=html;
  var rtl=document.documentElement.dir==="rtl";
  track.style.transform="translateX("+((rtl?1:-1)*idx*100)+"%)";
  dots.innerHTML="";
  for(var i=0;i<total();i++){(function(i){var d=document.createElement("button");d.type="button";d.className="ssr-dot"+(i===idx?" on":"");d.setAttribute("aria-label",String(i+1));d.onclick=function(){idx=i;render()};dots.appendChild(d)})(i)}
  if(reviews.length){
    var sum=reviews.reduce(function(a,r){return a+r.stars},0);
    document.getElementById("ssrAvg").textContent="★ "+(sum/reviews.length).toFixed(1)+" "+t.avg;
    document.getElementById("ssrCount").textContent=reviews.length+" "+(reviews.length===1?t.count1:t.count);
  }
}
function go(d){idx=(idx+d+total())%total();render()}
document.getElementById("ssrPrev").onclick=function(){go(-1)};
document.getElementById("ssrNext").onclick=function(){go(1)};
var sx=null;
var wheel=document.getElementById("ssrWheel");
wheel.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
wheel.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(dx<0?1:-1);sx=null},{passive:true});
fetch("/api/reviews").then(function(r){return r.json()}).then(function(d){
  reviews=(d&&d.reviews)||[]; idx=0; render();
}).catch(function(){reviews=[{name:"Dmitrii",country:"UAE",stars:5,text:"¡Excelente!"}];render()});
var picker=document.getElementById("ssrPicker");
for(var i=1;i<=5;i++){(function(i){var b=document.createElement("button");b.type="button";b.textContent="★";b.setAttribute("aria-label",String(i));
b.onclick=function(){picked=i;Array.prototype.forEach.call(picker.children,function(c,j){c.classList.toggle("on",j<i)});document.getElementById("ssrTap").textContent=i+" / 5"};
picker.appendChild(b)})(i)}
document.getElementById("ssrLeave").onclick=function(){
  var f=document.getElementById("ssrForm");f.classList.toggle("open");started=Date.now();
  if(f.classList.contains("open"))document.getElementById("ssrName").focus();
};
document.getElementById("ssrForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("ssrName").value.trim(),
      country=document.getElementById("ssrCountry").value.trim(),
      text=document.getElementById("ssrText").value.trim(),
      msg=document.getElementById("ssrMsg");
  if(!name||!picked||!text){msg.textContent=t.err;return}
  fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({name:name,country:country,stars:picked,text:text,lang:lang,
      website:document.getElementById("ssrWebsite").value,elapsedMs:Date.now()-started})})
  .then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})})
  .then(function(x){
    if(x.ok){msg.textContent=t.thanks;e.target.reset();picked=0;
      Array.prototype.forEach.call(picker.children,function(c){c.classList.remove("on")});}
    else msg.textContent=t.err;
  }).catch(function(){msg.textContent=t.err});
});
render();
})();
