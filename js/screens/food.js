/* Screen: food */
V.food=()=>{const n=Object.values(S.cart).reduce((a,b)=>a+b,0),t=Object.entries(S.cart).reduce((a,[i,q])=>a+MENU[i][2]*q,0);
return `<div class="pg"><div class="bh">${bk}<div class="g"><h2>Meghana Kitchen</h2><div class="sub" style="margin:0">★ 4.6 · Biryani, Andhra · 12 min</div></div></div>
<div class="fh"><div class="bowl">${Array.from({length:14},(_,i)=>`<i style="left:${46+34*Math.cos(i*1.3)}%;top:${46+34*Math.sin(i*1.3)}%;transform:rotate(${i*40}deg)"></i>`).join('')}</div></div>
<div class="card row" style="background:var(--soft)">${ic('tag')}<b style="font-size:13px">YELLU20 · 20% off above ₹499</b></div>
<div class="chips" style="margin:14px 0 2px">${['All','Biryani','Starters','Dessert'].map(c=>`<button class="cp ${S.cat==c?'on':''}" onclick="S.cat='${c}';go('food',1)">${c}</button>`).join('')}</div>
${MENU.map((m,i)=>S.cat=='All'||S.cat==m[3]?`<div class="card row item" style="animation-delay:${i*.06}s"><div class="th2">${m[4]}</div><div class="g"><b>${m[0]}</b><span>${m[1]}</span><b style="margin-top:2px">₹${m[2]}</b></div>${S.cart[i]?`<div class="stp"><button onclick="cart(${i},-1)">−</button>${S.cart[i]}<button onclick="cart(${i},1)">+</button></div>`:`<button class="add" onclick="cart(${i},1)">Add</button>`}</div>`:'').join('')}
<button class="btn k cart ${S.bump?'bump':''}" style="justify-content:space-between" onclick="${n?`go('checkout')`:`toast('Add a dish first')`}"><span>View cart · ${n} item${n==1?'':'s'}</span><span>₹${t}</span></button></div>`};
