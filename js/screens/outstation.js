/* Screen: outstation (one-way and round trips) */
const ORT=[11,13,14,18,34];
V.outstation=()=>{const pr=i=>Math.round(ORT[i]*250*(S.ot?1.8:1)/10)*10;return `<div class="pg">${bkt('taxihub','Outstation','Trips to other cities')}<div class="seg" style="margin-top:0">${['One-way','Round trip'].map((t,i)=>`<button class="${S.ot==i?'on':''}" onclick="S.ot=${i};go('outstation',1)">${t}</button>`).join('')}</div>
<div class="card"><div class="row"><span style="width:12px;height:12px;border-radius:50%;background:var(--y)"></span><div class="g"><b>Bengaluru</b><span>Koramangala, 5th Block</span></div></div><div class="row" style="margin-top:14px"><span style="width:12px;height:12px;background:var(--ink)"></span><div class="g"><b>Coorg (Madikeri)</b><span>250 km · about 5 h 30 min</span></div></div></div>
<h2>Date</h2><div class="chips">${['Sat 12','Sun 13','Mon 14','Tue 15'].map((d,i)=>`<button class="cp ${i==0?'on':''}">${d}</button>`).join('')}</div>
<h2>Pick a car</h2>${CARS.map((v,i)=>VR(i,`S.cv=${i};go('outstation',1)`,pr(i),'₹'+ORT[i]+' / km')).join('')}
<div class="card">${KV([['Driver allowance','₹300 / night'],['Tolls and parking','At actuals'],['Cancellation','Free until 2 hr before']])}</div>
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="done('Trip booked','Driver details arrive 2 hr before pickup','rhist')"><span>Book outstation</span><span>₹${pr(S.cv)}</span></button></div>`};
