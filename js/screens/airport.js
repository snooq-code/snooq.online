/* Screen: airport (fixed-price transfers) */
V.airport=()=>{const pr=[699,799,849,1099,1990];return `<div class="pg">${bkt('taxihub','Airport transfer','Fixed price, flight tracked')}<div class="seg" style="margin-top:0">${['To airport','From airport'].map((t,i)=>`<button class="${S.ap==i?'on':''}" onclick="S.ap=${i};go('airport',1)">${t}</button>`).join('')}</div>
<h2 style="margin-top:6px">Terminal</h2>${RAD(['Terminal 1 · Domestic','Terminal 2 · International'],'tr','airport')}
<input class="inp" placeholder="Flight number (optional)" aria-label="Flight number"><div class="card" style="margin-top:12px">${TG('Meet and greet','Driver waits with a name board')}${TG('Flight tracking','Pickup adjusts to delays')}${TG('Child seat','Free on request',0)}</div>
<h2>Pick a car</h2>${CARS.map((v,i)=>VR(i,`S.cv=${i};go('airport',1)`,pr[i],v[1])).join('')}
<button class="btn" style="margin-top:12px;justify-content:space-between" onclick="done('Airport transfer booked','Your driver tracks your flight','rhist')"><span>Book transfer</span><span>₹${pr[S.cv]}</span></button>${TB('airport')}</div>`};
