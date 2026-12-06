/* Screen: chist */
V.chist=()=>`<div class="pg">${bkt('orders','Package history')}${[['YLU-2048','Whitefield · On the way','box'],['YLU-1977','Jayanagar · Delivered 3 Dec','box'],['YLU-1902','Indiranagar · Delivered 26 Nov','box']].map(x=>R(x[2],x[0],x[1],CH,"go('pod')")).join('')}</div>`;
