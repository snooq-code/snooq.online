/* Screen: driverp (driver profile) */
V.driverp=()=>`<div class="pg">${bkt('ridepin','Your driver')}<div style="text-align:center"><div class="avr"><div class="av" style="width:90px;height:90px;font-size:30px">RK</div></div><h1 style="font-size:30px;margin-top:12px">Ravi Kumar</h1><span class="sub">Gold partner · 4 years with Yellu</span></div>
<div class="row" style="gap:8px;margin:16px 0">${[['4.92','Rating'],['3,214','Trips'],['98%','On time']].map(x=>`<div class="card g" style="text-align:center;padding:12px"><div class="d gold" style="font-size:22px">${x[0]}</div><span class="sub">${x[1]}</span></div>`).join('')}</div>
<div class="card row">${carSvg(90)}<div class="g"><b>White Nexon EV</b><span>KA 01 MX 4821 · Electric</span></div></div>
<h2>Badges</h2><div class="chips" style="flex-wrap:wrap">${['Top rated','Safe driver','Great conversation','Clean car'].map(b=>`<span class="pill">${ic('check',14)} ${b}</span>`).join('')}</div>
<h2>Languages</h2><div class="chips">${['Kannada','Hindi','English','Tamil'].map(l=>`<span class="pill">${l}</span>`).join('')}</div>
<h2>Recent reviews</h2>${[['Meera','Smooth ride and spotless car. Arrived exactly on time.'],['Arjun','Very polite and knew the best route in traffic.']].map(r=>`<div class="card" style="margin-bottom:10px"><b>${r[0]} <span class="gold">★★★★★</span></b><p class="sub" style="margin-top:4px">${r[1]}</p></div>`).join('')}
<div class="row" style="gap:10px;margin-top:14px"><button class="btn g" onclick="toast('Calling Ravi')">Call</button><button class="btn k g" onclick="go('help')">Message</button></div></div>`;
