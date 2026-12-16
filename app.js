'use strict';
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
const icons={
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 book:'<path d="M12 6C8 3 5 4 2 4v15q5-1 10 1 5-2 10-1V4q-5-1-10 2v14"/>',
 save:'<path d="M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5Z"/>',
 rnd:'<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(-10 12 12)"/><circle cx="7" cy="9" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="17" cy="15" r=".9"/>',
 menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',down:'<path d="m6 9 6 6 6-6"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 leaf:'<path d="M20 2C10 7 3 3 3 13a8 8 0 0 0 8 8c10 0 11-13 9-19ZM2 22 16 8M8 16l6-1"/>',
 time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16 7-2 7-6 3 2-7Z"/>',check:'<path d="M3 13l5 5L21 5"/>',
 hammer:'<path d="m7 7 4-4 7 1 4 5-4 4-4-4L5 21l-3-3 10-11-2-2"/>'
};
const I=k=>`<svg viewBox="0 0 24 24" class="ico" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`;
function categories(){return {res:[tr('Ресурсы'),'Resources_Blueberry'],gear:[tr('Снаряжение'),'ResourcesTwinedRope'],build:[tr('Строительство'),'Tile_Workbench'],food:[tr('Кулинария'),'ResourcesBlueberryBread'],creatures:[tr('Существа'),'VaesenMossTroll'],people:[tr('Персонажи'),'CharValin'],places:[tr('Локации'),'Forest_Firtree'],quests:[tr('Задания'),'Resources_Feather'],guides:[tr('Руководства'),'VaesenSprygGnomes']}}
const UI={"Ресурсы":"Resources","Снаряжение":"Equipment","Строительство":"Building","Кулинария":"Cooking","Существа":"Creatures","Персонажи":"Characters","Локации":"Locations","Задания":"Quests","Руководства":"Guides","статья":"article","статьи":"articles","статей":"articles","Выпечка":"Baking","Главная":"Home","Поиск по вики":"Search the wiki","Поиск по вики…":"Search the wiki…","На главную":"Home","Все статьи":"All articles","Справочник":"Field Guide","Рецепты":"Recipes","Случайная статья":"Random article","Избранное":"Favorites","Меню":"Menu","Неофициальная русская вики":"Unofficial English wiki","Сборка":"Build","Игра и иллюстрации":"Game and artwork","Об игре и источниках":"About and sources","Читать статью":"Read article","Русская вики":"English Wiki","Оглавление":"Contents","Предыдущая иллюстрация":"Previous illustration","Следующая иллюстрация":"Next illustration","Первые шаги":"First steps","Где найти кремень, как помочь Валину и из чего сделать постель для первого жителя.":"Find Flint, help Valin and build a bed for your first resident.","Все руководства":"All guides","Для первого лагеря":"Your first camp","Недавно открывали":"Recently viewed","Серп":"Sickle","Топор":"Axe","Грабли":"Rake","Совок":"Trowel","Вручную":"By hand","Чем добывается":"How to gather","Можно собрать без инструмента.":"No tools required.","Другие подходящие инструменты":"Other suitable tools","Все способы":"All methods","по инструменту":"by tool","Убрать из избранного":"Remove from favorites","Добавить в избранное":"Add to favorites","В избранное":"Add to favorites","Пройдено":"Completed","Результаты поиска":"Search results","Фильтр по названию…":"Filter by name…","Фильтр по названию":"Filter by name","По запросу":"Results for","Отмечайте пройденные задания на их страницах. Выполнено":"Mark quests as complete on their pages. Completed","из":"of","Все":"All","Здесь появятся отмеченные статьи. Сохраните нужную страницу кнопкой с закладкой.":"Your favorite articles will appear here. Select the bookmark on an article to save it.","Совпадений нет. Попробуйте другое название.":"No matches. Try a different name.","Облицовка":"Cladding","Отделка дома":"Dwelling finishes","Без молотка":"No hammer required","Вручную или":"By hand or","ур.":"Lv.","или":"or","мин":"min","с":"s","шт.":"pcs","за цикл":"per cycle","Число повторов":"Number of batches","Уменьшить":"Decrease","Увеличить":"Increase","Дополнительно за цикл":"By-products per cycle","Найдите результат или ингредиент. Откройте статью о предмете, чтобы рассчитать материалы на несколько повторов.":"Search by item or ingredient. Open an item to calculate the materials for multiple batches.","Например, кремень":"Try Flint","Поиск по рецептам":"Search recipes","Рабочее место":"Crafting station","Все станции и инструменты":"All stations and tools","Большой очаг":"Large Hearth","Способ":"Method","рецепт":"recipe","рецепта":"recipes","рецептов":"recipes","Результат":"Result","Материалы":"Ingredients","Где сделать":"Crafted at","Также":"Also yields","Совпадений нет. Измените фильтры.":"No matches. Try changing the filters.","Способ получения":"Method","предмет снаряжения":"a piece of equipment","предмет для приготовления пищи":"a cooking ingredient","материал":"a material","Получить его можно несколькими способами.":"There are several ways to get it.","Для получения понадобятся":"You will need","Прохождение":"Walkthrough","Спойлеры":"Spoilers","Уровень":"Level","Базовые рецепты":"Basic recipes","Где найти":"Where to find","Места сбора":"Gathering locations","Отметить пройденным":"Mark as complete","Что можно найти":"What you can find","Состав находок меняется от мира к миру. В списке указаны возможные ресурсы этой местности.":"Resources vary from world to world. The following can appear in this area.","Способы получения":"How to obtain","Стоимость постройки":"Building cost","Получение":"How to obtain","Дополнительный продукт":"Obtained as a by-product","Что можно добыть":"Resources you can gather","Улучшения":"Upgrades","Рецепты станции":"Station recipes","Доступные постройки":"Available structures","Используется в рецептах":"Used in recipes","Улучшение станций":"Station upgrades","См. также":"See also","Связанные статьи":"Related articles","Источники":"Sources","Раздел":"Section","Категория":"Category","Профессия":"Occupation","В стопке":"Stack size","Сбор":"Gathering","Улучшений":"Upgrades","все статьи":"all articles","Все результаты":"All results","Совпадений нет":"No matches","Статья добавлена в избранное":"Added to favorites","Статья убрана из избранного":"Removed from favorites"};
const EN_DATA=Object.fromEntries(Object.entries(RU_DATA).map(([k,v])=>[k,{...v,...EN_TEXT[k]}]));
const EN_RECIPES=RU_RECIPES.map(r=>({...r,mode:EN_MODES[r.mode]}));
const locales=['ru','en'];
const sectionSlug={res:'resources',gear:'equipment',build:'building',food:'cooking',creatures:'creatures',people:'characters',places:'locations',quests:'quests',guides:'guides'};
const slugs=Object.fromEntries(Object.entries(EN_TEXT).map(([k,v])=>[k,v.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')]));
const BASE='/trollheim-wiki/';
function pagePath(key,language){
 const base=BASE+language+'/';
 if(!key)return base;
 const [type,id]=key.split('/');
 if(type==='a'&&Object.hasOwn(RU_DATA,id))return base+sectionSlug[RU_DATA[id].cat]+'/'+slugs[id]+'/';
 if(type==='c'&&Object.hasOwn(sectionSlug,id))return base+sectionSlug[id]+'/';
 if(['saved','all','search','about','recipes'].includes(type))return base+type+'/';
 return base;
}
const pageKey=()=>document.body.dataset.page||'';
const pageLink=key=>pagePath(key,lang);
function currentURL(code){
 const path=pagePath(pageKey(),code);
 if(pageKey()!=='search')return path;
 const q=new URLSearchParams(location.search).get('q');
 return path+(q?'?q='+encodeURIComponent(q.slice(0,96)):'');
}
function restoreOldLinks(){
 const key=location.hash.slice(1),old=new URLSearchParams(location.search).get('lang');
 let code=['en','ru'].includes(old)?old:lang;
 const atRoot=location.pathname===BASE||location.pathname===BASE+'index.html';
 if(!old&&atRoot){try{if(localStorage.getItem('tg.lang')==='en')code='en'}catch{}}
 if(key&&/^(a\/|c\/|recipes$|about$|saved$|all$|search\/)/.test(key)){
  let suffix='';
  if(key.startsWith('search/')){try{suffix='?q='+encodeURIComponent(decodeURIComponent(key.slice(7)).slice(0,96))}catch{}}
  location.replace(pagePath(key,code)+suffix);
 }else if(atRoot||old==='ru'||old==='en'){
  if(code!==lang)location.replace(currentURL(code));
  else try{history.replaceState(null,'',currentURL(code))}catch{}
 }
}
function switchLocale(next){
 if(!locales.includes(next))return;
 try{localStorage.setItem('tg.lang',next)}catch{}
 if(lang===next)return;
 const selected=$('.chips .chosen')?.dataset.tab;
 const sample=selected&&names.find(k=>(route==='c'?D[k].sub:C[D[k].cat][0])===selected);
 const fields=['#query','#filter','#harvest','#needle','#station','#mode'].map(id=>[id,id==='#mode'?R.findIndex(r=>r.mode===$(id)?.value):$(id)?.value]);
 const details=all('main details').map(el=>el.open),batches=all('[data-rec]').map(el=>+el.dataset.mult);
 const to=currentURL(next);
 try{sessionStorage.setItem('tg.switch',JSON.stringify({to,sample,fields,details,batches,leaf}))}catch{}
 location.assign(to);
}
function restoreView(){
 let state;
 try{state=JSON.parse(sessionStorage.getItem('tg.switch'));sessionStorage.removeItem('tg.switch')}catch{}
 if(!state||state.to!==location.pathname+location.search)return;
 const {sample,fields,details,batches}=state;
 if(sample&&D[sample]){
  const label=route==='c'?D[sample].sub:C[D[sample].cat][0];
  all('.chips button').find(b=>b.dataset.tab===label)?.click();
 }
 for(const [id,value] of fields){
  const el=$(id);if(!el||value==null)continue;
  if(id==='#mode')el.value=R[value]?.mode||'';else el.value=value;
  if(id!=='#query'&&el.value)el.dispatchEvent(new Event(id==='#harvest'?'change':'input'));
 }
 all('main details').forEach((el,i)=>el.open=!!details[i]);
 all('[data-rec]').forEach((el,i)=>{
  if(Number.isInteger(batches[i])&&batches[i]>1&&batches[i]<=99){el.dataset.mult=batches[i];el.innerHTML=recipe(R[+el.dataset.rec],+el.dataset.rec,batches[i])}
 });
 if(!route&&state.leaf>0)all('[data-leaf]')[state.leaf]?.click();
}

function initialLanguage(){return document.documentElement.lang==='en'?'en':'ru'}
let lang,english,D,R,C,tlabel,searchInfo;
const tr=s=>english?UI[s]:s;
function setLanguage(next){
 lang=next;english=lang==='en';
 D=english?EN_DATA:RU_DATA;
 R=english?EN_RECIPES:RU_RECIPES;
 C=categories();
 tlabel=toolLabels();


}
function localLinks(value,code){
 if(typeof value==='string')return value.replace(/href="#a\/(\w+)"/g,(_,id)=>'href="'+pagePath('a/'+id,code)+'"');
 if(Array.isArray(value))return value.map(item=>localLinks(item,code));
 return value;
}
for(const [data,code] of [[RU_DATA,'ru'],[EN_DATA,'en']]){
 for(const entry of Object.values(data)){
  for(const field of ['where','desc','body','gather','specific'])if(entry[field])entry[field]=localLinks(entry[field],code);
 }
}
setLanguage(initialLanguage());
function languagePicker(){
 const options=locales.map(code=>{
  const label=code==='ru'?'Русский':'English',selected=lang===code;
  const href=esc(currentURL(code));

  return `<a lang="${code}" hreflang="${code}" title="${label}" aria-label="${label}" href="${href}" data-lang="${code}"${selected?' aria-current="true"':''}>${code.toUpperCase()}</a>`;
 });
 return `<div class="languages" role="group" aria-label="${english?'Language':'Язык'}">${options.join('<i aria-hidden="true"></i>')}</div>`;
}

const names=Object.keys(D),cats=Object.keys(C),byCat=c=>names.filter(k=>D[k].cat===c),cmp=(a,b)=>D[a].name.localeCompare(D[b].name,lang,{numeric:true}),uniq=l=>Array.from(new Set(l)),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),norm=s=>String(s||'').toLowerCase().replaceAll('ё','е').normalize('NFD').replace(/([a-z])[\u0300-\u036f]+/g,'$1').replace(/[^а-яa-z0-9]+/g,' ').trim();
function save(key,value){try{localStorage.setItem('tg.'+key,JSON.stringify(value))}catch{}}
function read(key){try{return JSON.parse(localStorage.getItem('tg.'+key))||[]}catch{return []}}
let fav=read('fav').filter(k=>D[k]),recent=read('recent').filter(k=>D[k]),done=read('done'),timer,route,activeKey;
function msg(t){let el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),2350)}
const plural=(n,forms=[tr('статья'),tr('статьи'),tr('статей')])=>n+' '+forms[english?(n===1?0:1):n%100>10&&n%100<15?2:n%10===1?0:n%10>1&&n%10<5?1:2];
const out=k=>R.filter(x=>x.out===k),used=k=>R.filter(x=>x.ing.some(([q])=>q===k)),by=k=>R.filter(x=>x.station===k||k==='Tile_LargeHearth'&&x.mode===tr('Выпечка')),extra=k=>R.filter(x=>x.extra?.some(([q])=>q===k));
const img=(name,c='',lazy=true)=>`<img alt="" class="${c}" ${lazy?'loading="lazy"':''} src="${BASE}i/${name}.webp">`;
const pic=(k,c='',lazy=true)=>img(D[k].icon,c,lazy);
const cover=k=>D[k]?D[k].icon:'T_FieldGuide'+k+'_UI';
const article=(k,label)=>`<a href="${pageLink('a/'+k)}">${label||D[k].name}</a>`;
const jump=(k,label)=>`<a class="jump" href="${pageLink('a/'+k)}">${pic(k)}<span>${label||D[k].name}</span></a>`;
const h2=s=>`<h2>${s}</h2>`;
const heading=(s,other='')=>`<div class="heading"><h2>${s}</h2><span class="rule"></span>${other}</div>`;
const crumbs=(cat,tail)=>`<div class="crumbs"><a href="${pageLink('')}">${tr("Главная")}</a> <b>›</b> ${cat?`<a href="${pageLink('c/'+cat)}">${C[cat][0]}</a>`:''}${cat&&tail?' <b>›</b> ':''}${tail||''}</div>`;
const searchBox=(large=false,v='')=>`<form action="${pageLink('search')}" method="get" class="search ${large?'large':''}" role="search"><label for="query" class="sr">${tr("Поиск по вики")}</label>${I('search')}<input name="q" id="query" type="search" autocomplete="off" spellcheck="false" placeholder="${tr('Поиск по вики…')}" value="${esc(v)}" maxlength="96"><kbd>/</kbd><div id="hits" hidden></div></form>`;
const badge=()=>img('q_logo','logotype',false).replace('alt=""','alt="Trollheim: Gnomes" fetchpriority="high"');
function renderTopBar(){
 document.body.classList.toggle('front',!route);
 $('#top').innerHTML=`<div class="wrap bar">${route?`<a class="brand" href="${pageLink('')}" aria-label="${tr("На главную")}">${badge()}</a>`:('<a href="'+pageLink("all")+'" class="tinyhome" aria-label="'+tr("Все статьи")+'">'+tr("Справочник")+'</a>')}<nav id="nav">
 <div class="drop"><button id="menu" aria-expanded="false" class="navitem ${route==='c'&&activeKey!=='guides'?'selected':''}">${tr("Справочник")} ${I('down')}</button>
 <div class="pop" hidden>${cats.slice(0,8).map(c=>`<a href="${pageLink('c/'+c)}">${C[c][0]}</a>`).join('')}<a href="${pageLink('all')}">${tr("Все статьи")}</a></div></div>
 <a class="navitem ${route==='recipes'?'selected':''}" href="${pageLink('recipes')}">${tr("Рецепты")}</a>
 <a class="navitem ${activeKey==='guides'?'selected':''}" href="${pageLink('c/guides')}">${tr("Руководства")}</a>
 <button class="navitem random" data-random>${tr("Случайная статья")}</button></nav>
 <div class="tools">${languagePicker()}<a aria-label="${tr("Избранное")}" class="saved ${route==='saved'?'selected':''}" href="${pageLink('saved')}">${I('save')}<span>${tr("Избранное")}</span><small>${fav.length||''}</small></a><button class="toggle" aria-label="${tr("Меню")}" aria-expanded="false">${I('menu')}</button></div></div>`;
 $('footer').innerHTML=`<div class="wrap foot"><div>${tr("Неофициальная русская вики")} · ${tr("Сборка")} 27381879<br>${tr("Игра и иллюстрации")} © Trollheim Tvier AB</div><div class="site-links"><a href="${pageLink('about')}">${tr("Об игре и источниках")}</a><a href="${pageLink('all')}">${english?'Site map':'Карта сайта'}</a></div><a href="${pageLink('')}">${tr("На главную")} ↑</a></div>`;
}
const leaves=['MossTroll','Valin','LiljeFaeries','Base','HaslTroll','SprygGnomes'];
let leaf=0;
function sketch(){
 const k=leaves[leaf],v=D[k];
 return `<div class="portrait"><a href="${pageLink('a/'+k)}" aria-label="${v.name}">${img(v.art||v.icon,(v.art||v.icon).includes('FieldGuide')?'drawing':'',false)}</a></div>
 <div class="copy"><div class="sectionname"><a href="${pageLink('c/'+v.cat)}">${C[v.cat][0]}</a></div>
 <h2>${article(k)}</h2><p>${v.desc}</p>
 <a class="readmore" href="${pageLink('a/'+k)}">${tr("Читать статью")} <span>⟶</span></a></div>`;
}
function home(){
 return `<section class="hero wrap"><div class="frontTitle"><h1>${badge()}</h1><div class="subtitle">${tr("Русская вики")}</div>${searchBox(true)}</div></section>
 <div class="wrap page root">
 <div class="spread"><section class="toc"><h2>${tr("Оглавление")}</h2>
 ${cats.slice(0,8).map(c=>`<a href="${pageLink('c/'+c)}">${img('q_'+c,'glyph',false)}<span>${C[c][0]}</span><i></i><b>${byCat(c).length}</b></a>`).join('')}
 <a class="allpages" href="${pageLink('all')}">${tr("Все статьи")} <i></i><b>${names.length}</b></a></section>
 <section class="folio"><div id="leaf" aria-live="polite">${sketch()}</div>
 <div class="flip"><button data-flip="-1" aria-label="${tr("Предыдущая иллюстрация")}">‹</button>${leaves.map((k,i)=>`<button aria-label="${D[k].name}" data-leaf="${i}" aria-pressed="${leaf===i}"></button>`).join('')}<button data-flip="1" aria-label="${tr("Следующая иллюстрация")}">›</button></div></section></div>
 <div class="lower"><section class="begin"><a href="${pageLink('a/firstSteps')}" aria-label="${tr("Первые шаги")}">${img(cover('VaesenSprygGnomes'))}</a><div><h2>${article('firstSteps',tr('Первые шаги'))}</h2><p>${tr("Где найти кремень, как помочь Валину и из чего сделать постель для первого жителя.")}</p><a class="readmore" href="${pageLink('c/guides')}">${tr("Все руководства")} <span>⟶</span></a></div></section>
 <section class="collected"><h2>${tr("Для первого лагеря")}</h2><div class="fast">${['Item_Flint','Item_FirTwig','Item_FlintSickle','Item_KirskalLeaf','Tile_BarkWorkbench','Tile_Fireplace'].map(k=>jump(k)).join('')}</div></section></div>
 ${recent.length?heading(tr('Недавно открывали'))+cards(recent.slice(0,6)):''}
 </div>`;
}
const toolGroups=['Sickle','Axe','Rake','Digtool'];
function toolLabels(){return [tr('Серп'),tr('Топор'),tr('Грабли'),tr('Совок')]}
const getGroup=k=>k?toolGroups.find(t=>k.endsWith(t)):'hand';
const hasTool=(v,id)=>v.gather?.some(([arr])=>id==='hand'?!arr.length:toolGroups.includes(id)?arr.some(k=>getGroup(k)===id):arr.includes(id));
function gatherSummary(v){
 if(!v.gather)return v.brief||'';
 return uniq(v.gather.map(([l])=>l.length?D[l[0]].name:tr('Вручную'))).join(' · ');
}
function collection(v){
 if(v.specific)return h2(tr('Чем добывается'))+'<p>'+v.specific+'</p>';
 if(!v.gather)return '';
 const groups={};
 for(const [ids,note] of v.gather){
  const key=ids[0]||'hand';groups[key]??={ids,notes:[]};
  if(note)groups[key].notes.push(note)
 }
 return h2(v.methodTitle||tr('Чем добывается'))+`<div class="gather">${Object.values(groups).map(({ids,notes})=>`<div class="method">
 ${ids.length?jump(ids[0]):('<strong>'+tr("Вручную")+'</strong>')}
 ${notes.length?`<p>${notes.join(' ')}</p>`:ids.length?'':('<p>'+tr("Можно собрать без инструмента.")+'</p>')}
 ${ids.length===2?jump(ids[1]):ids.length>2?`<details><summary>${tr("Другие подходящие инструменты")}</summary>${ids.slice(1).map(i=>jump(i)).join('')}</details>`:''}</div>`).join('')}</div>`;
}
function resourceFilter(){
 return `<div class="gfilter"><label for="harvest">${english?'Gathering method':tr('Чем добывается')}</label><select id="harvest"><option value="">${tr("Все способы")}</option><option value="hand">${tr("Вручную")}</option>${toolGroups.map((t,i)=>`<option value="${t}">${tlabel[i]}</option><optgroup label="${tlabel[i]} · ${tr("по инструменту")}">${names.filter(k=>k.startsWith('Item_')&&k.endsWith(t)).sort(cmp).map(k=>`<option value="${k}">${D[k].name}</option>`).join('')}</optgroup>`).join('')}</select></div>`
}

function saveBtn(k){return `<button class="pin ${fav.includes(k)?'on':''}" aria-label="${fav.includes(k)?tr('Убрать из избранного'):tr('Добавить в избранное')}" title="${fav.includes(k)?tr('Убрать из избранного'):tr('В избранное')}" aria-pressed="${fav.includes(k)}" data-save="${k}">${I('save')}</button>`}
function cards(ks,method=''){
 return `<div class="cards">${ks.map(k=>`<div class="card"><a href="${pageLink('a/'+k)}">${pic(k)}<div><h3>${D[k].name}</h3><small>${(method?D[method]?.name||(method==='hand'?tr('Вручную'):gatherSummary({...D[k],gather:D[k].gather.filter(([l])=>getGroup(l[0])===method)})):gatherSummary(D[k]))||D[k].sub}${done.includes(k)?(' · '+tr("Пройдено")):''}</small></div></a>${saveBtn(k)}</div>`).join('')}</div>`;
}
function indexSearch(){return Object.fromEntries(names.map(k=>[k,[norm(D[k].name),norm((english?RU_DATA:EN_DATA)[k].name+' '+D[k].alias+' '+D[k].sub+' '+C[D[k].cat][0]),norm([D[k].where,D[k].desc,D[k].specific,D[k].body,gatherSummary(D[k])].join(' ').replace(/<[^>]+>/g,' '))]]));
}
searchInfo=indexSearch();
function score(k,q){
 let [n,a,b]=searchInfo[k];if(!q)return 1;
 if(n===q)return 1000;
 const other=norm((english?RU_DATA:EN_DATA)[k].name);
 if(other===q)return 980;
 if(other.startsWith(q))return 775-other.length;
 if(n.startsWith(q))return 800-n.length;if(n.includes(q))return 650-n.length;
 if(a.includes(q))return 500-n.length;
 if(q.split(' ').every(w=>(n+' '+a).includes(w)))return 330;
 return q.length>2&&q.split(' ').every(w=>(n+' '+a+' '+b).includes(w))?100:0;
}
function find(q,ks=names){q=norm(q);return ks.map(k=>[k,score(k,q)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||cmp(a[0],b[0])).map(x=>x[0])}
function listPage(c,query){
 let ks=c==='saved'?fav:c==='all'||c==='search'?names:byCat(c);
 let title=c==='saved'?tr('Избранное'):c==='all'?tr('Все статьи'):c==='search'?tr('Результаты поиска'):C[c][0];
 if(c==='search')ks=find(query,ks);
 const sub=k=>c in C?D[k].sub:C[D[k].cat][0],subs=uniq(ks.map(sub)),state={s:'',q:''};
 if(c!=='search'&&c!=='saved'&&c!=='guides'&&c!=='quests')ks=ks.slice().sort(cmp);
 const sorted=()=>ks.filter(k=>!state.s||sub(k)===state.s);
 let inner=`<div class="wrap page inner">${crumbs('',title)}<div class="listhead"><h1>${title}</h1>${ks.length&&c!=='search'?`<input class="field" type="search" id="filter" placeholder="${tr("Фильтр по названию…")}" aria-label="${tr("Фильтр по названию")}">`:''}</div>
 ${c==='search'?`<p>${tr("По запросу")} ${english?'“':'«'}${esc(query)}${english?'”':'»'}</p>`:''}
 ${c==='quests'?`<p>${tr("Отмечайте пройденные задания на их страницах. Выполнено")} ${ks.filter(k=>done.includes(k)).length} ${tr("из")} ${ks.length}.</p>`:''}
 ${ks.length?`<div class="chips"><button class="chosen" data-tab="">${tr("Все")}</button>${subs.map(z=>`<button data-tab="${z}">${z}</button>`).join('')}</div>`:''}
 ${c==='res'||c==='all'?resourceFilter():''}<div id="results"></div></div>`;
 const refresh=()=>{
  let method=$('#harvest')?.value;let l=sorted().filter(k=>!method||hasTool(D[k],method)).filter(k=>!state.q||searchInfo[k][0].includes(state.q)||searchInfo[k][1].includes(state.q));
  $('#results').innerHTML=l.length?`<div class="resultcount">${plural(l.length)}</div>`+cards(l,method):`<div class="empty">${c==='saved'&&!ks.length?tr('Здесь появятся отмеченные статьи. Сохраните нужную страницу кнопкой с закладкой.'):tr('Совпадений нет. Попробуйте другое название.')} <a href="${pageLink('all')}">${tr("Все статьи")}</a></div>`;
 };
 return [inner,()=>{refresh();if($('#harvest'))$('#harvest').onchange=refresh;if($('#filter'))$('#filter').oninput=e=>{state.q=norm(e.target.value);refresh()};
 all('[data-tab]').forEach(b=>b.onclick=()=>{all('[data-tab]').forEach(x=>x.classList.toggle('chosen',x===b));state.s=b.dataset.tab;refresh()})}];
}
function station(r){
 const label=r.station?article(r.station):r.mode===tr('Вручную')?tr('Вручную'):r.mode===tr('Облицовка')?tr('Отделка дома'):tr('Без молотка');
 return (r.hand&&r.station?(tr("Вручную или")+' '):'')+label+(r.lvl&&r.station.startsWith('Tile_')?` <small>${tr("ур.")} ${r.lvl}</small>`:'')+(r.mode===tr('Выпечка')?(' '+tr("или")+' ')+article('Tile_LargeHearth'):'')
}
function ingredients(arr,mult=1){return `<div class="ingredients">${arr.map(([k,n])=>`<a href="${pageLink('a/'+k)}">${pic(k)}<span>${D[k].name}</span><b>×&nbsp;${n*mult}</b></a>`).join('')}</div>`}
const time=s=>s>=60?Math.floor(s/60)+(' '+tr("мин"))+(s%60?' '+(s%60)+(' '+tr("с")):''):s+(' '+tr("с"));
function recipe(r,i,m=1){
 return `<div class="recipe"><div class="recipehead"><div><h3>${r.mode}${r.qty?' · '+r.qty*m+(english?'':(' '+tr("шт."))):''}</h3><div>${station(r)}${r.secs?`<span class="duration">${I('time')} ${time(r.secs)} ${tr("за цикл")}</span>`:''}</div></div>
 <div class="step" aria-label="${tr("Число повторов")}"><button aria-label="${tr("Уменьшить")}" data-delta="-1" ${m===1?'disabled':''}>${I('minus')}</button><span title="${tr("Число повторов")}">${m}×</span><button aria-label="${tr("Увеличить")}" data-delta="1" ${m===99?'disabled':''}>${I('plus')}</button></div></div>
 ${ingredients(r.ing,m)}
 ${r.extra?.length?`<div class="extra">${tr("Дополнительно за цикл")} · ${r.extra.map(([k,p,a,b])=>article(k)+' × '+a+(a!==b?'–'+b:'')+(p!==100?' ('+p+'%)':'')).join(', ')}</div>`:''}</div>`;
}
function recipesPage(){
 const stations=uniq(R.map(v=>v.station).filter(Boolean)).sort(cmp);
 const html=`<div class="wrap page inner">${crumbs('',tr('Рецепты'))}<h1>${tr("Рецепты")}</h1><p>${tr("Найдите результат или ингредиент. Откройте статью о предмете, чтобы рассчитать материалы на несколько повторов.")}</p><div class="controls">
 <input type="search" class="field" placeholder="${tr("Например, кремень")}" id="needle" aria-label="${tr("Поиск по рецептам")}">
 <select id="station" aria-label="${tr("Рабочее место")}"><option value="">${tr("Все станции и инструменты")}</option><option value="hand">${tr("Вручную")}</option><option value="bare">${tr("Без молотка")}</option>${stations.map(k=>`<option value="${k}">${D[k].name}</option>`).join('')}<option value="Tile_LargeHearth">${tr("Большой очаг")}</option></select>
 <select id="mode" aria-label="${tr("Способ")}"><option value="">${tr("Все способы")}</option>${uniq(R.map(r=>r.mode)).sort().map(x=>`<option>${x}</option>`).join('')}</select></div>
 <div id="results"></div></div>`;
 return [html,()=>{
 const refresh=()=>{let q=norm($('#needle').value),s=$('#station').value,m=$('#mode').value;
 const rows=R.filter(r=>(!s||s===r.station||s==='hand'&&r.hand||s==='bare'&&!r.station&&r.mode===tr('Строительство')||s==='Tile_LargeHearth'&&r.mode===tr('Выпечка'))&&(!m||m===r.mode)&&[r.out,...r.ing.map(x=>x[0]),...(r.extra||[]).map(x=>x[0])].some(k=>searchInfo[k].slice(0,2).some(t=>t.includes(q)))).sort((a,b)=>cmp(a.out,b.out));
 $('#results').innerHTML=`<div class="resultcount">${plural(rows.length,[tr('рецепт'),tr('рецепта'),tr('рецептов')])}</div>`+(rows.length?`<div class="rtable"><div class="labels"><div>${tr("Результат")}</div><div>${tr("Материалы")}</div><div>${tr("Где сделать")}</div></div>${rows.map(r=>`<div><div>${jump(r.out,D[r.out].name+(r.qty>1?' × '+r.qty:''))}<small>${r.mode}</small></div><div>${r.ing.map(([k,n])=>article(k)+' × '+n).join(', ')}${r.extra?.length?`<small>${tr("Также")} · ${r.extra.map(x=>article(x[0])).join(', ')}</small>`:''}</div><div>${station(r)}</div></div>`).join('')}</div>`:('<div class="empty">'+tr("Совпадений нет. Измените фильтры.")+'</div>'))};
 all('.controls>*').forEach(x=>x.oninput=refresh);refresh();
 }];
}
function linkbox(h,ks){return !ks.length?'':h2(h)+`<div class="links">${uniq(ks).map(x=>jump(x)).join('')}</div>`}
function detail(k){
 const v=D[k],os=out(k),us=used(k),work=by(k),ex=extra(k),q=v.cat==='quests',l=v.links||[],up=names.filter(i=>D[i].up?.some(([n,a])=>a.some(x=>x[0]===k)));
 const back=names.filter(i=>D[i].links?.includes(k)&&!l.includes(i)&&!v.zones?.includes(i)&&D[i].cat!=='places');
 const hint=v.where?'':!v.desc&&os.length?(tr("Способ получения")+' — ')+os[0].mode.toLowerCase()+'.':v.desc||'';
 let description=v.desc||hint;
 if(!v.desc&&os.length)description=`${v.name} — ${v.cat==='gear'?tr('предмет снаряжения'):v.cat==='food'?tr('предмет для приготовления пищи'):tr('материал')}. ${os.length>1?tr('Получить его можно несколькими способами.'):`${tr("Для получения понадобятся")} ${os[0].ing.map(([i,n])=>article(i)+' × '+n).join(', ')}.`}`;
 const body=(v.body||'').split('|').filter(Boolean);let blocks='';
 if(q&&body.length){blocks=`<details class="spoiler"><summary>${tr("Прохождение")} <small>${tr("Спойлеры")}</small></summary><ol>${body.slice(1).map(x=>`<li>${x}</li>`).join('')}</ol></details>`}
 else for(let i=0;i<body.length;i+=2)blocks+=h2(body[i])+`<p>${body[i+1]}</p>`;
 const related=work.length?uniq(work.map(r=>r.out)):[],jobs=Object.groupBy?Object.groupBy(work,r=>r.lvl):work.reduce((o,r)=>{(o[r.lvl]??=[]).push(r);return o},{});
 const level=Object.entries(jobs).map(([n,l])=>`<h3>${+n?(tr("Уровень")+' ')+n:tr('Базовые рецепты')}</h3><div class="links">${uniq(l.map(r=>r.out)).map(x=>jump(x)).join('')}</div>`).join('');
 const src=v.cat==='quests'? (english?'In-game quest journal':'Журнал заданий игры') : v.cat==='guides'?(english?'In-game tutorials, Field Guide and recipes':'Обучение, справочник и рецепты игры'):v.cat==='places'||v.cat==='creatures'||v.cat==='people'?(english?'Field Guide and in-game dialogue':'Справочник и диалоги игры'):(english?'In-game item data, crafting and gathering tables':'Игровые данные предметов, рецептов и добычи');
 const extraSource=k==='Item_RotinnFlower'?(english?' · Also checked in build 27440707':' · Также проверено в сборке 27440707'):'';
 const n=us.length+up.length;
 return `<div class="wrap page inner article">${crumbs(v.cat,v.sub)}<div class="articlegrid"><article>
 <div class="titleline">${v.cat==='res'?pic(k,'mobilepic',false):''}<h1>${v.name}</h1>${saveBtn(k)}</div>
 ${description?`<p class="lead">${description}</p>`:''}
 ${collection(v)}
 ${v.where?h2(tr('Где найти'))+`<p>${v.where}</p>`:''}
 ${v.zones?linkbox(tr('Места сбора'),v.zones):''}
 ${q?`<button class="complete ${done.includes(k)?'on':''}" data-done="${k}">${I('check')} ${done.includes(k)?tr('Пройдено'):tr('Отметить пройденным')}</button>`:''}
 ${blocks}
 ${v.cat==='places'?h2(tr('Что можно найти'))+('<p>'+tr("Состав находок меняется от мира к миру. В списке указаны возможные ресурсы этой местности.")+'</p>')+linkbox('',l).replace('<h2></h2>',''):''}
 ${os.length?h2(os.length>1?tr('Способы получения'):v.cat==='build'?tr('Стоимость постройки'):tr('Получение'))+os.map((r,i)=>`<section data-rec="${R.indexOf(r)}" data-mult="1">${recipe(r,i)}</section>`).join(''):''}
 ${ex.length?h2(tr('Дополнительный продукт'))+ex.map(r=>{let [,p,a,b]=r.extra.find(x=>x[0]===k);return `<div class="row">${jump(r.ing[0][0])}<span>${station(r)}</span><b>× ${a}${a!==b?'–'+b:''}${p!==100?' · '+p+'%':''}</b></div>`}).join(''):''}
 ${getGroup(k)?linkbox(tr('Что можно добыть'),names.filter(i=>hasTool(D[i],k)).sort(cmp)):''}
 ${v.up?h2(tr('Улучшения'))+v.up.map(([title,ing],i)=>`<h3>${i+1}. ${title}</h3>${ingredients(ing)}`).join(''):''}
 ${related.length?h2(k.startsWith('Tile_')?tr('Рецепты станции'):tr('Доступные постройки'))+(k.startsWith('Tile_')?level:linkbox('',related).replace('<h2></h2>','')):''}
 ${us.length?h2(tr('Используется в рецептах'))+us.map(r=>`<div class="row">${jump(r.out)}<span>${station(r)}</span><b>× ${r.ing.find(x=>x[0]===k)[1]}</b></div>`).join(''):''}
 ${linkbox(tr('Улучшение станций'),up)}
 ${v.cat!=='places'?linkbox(tr('См. также'),l):''}
 ${linkbox(tr('Связанные статьи'),back)}
 <details class="source"><summary>${tr("Источники")}</summary>${v.webrefs?`<ul>${v.webrefs.map(([name,url])=>`<li><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(name)}</a></li>`).join('')}</ul>`:''} ${esc(src)} · ${tr("Сборка")} 27381879${extraSource}</details></article>
 <aside><div class="infobox"><div class="art">${img(v.art||v.icon,(v.art||v.icon).includes('FieldGuide')?'drawing':'',false).replace('alt=""','alt="'+esc(v.name)+'"')}</div>
 <dl><dt>${tr("Раздел")}</dt><dd><a href="${pageLink('c/'+v.cat)}">${C[v.cat][0]}</a></dd><dt>${tr("Категория")}</dt><dd>${v.sub}</dd>
 ${v.job?`<dt>${tr("Профессия")}</dt><dd>${v.job}</dd>`:''}${v.stack?`<dt>${tr("В стопке")}</dt><dd>${v.stack}${english?'':' '+tr('шт.')}</dd>`:''}
 ${v.field?`<dt>${esc(v.field[0])}</dt><dd>${esc(v.field[1])}</dd>`:''}
 ${v.gather?`<dt>${v.methodLabel||tr('Сбор')}</dt><dd>${uniq(v.gather.map(([arr])=>arr.length?article(arr[0]):tr('Вручную'))).join('<br>')}</dd>`:''}
 ${os.length?`<dt>${tr("Получение")}</dt><dd>${uniq(os.map(r=>r.mode)).join(', ')}</dd>`:''}${v.up?`<dt>${tr("Улучшений")}</dt><dd>${v.up.length}</dd>`:''}
 ${work.length?`<dt>${tr("Рецепты")}</dt><dd>${work.length}</dd>`:''}</dl></div>
 <a class="sideback" href="${pageLink('c/'+v.cat)}">${I('list')} ${C[v.cat][0]} · ${tr("все статьи")}</a></aside></div></div>`;
}
function englishAbout(){return `<div class="wrap page inner article"><article>${crumbs('','About and sources')}<h1>About and sources</h1>
 <p>Trollheim: Gnomes is a survival adventure inspired by Scandinavian folklore. After fleeing Midgard, a Sprýg gnome must find the scattered members of their Revel and build a new home among the trees of the Dark Forest.</p>
 <p>Trollheim and Off-leash Interactive released the game in Early Access on December 7, 2026. You can play solo or in co-op with up to eight players. <a href="https://store.steampowered.com/app/4139890/TROLLHEIM_GNOMES/" target="_blank" rel="noopener">View the game on Steam</a></p>
 ${h2('Gathering tools')}<p>Each resource lists the tool you can use at each source. Expand the list below a tool to see alternatives. Select its name to see its recipe and the resources it can gather. In Resources and All articles, you can filter by gathering method or individual tool.</p>
 <p>The gathering instructions draw on interactions, materials, resistances and tool attributes in the game files. Different sources of the same item may require different tools. Some drops are random. Only some combinations have been tested in play.</p>
 <p>Cross-checks included the <a href="https://trollheimgnome.wiki/calculators/biome-material-finder" target="_blank" rel="noopener">tool and material finder</a> and a <a href="https://wikily.gg/trollheim-gnomes/items/moose-fur" target="_blank" rel="noopener">guide to gathering moose fur</a>.</p>
 ${h2('How this wiki was compiled')}<p>The December 16, 2026 edition is based on Steam build 27381879. Sources include the game’s items, recipe groups, building pieces, crafting stations, biomes, Field Guide, quests, dialogue and tips. English names follow the game text with editorial clarifications. Early recipes were checked against the <a href="https://wikily.gg/trollheim-gnomes/buildings/simple-workbench" target="_blank" rel="noopener">Wikily workbench table</a> and a <a href="https://9puz.com/7943-trollheim-gnomes-progression-guide/" target="_blank" rel="noopener">progression guide</a>.</p>
 <p>The wiki contains ${plural(names.length)} and ${plural(R.length,['recipe','recipes'])}, including processing recipes. The quest section covers the main story, rumors and moving gnomes into a dwelling. Some items in the files may be unavailable in certain worlds. Some quest chains still need in-game verification.</p>
 ${h2('Reading recipes')}<p>Ingredient counts reflect the number of batches selected. Times are for one cycle at normal speed. Each level refers to the listed station. Under “Used in recipes”, the number on the right shows how much of the current item a recipe consumes. By-products are listed separately. Gathering locations show where a resource may appear.</p>
 <p>Favorites, browsing history, quest progress and language preferences are stored in this browser. The game, character names and images belong to their respective owners. This unofficial wiki is independent of the developers.</p></article></div>`}
function about(){if(english)return englishAbout();return `<div class="wrap page inner article"><article>${crumbs('','Об игре и источниках')}<h1>Об игре и источниках</h1><p>Trollheim: Gnomes — приключенческая игра о выживании в мире скандинавских преданий. После бегства из Мидгарда гному народа Спрюг предстоит найти свою общину и заново построить дом среди деревьев Тёмного леса.</p>
 <p>Разработчики Trollheim и Off-leash Interactive выпустили игру в ранний доступ 7 декабря 2026 года. Доступны одиночное прохождение и совместная игра до восьми человек. <a href="https://store.steampowered.com/app/4139890/TROLLHEIM_GNOMES/" target="_blank" rel="noopener">Страница игры в Steam</a></p>
 ${h2('Как читать раздел о добыче')}<p>Для каждого источника указан подходящий инструмент. Если подходят и другие, раскройте список под его названием. Ссылка ведёт к рецепту инструмента и перечню доступных ему ресурсов. В разделах «Ресурсы» и «Все статьи» есть фильтр по способу сбора.</p><p>Способы сбора определены по типу взаимодействия с объектом, материалу, его сопротивлению и характеристикам инструментов в файлах игры. Разные источники одного предмета могут требовать разных инструментов. Часть предметов выпадает не каждый раз. Не все сочетания проверены в игре.</p><p>Для сверки использованы <a href="https://trollheimgnome.wiki/calculators/biome-material-finder" target="_blank" rel="noopener">справочник по инструментам</a> и <a href="https://wikily.gg/trollheim-gnomes/items/moose-fur" target="_blank" rel="noopener">статья о сборе лосиной шерсти</a>.</p>
 ${h2('Как составлена вики')}<p>Издание от 16 декабря 2026 года основано на сборке Steam 27381879. Основные источники — игровые записи предметов, групп рецептов, построек, станций и биомов, справочник, задания, диалоги и подсказки. Имена приведены по русским текстам игры с редакторскими уточнениями. Для сверки первых рецептов использованы <a href="https://wikily.gg/trollheim-gnomes/buildings/simple-workbench" target="_blank" rel="noopener">таблица верстака Wikily</a> и <a href="https://9puz.com/7943-trollheim-gnomes-progression-guide/" target="_blank" rel="noopener">руководство по развитию</a>.</p>
 <p>В каталоге ${plural(names.length)} и ${plural(R.length,['рецепт','рецепта','рецептов'])} с учётом переработки. В раздел заданий включены сюжетные поручения, слухи и заселение гномов. Запись в файлах не гарантирует, что предмет уже доступен в каждом мире. Все цепочки в игре не проверялись.</p>
 ${h2('Как читать рецепты')}<p>Цифры у материалов показывают расход за указанное число повторов. Время дано за один цикл без ускорения. Уровень относится к конкретной станции. В разделе «Используется в рецептах» число справа показывает расход открытого материала. Дополнительные продукты указаны отдельно. Список мест сбора не гарантирует появление ресурса в конкретной точке.</p>
 <p>Избранное, история просмотра и отметки о прохождении хранятся в текущем браузере. Игра, имена персонажей и изображения принадлежат их правообладателям. Этот неофициальный справочник не связан с разработчиками.</p></article></div>`}

function render(){
 const parts=pageKey().split('/');route=parts[0];activeKey=parts[1];const q=(new URLSearchParams(location.search).get('q')||'').slice(0,96);
 let page,after,title;
 if(route==='a'&&Object.hasOwn(D,activeKey)){page=detail(activeKey);title=D[activeKey].name;recent=uniq([activeKey,...recent]).slice(0,12);save('recent',recent)}
 else if(route==='c'&&cats.includes(activeKey)||['saved','search','all'].includes(route)){[page,after]=listPage(route==='c'?activeKey:route,q)}
 else if(route==='recipes'){[page,after]=recipesPage()}
 else if(route==='about')page=about();
 else{route='';page=home()}
 renderTopBar();$('main').innerHTML=(route?`<div class="subbar"><div class="wrap">${searchBox(false,route==='search'?q:'')}<a href="${pageLink('all')}">${I('book')} ${tr("Все статьи")}</a></div></div>`:'')+page;

 if(after)after();
 bind()
}
function bind(){
 let el=$('#query'),pop=$('#hits'),cursor=-1;
 function suggest(){
  cursor=-1;let q=el.value.trim(),l=q?find(q).slice(0,6):[];
  pop.hidden=!q;
  pop.innerHTML=l.map(k=>jump(k,`${D[k].name}<small>${C[D[k].cat][0]}</small>`)).join('')+(l.length?`<a href="${pageLink('search')}?q=${encodeURIComponent(q)}">${tr("Все результаты")}</a>`:('<div class="empty">'+tr("Совпадений нет")+'</div>'))
 }
 el.oninput=suggest;el.onfocus=suggest;
 el.onkeydown=e=>{
  let l=all('#hits a');
  if(e.key==='Escape'){pop.hidden=true;el.blur()}
  if(!l.length||pop.hidden)return;
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();cursor=(cursor+(e.key==='ArrowDown'?1:-1)+l.length)%l.length;l.forEach((a,i)=>a.classList.toggle('focus',i===cursor))
  }
 };
 el.form.onsubmit=e=>{e.preventDefault();if(!el.value.trim())return;if(cursor>=0&&!pop.hidden)all('#hits a')[cursor].click();else location.assign(pageLink('search')+'?q='+encodeURIComponent(el.value.trim()));pop.hidden=true;el.blur()};
 $('#menu').onclick=e=>{let p=$('.pop');p.hidden=!p.hidden;$('#menu').setAttribute('aria-expanded',!p.hidden)};
 $('.toggle').onclick=()=>{let open=$('nav').classList.toggle('open');$('.toggle').setAttribute('aria-expanded',open);$('.toggle').innerHTML=I(open?'close':'menu')};
}
document.addEventListener('click',e=>{
 let t=e.target,b=t.closest('button');
 const code=t.closest('[data-lang]')?.dataset.lang;
 if(code&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&e.button===0){
  e.preventDefault();switchLocale(code);return;
 }
 if(!t.closest('.search')||t.closest('a'))$('#hits').hidden=true;
 if(!t.closest('.drop')||t.closest('a')){$('.pop').hidden=true;$('#menu').setAttribute('aria-expanded','false')}
 if(!t.closest('header')||t.closest('a')){$('nav').classList.remove('open');$('.toggle').innerHTML=I('menu');$('.toggle').setAttribute('aria-expanded','false')}
 if(!b)return;
 if(b.hasAttribute('data-flip')||b.hasAttribute('data-leaf')){
  leaf=b.hasAttribute('data-leaf')?+b.dataset.leaf:(leaf+ +b.dataset.flip+leaves.length)%leaves.length;
  $('#leaf').innerHTML=sketch();all('[data-leaf]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.leaf===leaf));
 }
 if(b.hasAttribute('data-random'))location.assign(pageLink('a/'+names[Math.floor(Math.random()*names.length)]));
 let k=b.dataset.save;
 if(k){
  fav=fav.includes(k)?fav.filter(x=>x!==k):[k,...fav];save('fav',fav);
  if(route==='saved'){let y=scrollY;render();window.scrollTo(0,y)}else{b.outerHTML=saveBtn(k);$('.saved small').textContent=fav.length||''}
  msg(fav.includes(k)?tr('Статья добавлена в избранное'):tr('Статья убрана из избранного'))
 }
 if(b.dataset.done){k=b.dataset.done;done=done.includes(k)?done.filter(x=>x!==k):[...done,k];save('done',done);b.classList.toggle('on',done.includes(k));b.innerHTML=I('check')+(done.includes(k)?(' '+tr("Пройдено")):(' '+tr("Отметить пройденным")))}
 if(b.dataset.delta){
  let el=b.closest('[data-rec]'),i=+el.dataset.rec,m=+el.dataset.mult + +b.dataset.delta;
  m=Math.max(1,Math.min(99,m));el.dataset.mult=m;el.innerHTML=recipe(R[i],i,m);
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.target.matches('input,select,textarea')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();$('#query').focus();$('#query').select()}
 if(e.key==='Escape'){$('#hits').hidden=true;$('.pop').hidden=true;$('nav').classList.remove('open');$('.toggle').innerHTML=I('menu');$('.toggle').setAttribute('aria-expanded','false');$('#menu').setAttribute('aria-expanded','false')}
});
restoreOldLinks();
[route,activeKey]=pageKey().split('/');
if(route==='a'&&Object.hasOwn(D,activeKey)){
 recent=uniq([activeKey,...recent]).slice(0,12);save('recent',recent);
 const pin=$('[data-save]');
 if(pin&&fav.includes(activeKey))pin.outerHTML=saveBtn(activeKey);
 const btn=$('[data-done]');
 if(btn&&done.includes(activeKey)){btn.classList.add('on');btn.innerHTML=I('check')+' '+tr('Пройдено')}
 $('.saved small').textContent=fav.length||'';
 bind();
}else if(!route&&!recent.length){
 $('.saved small').textContent=fav.length||'';
 bind();
}else render();
restoreView();
window.addEventListener('hashchange',restoreOldLinks);
window.addEventListener('pageshow',e=>{
 if(e.persisted){
  fav=read('fav').filter(k=>D[k]);recent=read('recent').filter(k=>D[k]);done=read('done');
  if(route==='saved'||!route)render();
  else{
   $('.saved small').textContent=fav.length||'';
   all('[data-save]').forEach(b=>b.outerHTML=saveBtn(b.dataset.save));
   const completed=$('[data-done]');
   if(completed){const yes=done.includes(completed.dataset.done);completed.classList.toggle('on',yes);completed.innerHTML=I('check')+' '+(yes?tr('Пройдено'):tr('Отметить пройденным'))}
  }
 }
});
