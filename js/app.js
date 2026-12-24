"use strict";
const C=window.BOTTLEGOURD;
let lang=localStorage.getItem("bottle-gourd-lang")||"en";
let tab="guide";
const T={
en:{title:"Bottle Gourd BD — লাউ",sub:"Offline bilingual guide to bottle gourd (লাউ, Lagenaria siceraria) in Bangladesh — BBS production, the yield gap, BARI Lau-1 to Lau-5 with disagreeing handbook figures shown apart, sowing windows, trellis and bees, the bitter-lau safety warning, planner, nutrition, harvest log and quiz. No live prices, no medical claims, no pesticide doses.",
tabs:{guide:"Guide",types:"Varieties & look-alike",planner:"Planner",nutrition:"Nutrition",log:"Harvest log",quiz:"Quiz"},
search:"Search varieties…",all:"All kinds",bari:"BARI varieties",local:"Local & hybrids",lookalike:"Look-alike (not lau)",favOnly:"Favourites only",fav:"Favourite",empty:"No variety matches. Try another search.",
source:"Source",field:"Field planner (labelled yield levels)",decimal:"Land (decimal / শতক)",yieldLevel:"Expected yield level",calc:"Calculate",
estYield:"Estimated harvest at chosen level",range:"Full labelled range (national average → FRG goal)",
pits:"Pits at 2 × 2 m (plants at 2 per pit)",
seedBamis:"Seed by BAMIS (4-5 g per decimal, direct/polybag mix)",
seedPolybag:"Seed for polybag seedlings (800-1,000 g per hectare)",
seedWarn:"⚠ The two seed figures describe different methods — direct sowing uses more seed than polybag seedlings. Check your seed packet before buying.",
ha:"hectares",estimate:"Yield levels are labelled and kept apart: national average ~16.1 t/ha (BBS 2024-25, calculated), BARI Lau-2 potential low end 45 t/ha (handbook trial figure), FRG 2024 goal 60 t/ha (BARC) — a goal, not a promise for your field. 1 decimal = 40.4686 m²; 1 ha = 247.105 decimal.",
sow:"Sowing date helper",sowDate:"Sowing / transplanting date",harvestOn:"First harvest window (+60 to +70 days, BARI Lau-1)",
winRabi:"Inside the BAMIS rabi window (August-October).",
winNctb:"November: inside the NCTB textbook window (August-November) but after the BAMIS rabi window ends (October) — sources disagree, check local practice.",
winSummer:"Inside the BAMIS summer window (February-May). Heat-tolerant BARI Lau-4 is the summer type.",
winOut:"Outside both BAMIS windows (Aug-Oct, Feb-May). BAMIS says lau can be grown year-round with the right variety — check local practice and variety choice.",
err:"Please check the values — land and grams must be above 0 (land max 100,000 decimal, grams max 5,000), and the date must be a real date.",
nutT:"Nutrition calculator (raw bottle gourd, USDA FDC 169232)",grams:"Raw bottle gourd (grams)",per:"Nutrient",amount:"Amount",
nutNote:"About 95.5% water and only 14 kcal per 100 g: mainly hydration with modest nutrients. Nutrient contents only — no medical claims. ⚠ If the fruit tastes bitter, do not eat it at all — see the Guide.",
logT:"Harvest log (saved on this device only)",date:"Date",kg:"Harvested (kg)",noteL:"Note (optional, max 120 chars)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"entries",emptyLog:"No entries yet. Add your first harvest above.",badLog:"Entry rejected: a real date (not in the future), kg above 0 up to 100,000, note up to 120 characters. Import must be a JSON array of such entries.",
quizT:"Quiz — check what you learned",score:"Best score",check:"Check answers",again:"Try again",
foot:"Bottle Gourd BD — offline, no tracking. Facts web-checked 2026-12-24; every card names its source. Disagreeing figures are shown apart, never averaged. For seed, fertiliser and pest decisions, ask your Upazila agriculture officer."},
bn:{title:"লাউ BD — Bottle Gourd",sub:"বাংলাদেশে লাউ (Lagenaria siceraria) নিয়ে অফলাইন দ্বিভাষিক গাইড — BBS উৎপাদন, ফলনের ব্যবধান, বারি লাউ-১ থেকে লাউ-৫ (হ্যান্ডবুকের অমিল হিসাব আলাদা দেখানো), বপনের মৌসুম, মাচা ও মৌমাছি, তিতা লাউয়ের নিরাপত্তা সতর্কতা, পরিকল্পনাকারী, পুষ্টি, ফসল তোলার লগ ও কুইজ। লাইভ দাম নয়, চিকিৎসার দাবি নয়, কীটনাশকের মাত্রা নয়।",
tabs:{guide:"গাইড",types:"জাত ও সদৃশ",planner:"পরিকল্পনা",nutrition:"পুষ্টি",log:"ফসলের লগ",quiz:"কুইজ"},
search:"জাত খুঁজুন…",all:"সব ধরন",bari:"বারি জাত",local:"দেশি ও হাইব্রিড",lookalike:"সদৃশ (লাউ নয়)",favOnly:"শুধু প্রিয়",fav:"প্রিয়",empty:"কোনো জাত মিলল না। অন্য খোঁজ চেষ্টা করুন।",
source:"সূত্র",field:"জমির পরিকল্পনা (চিহ্নিত ফলন-স্তর)",decimal:"জমি (শতক / decimal)",yieldLevel:"প্রত্যাশিত ফলন-স্তর",calc:"হিসাব করুন",
estYield:"নির্বাচিত স্তরে আনুমানিক ফসল",range:"পুরো চিহ্নিত পরিসর (জাতীয় গড় → FRG লক্ষ্য)",
pits:"২ × ২ মি দূরত্বে মাদা (মাদাপ্রতি ২টি গাছ)",
seedBamis:"BAMIS অনুযায়ী বীজ (শতকে ৪-৫ গ্রাম)",
seedPolybag:"পলিব্যাগ চারার বীজ (হেক্টরে ৮০০-১,০০০ গ্রাম)",
seedWarn:"⚠ দুটি বীজের হিসাব দুটি পদ্ধতির — সরাসরি বপনে পলিব্যাগ চারার চেয়ে বেশি বীজ লাগে। কেনার আগে বীজের প্যাকেট দেখুন।",
ha:"হেক্টর",estimate:"ফলন-স্তর চিহ্নিত ও আলাদা রাখা: জাতীয় গড় ~১৬.১ টন/হেক্টর (BBS ২০২৪-২৫, হিসাব করা), বারি লাউ-২ সম্ভাবনার নিম্নসীমা ৪৫ টন/হেক্টর (হ্যান্ডবুকের পরীক্ষার হিসাব), FRG 2024 লক্ষ্য ৬০ টন/হেক্টর (BARC) — লক্ষ্য, আপনার জমির প্রতিশ্রুতি নয়। ১ শতক = ৪০.৪৬৮৬ মি²; ১ হেক্টর = ২৪৭.১০৫ শতক।",
sow:"বপনের তারিখ সহায়ক",sowDate:"বপন / চারা রোপণের তারিখ",harvestOn:"প্রথম ফল তোলার সময় (+৬০ থেকে +৭০ দিন, বারি লাউ-১)",
winRabi:"BAMIS রবি মৌসুমের মধ্যে (আগস্ট-অক্টোবর)।",
winNctb:"নভেম্বর: NCTB পাঠ্যবইয়ের মৌসুমে (আগস্ট-নভেম্বর) আছে, কিন্তু BAMIS রবি মৌসুম (অক্টোবর) শেষের পরে — সূত্রে অমিল আছে, স্থানীয় অভ্যাস দেখুন।",
winSummer:"BAMIS গ্রীষ্ম মৌসুমের মধ্যে (ফেব্রুয়ারি-মে)। তাপসহনশীল বারি লাউ-৪ গ্রীষ্মের জাত।",
winOut:"BAMIS-এর দুই মৌসুমেরই (আগস্ট-অক্টোবর, ফেব্রুয়ারি-মে) বাইরে। BAMIS বলে সঠিক জাত হলে সারা বছর লাউ হয় — স্থানীয় অভ্যাস ও জাত যাচাই করুন।",
err:"মান যাচাই করুন — জমি ও গ্রাম ০-এর বেশি হতে হবে (জমি সর্বোচ্চ ১০০,০০০ শতক, গ্রাম সর্বোচ্চ ৫,০০০), তারিখ হতে হবে বাস্তব।",
nutT:"পুষ্টি হিসাব (কাঁচা লাউ, USDA FDC 169232)",grams:"কাঁচা লাউ (গ্রাম)",per:"পুষ্টি উপাদান",amount:"পরিমাণ",
nutNote:"প্রায় ৯৫.৫% পানি, ১০০ গ্রামে মাত্র ১৪ কিলোক্যালরি: মূলত পানি, পুষ্টি সামান্য। শুধু পুষ্টির পরিমাণ — চিকিৎসার দাবি নয়। ⚠ ফল তিতা লাগলে একদম খাবেন না — গাইড দেখুন।",
logT:"ফসল তোলার লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",kg:"তোলা ফসল (কেজি)",noteL:"নোট (ঐচ্ছিক, সর্বোচ্চ ১২০ অক্ষর)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"টি এন্ট্রি",emptyLog:"এখনো এন্ট্রি নেই। উপরে প্রথম ফসল যোগ করুন।",badLog:"এন্ট্রি বাতিল: বাস্তব তারিখ (ভবিষ্যতের নয়), কেজি ০-এর বেশি ও ১০০,০০০ পর্যন্ত, নোট সর্বোচ্চ ১২০ অক্ষর। আমদানি হতে হবে এমন এন্ট্রির JSON তালিকা।",
quizT:"কুইজ — যা শিখলেন যাচাই করুন",score:"সেরা স্কোর",check:"উত্তর যাচাই",again:"আবার চেষ্টা",
foot:"লাউ BD — অফলাইন, ট্র্যাকিং নেই। তথ্য ওয়েবে যাচাই ২০২৬-১২-২৪; প্রতিটি কার্ডে সূত্রের নাম আছে। অমিল হিসাব আলাদা দেখানো, গড় করা নয়। বীজ, সার ও পোকার সিদ্ধান্তে উপজেলা কৃষি কর্মকর্তাকে জিজ্ঞেস করুন।"}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>lang==="bn"?C.bnNum(v):String(v);
const fmt=v=>num(Number(v).toLocaleString("en-IN"));
function card(x){const d=x[lang];return `<article class="card${x.id==="bitter"?" danger":""}"><h3>${esc(d.t)}</h3><p>${esc(d.b)}</p><p class="src">${T[lang].source}: ${esc(d.s)}</p></article>`;}
function render(){
  const t=T[lang];
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  const app=$("app");
  if(tab==="guide"){app.innerHTML=`<div class="grid">${C.FACTS.map(card).join("")}</div>`;}
  else if(tab==="types"){
    let favs=[];try{favs=JSON.parse(localStorage.getItem("bottle-gourd-favs")||"[]");}catch(e){favs=[];}
    app.innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
    <select id="kind" aria-label="kind"><option value="">${t.all}</option><option value="bari">${t.bari}</option><option value="local">${t.local}</option><option value="lookalike">${t.lookalike}</option></select>
    <label><input id="favOnly" type="checkbox"> ${t.favOnly}</label></div><div id="list" class="grid"></div>`;
    const draw=()=>{const q=$("q").value.toLowerCase(),k=$("kind").value,fo=$("favOnly").checked;
      const rows=C.TYPES.filter(x=>(!k||x.kind===k)&&(!fo||favs.includes(x.id))&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d+" "+x.bn.d).toLowerCase().includes(q)));
      $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><button type="button" class="act ghost" data-fav="${x.id}" aria-pressed="${favs.includes(x.id)}">★ ${t.fav}</button><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p></article>`).join(""):`<p class="empty">${t.empty}</p>`;
      document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
        favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];
        localStorage.setItem("bottle-gourd-favs",JSON.stringify(favs));draw();});};
    $("q").oninput=draw;$("kind").onchange=draw;$("favOnly").onchange=draw;draw();
  }
  else if(tab==="planner"){
    app.innerHTML=`<section class="card"><h3>${t.field}</h3>
    <label>${t.decimal}<input id="dec" type="number" min="0" step="any" value="100"></label>
    <label>${t.yieldLevel}<select id="yLevel">${C.YIELD_LEVELS.map(y=>`<option value="${y.key}">${esc(y[lang])}</option>`).join("")}</select></label>
    <button id="fBtn" type="button" class="act">${t.calc}</button><div id="fOut"></div></section>
    <section class="card"><h3>${t.sow}</h3>
    <label>${t.sowDate}<input id="sowDate" type="date" value="2026-09-01"></label>
    <button id="sBtn" type="button" class="act">${t.calc}</button><div id="sOut"></div></section>
    <p class="src">${t.estimate}</p>`;
    $("fBtn").onclick=()=>{const r=C.planner(parseFloat($("dec").value),$("yLevel").value);
      $("fOut").innerHTML=!r?`<p class="err">${t.err}</p>`:`<p>${num(r.ha)} ${t.ha} (${fmt(r.m2)} m²)<br>
      ${t.estYield}: <b>${fmt(r.yieldKg)} kg</b><br>
      ${t.range}: <b>${fmt(r.rangeKg[0])}–${fmt(r.rangeKg[1])} kg</b><br>
      ${t.pits}: <b>${fmt(r.pits)} (${fmt(r.plants)})</b><br>
      ${t.seedBamis}: <b>${fmt(r.seedBamisLowG)}–${fmt(r.seedBamisHighG)} g</b><br>
      ${t.seedPolybag}: <b>${fmt(r.seedPolybagLowG)}–${fmt(r.seedPolybagHighG)} g</b><br>
      <span class="warn">${t.seedWarn}</span></p>`;};
    $("sBtn").onclick=()=>{const d=$("sowDate").value,w=C.sowingWindow(d);
      const note=w==="bamis-rabi"?t.winRabi:w==="nctb-only"?t.winNctb:w==="bamis-summer"?t.winSummer:t.winOut;
      $("sOut").innerHTML=!w?`<p class="err">${t.err}</p>`:`<p>${t.harvestOn}: <b>${num(C.addDays(d,60))} → ${num(C.addDays(d,70))}</b><br>${note}</p>`;};
  }
  else if(tab==="nutrition"){
    app.innerHTML=`<section class="card"><h3>${t.nutT}</h3>
    <label>${t.grams}<input id="grams" type="number" min="0" step="any" value="200"></label>
    <button id="nBtn" type="button" class="act">${t.calc}</button><div id="nOut"></div>
    <p class="src">${t.nutNote}</p></section>`;
    $("nBtn").onclick=()=>{const r=C.nutrition(parseFloat($("grams").value));
      $("nOut").innerHTML=!r?`<p class="err">${t.err}</p>`:`<table><tr><th>${t.per}</th><th>${t.amount}</th></tr>${r.map((x,i)=>`<tr><td>${esc(C.NUTRIENTS[i][lang])}</td><td><b>${num(x.amount)}</b> ${esc(x.unit)}</td></tr>`).join("")}</table>`;};
  }
  else if(tab==="log"){
    let list=[];try{list=JSON.parse(localStorage.getItem("bottle-gourd-log")||"[]");}catch(e){list=[];}
    const save=()=>localStorage.setItem("bottle-gourd-log",JSON.stringify(list));
    const today=new Date().toLocaleDateString("en-CA");
    app.innerHTML=`<section class="card"><h3>${t.logT}</h3>
    <label>${t.date}<input id="lDate" type="date" max="${today}"></label>
    <label>${t.kg}<input id="lKg" type="number" min="0" step="any"></label>
    <label>${t.noteL}<input id="lNote" type="text" maxlength="120"></label>
    <button id="lAdd" type="button" class="act">${t.add}</button><div id="lMsg"></div>
    <div id="lList"></div>
    <div class="bar"><button id="lExp" type="button" class="act ghost">${t.export}</button>
    <label>${t.import}<input id="lImp" type="file" accept="application/json"></label></div>
    <div class="bar"><input id="lDel" type="text" placeholder="${t.eraseHint}" aria-label="${t.eraseHint}"><button id="lErase" type="button" class="act ghost">${t.erase}</button></div></section>`;
    const draw=()=>{const totKg=Math.round(list.reduce((a,e)=>a+e.kg,0)*100)/100;
      $("lList").innerHTML=list.length?`<p><b>${num(list.length)} ${t.total} · ${num(totKg)} kg</b></p>`+list.map((e,i)=>`<p>${num(e.date)} · ${num(e.kg)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}" aria-label="delete">×</button></p>`).join(""):`<p class="empty">${t.emptyLog}</p>`;
      document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.del),1);save();draw();});};
    draw();
    $("lAdd").onclick=()=>{const e={date:$("lDate").value,kg:parseFloat($("lKg").value),note:$("lNote").value.trim()};
      if(!C.validEntry(e)||e.date>today){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;return;}
      list.push(e);save();$("lMsg").innerHTML="";draw();};
    $("lExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="bottle-gourd-harvest-log.json";a.click();};
    $("lImp").onchange=ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(txt=>{try{const arr=JSON.parse(txt);
      if(!Array.isArray(arr)||arr.length>10000||!arr.every(e=>C.validEntry(e)&&e.date<=today))throw new Error("bad");
      list=arr;save();draw();}catch(e){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;}});};
    $("lErase").onclick=()=>{if($("lDel").value!=="DELETE"){$("lMsg").innerHTML=`<p class="err">${t.eraseHint}</p>`;return;}list=[];save();draw();};
  }
  else if(tab==="quiz"){
    const best=localStorage.getItem("bottle-gourd-quiz-best");
    app.innerHTML=`<section class="card"><h3>${t.quizT}${best!==null?` · ${t.score}: ${num(best)}/${num(C.QUIZ.length)}`:""}</h3>
    ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p id="why${i}" hidden></p></fieldset>`).join("")}
    <button id="qBtn" type="button" class="act">${t.check}</button> <button id="qAgain" type="button" class="act ghost">${t.again}</button><div id="qOut"></div></section>`;
    $("qBtn").onclick=()=>{let score=0;C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      const ok=sel&&Number(sel.value)===q.answer;if(ok)score++;
      const w=$("why"+i);w.hidden=false;w.textContent=(ok?"✓ ":"✗ ")+q[lang].why;});
      const prev=Number(localStorage.getItem("bottle-gourd-quiz-best")||-1);
      if(score>prev)localStorage.setItem("bottle-gourd-quiz-best",String(score));
      $("qOut").innerHTML=`<p><b>${num(score)}/${num(C.QUIZ.length)}</b></p>`;};
    $("qAgain").onclick=render;
  }
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("bottle-gourd-lang",lang);render();};
render();
