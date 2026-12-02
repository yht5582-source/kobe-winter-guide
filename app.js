'use strict';
const $=id=>document.getElementById(id);
let route=0,selected=ROUTES[0][2][0],searchMode=false,showEmbed=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function drawMap(){
 const p=PLACES[selected];
 $('mapTitle').textContent=p.name;$('mapBadge').textContent=p.kind;
 $('station').textContent=p.station;$('exit').textContent=p.exit;
 $('navigate').href='https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',destination:p.query,travelmode:$('mode').value});
 $('embed').textContent=showEmbed?'關閉內嵌地圖':'在此載入地圖';
 $('map').hidden=!showEmbed;
 if(showEmbed){const url='https://maps.google.com/maps?'+new URLSearchParams({q:p.query,hl:'zh-TW',z:'15',output:'embed'});if($('map').getAttribute('src')!==url)$('map').src=url;}else $('map').removeAttribute('src');
}
function cards(){
 const q=$('search').value.trim().toLowerCase(), ids=searchMode?Object.keys(PLACES).filter(k=>Object.values(PLACES[k]).some(v=>v.toLowerCase().includes(q))):ROUTES[route][2];
 $('results').innerHTML=ids.map((id,i)=>{const p=PLACES[id];return '<article class="event"><div class="card standard-card '+(selected===id?'selected':'')+'" data-t="'+esc(p.kind)+'"><div class="cardtop"><span class="pill">'+esc(p.kind)+'</span>'+(searchMode?'':'<span class="quiet">第 '+(i+1)+' 站</span>')+'</div><h3>'+esc(p.name)+'</h3><p>'+esc(p.station)+'｜'+esc(p.exit)+'</p><div class="actions"><button class="btn" data-map="'+id+'">地圖與導航</button></div></div></article>';}).join('')||'<p class="empty">找不到相符地點，試試其他名稱。</p>';
}
function render(){
 $('routeTab').setAttribute('aria-pressed',String(!searchMode));$('placesTab').setAttribute('aria-pressed',String(searchMode));
 $('routes').hidden=searchMode;$('searchBox').hidden=!searchMode;
 $('heading').textContent=searchMode?'按地點探索':ROUTES[route][0];$('intro').textContent=searchMode?'可用景點名稱、車站或類型搜尋。':ROUTES[route][1];
 $('kicker').textContent=searchMode?'KOBE DIRECTORY':'KOBE WALK · '+String(route+1).padStart(2,'0');
 $('routeButtons').innerHTML=ROUTES.map(([name],i)=>'<button class="daytab '+(i===route?'active':'')+'" data-route="'+i+'" aria-pressed="'+(i===route)+'">'+esc(name)+'</button>').join('');
 cards();drawMap();
}
$('routeButtons').addEventListener('click',e=>{const b=e.target.closest('[data-route]');if(!b)return;route=+b.dataset.route;selected=ROUTES[route][2][0];render();$('routeButtons').querySelector('[data-route="'+route+'"]').focus();});
$('results').addEventListener('click',e=>{const b=e.target.closest('[data-map]');if(!b)return;selected=b.dataset.map;cards();drawMap();$('mapTitle').focus();});
$('placesTab').onclick=()=>{searchMode=true;render();$('search').focus()};$('routeTab').onclick=()=>{searchMode=false;selected=ROUTES[route][2][0];render()};
$('search').oninput=cards;$('mode').onchange=drawMap;$('embed').onclick=()=>{showEmbed=!showEmbed;drawMap()};
render();
