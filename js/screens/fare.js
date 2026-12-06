/* Screen: fare (estimate, price lock, payment) */
V.fare=()=>{const c=CARS[S.cv],p=c[2],b=Math.round(p*.38),d=Math.round(p*.46),t=Math.round(p*.08),x=p-b-d-t,tot=p-(S.rp?50:0);
return `<div class="pg">${bkt('taxi','Fare estimate',c[0]+' · 6.4 km · 22 min')}
<div class="lcard" style="cursor:default"><div class="row"><div class="g"><small>Estimated total</small><div class="d gold" style="font-size:46px">₹${tot}</div></div>${carSvg(100)}</div><span class="pill" style="margin-top:10px">${ic('shield',14)} Price locked for <b id="lk">5:00</b></span></div>
<h2>Fare breakdown</h2><div class="card">${KV([['Base fare','₹'+b],['Distance · 6.4 km','₹'+d],['Time · 22 min','₹'+t],['Taxes and fees','₹'+x]].concat(S.rp?[['RIDE50 discount','−₹50']]:[]))}</div>
<h2>Demand</h2><div class="card"><div class="row"><b class="g">Normal demand</b><span>No surge pricing</span></div><div class="bar"><i id="pb" style="width:34%"></i></div></div>
<div class="card row" style="margin-top:12px"><div class="chip">${ic('tag')}</div><div class="g"><b>RIDE50</b><span>₹50 off this ride</span></div><button class="pill" onclick="S.rp=!S.rp;go('fare',1)">${S.rp?'Remove':'Apply'}</button></div>
<h2>Pay with</h2>${PM.map((q,i)=>`<div class="card row" style="margin-bottom:8px" onclick="S.pm=${i};go('fare',1)"><div class="chip">${ic(q[2])}</div><div class="g"><b>${q[0]}</b><span>${q[1]}</span></div><i class="rd ${S.pm==i?'on':''}"></i></div>`).join('')}
<button class="btn" style="margin-top:14px" onclick="conf2(this)">Confirm ${c[0]} · ₹${tot}</button></div>`};
A.fare=()=>{let s=300;S.tm.push(setInterval(()=>{s=Math.max(0,s-1);const e=$('#lk');e&&(e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'))},1000))};
function conf2(b){b.innerHTML='<span class="spn"></span>Requesting your driver';setTimeout(()=>go('finding'),1100)}
