let cat="all",q="";const $=s=>document.querySelector(s);
document.title=BRAND+" | ألعاب";$(".logo").textContent=BRAND;
$("#st").innerHTML=`<div><b>${ITEMS.length}</b><span>لعبة وتطبيق</span></div><div><b>${ITEMS.filter(i=>i.cat!=="apps").length}</b><span>لعبة</span></div><div><b>0</b><span>تحميل مطلوب</span></div>`;
$("#chips").innerHTML=CATS.map(([k,v])=>`<button class="chip${k==="all"?" on":""}" data-k="${k}">${v}</button>`).join("");
$("#chips").onclick=e=>{if(!e.target.dataset.k)return;cat=e.target.dataset.k;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c===e.target));draw()};
$("#q").oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
function draw(){const l=ITEMS.filter(i=>(cat==="all"||i.cat===cat)&&(i.t+i.d).toLowerCase().includes(q));
$("#grid").innerHTML=l.length?l.map(i=>`<button class="card" style="--a:${i.c[0]};--b:${i.c[1]}" onclick="play('${i.id}',${i.app?1:0})">${i.new?'<span class="tag">جديد</span>':''}<div class="art">${i.e}</div><div class="info"><h3>${i.t}</h3><p>${i.d}</p><span class="play">${i.app?"افتح التطبيق":"العب دلوقتي"}</span></div></button>`).join(""):'<div class="none">مفيش نتائج 🔍</div>'}
function play(id,app){const u=(app?"apps/":"games/")+id+"/index.html";$("#fr").src=u;$("#nw").href=u;$("#ov").style.display="block";$("#bar").style.display="flex"}
function stop(){$("#fr").src="about:blank";$("#ov").style.display="none";$("#bar").style.display="none"}
function full(){const f=$("#ov");(f.requestFullscreen||f.webkitRequestFullscreen||function(){}).call(f)}
draw();
