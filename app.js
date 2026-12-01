(function(){
"use strict";
var $=function(i){return document.getElementById(i)},sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
var lang="en",busy=false,cur=null,last=null,ctx={item:"panadol"};
var T={en:{nw:"+  New chat",hist:"Recent",ph:"Message Dawaa Assistant…",hi:"How can I help you today?",sub:"Check a medicine, reserve it for pickup, or send a prescription photo.",stk:"In stock",low:"Low stock",res:"Reserve",tot:"Total",held:"Reserved for 2 hours · Pick up from the pharmacy",ok:"Reservation confirmed",tag:"Pharmacy assistant",onl:"Online",disc:"Dawaa Assistant does not give medical advice. Prescriptions are always reviewed by a pharmacist.",cp:"Copy",cpd:"Copied",ttl:"Dawaa Assistant",st:["Photo received","Reading prescription","Pharmacist review","Confirmed"],box:"box",egp:"EGP",wc:["Do you have Panadol 500 mg?","Reserve 1 Augmentin 1 g","I need Cataflam","Send a prescription photo"]},
ar:{nw:"+  محادثة جديدة",hist:"الأحدث",ph:"اكتب رسالتك لمساعد دواء…",hi:"أقدر أساعدك إزاي النهاردة؟",sub:"اسأل عن دواء، احجزه، أو ابعت صورة الروشتة.",stk:"متوفر",low:"كمية قليلة",res:"احجز",tot:"الإجمالي",held:"محجوز لمدة ساعتين · استلمه من الصيدلية",ok:"تم تأكيد الحجز",tag:"مساعد الصيدلية",onl:"متصل",disc:"مساعد دواء لا يقدم نصائح طبية. الصيدلي يراجع كل روشتة.",cp:"نسخ",cpd:"تم النسخ",ttl:"مساعد دواء",st:["تم استلام الصورة","قراءة الروشتة","مراجعة الصيدلي","تم التأكيد"],box:"علبة",egp:"جنيه",wc:["عندكم بنادول 500؟","عايز علبتين بنادول","محتاج كتافلام","ابعت صورة روشتة"]}};
var CAT={panadol:{n:"Panadol 500 mg",a:"بنادول 500 مجم",f:"24 tablets",fa:"24 قرص",p:32,s:48,alt:"cetal"},cetal:{n:"Cetal 500 mg",a:"سيتال 500 مجم",f:"24 tablets",fa:"24 قرص",p:22,s:60,alt:"panadol"},augmentin:{n:"Augmentin 1 g",a:"أوجمنتين 1 جم",f:"14 tablets",fa:"14 قرص",p:118,s:6,alt:"hibiotic"},hibiotic:{n:"Hibiotic 1 g",a:"هايبيوتيك 1 جم",f:"14 tablets",fa:"14 قرص",p:105,s:20,alt:"augmentin"},cataflam:{n:"Cataflam 50 mg",a:"كتافلام 50 مجم",f:"20 tablets",fa:"20 قرص",p:64,s:31,alt:"voltaren"},voltaren:{n:"Voltaren 50 mg",a:"فولتارين 50 مجم",f:"20 tablets",fa:"20 قرص",p:58,s:15,alt:"cataflam"},brufen:{n:"Brufen 400 mg",a:"بروفين 400 مجم",f:"30 tablets",fa:"30 قرص",p:41,s:5,alt:"cataflam"},antinal:{n:"Antinal 200 mg",a:"أنتينال 200 مجم",f:"20 capsules",fa:"20 كبسولة",p:38,s:27,alt:"cetal"},zyrtec:{n:"Zyrtec 10 mg",a:"زيرتك 10 مجم",f:"10 tablets",fa:"10 أقراص",p:54,s:22,alt:"cetal"},concor:{n:"Concor 5 mg",a:"كونكور 5 مجم",f:"30 tablets",fa:"30 قرص",p:96,s:14,alt:"antinal"}};
var KEY=[["panadol",/panadol|بنادول/i],["cetal",/cetal|سيتال/i],["augmentin",/augmentin|اوجمنتين|أوجمنتين/i],["hibiotic",/hibiotic|هايبيوتيك/i],["cataflam",/cataflam|كتافلام/i],["voltaren",/voltaren|فولتارين/i],["brufen",/brufen|بروفين/i],["antinal",/antinal|انتينال|أنتينال/i],["zyrtec",/zyrtec|زيرتك/i],["concor",/concor|كونكور/i]];
var photo="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="280"><rect width="220" height="280" fill="#fffdf6"/><text x="16" y="38" font-family="serif" font-size="26" fill="#0b7f70" font-weight="bold">Rx</text><g stroke="#9aa" stroke-width="2"><path d="M16 64h188M16 92h150M16 120h170M16 148h120M16 176h160M16 204h110"/></g><path d="M150 250c20-30 40 10 55-20" stroke="#235" fill="none" stroke-width="3"/></svg>');
var convos=[{t:{en:"New chat",ar:"محادثة جديدة"},m:[]}];
function nm(i){return lang==="ar"?CAT[i].a:CAT[i].n}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function card(c){var L=T[lang],d=el("div","card"),h;
 if(c.k==="item"){var o=CAT[c.i],low=o.s<10;
  h='<div class="item"><div class="pill-ico">💊</div><div><h4>'+nm(c.i)+'</h4><div class="sub">'+(lang==="ar"?o.fa:o.f)+'</div><span class="tag '+(low?"low":"in")+'">'+(low?L.low:L.stk)+" · "+o.s+'</span></div></div><div class="cr"><span class="price">'+o.p+" "+L.egp+'</span><button class="btn">'+L.res+'</button></div>';
  d.innerHTML=h;d.querySelector(".btn").onclick=function(){ctx.item=c.i;send((lang==="ar"?"احجز ":"Reserve 1 × ")+nm(c.i))};}
 else if(c.k==="conf"){var t=0;h='<div class="ok">✅ '+L.ok+' <span class="sub">#'+c.id+'</span></div>';
  c.l.forEach(function(x){var s=CAT[x[0]]*1||CAT[x[0]].p*x[1];t+=s;h+='<div class="line"><span>'+x[1]+" × "+nm(x[0])+"</span><span>"+s+" "+L.egp+"</span></div>"});
  d.innerHTML=h+'<div class="tot"><span>'+L.tot+"</span><span>"+t+" "+L.egp+'</span></div><div class="note">⏱ '+L.held+"</div>"}
 else{d.innerHTML='<h4>'+(lang==="ar"?"حالة الطلب":"Request status")+'</h4><div class="steps"></div>';steps(d,c.n)}
 return d}
function steps(d,n){var s=d.querySelector(".steps");s.innerHTML="";T[lang].st.forEach(function(x,i){s.appendChild(el("div","st "+(i<n?"done":i===n?"cur":""),"<i>"+(i<n?"✓":"")+"</i>"+x))})}
function add(m,anim){var r=el("div","row "+(m.r==="u"?"user":"bot")),col=el("div","col"),b=el("div","bub");
 if(m.r!=="u")r.appendChild(el("div","av","د"));
 b.setAttribute("dir","auto");if(m.img){var im=el("img");im.src=m.img===1?photo:m.img;b.appendChild(im)}
 var tx=el("span");b.appendChild(tx);col.appendChild(b);r.appendChild(col);$("msgs").appendChild(r);$("welcome").hidden=true;
 var fin=function(){tx.textContent=m.x;if(!m.x&&!m.img)b.remove();if(m.c){var cd=card(m.c);col.appendChild(cd);m.el=cd}
  if(m.ch){var cs=el("div","chips");m.ch.forEach(function(x){var c=el("button","chip");c.textContent=x;c.onclick=function(){send(x)};cs.appendChild(c)});col.appendChild(cs)}
  if(m.r!=="u"){var a=el("div","acts"),cp=el("button","","⧉ "+T[lang].cp),up=el("button","","👍"),dn=el("button","","👎"),rg=el("button","","↻");
   cp.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(m.x||"").catch(function(){});cp.textContent="✓ "+T[lang].cpd;setTimeout(function(){cp.textContent="⧉ "+T[lang].cp},1400)};
   up.onclick=function(){up.classList.toggle("on");dn.classList.remove("on")};dn.onclick=function(){dn.classList.toggle("on");up.classList.remove("on")};
   rg.onclick=function(){if(!busy&&last){var rows=document.querySelectorAll(".row.bot");rows[rows.length-1].remove();cur.m.pop();respond(last)}};
   [cp,up,dn,rg].forEach(function(x){a.appendChild(x)});col.appendChild(a)}
  $("chat").scrollTop=1e9};
 if(!anim||m.r==="u"){fin();return Promise.resolve(m)}
 var w=(m.x||"").split(" "),i=0;return new Promise(function(res){(function tick(){tx.textContent=w.slice(0,++i).join(" ");$("chat").scrollTop=1e9;if(i<w.length)setTimeout(tick,28);else{fin();res(m)}})()})}
function typing(){var r=el("div","row bot",'<div class="av">د</div><div class="bub"><div class="typing"><b></b><b></b><b></b></div></div>');$("msgs").appendChild(r);$("chat").scrollTop=1e9;return r}
function push(m){cur.m.push(m);return add(m,true)}
function qty(t){var n=t.match(/\d+/);return /علبتين|two/i.test(t)?2:n&&+n[0]<10?+n[0]:1}
async function respond(t){busy=true;last=t;var sv=lang;if(/[\u0600-\u06FF]/.test(t))lang="ar";var ar=lang==="ar",wc=T[lang].wc,ty=typing();await sleep(750+Math.random()*500);ty.remove();
var hit=null;KEY.forEach(function(k){if(k[1].test(t))hit=k[0]});var it=hit||ctx.item;
var P=function(x,y,c,ch){return push({r:"b",x:ar?y:x,c:c,ch:ch})};
if(/thank|thx|شكر|متشكر/i.test(t))await P("You're very welcome! Let me know if you need anything else. 😊","العفو! لو محتاج أي حاجة تانية أنا موجود 😊",null,[wc[0],wc[2]]);
else if(/cancel|الغ[يى]|إلغاء|الغاء/i.test(t)){if(ctx.res){var d=ctx.res;ctx.res=null;ctx.rc=null;await P("Your reservation #"+d+" has been cancelled and the items are back in stock.","تم إلغاء الحجز #"+d+" والأدوية رجعت للمخزون.")}else await P("You don't have an active reservation right now. Would you like to reserve something?","مفيش حجز نشط حاليًا. تحب تحجز دواء؟",null,[wc[0]])}
else if(/my (reservation|order)|reservation status|حجزي|طلبي/i.test(t)){if(ctx.rc)await P("Here is your latest reservation:","ده آخر حجز ليك:",ctx.rc);else await P("You don't have any reservations yet. Tell me which medicine you need and I'll reserve it for you.","لسه معندكش حجوزات. قولي محتاج أي دواء وأنا أحجزه لك.",null,[wc[0],wc[2]])}
else if(/dose|dosage|side effect|pregnan|breastfeed|interact|safe to|can i take|how many .*(day|daily)|جرعة|اعراض|أعراض|حمل|رضاعة|ينفع|آخد كام|اخد كام/i.test(t))await P("I can't give medical advice, as that depends on your health and other medicines. Our pharmacist can help with dosage and safety questions, so please ask them when you pick up your order.","مقدرش أدي نصيحة طبية لأنها بتعتمد على حالتك والأدوية التانية. الصيدلي هيساعدك في الجرعات والأمان، اسأله وقت الاستلام.",null,hit?[ar?"احجز "+nm(hit):"Reserve "+nm(hit)]:null);
else if(/reserve|book|احجز|حجز|هاخد|take it/i.test(t)||(ctx.pend&&/^(yes|yeah|yep|ok|okay|sure|please|أيوه|ايوه|اه|أه|تمام|ماشي|اوكي|يلا)[\s.!]*$/i.test(t.trim()))){var n=qty(t),id="RSV-"+(2100+Math.floor(Math.random()*800));ctx.res=id;ctx.pend=false;ctx.rc={k:"conf",id:id,l:[[it,n]]};await P("Done! Your reservation is confirmed. Here is the summary:","تم الحجز ✅ ده ملخص طلبك:",ctx.rc,[ar?"عايز أضيف دواء تاني":"Add another medicine"])}
else if(/price|cost|how much|بكام|سعر|كام/i.test(t)){if(it){ctx.item=it;ctx.pend=true;await P(nm(it)+" costs "+CAT[it].p+" EGP per box.","سعر "+nm(it)+" "+CAT[it].p+" جنيه للعلبة.",{k:"item",i:it},[ar?"احجز علبة":"Reserve 1 box"])}else await P("Which medicine would you like the price for?","عايز تعرف سعر أنهي دواء؟",null,wc.slice(0,2))}
else if(/alternative|similar|substitute|بديل|مشابه/i.test(t)){if(it){var a=CAT[it].alt;ctx.item=a;ctx.pend=true;await P("A similar option we have in stock is "+nm(a)+". Your pharmacist can confirm if it suits you:","في بديل متوفر عندنا: "+nm(a)+". الصيدلي يقدر يأكد لك لو مناسب:",{k:"item",i:a},[ar?"احجز علبة":"Reserve 1 box"])}else await P("Which medicine are you looking for an alternative to?","عايز بديل لأنهي دواء؟")}
else if(hit){ctx.item=hit;ctx.pend=true;var o=CAT[hit];await P(nm(hit)+(o.s<10?" is available, but stock is running low.":" is in stock. Here are the details:"),nm(hit)+(o.s<10?" متوفر بكمية قليلة.":" متوفر. دي التفاصيل:"),{k:"item",i:hit},[ar?"احجز علبة":"Reserve 1 box",ar?"في بديل؟":"Any alternatives?"])}
else if(/hour|open|close|مواعيد|فاتح|بتفتح|بتقفل/i.test(t))await P("We're open every day from 9 AM to midnight. Reservations are held for 2 hours.","احنا شغالين كل يوم من 9 الصبح لحد 12 بالليل. الحجز بيفضل محفوظ ساعتين.")
else if(/deliver|توصيل|دليفري/i.test(t))await P("Reservations are for pickup at the pharmacy and are held for 2 hours. Would you like to reserve something?","الحجز بيكون للاستلام من الصيدلية ومحفوظ لمدة ساعتين. تحب تحجز حاجة؟",null,[wc[0]])
else if(/help|what can you|how does|تعمل ايه|بتعمل ايه|تقدر/i.test(t))await P("I can check if a medicine is in stock, tell you the price, suggest alternatives, and reserve it for pickup. You can also send a photo of your prescription and a pharmacist will review it.","أقدر أشوف الدواء متوفر ولا لا، أقولك السعر، أقترح بدائل، وأحجزه لك للاستلام. وكمان تقدر تبعت صورة الروشتة والصيدلي هيراجعها.",null,wc)
else if(/^(hi|hello|hey|good (morning|evening)|اهلا|أهلا|مرحبا|السلام|صباح|مساء)/i.test(t.trim()))await P("Hello! 👋 Welcome to Dawaa. Tell me which medicine you need, or send a photo of your prescription.","أهلاً بيك في دواء ❤️ اكتب اسم الدواء أو ابعت صورة الروشتة.",null,wc.slice(0,2))
else if(/another|أضيف دواء|دواء تاني/i.test(t))await P("Of course! Which medicine would you like to add?","طبعًا! عايز تضيف أنهي دواء؟")
else if(t.length<3)await P("Could you tell me a bit more about what you need?","ممكن توضح لي أكتر محتاج إيه؟")
else await P("I couldn't confidently identify that medicine, so I've sent your request to a pharmacist for review. You'll hear back shortly.","مقدرتش أتأكد من اسم الدواء، فبعت طلبك للصيدلي للمراجعة. هيرد عليك خلال دقايق.",{k:"steps",n:2});
lang=sv;busy=false}
async function photoFlow(src){busy=true;ctx.res="RSV-2099";await push({r:"u",x:"",img:src||1});var ty=typing();await sleep(800);ty.remove();
 var m=await push({r:"b",x:lang==="ar"?"استلمت صورة الروشتة. الصيدلي بيراجع كل روشتة قبل أي تأكيد.":"I received your photo. A pharmacist reviews every prescription before anything is confirmed.",c:{k:"steps",n:0}});
 for(var i=1;i<4;i++){await sleep(1300);m.c.n=i;steps(m.el,i)}
 await push({r:"b",x:lang==="ar"?"الصيدلي وافق على الحجز:":"Your pharmacist approved the reservation:",c:{k:"conf",id:"RSV-2099",l:[["panadol",2],["augmentin",1]]}});busy=false}
function send(t){t=(t||$("inp").value).trim();if(!t||busy)return;$("inp").value="";$("inp").style.height="auto";
 if(!cur.m.length){cur.t={en:t.slice(0,32),ar:t.slice(0,32)};hist()}
 if(/prescription photo|صورة روشتة|صورة الروشتة/i.test(t)){$("file").click();return}
 cur.m.push({r:"u",x:t});add({r:"u",x:t});respond(t)}
function hist(){var h=$("hist");h.innerHTML="";convos.forEach(function(c){var b=el("button",c===cur?"on":"");b.textContent=c.t[lang]||c.t.en;b.onclick=function(){open(c)};h.appendChild(b)})}
function open(c){cur=c;busy=false;$("msgs").innerHTML="";$("welcome").hidden=!!c.m.length;c.m.forEach(function(m){add(m)});hist();side(false);if(!c.m.length)wel()}
function wel(){$("wc").innerHTML="";T[lang].wc.forEach(function(x){var b=el("button","chip");b.textContent=x;b.onclick=function(){send(x)};$("wc").appendChild(b)})}
function ui(){var L=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 $("newChat").textContent=L.nw;$("histLbl").textContent=L.hist;$("inp").placeholder=L.ph;$("wh").textContent=L.hi;$("ws").textContent=L.sub;$("badge").textContent=L.tag;$("onl").textContent=L.onl;$("disc").textContent=L.disc;$("ttl").textContent=L.ttl;$("lang").textContent=lang==="ar"?"English":"العربية";wel();hist()}
function side(o){$("side").classList.toggle("open",o);$("scrim").classList.toggle("open",o)}
$("send").onclick=function(){send()};
$("inp").onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}};
$("inp").oninput=function(){this.style.height="auto";this.style.height=Math.min(this.scrollHeight,140)+"px"};
$("attach").onclick=function(){if(!busy)$("file").click()};$("file").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){photoFlow(r.result)};r.readAsDataURL(f);this.value=""};
$("newChat").onclick=function(){var c=convos.filter(function(x){return!x.m.length})[0]||(convos.unshift({t:{en:"New chat",ar:"محادثة جديدة"},m:[]}),convos[0]);open(c)};
$("lang").onclick=function(){lang=lang==="en"?"ar":"en";ui();open(cur)};
$("theme").onclick=function(){var d=document.documentElement,x=d.dataset.theme==="dark";d.dataset.theme=x?"light":"dark";this.textContent=x?"🌙":"☀️"};
$("menu").onclick=function(){side(true)};$("scrim").onclick=function(){side(false)};
ui();open(convos[0]);
})();
