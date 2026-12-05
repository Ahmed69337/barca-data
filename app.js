(function(){
var D=window.BARCA,app=document.getElementById('app');
var LANGS={ar:{n:'العربية الفصحى',c:'ع',h:'ar',d:'rtl'},arz:{n:'العامية المصرية',c:'مص',h:'ar-EG',d:'rtl'},ary:{n:'الدارجة المغربية',c:'مغ',h:'ar-MA',d:'rtl'},arq:{n:'الدارجة الجزائرية',c:'جز',h:'ar-DZ',d:'rtl'},en:{n:'English',c:'EN',h:'en',d:'ltr'},fr:{n:'Français',c:'FR',h:'fr',d:'ltr'}};var CHAIN={en:['en'],fr:['fr','en'],arz:['arz'],ary:['ary'],arq:['arq']};
var LANG='ar';try{var sl=localStorage.getItem('barca-lang');if(sl&&LANGS[sl])LANG=sl}catch(x){}var qm=/[?&]lang=(ar|arz|ary|arq|en|fr)/.exec(location.search);if(qm){LANG=qm[1];try{localStorage.setItem('barca-lang',LANG)}catch(x){}}
var TWIN=/_(en|fr|arz|ary|arq)$/;function loc(o){if(Array.isArray(o))return o.map(loc);if(o&&typeof o==='object'){var r={};for(var k in o){r[k]=loc(o[k]);if(!TWIN.test(k)){var ch=CHAIN[LANG]||[];for(var i=0;i<ch.length;i++){var v=o[k+'_'+ch[i]];if(v!=null&&v!==''&&!(Array.isArray(v)&&!v.length)){r[k]=loc(v);break}}}}return r}return o}
function nt(n){var e=n.nodeType===1?n:n.parentNode;return e&&e.closest&&e.closest('[data-nt]')}
function trNode(n){if(nt(n))return;var v=n.nodeValue;if(v&&/[\u0600-\u06FF]/.test(v)){var t=window.TRX(v);if(t!==v)n.nodeValue=t}}
function trTree(root){if(LANG==='ar'||!root)return;if(root.nodeType===3){trNode(root);return}if(root.nodeType!==1||nt(root))return;var w=document.createTreeWalker(root,4),n,L=[];while(n=w.nextNode())L.push(n);L.forEach(trNode);var at=['aria-label','placeholder','alt','title'];(root.querySelectorAll?root.querySelectorAll('[aria-label],[placeholder],[alt],[title]'):[]).forEach(function(x){at.forEach(function(a){var v=x.getAttribute(a);if(v&&/[\u0600-\u06FF]/.test(v)){var t=window.TRX(v);if(t!==v)x.setAttribute(a,t)}})})}
function setLang(l){LANG=l;window.__LANG=l;try{localStorage.setItem('barca-lang',l)}catch(x){}var h=document.documentElement,M=LANGS[l];h.lang=M.h;h.dir=M.d;var ltr=M.d==='ltr';h.classList.toggle('en',ltr);h.classList.toggle('fr',l==='fr');try{var cn=document.querySelector('link[rel=canonical]'),ou=document.querySelector('meta[property="og:url"]'),u='https://barcatoday.github.io/barca-data/'+(l==='ar'?'':'?lang='+l);if(cn)cn.href=u;if(ou)ou.content=u}catch(x){}var AT='برشلونة اليوم | أخبار ومباريات ونتائج وقصص نادي برشلونة بالعربية';document.title=l==='en'?'Barça Today | Barcelona news, fixtures, results and stories':(l==='ar'?AT:window.TRX(AT));var lb=document.getElementById('lg');if(lb)lb.textContent=M.c}
setLang(LANG);
function mc(f){if(f.mecca)return f.mecca;var s=f.spain||'';var p=s.split(':').map(Number);if(p.length<2||isNaN(p[0]))return '';var x=(p[0]*60+p[1]+120)%1440;return ('0'+Math.floor(x/60)).slice(-2)+':'+('0'+x%60).slice(-2)}
var WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function nwhen(n){if(!n.at)return n.date;var t=new Date(n.at);if(isNaN(t))return n.date;var m=new Date(t.getTime()+108e5);var h=m.getUTCHours(),mi=m.getUTCMinutes(),ap=h>=12?'م':'ص';h=h%12||12;return WD[m.getUTCDay()]+' '+m.getUTCDate()+' '+MN[m.getUTCMonth()]+' · '+h+':'+(mi<10?'0':'')+mi+' '+ap+' بتوقيت مكة'}
function t12(s){var m=/^(\d{1,2}):(\d{2})$/.exec(String(s||'').trim());if(!m)return s;var h=+m[1],ap=h>=12?'م':'ص';h=h%12||12;return h+':'+m[2]+' '+ap}
var FT=0;function ftxt(){if(!FT)return 'جارٍ التحديث…';try{return 'تم التحديث '+new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true,numberingSystem:'latn'}).format(new Date(FT))+' بتوقيت مكة'}catch(x){return ''}}
function setFts(){var el=document.getElementById('fts');if(el){el.textContent=ftxt();el.classList.toggle('ok',!!FT)}}
function stamp(){try{if(D.updatedAt){return new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true,numberingSystem:'latn',calendar:'gregory'}).format(new Date(D.updatedAt)).replace('،',' ')+' بتوقيت مكة'}}catch(x){}return D.CHECKED}

function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function cred(p){return '<span class="cred">صورة: '+e(p.who)+'، <bdi>'+e(p.author)+'</bdi> · <bdi>'+e(p.license)+'</bdi> · <a href="'+e(p.page)+'" target="_blank" rel="noopener">ويكيميديا</a></span>'}
function img(p,c){return '<img '+(c?'class="'+c+'" ':'')+'src="'+e(p.src)+'" alt="'+e(p.alt)+'" style="object-position:'+e(p.pos)+'" loading="lazy" decoding="async">'}
function sec(k,t,to,more){return '<div class="sec"><div><small>'+k+'</small><h2>'+t+'</h2></div>'+(to?'<a href="#'+to+'">'+more+'</a>':'')+'</div>'}

function findLU(h,aw){var L=D.lineups||[];for(var i=0;i<L.length;i++){if(L[i].home===h&&L[i].away===aw)return i}return -1}
function atTime(at){var t=new Date(at);if(isNaN(t))return '';var m=new Date(t.getTime()+108e5);var h=m.getUTCHours(),mi=m.getUTCMinutes(),ap=h>=12?'م':'ص';h=h%12||12;return h+':'+(mi<10?'0':'')+mi+' '+ap+' بتوقيت مكة'}

function fparse(f,xi){if(!xi||xi.length!==11)return null;var p=String(f||'').split('-').map(Number);if(!p.length||p.some(function(x){return !(x>0)})||p.reduce(function(s,x){return s+x},0)!==10)return null;return p}
function pitchSide(name,f,xi,away){var p=fparse(f,xi);if(!p)return '';var rows=[[xi[0]]],k=1;p.forEach(function(c){rows.push(xi.slice(k,k+c));k+=c});var n=rows.length,h='';rows.forEach(function(r,i){var y=i===0?93:78-(i-1)*(n>2?(22/(n-2)):0);if(away)y=100-y;r.forEach(function(nm,j){var x=(j+1)/(r.length+1)*100;h+='<div class="pp '+(away?'aw':'hm')+'" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%"><i></i><span>'+e(nm)+'</span></div>'})});return h}
function pitchHTML(L){var a=pitchSide(L.home,L.homeFormation,L.homeXI,false),b=pitchSide(L.away,L.awayFormation,L.awayXI,true);if(!a&&!b)return '';var one=!a||!b;return '<div class="pitch"><svg viewBox="0 0 100 140" preserveAspectRatio="none" class="pl-svg"><g fill="none" stroke="rgba(255,255,255,.7)" stroke-width=".6"><rect x="2" y="2" width="96" height="136"/><line x1="2" y1="70" x2="98" y2="70"/><circle cx="50" cy="70" r="11"/><rect x="24" y="2" width="52" height="20"/><rect x="38" y="2" width="24" height="8"/><rect x="24" y="118" width="52" height="20"/><rect x="38" y="130" width="24" height="8"/></g></svg>'+'<div class="pt aw">'+e(L.away)+(L.awayFormation?' · <span class="ltr">'+e(L.awayFormation)+'</span>':'')+'</div><div class="pt hm">'+e(L.home)+(L.homeFormation?' · <span class="ltr">'+e(L.homeFormation)+'</span>':'')+'</div>'+a+b+'</div>'}
function luSide(name,form,xi,subs){return '<div class="lus"><h4>'+e(name)+(form?' <span class="fm"><span class="ltr">'+e(form)+'</span></span>':'')+'</h4><ol class="xi">'+(xi||[]).map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ol>'+(subs&&subs.length?'<div class="sb"><b>البدلاء</b><p>'+subs.map(e).join('، ')+'</p></div>':'')+'</div>'}
function luBox(L){var s=L.source||{};return '<div class="card lu"><div class="b"><span class="badge">التشكيلة الرسمية'+(L.at?' · نُشرت '+e(atTime(L.at)):'')+'</span>'+pitchHTML(L)+'<div class="lug">'+luSide(L.home,L.homeFormation,L.homeXI,L.homeSubs)+luSide(L.away,L.awayFormation,L.awayXI,L.awaySubs)+'</div>'+(L.note?'<p class="sm">'+e(L.note)+'</p>':'')+(s.href?'<a class="src" href="'+e(s.href)+'" target="_blank" rel="noopener">المصدر: <bdi>'+e(s.label||'المصدر')+'</bdi></a>':'')+'</div></div>'}
function lineupPage(i){var L=(D.lineups||[])[i];if(!L)return '<a class="back" href="#/fixtures">‹ المباريات</a>'+sec('التشكيلة','لم تصدر التشكيلة بعد');return '<a class="back" href="#/fixtures">‹ المباريات</a>'+sec(e(L.comp||'التشكيلة'),e(L.home)+' ضد '+e(L.away))+luBox(L)}

function fxMs(f){var m=String(f.date||'').match(/(\d{1,2})\s+(\S+)/);if(!m)return NaN;var mi=MN.indexOf(m[2]);if(mi<0)return NaN;var t=String(mc(f)||'').split(':').map(Number);if(t.length<2||isNaN(t[0]))return NaN;var now=new Date(),y=now.getUTCFullYear();var ms=Date.UTC(y,mi,+m[1],t[0],t[1])-108e5;if(ms<now.getTime()-30*864e5)ms=Date.UTC(y+1,mi,+m[1],t[0],t[1])-108e5;return ms}
function cdBox(f){var ms=fxMs(f);if(isNaN(ms))return '';return '<div class="cd" data-ms="'+ms+'"></div>'}
function tickLV(){var el=document.getElementById('lvt'),L=liveOn();if(!el||!L)return;var r=liveMin(L);el.innerHTML=r.m?'<span class="lvmin">'+e(r.t)+'</span>':'<span class="lvmin ht">'+e(r.t)+'</span>'}
function tickCD(){tickLV();document.querySelectorAll('.cd').forEach(function(el){var d=+el.dataset.ms-Date.now();if(d<=0){el.innerHTML=d>-72e5?'<div class="cdlive"><i></i>المباراة جارية الآن</div>':'';return}var s=Math.floor(d/1000),dd=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),ss=s%60;function T(v,l){return '<div><b>'+v+'</b><span>'+l+'</span></div>'}el.innerHTML='<div class="cdt">'+T(dd,'يوم')+T(('0'+h).slice(-2),'ساعة')+T(('0'+m).slice(-2),'دقيقة')+T(('0'+ss).slice(-2),'ثانية')+'</div>';trTree(el)})}

function liveOn(){var L=D.live;if(!L||!L.status||L.status==='NS')return null;if(L.status==='FT'){var a=Date.parse(L.asOf||L.kickoff);if(!(Date.now()-a<4*36e5))return null}return L}
function liveMin(L){var k=Date.parse(L.kickoff),n=Date.now(),s=L.status;if(s==='HT')return {t:'استراحة بين الشوطين',m:0};if(s==='FT')return {t:'انتهت المباراة',m:0};if(isNaN(k))return {t:L.minute?L.minute+"'":'',m:1};var m;if(s==='1H'){m=Math.floor((n-k)/6e4)+1;return {t:m>45?"45+"+(m-45)+"'":m+"'",m:1}}if(s==='2H'){var s2=Date.parse(L.secondHalfStart);if(isNaN(s2))s2=k+60*6e4;m=46+Math.floor((n-s2)/6e4);return {t:m>90?"90+"+(m-90)+"'":m+"'",m:1}}if(s==='ET'){return {t:L.minute?L.minute+"'":'وقت إضافي',m:1}}return {t:L.minute?L.minute+"'":'',m:1}}
function liveBox(L,full){var st={'1H':'الشوط الأول','2H':'الشوط الثاني','HT':'استراحة','FT':'نهاية المباراة','ET':'وقت إضافي'}[L.status]||'';var old=L.asOf&&L.status!=='FT'&&Date.now()-Date.parse(L.asOf)>15*6e4;return '<div class="lvc" data-lv="1"><div class="lvh"><span class="lvb"><i></i>مباشر</span><span class="lvs">'+e(st)+'</span></div><div class="lvm"><b class="lvn">'+e(L.home)+'</b><div class="lvsc"><span>'+e(L.homeScore)+'</span><em>-</em><span>'+e(L.awayScore)+'</span></div><b class="lvn">'+e(L.away)+'</b></div><div class="lvt" id="lvt"></div>'+(L.comp?'<div class="sub">'+e(L.comp)+(L.venue?' · '+e(L.venue):'')+'</div>':'')+(L.events&&L.events.length?'<ul class="lve">'+L.events.map(function(x){return '<li><b>'+e(x.min)+"'</b> "+e(x.text)+'</li>'}).join('')+'</ul>':'')+(old?'<div class="note">آخر تحديث للنتيجة كان منذ فترة، وقد تكون تغيّرت.</div>':'')+'<div class="sub">'+(L.source?'المصدر: '+e(L.source)+' · ':'')+'تُحدَّث النتيجة كل بضع دقائق، وتتقدّم الدقيقة تلقائيًا.</div>'+(full?'':'<a class="lulink" href="#/match/live">تفاصيل المباراة ‹</a>')+'</div>'}
function dayLbl(f){var k=fxMs(f);if(isNaN(k))return f.date||'القادمة';var M=108e5,dk=Math.floor((k+M)/864e5),dn=Math.floor((Date.now()+M)/864e5),h=new Date(k+M).getUTCHours();if(dk===dn)return h>=18?'الليلة':'اليوم';if(dk===dn+1)return 'غدًا · '+f.date;return f.date}
function match(f,l){var li=findLU(f.home,f.away);var LV=liveOn();if(LV&&(String(LV.id)===String(f.id)||(LV.home===f.home&&LV.away===f.away)))return liveBox(LV)+(li>=0?'<p><a class="lulink" href="#/lineup/'+li+'">عرض التشكيلة الرسمية ‹</a></p>':'');return '<div class="match"><span class="badge">'+l+' · '+e(f.comp)+'</span><div class="teams"><b>'+e(f.home)+'</b><i>ضد</i><b>'+e(f.away)+'</b></div>'+cdBox(f)+'<div class="mm"><span>'+e(f.date)+'</span><span class="t">'+e(t12(mc(f)))+'</span></div><div class="sub">بتوقيت مكة المكرمة · القاهرة '+e(t12(f.cairo))+' · '+e(f.venue)+'</div>'+(li>=0?'<a class="lulink" href="#/lineup/'+li+'">عرض التشكيلة الرسمية ‹</a>':'')+'</div>'}
function fx(a){return a.map(function(f){var li=findLU(f.home,f.away);return (li>=0?'<a class="row lurow" href="#/lineup/'+li+'"><span class="badge">صدرت التشكيلة الرسمية ‹</span></a>':'')+'<div class="row"><div class="m"><b>'+e(f.home)+' ضد '+e(f.away)+'</b><span>'+e(f.comp)+' · '+e(f.date)+' · '+e(f.venue)+'</span>'+(f.note?'<span>'+e(f.note)+'</span>':'')+'</div><div class="e"><b>'+e(t12(mc(f)))+'</b><span>القاهرة '+e(t12(f.cairo))+'</span></div></div>'}).join('')}
function rs(a){return a.map(function(r){return '<a class="row rlink" href="#/match/'+r.id+'"><div class="m"><b>'+e(r.home)+' ضد '+e(r.away)+'</b><span>'+e(r.comp)+' · '+e(r.date)+'</span></div><div class="e"><b>'+e(r.score)+'</b><span class="'+(r.outcome==='فوز'?'w':'l')+'">'+e(r.outcome)+'</span></div><span class="chev">‹</span></a>'}).join('')}

/* ---------- live match centre: ESPN, self-updating ---------- */
var ESPN_API='https://site.web.api.espn.com/apis/site/v2/sports/soccer/esp.1/',BARCA_ID='83',LVTIMER=null;
function arP(n){try{var S=window.STATS,sq=(S&&S.squad)||[];for(var i=0;i<sq.length;i++){if(String(sq[i].name).toLowerCase()===String(n).toLowerCase())return sq[i].ar||n}}catch(x){}return n}
function lvKick(iso){try{var t=new Date(iso);if(isNaN(t))return '';var m=new Date(t.getTime()+108e5),h=m.getUTCHours(),mi=m.getUTCMinutes(),ap=h>=12?'م':'ص';h=h%12||12;return h+':'+(mi<10?'0':'')+mi+' '+ap+' بتوقيت مكة'}catch(x){return ''}}
function lvStateAr(st){var n=(st.type||{}).name||'',map={STATUS_SCHEDULED:'لم تبدأ',STATUS_FIRST_HALF:'الشوط الأول',STATUS_HALFTIME:'استراحة بين الشوطين',STATUS_SECOND_HALF:'الشوط الثاني',STATUS_IN_PROGRESS:'جارية الآن',STATUS_FULL_TIME:'انتهت المباراة',STATUS_FINAL:'انتهت المباراة',STATUS_POSTPONED:'مؤجلة',STATUS_CANCELED:'ملغاة'};return map[n]||(st.type||{}).detail||''}
function lvMinute(st){var n=(st.type||{}).name||'',cl=st.displayClock||'';if(n==='STATUS_HALFTIME')return 'استراحة';if(n==='STATUS_FIRST_HALF'||n==='STATUS_SECOND_HALF'||n==='STATUS_IN_PROGRESS'||n==='STATUS_EXTRA_TIME')return cl?String(cl).replace(/['\u2032\u2019]/g,'')+"'":'';return ''}
function lvCard(ev,sum){
  var c=(ev.competitions||[])[0]||{},st=c.status||{},comp=c.competitors||[];
  var hm=comp.filter(function(x){return x.homeAway==='home'})[0]||comp[0]||{},aw=comp.filter(function(x){return x.homeAway==='away'})[0]||comp[1]||{};
  var live=((st.type||{}).state==='in'),min=lvMinute(st),rows='';
  var hasXI=!!(sum&&sum.rosters&&sum.rosters.length===2&&sum.rosters.some(function(t){return (t.roster||[]).some(function(p){return p.starter})}));
  if(hasXI){
    rows='<div class="lvx">'+sum.rosters.map(function(t){
      var nm=(t.team||{}).displayName||'',f=t.formation||'',all=t.roster||[];
      var xi=all.filter(function(p){return p.starter}),subs=all.filter(function(p){return !p.starter});
      return '<div class="lvxt"><h4>'+e(nm)+(f?' <span class="fm">'+e(f)+'</span>':'')+'</h4>'+
        (xi.length?'<ol class="lvxi">'+xi.map(function(p){var a=p.athlete||{};return '<li><b>'+e(p.jersey||'')+'</b> '+e(arP(a.displayName||''))+'</li>'}).join('')+'</ol>':'<p class="sm">لم تُعلن التشكيلة بعد.</p>')+
        (subs.length?'<details class="lvsub"><summary>البدلاء ('+subs.length+')</summary><p class="sm">'+subs.map(function(p){return e(arP(((p.athlete||{}).displayName)||''))}).join('، ')+'</p></details>':'')+
      '</div>'}).join('')+'</div>';
  } else rows='<div class="note">لم تُعلن التشكيلة بعد. تُنشر عادة قبل المباراة بنحو ساعة.</div>';
  var stamp='';try{stamp=new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true,numberingSystem:'latn'}).format(new Date())+' بتوقيت مكة'}catch(x){}
  return '<div class="lvc2'+(live?' islive':'')+'"><div class="lvch"><span class="lvpill">'+(live?'<i></i>مباشر':e(lvStateAr(st)))+'</span>'+(min?'<span class="lvmin2">'+e(min)+'</span>':'')+'<span class="lvco">'+e((((c.notes||[])[0]||{}).headline)||'الدوري الإسباني')+'</span></div>'+
   '<div class="lvsc2"><b>'+e(((hm.team||{}).displayName)||'')+'</b><div class="lvn2"><span>'+e(hm.score==null?'0':hm.score)+'</span><em>–</em><span>'+e(aw.score==null?'0':aw.score)+'</span></div><b>'+e(((aw.team||{}).displayName)||'')+'</b></div>'+
   '<div class="lvmeta"><span>'+e(lvKick(ev.date))+'</span>'+((ev.venue&&ev.venue.fullName)?' · '+e(ev.venue.fullName):'')+'</div>'+rows+
   '<div class="lvfoot">المصدر: ESPN · آخر تحديث '+e(stamp)+'</div></div>';
}
function liveCentre(){setTimeout(initLive,0);
  return sec('مباشر','مركز المباراة')+'<div id="liveC"><div class="note">جارٍ تحميل بيانات المباراة من ESPN…</div></div><p class="sm">النتيجة والدقيقة والتشكيلة تُحدَّث تلقائيًا كل ٣٠ ثانية ما دامت الصفحة مفتوحة، والمصدر ESPN. الأسماء العربية للاعبي برشلونة من قائمة الفريق في الموقع.</p>'}
function stopLive(){if(LVTIMER){clearInterval(LVTIMER);LVTIMER=null}}
function initLive(){stopLive();loadLive();LVTIMER=setInterval(function(){var h=location.hash||'';if(h.indexOf('/fixtures')<0&&h.indexOf('/match/live')<0){document.documentElement.classList.remove('has-live');stopLive();return}loadLive()},3e4)}
function loadLive(){
  var box=document.getElementById('liveC');if(!box)return;
  fetch(ESPN_API+'scoreboard').then(function(r){return r.json()}).then(function(d){
    var evs=d.events||[],ev=null,i,j,cs;
    for(i=0;i<evs.length;i++){cs=(((evs[i].competitions||[])[0]||{}).competitors)||[];for(j=0;j<cs.length;j++){if(String((cs[j].team||{}).id)===BARCA_ID){ev=evs[i];break}}if(ev)break}
    if(!ev){document.documentElement.classList.remove('has-live');box.innerHTML='<div class="note">لا توجد مباراة لبرشلونة في الدوري الإسباني اليوم.</div>';return}
    fetch(ESPN_API+'summary?event='+encodeURIComponent(ev.id)).then(function(r){return r.json()}).catch(function(){return null}).then(function(sum){box.innerHTML=lvCard(ev,sum);document.documentElement.classList.add('has-live')});
  }).catch(function(){box.innerHTML='<div class="note">تعذّر تحديث بيانات المباراة الآن، وسنعيد المحاولة تلقائيًا.</div>'});
}

function matchPage(id){if(id==='live'){return liveCentre()}var r=D.results.filter(function(x){return String(x.id)===String(id)})[0];if(!r)return sec('المباراة','لم يُعثر على المباراة')+'<p><a class="src" href="#/results">رجوع للنتائج</a></p>';var d=r.detail||{};
var sc=String(r.score).split('-').map(function(x){return x.trim()});
var h='<a class="back" href="#/results">‹ كل النتائج</a><a class="back" href="#/gallery/'+r.id+'">صور اللاعبين</a><div class="mhead"><span class="badge">'+e(r.comp)+'</span><div class="mscore"><b>'+e(r.home)+'</b><div class="big"><span>'+e(sc[0]||'')+'</span><i>-</i><span>'+e(sc[1]||'')+'</span></div><b>'+e(r.away)+'</b></div><div class="mmeta"><span>'+e(r.date)+'</span>'+(d.venue?'<span>'+e(d.venue)+'</span>':'')+'<span class="'+(r.outcome==='فوز'?'w':'l')+'">'+e(r.outcome)+' لبرشلونة</span></div></div>';
if(d.summary)h+=sec('ملخص','ملخص المباراة').replace('class="sec"','class="sec sm"')+'<div class="card"><div class="b"><p>'+e(d.summary)+'</p></div></div>';
if(d.scorers&&d.scorers.length)h+=sec('الأهداف','ما جرى في المباراة')+'<div class="card"><div class="b"><ul class="gl">'+d.scorers.map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ul></div></div>';
h+=matchStats(r.id);var lk=findLU(r.home,r.away);if(lk>=0)h+=sec('التشكيلة','التشكيلة الرسمية')+luBox(D.lineups[lk]);var reps=(d.reports||[]).concat([{source:'موقع النادي الرسمي: كل النتائج',href:D.sources.results}]);
h+=sec('المصادر','تقارير المباراة')+reps.map(function(x){return '<a class="row rep" href="'+e(x.href)+'" target="_blank" rel="noopener"><div class="m"><b>'+e(x.source)+'</b><span>تقرير خارجي، يُفتح في صفحة جديدة</span></div><span class="chev">↗</span></a>'}).join('');
if(!d.summary&&!(d.scorers&&d.scorers.length))h+='<div class="note">لا توجد تفاصيل إضافية مسجّلة لهذه المباراة بعد. تجد التفاصيل في التقارير أعلاه.</div>';
return h}
function swhen(n){var s=nwhen(n);var i=s.indexOf(' · ');s=i>0?s.slice(i+3):s;return s.replace(' بتوقيت مكة','')}
function headline(n){return '<li><a href="#/article/'+n.id+'"><span class="hl-t">'+e(n.title)+'</span><span class="hl-m">'+e(n.source)+' · '+e(swhen(n))+'</span></a></li>'}
function card(n,cls){var p=D.photos[n.photo];return '<article class="card'+(cls?' '+cls:'')+'">'+img(p)+'<div class="b"><span class="kick">'+e(n.category)+'</span><h3><a class="tl2" href="#/article/'+n.id+'">'+e(n.title)+'</a></h3><p>'+e(n.summary)+'</p><div class="cm"><span class="cm-t">'+e(nwhen(n))+'</span><span class="cm-s">'+e(n.source)+'</span></div><a class="more2" href="#/article/'+n.id+'">اقرأ الخبر كاملًا</a>'+cred(p)+'</div></article>'}
function mini(n){var p=D.photos[n.photo];return '<a class="mini" href="#/article/'+n.id+'"><img src="'+e(p.src)+'" alt="'+e(p.alt)+'" style="object-position:'+e(p.pos)+'" loading="lazy" decoding="async"><div class="mb"><span class="kick">'+e(n.category)+'</span><h4>'+e(n.title)+'</h4><span class="cm-t">'+e(nwhen(n))+'</span></div></a>'}

/* ---------- quick share ---------- */
function shareUrl(id,kind){return location.origin+location.pathname+'#/'+kind+'/'+id}
function shareBox(id,kind,title){
  var u=shareUrl(id,kind),t=title||'';
  return '<div class="shr" data-u="'+e(u)+'" data-t="'+e(t)+'"><button class="shb" data-share="native" aria-label="مشاركة">مشاركة <span aria-hidden="true">↗</span></button><a class="shb fb" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u)+'" target="_blank" rel="noopener">فيسبوك</a><a class="shb wa" href="https://wa.me/?text='+encodeURIComponent(t+' '+u)+'" target="_blank" rel="noopener">واتساب</a><span class="shtoast" role="status"></span></div>';
}

/* ---------- light / dark switch ---------- */
function applyTheme(t){try{document.documentElement.classList.toggle('light',t==='light')}catch(x){}}
function initTheme(){var b=document.getElementById('thb');if(!b)return;
  b.onclick=function(){var on=document.documentElement.classList.contains('light');var next=on?'dark':'light';applyTheme(next);try{localStorage.setItem('barca-theme',next)}catch(x){}
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',next==='light'?'#f7f5f0':'#070a12')};}

function initShare(){
  Array.prototype.forEach.call(document.querySelectorAll('.shr'),function(box){
    var b=box.querySelector('[data-share]');if(!b)return;
    b.onclick=function(){
      var u=box.getAttribute('data-u'),t=box.getAttribute('data-t')||'',toast=box.querySelector('.shtoast');
      function ok(msg){if(!toast)return;toast.textContent=msg;toast.classList.add('on');setTimeout(function(){toast.classList.remove('on')},2600)}
      if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});return}
      try{navigator.clipboard.writeText(u).then(function(){ok('تم نسخ الرابط')},function(){ok('انسخ الرابط من شريط العنوان')})}
      catch(x){ok('انسخ الرابط من شريط العنوان')}
    };
  });
}

function articlePage(id){var n=D.news.filter(function(x){return String(x.id)===String(id)})[0];if(!n)return '<a class="back" href="#/news">كل الأخبار</a>'+sec('خبر','لم يُعثر على هذا الخبر');var p=D.photos[n.photo];var paras=(n.body&&n.body.length)?n.body:[n.summary];var rel=D.news.filter(function(x){return String(x.id)!==String(id)}).slice(0,3);return '<a class="back" href="#/news">كل الأخبار</a><article class="art"><header class="art-h"><span class="kick">'+e(n.category)+'</span><h1 class="art-t">'+e(n.title)+'</h1><p class="art-meta"><span>'+e(nwhen(n))+'</span><span class="dot"></span><span>'+e(n.source)+'</span></p>'+shareBox(n.id,'article',n.title)+'</header><figure class="art-fig">'+img(p)+'<figcaption>'+cred(p)+'</figcaption></figure><div class="art-b">'+paras.map(function(x){return '<p>'+e(x)+'</p>'}).join('')+(n.context&&n.context.length?'<aside class="key"><b>سياق وأرقام</b><ul>'+n.context.map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ul></aside>':'')+'<div class="srcbox"><span>المصدر: <bdi>'+e(n.source)+'</bdi> · الصياغة لنا</span><a class="src" href="'+e(n.href)+'" target="_blank" rel="noopener">الخبر الأصلي لدى المصدر ↗</a></div>'+adSlot('article')+'</div>'+cardBlock(n,p)+'</article>'+sec('الأخبار','اقرأ أيضًا')+'<div class="rel">'+rel.map(mini).join('')+'</div>'}
function storyPage(id){var s=(D.stories||[]).filter(function(x){return String(x.id)===String(id)})[0];if(!s)return '<a class="back" href="#/stories">كل القصص</a>'+sec('قصة','لم يُعثر على القصة');var p=D.photos[s.photo];return '<a class="back" href="#/stories">كل القصص</a><article class="art"><header class="art-h"><span class="kick">'+e(s.sub)+'</span><h1 class="art-t">'+e(s.title)+'</h1>'+shareBox(s.id,'story',s.title)+'</header><figure class="art-fig">'+img(p)+'<figcaption>'+cred(p)+'</figcaption></figure><div class="art-b">'+s.paras.map(function(x){return '<p>'+e(x)+'</p>'}).join('')+'<aside class="key"><b>أرقام سريعة</b><ul>'+s.facts.map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ul></aside></div></article>'+sec('المصادر','اقرأ المزيد')+'<div class="rows">'+s.sources.map(function(x){return '<a class="row rep" href="'+e(x.href)+'" target="_blank" rel="noopener"><div class="m"><b>'+e(x.label)+'</b><span>مصدر خارجي، يُفتح في صفحة جديدة</span></div><span class="chev">↗</span></a>'}).join('')+'</div>'}
var cat='الكل',src='الكل',lim=15;
function scard(s){var p=D.photos[s.photo];return '<a class="scard" href="#/story/'+s.id+'">'+img(p)+'<div class="sb"><span class="badge">'+e(s.sub)+'</span><h3>'+e(s.title)+'</h3></div></a>'}
function storiesPage(){var L=D.stories||[];return sec('قصص','حكايات برشلونة')+'<div class="note">قصص بصياغتنا، والمعلومات من مصادر مذكورة أسفل كل قصة.</div><h3 class="sh">قصص اللاعبين</h3><div class="sgrid">'+L.filter(function(x){return x.type==='player'}).map(scard).join('')+'</div><h3 class="sh">قصص مباريات</h3><div class="sgrid">'+L.filter(function(x){return x.type==='match'}).map(scard).join('')+'</div>'}

function previewBox(){var p=D.preview;if(!p)return '';return '<article class="card an"><div class="b"><span class="badge">'+e(p.date||'')+'</span><h3>'+e(p.title)+'</h3><p>'+e(p.intro)+'</p><ul>'+p.points.map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ul>'+(p.key?'<div class="key">'+e(p.key)+'</div>':'')+(p.sources||[]).map(function(l){return '<a class="src" style="margin-inline-end:12px" href="'+e(l.href)+'" target="_blank" rel="noopener">المصدر: <bdi>'+e(l.label)+'</bdi></a>'}).join('')+'</div></article>'}
function playersBox(){var p=D.players;if(!p)return '';return sec('أرقام','أرقام الفريق واللاعبين')+'<article class="card an"><div class="b"><span class="badge">'+e(p.asOf||'')+'</span><h3>'+e(p.title||'الهدافين')+'</h3><table class="tb"><thead><tr><th>اللاعب</th><th>أهداف</th><th>ملاحظة</th></tr></thead><tbody>'+p.rows.map(function(r){return '<tr><td>'+e(r.name)+'</td><td>'+e(r.goals)+'</td><td>'+e(r.note||'')+'</td></tr>'}).join('')+'</tbody></table>'+(p.team?'<ul>'+p.team.map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ul>':'')+(p.note?'<p class="sm">'+e(p.note)+'</p>':'')+(p.sources||[]).map(function(l){return '<a class="src" style="margin-inline-end:12px" href="'+e(l.href)+'" target="_blank" rel="noopener">المصدر: <bdi>'+e(l.label)+'</bdi></a>'}).join('')+'</div></article>'}
function predBox(){var P=D.predictions;if(!P||!P.length)return '';return sec('توقعات','توقعاتنا للمباريات القادمة')+'<div class="note">هذا رأينا بناءً على الأرقام، وليس معلومة مؤكدة ولا نصيحة مراهنة.</div>'+P.map(function(x){return '<article class="card an"><div class="b"><span class="badge">رأينا · '+e(x.date||'')+'</span><h3>'+e(x.match)+'</h3><div class="key">'+e(x.pick)+'</div><p>'+e(x.why)+'</p></div></article>'}).join('')}

function gamesPage(){setTimeout(initGame,0);setTimeout(initGuess,0);setTimeout(initQuiz,0);var best=+(localStorage.getItem('pk_best')||0);return sec('ألعاب','ألعاب برشلونة')+'<div class="card gm"><div class="b"><h3 class="gt">ركلات الترجيح</h3><p class="gmin">تسدّد 5 ركلات وتتصدّى لـ5 ركلات، ومن يسجّل أكثر يفوز. لعبة ترفيهية فقط.</p><div class="gscore"><div><small>أنت</small><b id="gs1">0</b></div><div class="gst" id="gst">اضغط على «ابدأ»</div><div><small>الخصم</small><b id="gs2">0</b></div></div><div class="goal" id="goal"><div class="keeper" id="kp">حارس</div><div class="ball" id="bl"></div><div class="zones" id="zn"><button data-z="0" aria-label="يسار"></button><button data-z="1" aria-label="وسط"></button><button data-z="2" aria-label="يمين"></button></div></div><div class="gdots" id="gd"></div><button class="gbtn" id="gb">ابدأ اللعب</button><p class="sm" id="gbest">أفضل نتيجة لك: '+best+' من 5 أهداف</p></div></div>'+guessCard()+quizCard()+'<p class="sm" style="margin-top:14px">القرائن والأسئلة مبنية على أرقام الموقع نفسها، من إحصائيات ESPN. الألعاب ترفيهية وغير رسمية.</p>'}
function initGame(){var goal=document.getElementById('goal');if(!goal)return;var kp=document.getElementById('kp'),bl=document.getElementById('bl'),st=document.getElementById('gst'),s1=document.getElementById('gs1'),s2=document.getElementById('gs2'),gb=document.getElementById('gb'),gd=document.getElementById('gd'),zn=document.getElementById('zn');var X=[-30,0,30];var round,me,cpu,phase,busy,hist;
function dots(){gd.innerHTML=hist.map(function(h){return '<i class="'+(h?'g':'x')+'">'+(h?'✓':'✕')+'</i>'}).join('')}
function reset(){kp.style.transform='translateX(0)';bl.style.transform='translate(0,0) scale(1)';kp.className='keeper'}
function lock(on){zn.className='zones'+(on?' off':'')}
function next(){reset();if(round>=10){end();return}var shoot=round%2===0;phase=shoot?'s':'k';busy=false;lock(false);st.textContent=shoot?'دورك للتسديد: اختر الجهة':'دورك للتصدّي: اختر جهة القفز'}
function end(){lock(true);var w=me>cpu?'مبروك، لقد فزت! 🎉':me<cpu?'خسرت هذه المرة، حاول مجددًا':'تعادل!';st.textContent=w;gb.style.display='';gb.textContent='العب مجددًا';var b=+(localStorage.getItem('pk_best')||0);if(me>b){localStorage.setItem('pk_best',me);b=me}document.getElementById('gbest').textContent='أفضل نتيجة لك: '+b+' من 5 أهداف'}
function pick(z){if(busy||!phase)return;busy=true;lock(true);var other=Math.floor(Math.random()*3);var shooter=phase==='s'?z:other,keeper=phase==='s'?other:z;var wide=Math.random()<0.1;kp.style.transform='translateX('+X[keeper]*3+'px) rotate('+(keeper-1)*-18+'deg)';bl.style.transform='translate('+X[shooter]*3+'px,-90px) scale(.7)';var goalScored=!wide&&shooter!==keeper;setTimeout(function(){if(phase==='s'){if(goalScored){me++;s1.textContent=me;st.textContent='هدف! ⚽'}else{st.textContent=wide?'خارج المرمى!':'تصدّى الحارس للكرة! 🧤'}}else{if(goalScored){cpu++;s2.textContent=cpu;st.textContent='دخلت الكرة المرمى 😬'}else{st.textContent=wide?'سدّدها خارج المرمى!':'تصدّيتُ لها! 🧤'}}hist.push(goalScored);dots();round++;setTimeout(next,1100)},650)}
zn.querySelectorAll('button').forEach(function(b){b.onclick=function(){pick(+b.dataset.z)}});
gb.onclick=function(){round=0;me=0;cpu=0;hist=[];s1.textContent=0;s2.textContent=0;dots();gb.style.display='none';next()};lock(true)}

function nz(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function searchData(q){var k=nz(q).trim();if(k.length<2)return null;var ws=k.split(/\s+/);function hit(t){var s=nz(t);return ws.every(function(w){return s.indexOf(w)>-1})}var o={news:[],fx:[],rs:[],pl:[],an:[]};
(D.news||[]).forEach(function(n){if(hit(n.title+' '+(n.summary||'')+' '+n.source+' '+n.category+' '+((n.body||[]).join(' '))))o.news.push(n)});
(D.fixtures||[]).forEach(function(f){if(hit(f.home+' '+f.away+' '+f.comp+' '+f.venue+' '+f.date))o.fx.push(f)});
(D.results||[]).forEach(function(r){if(hit(r.home+' '+r.away+' '+r.comp+' '+r.date+' '+((r.detail&&r.detail.summary)||'')))o.rs.push(r)});
if(D.players&&D.players.rows)D.players.rows.forEach(function(p){if(hit(p.name+' '+(p.note||'')))o.pl.push(p)});
(D.analysis||[]).concat(D.preview?[D.preview]:[]).forEach(function(x){if(hit(x.title+' '+x.intro+' '+(x.points||[]).join(' ')))o.an.push(x)});
return o}
function searchHTML(q){var o=searchData(q);if(!o)return '<p class="sm">اكتب حرفين على الأقل. جرّب اسم لاعب أو فريق.</p>';var n=o.news.length+o.fx.length+o.rs.length+o.pl.length+o.an.length;if(!n)return '<div class="note">لا توجد نتائج لـ "'+e(q)+'". جرّب كلمة أخرى.</div>';var h='<p class="sm">'+n+' نتيجة</p>';
if(o.news.length)h+='<h3 class="sh">الأخبار ('+o.news.length+')</h3>'+o.news.slice(0,30).map(function(x){return '<a class="row rlink" href="#/article/'+x.id+'"><div class="m"><b>'+e(x.title)+'</b><span>'+e(x.source)+' · '+e(nwhen(x))+'</span></div><span class="chev">‹</span></a>'}).join('');
if(o.fx.length)h+='<h3 class="sh">المباريات القادمة</h3>'+o.fx.map(function(f){return '<a class="row rlink" href="#/fixtures"><div class="m"><b>'+e(f.home)+' ضد '+e(f.away)+'</b><span>'+e(f.comp)+' · '+e(f.date)+' · '+e(t12(mc(f)))+' بتوقيت مكة</span></div><span class="chev">‹</span></a>'}).join('');
if(o.rs.length)h+='<h3 class="sh">النتائج</h3>'+o.rs.map(function(r){return '<a class="row rlink" href="#/match/'+r.id+'"><div class="m"><b>'+e(r.home)+' '+e(r.score)+' '+e(r.away)+'</b><span>'+e(r.comp)+' · '+e(r.date)+'</span></div><span class="chev">‹</span></a>'}).join('');
if(o.pl.length)h+='<h3 class="sh">لاعبين وأرقام</h3>'+o.pl.map(function(p){return '<a class="row rlink" href="#/analysis"><div class="m"><b>'+e(p.name)+'</b><span>'+e(p.goals)+' هدف · '+e(p.note||'')+'</span></div><span class="chev">‹</span></a>'}).join('');
if(o.an.length)h+='<h3 class="sh">التحليل</h3>'+o.an.map(function(x){return '<a class="row rlink" href="#/analysis"><div class="m"><b>'+e(x.title)+'</b></div><span class="chev">‹</span></a>'}).join('');
return h}
var lastQ='';
function searchPage(){setTimeout(function(){var i=document.getElementById('qi');if(!i)return;i.value=lastQ;i.focus();i.oninput=function(){lastQ=i.value;document.getElementById('qr').innerHTML=searchHTML(lastQ)};document.getElementById('qr').innerHTML=searchHTML(lastQ)},0);return sec('بحث','ابحث في الموقع')+'<div class="qbox"><input id="qi" type="search" placeholder="اسم لاعب أو فريق أو كلمة من خبر" autocomplete="off" enterkeyhint="search"></div><div id="qr"></div>'}
var MENU=[['/','الرئيسية'],['/news','الأخبار'],['/audio','ملخص صوتي'],['/podcast','بودكاست'],['/history','تاريخ البارسا'],['/rivals','أخبار المنافسين'],['/fixtures','المباريات'],['/results','النتائج'],['/table','الترتيب'],['/squad','اللاعبون'],['/scorers','الهدافون'],['/gallery','صور اللاعبين'],['/stories','قصص'],['/analysis','التحليل'],['/games','ألعاب'],['/search','بحث'],['/about','عن الموقع'],['/privacy','سياسة الخصوصية'],['/contact','تواصل معنا'],['/disclaimer','إخلاء مسؤولية']];
function drawerHTML(){return '<div id="dov" class="dov"></div><aside id="dr" class="dr" aria-hidden="true"><div class="dh"><b>القائمة</b><button id="dx" class="hb" aria-label="إغلاق">✕</button></div>'+MENU.map(function(m){return '<a href="#'+m[0]+'">'+m[1]+'</a>'}).join('')+'<a class="fbl" href="https://www.facebook.com/profile.php?id=100090815015369" target="_blank" rel="noopener">صفحتنا على فيسبوك ↗</a></aside>'}
var ICM='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',ICS='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
var pages={
'/':function(){var L=D.news.slice().sort(function(x,y){var ax=Date.parse(x.at)||0,ay=Date.parse(y.at)||0;return ay-ax||(y.id||0)-(x.id||0)}).slice(0,6);var R=D.news.filter(function(x){return !x.featured});
return '<section class="lead"><div class="lead-car"><section class="car" id="car"><div class="track" id="track">'+L.map(function(n,i){var p=D.photos[n.photo];return '<a class="slide" href="#/article/'+n.id+'" data-i="'+i+'">'+img(p)+'<div class="cb"><span class="kick">'+e(n.category)+'</span><h2>'+e(n.title)+'</h2><span class="cs">'+e(n.source)+' · '+e(swhen(n))+'</span></div></a>'}).join('')+'</div><div class="dots" id="dots">'+L.map(function(n,i){return '<i class="'+(i?'':'on')+'"></i>'}).join('')+'</div></section><p class="ccred">'+e(D.photos[L[0].photo].who)+' · الصور من ويكيميديا كومنز، المصوّر والترخيص في أسفل صفحة الأخبار</p></div><aside class="lead-side"><div class="side-h"><b>أحدث الأخبار</b><a href="#/news">الكل</a></div><ol class="headlines">'+R.slice(0,6).map(headline).join('')+'</ol></aside></section>'
+'<div class="matchband">'+match(D.fixtures[0],dayLbl(D.fixtures[0]))+'</div>'+audioband()+followStrip()
+sec('الأخبار','آخر الأخبار','/news','كل الأخبار')+'<div class="newsgrid">'+(R[0]?card(R[0],'feat'):'')+R.slice(1,7).map(function(n){return card(n)}).join('')+'</div>'
+sec('المباريات','القادمة','/fixtures','كل المباريات')+'<div class="rows">'+fx(D.fixtures.slice(1,4))+'</div>'
+sec('النتائج','آخر النتائج','/results','كل النتائج')+'<div class="rows">'+rs(D.results.slice(0,3))+'</div>'
+sec('فيديوهات','أحدث الفيديوهات','/videos','كل الفيديوهات')+'<div class="vgrid vrow">'+((window.VIDEOS&&window.VIDEOS.videos)||[]).slice(0,3).map(vcard).join('')+'</div>'+'<div class="fbbox"><div class="fbb"><h2>تابعنا على فيسبوك</h2><p>مزيد من الأخبار والتحديثات على صفحتنا.</p><a class="fbbtn" href="https://www.facebook.com/profile.php?id=100090815015369" target="_blank" rel="noopener">صفحتنا على فيسبوك</a></div></div>'},
'/news':function(){var items=D.news.filter(function(n){return(cat==='الكل'||n.category===cat)&&(src==='الكل'||n.source===src)});var srcs=Array.from(new Set(D.news.map(function(n){return n.source})));var shown=items.slice(0,lim);
return sec('الأخبار','أخبار برشلونة')+'<div class="chips">'+D.newsCategories.map(function(c){return '<button data-c="'+e(c)+'"'+(c===cat?' class="on"':'')+'>'+e(c)+'</button>'}).join('')+'</div><div class="srcf"><label>المصدر: <select id="srcsel"><option>الكل</option>'+srcs.map(function(s){return '<option'+(s===src?' selected':'')+'>'+e(s)+'</option>'}).join('')+'</select></label><span>'+items.length+' خبر</span></div>'+(shown.length?'<div class="newsgrid">'+shown.slice(0,3).map(card).join('')+'</div>'+'<div class="minis">'+shown.slice(3).map(mini).join('')+'</div>':'<p>لا توجد أخبار في هذا القسم الآن.</p>')+adSlot('news')+(items.length>lim?'<button class="more" id="more">عرض المزيد ('+(items.length-lim)+' متبقٍ)</button>':'')},
'/fixtures':function(){return liveCentre()+previewBlock()+'<div class="fxc">'+match(D.fixtures[0],'الأقرب')+'</div>'+'<div style="height:22px"></div>'+sec('المباريات','المباريات القادمة')+'<div style="height:12px"></div><div class="rows fxl">'+fx(D.fixtures)+'</div>'+calBlock()+'<div class="note"><b>لم يُحدَّد بعد</b><br>'+e(D.copaNote)+' '+e(D.januaryNote)+'</div><a class="src" href="'+e(D.sources.schedule)+'" target="_blank" rel="noopener">الجدول الرسمي على موقع النادي</a>'},
'/results':function(){return lgStrip()+sec('النتائج','آخر 8 نتائج')+rs(D.results)+'<p style="font-size:13px;margin:10px 0">تُضاف نتيجة المباراة القادمة بعد انتهائها.</p><a class="src" href="'+e(D.sources.results)+'" target="_blank" rel="noopener">كل النتائج على موقع النادي الرسمي</a>'},
'/stories':storiesPage,'/games':gamesPage,'/search':searchPage,'/analysis':function(){return sec('التحليل','تحليل وأرقام وتوقعات')+previewBox()+playersBox()+predBox()+sec('قراءات','قراءات من برشلونة')+'<div class="note">هذا تحليل وليس خبرًا. الأرقام من المصادر المذكورة، والرأي رأينا.</div>'+D.analysis.map(function(a){var p=D.photos[a.photo];return '<article class="card an">'+img(p)+'<div class="b"><span class="badge">'+e(a.date)+'</span><h3>'+e(a.title)+'</h3><p>'+e(a.intro)+'</p><ul>'+a.points.map(function(x){return '<li>'+e(x)+'</li>'}).join('')+'</ul><div class="key">'+e(a.key)+'</div>'+a.links.map(function(l){return '<a class="src" style="margin-inline-end:12px" href="'+e(l.href)+'" target="_blank" rel="noopener">المصدر: <bdi>'+e(l.label)+'</bdi></a>'}).join('')+cred(p)+'</div></article>'}).join('')}
};

function para(t){return '<p>'+e(t)+'</p>'}
function statPage(kicker,title,paras,extra){return sec(kicker,title)+'<article class="card story"><div class="b">'+paras.map(function(x){return x.charAt(0)==='#'?'<h3 class="sh">'+e(x.slice(1))+'</h3>':para(x)}).join('')+(extra||'')+'</div></article>'}
var FB='https://www.facebook.com/profile.php?id=100090815015369';
var STATIC={
'/about':function(){return statPage('عن الموقع','من نحن','#موقع مشجعين، وليس موقع النادي'.split('|').concat(['"برشلونة اليوم" موقع عربي بسيط يجمع أخبار برشلونة ومواعيد مبارياته ونتائجه في مكان واحد، بلغة عربية فصيحة سهلة. هذا الموقع من مشجعين إلى مشجعين، وهو غير رسمي وغير تابع لنادي برشلونة ولا للرابطة.','#كيف نعمل','نكتب كل خبر بصياغتنا بعد قراءة المصدر، ونرفقه باسم المصدر ورابطه ليتسنى لك الرجوع إلى الأصل. لا ننسخ نصوصًا جاهزة. وإذا كان الخبر شائعة انتقالات فإننا نذكر ذلك صراحة في العنوان.','نأخذ المواعيد والنتائج من موقع النادي الرسمي ومواقع رياضية معروفة. وتقترن الأرقام والإحصائيات بمصدرها وتاريخها.','جميع الصور من ويكيميديا كومنز بتراخيص حرة، واسم المصوّر والترخيص مكتوبان أسفل كل صورة. ولا توجد شعارات للنادي.','#التحديث','يُحدَّث المحتوى تلقائيًا بين فترة وأخرى، ونراجع الأخطاء التي يُبلَّغ عنها. إذا وجدت خطأً في خبر أو رقم، فراسلنا من صفحة "تواصل معنا" وسنصحّحه.','#الإعلانات والدعم','لا يحتوي الموقع حاليًا على إعلانات ولا اشتراكات. وإذا تغيّر ذلك يومًا، فسنعلن عنه بوضوح في صفحة الخصوصية.']))},
'/privacy':function(){return statPage('الخصوصية','سياسة الخصوصية',['آخر تحديث: 2 ديسمبر 2026.','#ما الذي نجمعه','لا يوجد تسجيل دخول ولا حسابات، ولا نطلب منك اسمًا ولا بريدًا إلكترونيًا ولا رقم هاتف.','لمعرفة عدد الزوار نستخدم خدمة GoatCounter، وهي خدمة إحصائيات تحترم الخصوصية. لا تستخدم ملفات تعريف الارتباط (كوكيز) ولا تخزّن بيانات شخصية. وما تسجّله أرقام عامة فقط: الصفحة المفتوحة، ونوع المتصفح والنظام، والدولة، والموقع الذي جئت منه. وتظهر هذه الأرقام لصاحب الموقع وحده، ولا توجد صفحة إحصائيات عامة.','#ما يُخزَّن على جهازك','يحفظ التطبيق نسخة من الأخبار على جهازك (تخزين المتصفح) ليفتح بسرعة ويعمل دون اتصال بالإنترنت. ولا تتضمن هذه النسخة أي بيانات عنك.','#روابط خارجية','يتضمن الموقع روابط لمصادر الأخبار ولصفحتنا على فيسبوك. وعند فتح أحدها تغادر موقعنا وتخضع لسياسة خصوصية ذلك الموقع لا سياستنا.','#الإعلانات','لا توجد إعلانات حاليًا. وإذا أضفنا إعلانات مستقبلًا (مثل إعلانات جوجل)، فسنحدّث هذه الصفحة ونوضّح نوع ملفات تعريف الارتباط المستخدمة قبل أن تبدأ.','#تواصل','لأي سؤال عن الخصوصية، راجع صفحة "تواصل معنا".'])},
'/contact':function(){var em=(D.site&&D.site.contactEmail)||'';return statPage('تواصل','تواصل معنا',['إذا وجدت خطأً في خبر أو رقم، أو كان لديك اقتراح، أو كنت صاحب حق في صورة أو نص وترغب في إبلاغنا، فراسلنا.','الأسرع أن ترسل لنا رسالة على صفحتنا على فيسبوك. نرد في أقرب وقت ممكن، لكننا لا نضمن موعدًا محددًا.'],'<p><a class="fbbtn" href="'+FB+'" target="_blank" rel="noopener">صفحتنا على فيسبوك</a></p>'+(em?'<p>أو عبر البريد الإلكتروني: <bdi><a href="mailto:'+e(em)+'">'+e(em)+'</a></bdi></p>':'')+'<p>عند الإبلاغ عن خطأ، اكتب عنوان الخبر ورابطه والتصحيح الذي تراه، مع المصدر إن وُجد.</p>')},
'/disclaimer':function(){return statPage('تنبيه','إخلاء مسؤولية',['موقع "برشلونة اليوم" غير رسمي، ولا علاقة له بنادي برشلونة ولا برابطة الدوري الإسباني. أسماء الأندية واللاعبين والبطولات ملك أصحابها، وتُذكر هنا للإشارة والمعلومات فقط.','الأخبار ملخصات بصياغتنا لتقارير منشورة لدى مصادرها، ومعها رابط المصدر. وقد يتغيّر شيء أو يُصحَّح بعد نشره. وشائعات الانتقالات شائعات، وليست اتفاقات.','الأرقام والإحصائيات منقولة من المصادر المذكورة بجانبها وبتاريخها، وقد تتغيّر بعد ذلك. أما التوقعات والتحليلات فهي "رأينا"، وليست معلومة مؤكدة ولا نصيحة مراهنة، ونحن لا نشجّع عليها.','قد تتغيّر مواعيد المباريات. والأفضل التأكد من موقع النادي الرسمي قبل الاعتماد على أي موعد.','إذا رأيت أن شيئًا في الموقع ينتهك حقًا من حقوقك، فراسلنا من صفحة "تواصل معنا" وسنراجعه سريعًا.'])}
};
for(var k in STATIC){pages[k]=STATIC[k]}
function vtime(d){try{var t=new Date(d);return new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',hour:'numeric',minute:'2-digit',hour12:true,numberingSystem:'latn'}).format(t).replace('،',' ')+' بتوقيت مكة'}catch(x){return d||''}}
function vcard(v){return '<article class="vcard"><button class="vth" data-play="'+e(v.id)+'" aria-label="تشغيل الفيديو"><img src="https://i.ytimg.com/vi/'+e(v.id)+'/hqdefault.jpg" alt="'+e(v.title)+'" loading="lazy" decoding="async"><span class="vplay">▶</span></button><div class="vb"><span class="vk">'+e(v.channel)+'</span><h3>'+e(v.title)+'</h3><span class="vm">'+e(vtime(v.published))+'</span></div></article>'}
function videosPage(){var V=(window.VIDEOS&&window.VIDEOS.videos)||[],up=(window.VIDEOS&&window.VIDEOS.updated)||'';setTimeout(initVideos,0);
 return sec('فيديوهات','فيديوهات برشلونة')+'<p class="vsrc">من القنوات الرسمية فقط: قناة نادي برشلونة وقناة الدوري الإسباني. الفيديو يعمل داخل الموقع، ولا يبدأ إلا إذا ضغطت عليه. آخر تحديث للقائمة: '+e(vtime(up))+'</p>'+(V.length?'<div class="vgrid">'+V.map(vcard).join('')+'</div>':'<div class="note">لا توجد فيديوهات متاحة الآن.</div>')+'<p class="sm">القائمة تُحدَّث مع تحديث الموقع، ومصدرها خلاصة يوتيوب الرسمية للقناتين.</p>'}
function initVideos(){Array.prototype.forEach.call(document.querySelectorAll('[data-play]'),function(b){b.onclick=function(){var id=b.getAttribute('data-play'),box=b.parentNode;box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="فيديو" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';box.classList.add('playing')}})}
pages['/videos']=videosPage;

/* ===== daily audio summary ===== */
function aISO(){try{var d=new Date(Date.now()+108e5);return d.getUTCFullYear()+'-'+('0'+(d.getUTCMonth()+1)).slice(-2)+'-'+('0'+d.getUTCDate()).slice(-2)}catch(x){return ''}}
function aLbl(){try{return new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric',numberingSystem:'latn',calendar:'gregory'}).format(new Date()).replace('،',' ').replace(/\s+/g,' ')}catch(x){return ''}}
function audioband(){return '<a class="auband" href="#/audio"><span class="abico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13.5" width="4" height="6" rx="2"/><rect x="17.5" y="13.5" width="4" height="6" rx="2"/></svg></span><span class="abt"><b>ملخص اليوم الصوتي</b><span>أهم أخبار اليوم في دقيقتين، تسمعها من الموقع</span></span><span class="abgo">استمع</span></a>'}
function aRecent(){var n=(D.news||[]).slice().sort(function(x,y){var ax=Date.parse(x.at)||0,ay=Date.parse(y.at)||0;return ay-ax||(y.id||0)-(x.id||0)});var cut=Date.now()-36*36e5,out=[];n.forEach(function(x){var t=Date.parse(x.at);if(!isNaN(t)&&t>=cut&&out.length<5)out.push(x)});if(out.length<4)out=n.slice(0,5);return out.slice(0,5)}
function aBarca(){var s=(window.STATS&&window.STATS.standings)||[];for(var i=0;i<s.length;i++){if(String(s[i].id)==='83'||/barcelona/i.test(s[i].name||''))return s[i]}return null}
function aSegs(){var S=[],L=aRecent();
S.push({t:'ملخص أخبار برشلونة. '+aLbl()+'.',k:'مقدمة'});
L.forEach(function(n){S.push({t:n.category+'. '+n.title+'. '+(n.summary||'')+' المصدر: '+n.source+'.',k:n.category,href:'#/article/'+n.id,src:n.source,shref:n.href})});
var f=(D.fixtures||[])[0];
if(f)S.push({t:'المباراة القادمة. '+f.home+' ضد '+f.away+'، '+f.comp+'، '+(f.date||'')+' الساعة '+t12(mc(f))+' بتوقيت مكة.',k:'المباريات',href:'#/fixtures',src:'جدول النادي الرسمي',shref:(D.sources||{}).schedule});
var r=(D.results||[])[0];
if(r)S.push({t:'آخر نتيجة. '+r.home+' '+String(r.score||'').replace(/\s*-\s*/,' مقابل ')+' '+r.away+'، '+r.comp+'.',k:'النتائج',href:'#/results',src:'نتائج النادي الرسمي',shref:(D.sources||{}).results});
var b=aBarca();
if(b)S.push({t:'وفي ترتيب الليجا، برشلونة في المركز '+b.rank+' بـ'+b.pts+' نقطة بعد '+b.p+' مباريات.',k:'الترتيب',href:'#/table',src:'ESPN',shref:'https://www.espn.com/soccer/standings/_/league/esp.1'});
S.push({t:'انتهى الملخص. المصادر كلها مذكورة أسفل الصفحة.',k:'ختام'});
return S}
function aChars(){return aSegs().reduce(function(a,s){return a+s.t.length},0)}
function aMins(){return Math.max(1,Math.round(aChars()/850))}
function aFile(){var A=(window.AUDIO&&window.AUDIO.episodes)||[],d=aISO();for(var i=0;i<A.length;i++){if(A[i]&&A[i].file&&String(A[i].date||'').slice(0,10)===d)return A[i]}return null}
function auSrcs(S){var seen={},out=[];S.forEach(function(s){if(s.shref&&!seen[s.shref]){seen[s.shref]=1;out.push(s)}});return out}
function auList(S){return '<ol class="aulist" id="aulist">'+S.map(function(s,i){return '<li data-i="'+i+'"><span class="auk">'+e(s.k)+'</span><p>'+e(s.t)+'</p>'+(s.href?'<a class="src" href="'+e(s.href)+'">اقرأ التفاصيل</a>':'')+'</li>'}).join('')+'</ol>'}
function auSrcBox(S){var L=auSrcs(S);return '<div class="ausrcs"><b>المصادر:</b>'+L.map(function(s){return '<a href="'+e(s.shref)+'" target="_blank" rel="noopener">'+e(s.src)+'</a>'}).join('')+'</div>'}
function audioPage(){var S=aSegs(),F=aFile();
 var head=sec('صوتيات','ملخص اليوم الصوتي');
 var meta='<p class="aumeta">'+e(aLbl())+' · '+S.length+' فقرة · نحو '+aMins()+' دقيقة · يُقرأ من نص أخبار الموقع نفسه</p>';
 var player;
 if(F){player='<div class="auwrap"><audio controls preload="metadata" style="width:100%" src="'+e(F.file)+'"></audio><p class="sm">تسجيل صوتي جاهز'+(F.secs?' · '+Math.round(F.secs/60*10)/10+' دقيقة':'')+'.</p></div>'}
 else{player='<div class="auwrap"><div class="auplay"><button id="aubtn" class="aubig" type="button" aria-label="تشغيل الملخص الصوتي">▶</button><div class="auinfo"><b>ملخص اليوم الصوتي</b><span id="austat">اضغط للاستماع · نحو '+aMins()+' دقيقة</span></div><span class="auend">'+aMins()+' دقيقة تقريبًا</span></div><div class="aubar"><i id="aubar"></i></div><div class="auchips" id="auchips"><button type="button" data-r="1">1×</button><button type="button" data-r="1.25">1.25×</button><button type="button" data-r="1.5">1.5×</button></div><p class="aunote" id="aunote" hidden></p></div>'}
 setTimeout(initAudio,0);
 return head+meta+player+auList(S)+'<div class="note"><b>كيف يعمل</b><br>الملخص مبني على أخبار الموقع نفسها، ويُقرأ بصوت عربي مثبت على جهازك، فلا يُحمَّل أي ملف صوتي من خارج الموقع. اضغط أي فقرة لتقرأها وحدها. وإذا لم يكن على جهازك صوت عربي، فالنص كامل بالأسفل وتستطيع قراءته.</div>'+auSrcBox(S)}
var AU={qi:0,i:0,on:false,paused:false,rate:1,q:[],segs:[],voice:null};
try{var ar=parseFloat(localStorage.getItem('barca-audio-rate'));if(ar>0&&ar<=2)AU.rate=ar}catch(x){}
function auWarn(t){var el=document.getElementById('aunote');if(el){el.textContent=t;el.hidden=false}}
function auPick(v){var want=(LANGS[LANG]||LANGS.ar).h,pfx=want.split('-')[0],best=null,i;for(i=0;i<v.length;i++){if(String(v[i].lang||'').toLowerCase().replace('_','-')===want.toLowerCase()){best=v[i];break}}if(!best)for(i=0;i<v.length;i++){if(String(v[i].lang||'').toLowerCase().indexOf(pfx)===0){best=v[i];break}}return best}
function auVoices(cb){var sy=window.speechSynthesis;if(!sy){cb([]);return}var v=sy.getVoices();if(v&&v.length){cb(v);return}var done=false;try{sy.onvoiceschanged=function(){if(done)return;done=true;cb(sy.getVoices()||[])}}catch(x){}setTimeout(function(){if(!done){done=true;cb(sy.getVoices()||[])}},1200)}
function aChunks(t){var raw=String(t).replace(/\s+/g,' ').split('. '),out=[],buf='';raw.forEach(function(pt){var piece=/[.!؟]$/.test(pt)?pt:pt+'.';if(buf&&(buf+' '+piece).length>150){out.push(buf);buf=piece}else buf=buf?buf+' '+piece:piece});if(buf)out.push(buf);return out}
function aQueue(){var S=aSegs(),Q=[];S.forEach(function(sg,si){aChunks(sg.t).forEach(function(c){Q.push({t:c,si:si})})});return Q}
function auPaint(){var b=document.getElementById('aubtn'),st=document.getElementById('austat'),bar=document.getElementById('aubar'),ls=document.getElementById('aulist');
 if(!b)return;
 b.textContent=AU.on?'❚❚':'▶';
 b.setAttribute('aria-label',AU.on?'إيقاف مؤقت':'تشغيل');
 if(st)st.textContent=AU.on?('يقرأ الفقرة '+(AU.i+1)+' من '+AU.segs.length):(AU.paused?'متوقف مؤقتًا · اضغط للمتابعة':'اضغط للاستماع · نحو '+aMins()+' دقيقة');
 if(bar)bar.style.width=Math.round((AU.on||AU.paused?AU.qi:0)/Math.max(1,AU.q.length)*100)+'%';
 if(ls)Array.prototype.forEach.call(ls.children,function(li,k){li.classList.toggle('on',(AU.on||AU.paused)&&k===AU.i)});
 if((AU.on||AU.paused)&&ls&&ls.children[AU.i]){try{ls.children[AU.i].scrollIntoView({block:'nearest'})}catch(x){}}}
function auSpeak(qi){if(!window.speechSynthesis)return;AU.q=aQueue();AU.segs=aSegs();
 if(qi>=AU.q.length){AU.on=false;AU.paused=false;AU.qi=0;AU.i=0;auPaint();return}
 AU.qi=qi;AU.i=AU.q[qi].si;
 var u;try{u=new SpeechSynthesisUtterance(AU.q[qi].t);u.lang=(LANGS[LANG]||LANGS.ar).h;u.rate=AU.rate;if(!AU.voice)AU.voice=auPick(window.speechSynthesis.getVoices()||[]);if(AU.voice){try{u.voice=AU.voice}catch(ve){}}}catch(ue){auWarn('تعذّر تشغيل الصوت على هذا المتصفح. النص كامل بالأسفل.');return}
 u.onend=function(){if(AU.on)auSpeak(qi+1)};
 u.onerror=function(){AU.on=false;auPaint()};
 window.__AUU=u;AU.on=true;AU.paused=false;auPaint();
 try{window.speechSynthesis.speak(u)}catch(x){AU.on=false;auPaint()}}
function auToggle(){if(!window.speechSynthesis){auWarn('متصفحك لا يدعم القراءة الصوتية. النص كامل بالأسفل.');return}
 if(AU.on){try{window.speechSynthesis.pause()}catch(x){}AU.on=false;AU.paused=true;auPaint();return}
 if(AU.paused){try{window.speechSynthesis.resume()}catch(x){}AU.on=true;AU.paused=false;auPaint();return}
 auSpeak(AU.qi)}
function auJump(i){try{window.speechSynthesis.cancel()}catch(x){}AU.paused=false;AU.q=aQueue();var qi=0;for(var k=0;k<AU.q.length;k++){if(AU.q[k].si===i){qi=k;break}}AU.qi=qi;AU.i=i;setTimeout(function(){auSpeak(qi)},90)}
function initAudio(){var b=document.getElementById('aubtn');if(!b)return;AU.segs=aSegs();AU.q=aQueue();
 if(!window.speechSynthesis){auWarn('متصفحك لا يدعم القراءة الصوتية. النص كامل بالأسفل.')}
 else{auVoices(function(v){var pfx=(LANGS[LANG]||LANGS.ar).h.split('-')[0],has=false;for(var i=0;i<v.length;i++){if(String(v[i].lang||'').toLowerCase().indexOf(pfx)===0){has=true;break}}if(!has)auWarn('لا يوجد صوت عربي مثبت على هذا الجهاز، وقد تُقرأ الفقرة بصوت غير عربي. النص كامل بالأسفل.');AU.voice=auPick(v)})}
 b.onclick=auToggle;
 var ch=document.getElementById('auchips');
 if(ch)Array.prototype.forEach.call(ch.querySelectorAll('button'),function(x){x.classList.toggle('on',+x.getAttribute('data-r')===AU.rate);x.onclick=function(){AU.rate=+x.getAttribute('data-r');try{localStorage.setItem('barca-audio-rate',String(AU.rate))}catch(e){}Array.prototype.forEach.call(ch.querySelectorAll('button'),function(y){y.classList.toggle('on',y===x)});if(AU.on||AU.paused){auJump(AU.i)}}});
 var ls=document.getElementById('aulist');
 if(ls)Array.prototype.forEach.call(ls.children,function(li){li.onclick=function(ev){if(ev.target&&ev.target.tagName==='A')return;auJump(+li.getAttribute('data-i'))}});
 auPaint()}
window.addEventListener('hashchange',function(){if((location.hash||'').indexOf('/audio')<0){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(x){}AU.on=false;AU.paused=false;AU.qi=0;AU.i=0}});
pages['/audio']=audioPage;
/* ===== weekly podcast ===== */
var POD={data:null,busy:false,err:false};
function podShow(){return (POD.data&&POD.data.show)||{}}
function podDateLbl(d){try{return new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric',numberingSystem:'latn',calendar:'gregory'}).format(new Date(String(d).slice(0,10)+'T09:00:00+03:00')).replace(/،/g,' ').replace(/\s+/g,' ')}catch(x){return String(d||'')}}
function podDur(s){s=Math.round(+s||0);if(!s)return '';var m=Math.floor(s/60),x=s%60;return m+':'+('0'+x).slice(-2)}
function podEps(){var A=(POD.data&&POD.data.episodes)||[],t=aISO(),out=[];
 A.forEach(function(x){if(x&&x.date&&String(x.date).slice(0,10)<=t)out.push(x)});
 out.sort(function(a,b){return String(b.date).localeCompare(String(a.date))});return out}
function podLoad(cb){if(POD.data||POD.busy){if(cb&&POD.data)cb();return}
 POD.busy=true;
 fetch('podcast.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){POD.data=j||{};POD.busy=false;if(cb)cb()}).catch(function(){POD.err=true;POD.busy=false;if(cb)cb()})}
function podRow(ep,i){return '<div class="pod"><div class="podh"><b>'+e(ep.title||'حلقة')+'</b><span>'+e(podDateLbl(ep.date))+(ep.secs?' · '+podDur(ep.secs):'')+'</span></div>'+(ep.summary?'<p class="podsum">'+e(ep.summary)+'</p>':'')+'<div class="podp" id="podp'+i+'"><span class="podwait">جارٍ التحقق من الملف…</span></div>'+(ep.script?'<details class="podtx"><summary>نص الحلقة</summary><div class="podtxb" data-src="'+e(ep.script)+'">…</div></details>':'')+'</div>'}
function podInit(){podEps().forEach(function(ep,i){var box=document.getElementById('podp'+i);if(!box)return;
 if(!ep.file||!ep.bytes){box.innerHTML='<span class="podno">الملف غير متاح الآن</span>';return}
 fetch(ep.file,{method:'HEAD',cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;var L=r.headers.get('content-length');if(L&&String(L)!==String(ep.bytes))throw 0;return 1}).then(function(){
  box.innerHTML='<audio controls preload="none" src="'+e(ep.file)+'"></audio><a class="src poddl" href="'+e(ep.file)+'" download>تحميل الحلقة</a>'}).catch(function(){box.innerHTML='<span class="podno">الملف غير متاح الآن</span>'})});
 Array.prototype.forEach.call(document.querySelectorAll('.podtx'),function(d){d.addEventListener('toggle',function(){if(!d.open)return;var b=d.querySelector('.podtxb');if(!b||b.getAttribute('data-loaded'))return;fetch(b.getAttribute('data-src')).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){b.textContent=t;b.setAttribute('data-loaded','1')}).catch(function(){b.textContent='تعذّر تحميل النص.'})})})}
function podcastPage(){var S=podShow(),E=podEps(),body;
 if(!POD.data&&!POD.err){body='<div class="note">جارٍ تحميل الحلقات…</div>'}
 else if(POD.err){body='<div class="note">تعذّر تحميل قائمة الحلقات الآن.</div>'}
 else if(!E.length){body='<div class="note"><b>أول حلقة قريبًا</b><br>نسجّل حلقة كل أسبوع بعد نهاية الجولة. أول حلقة تظهر هنا وتُضاف إلى تطبيق البودكاست تلقائيًا.</div>'}
 else{body='<div class="podlist">'+E.map(podRow).join('')+'</div>'}
 setTimeout(function(){podInit();if(!POD.data&&!POD.err){podLoad(function(){if((location.hash||'').indexOf('/podcast')>-1)render()})}},0);
 return sec('صوتيات','بودكاست برشلونة اليوم')+'<p class="podsub">'+e(S.description||'ملخص أسبوعي لبرشلونة بالعربي: النتائج والأخبار والأرقام من موقع برشلونة اليوم.')+'</p>'+body+'<p class="podfeed">أضف البودكاست إلى تطبيقك: <a class="src" href="podcast.xml">رابط الـ RSS</a></p>'+'<div class="note"><b>كيف يعمل</b><br>كل حلقة ملف صوتي حقيقي مسجّل ويُشغَّل من الموقع مباشرة، وتُضاف إلى تطبيق البودكاست من رابط الـ RSS. الحلقة تنزل بعد نهاية الجولة، ولا تُعرض حلقة قبل نهايتها.</div>'}
pages['/podcast']=podcastPage;
/* ===== club history ===== */
function histSrc(k){var S=(window.HISTORY&&HISTORY.meta&&HISTORY.meta.sources)||{};return S[k]||''}
function histLbl(k){return ({club:'موقع النادي الرسمي',honours:'موقع النادي — صفحة الألقاب',wiki:'ويكيبيديا — FC Barcelona'})[k]||k}
function histLink(k){var u=histSrc(k);return u?'<a class="hsrc" href="'+e(u)+'" target="_blank" rel="noopener">المصدر: '+e(histLbl(k))+'</a>':''}
function historyPage(){var H=window.HISTORY||{},T=H.timeline||[],P=H.pieces||[],TR=H.trophies||[],asof=(H.meta&&H.meta.asof)||'';
 if(!T.length)return sec('تاريخ','تاريخ البارسا')+'<div class="note">لا توجد بيانات تاريخية محمّلة الآن.</div>';
 var tr=TR.length?'<div class="histtr">'+TR.map(function(x){return '<div class="htr"><b>'+x.n+'</b><span>'+e(x.k)+'</span></div>'}).join('')+'</div>'+'<p class="histsrc">أرقام الألقاب كما ينشرها موقع النادي، محدَّثة حتى '+e(asof)+'. '+histLink('honours')+'</p>':'';
 var tl='<ol class="histl">'+T.map(function(x){return '<li class="hitem"><span class="hy">'+e(x.y)+'</span><div class="hbody"><b>'+e(x.t)+'</b><p>'+e(x.d)+'</p>'+histLink(x.s)+'</div></li>'}).join('')+'</ol>';
 var pc=P.map(function(x){return '<div class="histp"><b>'+e(x.t)+'</b>'+x.p.map(function(q){return '<p>'+e(q)+'</p>'}).join('')+histLink(x.s)+'</div>'}).join('');
 return sec('تاريخ','تاريخ البارسا')+'<p class="histsub">من إعلان غامبر في صحيفة سنة 1899 إلى اليوم: محطات النادي الأساسية، كل واحدة مع مصدرها. التواريخ والأرقام منقولة كما وردت في المصدر، وما لا يستند إلى مصدر لا يُنشر هنا.</p>'+tr+tl+'<div class="sec"><div><small>لحظات</small><h2>ثلاث لحظات صنعت النادي</h2></div></div>'+pc+'<div class="note"><b>عن المصادر</b><br>صفحة التاريخ وصفحة الألقاب من موقع النادي الرسمي، وبقية التواريخ من مقالة النادي على ويكيبيديا، وكل بند يذكر مصدره تحته. أرقام الألقاب تخصّ ما ينشره النادي في تاريخ التحديث المذكور، وقد تتغيّر بعد كل موسم.</div>'}
pages['/history']=historyPage;
/* ===== rivals news ===== */
var RIV={data:null,busy:false,err:false,team:''};
function rivTeams(){var T=(RIV.data&&RIV.data.teams)||[];return T.length?T:[{id:'real',name:'ريال مدريد',short:'ريال'},{id:'atletico',name:'أتلتيكو مدريد',short:'أتلتيكو'}]}
function rivLoad(cb){if(RIV.data||RIV.busy){if(cb&&RIV.data)cb();return}
 RIV.busy=true;
 fetch('rivals.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){RIV.data=j||{};RIV.busy=false;if(cb)cb()}).catch(function(){RIV.err=true;RIV.busy=false;if(cb)cb()})}
function rivWhen(at){var t=Date.parse(at);if(isNaN(t))return '';try{return new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit',hour12:true,numberingSystem:'latn',calendar:'gregory'}).format(new Date(t)).replace(/،/g,' ').replace(/\s+/g,' ')}catch(x){return ''}}
function rivItems(id){var A=(RIV.data&&RIV.data.items)||[],out=[];
 A.forEach(function(x){if(!x||x.team!==id)return;if(!x.title||!x.source||!x.href)return;out.push(x)});
 out.sort(function(a,b){return (Date.parse(b.at)||0)-(Date.parse(a.at)||0)});
 return out.slice(0,12)}
function rivCard(x){var cr=x.photo&&x.photo_credit&&x.photo_credit.author?'<span class="rcred">صورة: '+e(x.photo_credit.author)+' · '+e(x.photo_credit.license||'')+(x.photo_credit.page?' · <a href="'+e(x.photo_credit.page)+'" target="_blank" rel="noopener">المصدر</a>':'')+'</span>':'';
 var img=x.photo&&x.photo_credit?'<a class="rimg" href="'+e(x.href)+'" target="_blank" rel="noopener"><img src="'+e(x.photo)+'" alt="" loading="lazy"></a>':'';
 return '<article class="rcard">'+img+'<div class="rbody"><b>'+e(x.title)+'</b>'+(x.summary?'<p>'+e(x.summary)+'</p>':'')+'<div class="rmeta"><span>'+e(x.source)+'</span>'+(x.comp?'<span>'+e(x.comp)+'</span>':'')+'<span>'+e(rivWhen(x.at))+'</span></div><a class="rlink" href="'+e(x.href)+'" target="_blank" rel="noopener">اقرأ الخبر من مصدره</a>'+cr+'</div></article>'}
function rivPage(){var T=rivTeams();if(!RIV.team)RIV.team=T[0].id;
 var tabs='<div class="rtabs" id="rtabs">'+T.map(function(t){return '<button type="button" data-riv="'+e(t.id)+'"'+(t.id===RIV.team?' class="on"':'')+'>'+e(t.name)+'</button>'}).join('')+'</div>';
 var body;
 if(!RIV.data&&!RIV.err){body='<div class="note">جارٍ تحميل أخبار المنافسين…</div>'}
 else{var L=RIV.err?[]:rivItems(RIV.team);
  body=L.length?'<div class="rgrid">'+L.map(rivCard).join('')+'</div>':'<div class="note">لا أخبار منافسين منشورة بعد. الصفحة تتحدّث تلقائيًا مع تحديث الموقع.</div>'}
 setTimeout(function(){
  var box=document.getElementById('rtabs');
  if(box)Array.prototype.forEach.call(box.querySelectorAll('button'),function(b){b.onclick=function(){RIV.team=b.getAttribute('data-riv');render()}});
  if(!RIV.data&&!RIV.err){rivLoad(function(){if((location.hash||'').indexOf('/rivals')>-1)render()})}
 },0);
 return sec('أخبار','أخبار المنافسين')+'<p class="rsub">أخبار ريال مدريد وأتلتيكو مدريد من نفس مصدر أخبار الموقع: كل خبر بمصدره ورابطه الأصلي، مكتوب بالعربي بنفس أسلوب الموقع.</p>'+tabs+body+'<div class="note"><b>من أين تأتي</b><br>هذه الأخبار تصل من نفس نظام الأخبار الذي يكتب أخبار الموقع، وتُنشر هنا كما هي مع اسم المصدر ورابط الخبر الأصلي. الخبر الذي لا مصدر له لا يظهر في الصفحة.</div>'}
pages['/rivals']=rivPage;



/* ===== scorers and player rankings ===== */
var SCK={goals:'totalGoals',assists:'goalAssists',apps:'appearances',mins:'minutes'};
var SCLBL={goals:'الأهداف',assists:'الصناعة',apps:'المشاركات',mins:'الدقائق'};
var SCSORT='goals';
function scVal(p,k){var x=(p&&p.s)||{};return x[SCK[k]]||0}
function scSorted(k){return (ST().squad||[]).slice().sort(function(a,b){return scVal(b,k)-scVal(a,k)||scVal(b,'goals')-scVal(a,'goals')||scVal(b,'assists')-scVal(a,'assists')})}
function scInit(p){var n=String(p.ar||p.name||'?');return n.slice(0,1)}
function scRow(p,i,k){var s=p.s||{},me=k==='goals'?' pts':'',ma=k==='assists'?' pts':'';
 return '<tr><td class="pos"><span class="sc-r'+(i<3?' r'+(i+1):'')+'">'+(i+1)+'</span></td>'
 +'<td class="tm"><a class="sc-p" href="#/player/'+e(p.id)+'">'+(p.img?'<img src="'+e(p.img)+'" alt="'+e(p.ar||p.name)+'" loading="lazy" decoding="async">':'<span class="sc-i">'+e(scInit(p))+'</span>')+'<span class="sc-n"><b>'+e(p.ar||p.name)+'</b><small>'+e(p.name||'')+'</small></span></a></td>'
 +'<td class="pos sc-x">'+e(posAr(p))+'</td><td class="sc-c-apps">'+num(s.appearances)+'</td><td class="'+me.trim()+'">'+num(s.totalGoals)+'</td><td class="'+ma.trim()+'">'+num(s.goalAssists)+'</td><td class="sc-x sc-c-mins">'+num(s.minutes)+'</td></tr>'}
function scHero(){var L=scSorted('goals'),p=L[0];if(!p)return '';var s=p.s||{};
 return '<div class="schero"><a class="schimg" href="#/player/'+e(p.id)+'">'+(p.img?'<img src="'+e(p.img)+'" alt="'+e(p.ar||p.name)+'" loading="lazy" decoding="async">':'<span class="sc-i big">'+e(scInit(p))+'</span>')+'</a><div class="schb"><span class="badge">هداف الفريق</span><h3><a href="#/player/'+e(p.id)+'">'+e(p.ar||p.name)+'</a></h3><div class="schn"><div><b>'+num(s.totalGoals)+'</b><span>هدف</span></div><div><b>'+num(s.goalAssists)+'</b><span>صناعة</span></div><div><b>'+num(s.appearances)+'</b><span>مباراة</span></div><div><b>'+num(s.minutes)+'</b><span>دقيقة</span></div></div></div></div>'}
function scChips(){var out='';for(var k in SCK){out+='<button type="button" data-k="'+k+'"'+(k===SCSORT?' class="on"':'')+'>'+SCLBL[k]+'</button>'}return '<div class="chips" id="scchips">'+out+'</div>'}
function scTable(){return '<div class="tblcard"><div class="tblwrap"><table class="tbl sctbl'+(SCSORT==='mins'?' mins':'')+'" id="sctbl"><thead><tr><th>#</th><th>اللاعب</th><th class="sc-x">المركز</th><th class="sc-c-apps">لعب</th><th>أهداف</th><th>صناعة</th><th class="sc-x sc-c-mins">دقائق</th></tr></thead><tbody id="scbody">'+scSorted(SCSORT).map(function(p,i){return scRow(p,i,SCSORT)}).join('')+'</tbody></table></div><div class="tblfoot"><span>المصدر: ESPN · إحصائيات الدوري الإسباني</span><span>'+e(stDate())+'</span></div></div>'}
function scorersPage(){setTimeout(initScorers,0);
 return sec('الفريق','هدافو الفريق وترتيب اللاعبين')
 +'<p class="scnote">أرقام هذا الموسم في الدوري الإسباني، من ESPN عبر ملف إحصائيات الموقع. رتّب الجدول بالضغط على أي عمود، واضغط اسم اللاعب لصفحته.</p>'
 +scHero()+scChips()+scTable()
 +'<p class="sm" style="margin-top:14px">هدافو الدوري كله وصنّاع الأهداف على مستوى الليجا تجدهم في <a class="src" href="https://www.espn.com/soccer/stats/_/league/esp.1" target="_blank" rel="noopener">صفحة إحصائيات ESPN</a>.</p>'}
function initScorers(){var ch=document.getElementById('scchips'),tb=document.getElementById('scbody');if(!ch||!tb)return;
 Array.prototype.forEach.call(ch.querySelectorAll('button'),function(b){b.classList.toggle('on',b.getAttribute('data-k')===SCSORT);b.onclick=function(){SCSORT=b.getAttribute('data-k');var tb2=document.getElementById('sctbl');if(tb2)tb2.classList.toggle('mins',SCSORT==='mins');Array.prototype.forEach.call(ch.querySelectorAll('button'),function(x){x.classList.toggle('on',x===b)});tb.innerHTML=scSorted(SCSORT).map(function(p,i){return scRow(p,i,SCSORT)}).join('')}})}
pages['/scorers']=scorersPage;
/* ===== SEO: per-page meta and structured data ===== */
var BASE='https://barcatoday.github.io/barca-data/',SITE='برشلونة اليوم',FBURL='https://www.facebook.com/profile.php?id=100090815015369';
var PT={'/':'الرئيسية','/news':'الأخبار','/fixtures':'المباريات','/results':'النتائج','/table':'ترتيب الدوري الإسباني','/squad':'لاعبو برشلونة','/scorers':'هدافو الفريق وترتيب اللاعبين','/stories':'قصص','/analysis':'التحليل','/games':'ألعاب','/audio':'الملخص الصوتي اليومي','/podcast':'بودكاست برشلونة اليوم الأسبوعي','/history':'تاريخ نادي برشلونة','/rivals':'أخبار ريال مدريد وأتلتيكو','/videos':'فيديوهات','/gallery':'صور اللاعبين','/search':'بحث','/about':'عن الموقع','/privacy':'سياسة الخصوصية','/contact':'تواصل معنا','/disclaimer':'إخلاء مسؤولية'};
function absImg(x){if(!x)return BASE+'og.png';if(/^https?:/.test(x))return x;return BASE+String(x).replace(/^\.?\//,'')}
function setAttr(sel,attr,val){var el=document.querySelector(sel);if(el&&val!=null)el.setAttribute(attr,val)}
function ldSet(o){var el=document.getElementById('ldx');if(!el){el=document.createElement('script');el.id='ldx';el.type='application/ld+json';document.head.appendChild(el)}el.textContent=JSON.stringify(o)}
function orgLD(){return {"@type":"Organization","@id":BASE+'#org',"name":SITE,"url":BASE,"logo":{"@type":"ImageObject","url":BASE+'icon-512.png',"width":512,"height":512},"sameAs":[FBURL],"description":"موقع مشجعين غير رسمي لمتابعة نادي برشلونة بالعربية"}}
function crumbLD(items){return {"@type":"BreadcrumbList","itemListElement":items.map(function(x,i){return {"@type":"ListItem","position":i+1,"name":x[0],"item":BASE+(x[1]?'#'+x[1]:'')}})}}
function fISO(f){var ms=fxMs(f);return isNaN(ms)?undefined:new Date(ms).toISOString()}
function seo(){if(LANG!=='ar')return;
 var r=(location.hash||'#/').slice(1),am=r.match(/^\/article\/(\d+)$/),sm=r.match(/^\/story\/(\d+)$/),mm=r.match(/^\/match\/(\d+)$/);
 var title=null,desc=null,img=null,graph=[orgLD()],canon=BASE;
 if(am){var n=D.news.filter(function(x){return String(x.id)===am[1]})[0];
  if(n){var ph=D.photos[n.photo]||{};title=n.title+' | '+SITE;desc=n.summary||n.title;img=absImg(ph.src);canon=BASE+'#/article/'+n.id;
   graph.push({"@type":"NewsArticle","headline":n.title,"description":n.summary||'',"inLanguage":"ar","datePublished":n.at||undefined,"dateModified":D.updatedAt||n.at||undefined,"articleSection":n.category,"image":[img],"author":{"@type":"Organization","name":SITE},"publisher":orgLD(),"isBasedOn":n.href||undefined,"mainEntityOfPage":{"@type":"WebPage","@id":canon},"url":canon});
   graph.push(crumbLD([[SITE,''],['الأخبار','/news'],[n.title,'/article/'+n.id]]))}}
 else if(sm){var st=(D.stories||[]).filter(function(x){return String(x.id)===sm[1]})[0];
  if(st){var ph2=D.photos[st.photo]||{};title=st.title+' | '+SITE;desc=st.sub||st.title;img=absImg(ph2.src);canon=BASE+'#/story/'+st.id;
   graph.push({"@type":"Article","headline":st.title,"description":desc,"inLanguage":"ar","image":[img],"author":{"@type":"Organization","name":SITE},"publisher":orgLD(),"mainEntityOfPage":{"@type":"WebPage","@id":canon},"url":canon});
   graph.push(crumbLD([[SITE,''],['قصص','/stories'],[st.title,'/story/'+st.id]]))}}
 else if(mm&&mm[1]!=='live'){var M=(D.results||[]).filter(function(x){return String(x.id)===mm[1]})[0];
  if(M){title=M.home+' '+M.score+' '+M.away+' | '+SITE;desc=M.comp+' · '+((M.detail&&M.detail.summary)||'');canon=BASE+'#/match/'+M.id;
   graph.push({"@type":"SportsEvent","name":M.home+' ضد '+M.away,"eventStatus":"https://schema.org/EventScheduled","competitor":[{"@type":"SportsTeam","name":M.home},{"@type":"SportsTeam","name":M.away}],"organizer":orgLD(),"url":canon});
   graph.push(crumbLD([[SITE,''],['النتائج','/results'],[M.home+' ضد '+M.away,'/match/'+M.id]]))}}
 else if(r==='/fixtures'){var f=(D.fixtures||[])[0];
  if(f){title='المباريات القادمة | '+SITE;desc=f.home+' ضد '+f.away+'، '+f.comp+'، '+(f.date||'')+' الساعة '+t12(mc(f))+' بتوقيت مكة.';canon=BASE+'#/fixtures';
   graph.push({"@type":"SportsEvent","name":f.home+' ضد '+f.away,"startDate":fISO(f),"eventStatus":"https://schema.org/EventScheduled","location":{"@type":"Place","name":f.venue||''},"competitor":[{"@type":"SportsTeam","name":f.home},{"@type":"SportsTeam","name":f.away}],"organizer":orgLD(),"url":canon});
   graph.push(crumbLD([[SITE,''],['المباريات','/fixtures']]))}}
 else if(r==='/scorers'){title='هدافو الفريق وترتيب اللاعبين | '+SITE;desc='ترتيب لاعبي برشلونة بالأهداف والصناعة والمشاركات والدقائق هذا الموسم، من إحصائيات ESPN.';canon=BASE+'#/scorers';graph.push(crumbLD([[SITE,''],['الهدافون','/scorers']]))}
 else if(r.indexOf('/gallery')===0){var gm=r.match(/^\/gallery\/(\d+)$/),MM=gm?((D.results||[]).filter(function(x){return String(x.id)===gm[1]})[0]||(D.fixtures||[]).filter(function(x){return String(x.id)===gm[1]})[0]):null;
  title=(MM?('صور لاعبي '+MM.home+' ضد '+MM.away):'صور اللاعبين')+' | '+SITE;
  desc=MM?('صور لاعبي '+MM.home+' ضد '+MM.away+' المتاحة بترخيص حر، ومع كل صورة اسم المصوّر والترخيص.'):'صور لاعبي برشلونة ومدربيه المتاحة على الموقع بترخيص حر من ويكيميديا كومنز، ومع كل صورة اسم المصوّر والترخيص.';
  canon=BASE+'#'+r;graph.push(crumbLD([[SITE,''],['صور اللاعبين','/gallery']]))}
 else if(r.indexOf('/player/')===0){var pm=r.match(/^\/player\/(\d+)$/),PP=pm?pById(pm[1]):null;
  if(PP){var pps=PP.s||{};title=(PP.ar||PP.name)+' | '+SITE;
   desc=(PP.ar||PP.name)+' — '+posAr(PP)+(pps.appearances!=null?' · '+pps.appearances+' مباريات':'')+(pps.totalGoals!=null?' · '+pps.totalGoals+' أهداف':'')+' مع برشلونة في الدوري الإسباني.';
   img=PP.photo?absImg(PP.photo):null;canon=BASE+'#/player/'+PP.id;
   if(img)graph.push({"@type":"Person","name":PP.name||PP.ar,"alternateName":PP.ar,"image":[img],"url":canon,"jobTitle":posAr(PP)});
   graph.push(crumbLD([[SITE,''],['الفريق','/squad'],[PP.ar||PP.name,'/player/'+PP.id]]))}}
 else if(r==='/table'){title='ترتيب الدوري الإسباني | '+SITE;desc='جدول ترتيب الدوري الإسباني محدَّثًا، من ESPN.';canon=BASE+'#/table';graph.push(crumbLD([[SITE,''],['الترتيب','/table']]))}
 if(!title){var nm=PT[r]||PT['/'];title=(r==='/'?SITE+' | أخبار ومباريات ونتائج وقصص نادي برشلونة بالعربية':nm+' | '+SITE);desc='أخبار برشلونة أولًا بأول، مواعيد المباريات بتوقيت مكة، النتائج والتفاصيل، وقصص اللاعبين. موقع مشجعين غير رسمي.';canon=BASE+(r==='/'?'':'#'+r);if(r!=='/')graph.push(crumbLD([[SITE,''],[nm,r]]))}
 if(!img)img=BASE+'og.png';
 document.title=title;
 setAttr('meta[name="description"]','content',desc);
 setAttr('link[rel=canonical]','href',canon);
 setAttr('meta[property="og:title"]','content',title);setAttr('meta[property="og:description"]','content',desc);
 setAttr('meta[property="og:image"]','content',img);setAttr('meta[property="og:url"]','content',canon);
 setAttr('meta[property="og:type"]','content',am?'article':'website');
 setAttr('meta[name="twitter:title"]','content',title);setAttr('meta[name="twitter:description"]','content',desc);setAttr('meta[name="twitter:image"]','content',img);
 ldSet({"@context":"https://schema.org","@graph":graph})}
/* ===== ads: prepared, off until a publisher id exists ===== */
function adSlot(name){var A=window.ADS;if(!A||!A.enabled||!A.client||!A.slots||!A.slots[name])return '';
 return '<div class="adwrap"><span class="adlbl">إعلان</span><ins class="adsbygoogle adslot" data-ad-client="'+e(A.client)+'" data-ad-slot="'+e(A.slots[name])+'" data-ad-format="auto" data-full-width-responsive="true"></ins></div>'}
function initAds(){var A=window.ADS;if(!A||!A.enabled||!A.client)return;
 if(!document.getElementById('adsjs')){var sc=document.createElement('script');sc.id='adsjs';sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(A.client);document.head.appendChild(sc)}
 Array.prototype.forEach.call(document.querySelectorAll('.adsbygoogle'),function(){try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(x){}})}
/* ===== extra games: guess the player, quick quiz ===== */
function gShuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function gPool(){return (ST().squad||[]).filter(function(p){return p&&p.ar&&p.s&&(p.s.appearances||0)>0})}
function gBest(k){return +(localStorage.getItem(k)||0)}
function gSetBest(k,v){if(v>gBest(k)){try{localStorage.setItem(k,String(v))}catch(x){}}return gBest(k)}
var CCAR={Belgium:'بلجيكا',Brazil:'البرازيل',Croatia:'كرواتيا',Denmark:'الدنمارك',Egypt:'مصر',England:'إنجلترا',France:'فرنسا',Germany:'ألمانيا',Israel:'إسرائيل',Netherlands:'هولندا',Poland:'بولندا',Portugal:'البرتغال',Spain:'إسبانيا',Sweden:'السويد'};
function ctar(c){return CCAR[c]||''}
var GQN=5;
function guessCard(){return '<div class="card gm"><div class="b"><h3 class="gt">من هو اللاعب؟</h3><p class="gmin">خمسة لاعبين من الفريق الأول. اقرأ القرائن الثلاثة واختر الاسم الصحيح.</p><div class="gq" id="gq">اضغط «ابدأ» للعب</div><div class="gopts" id="gopts"></div><p class="gfb" id="gfb"></p><button class="gbtn" id="gnext">ابدأ</button><p class="sm" id="gbest2">أفضل نتيجة لك: '+gBest('gq_best')+' من '+GQN+'</p></div></div>'}
function initGuess(){var q=document.getElementById('gq');if(!q)return;var op=document.getElementById('gopts'),fb=document.getElementById('gfb'),nx=document.getElementById('gnext'),bs=document.getElementById('gbest2');
 var pool=gPool(),round=0,score=0,target=null,opts=[],locked=false;
 function paint(){q.innerHTML='<span class="gprog">سؤال '+(round+1)+' من '+GQN+'</span><b>'+e(target.ar)+'؟</b>';q.innerHTML='<span class="gprog">لاعب '+(round+1)+' من '+GQN+' · النتيجة '+score+'</span>';var cl=['المركز: '+e(posAr(target)),'القميص: '+e(target.jersey||'—'),'البلد: '+e(ctar(target.cc)||target.cc||'—'),'مباريات هذا الموسم: '+num(target.s.appearances),'أهداف هذا الموسم: '+num(target.s.totalGoals)];q.innerHTML+='<ul class="gclues">'+cl.slice(0,3).map(function(c){return '<li>'+c+'</li>'}).join('')+'</ul>';
  op.innerHTML=opts.map(function(nm,i){return '<button type="button" data-i="'+i+'">'+e(nm)+'</button>'}).join('')}
 function nextRound(){if(round>=GQN){finish();return}locked=false;fb.textContent='';nx.style.display='none';
  var rest=pool.filter(function(p){return p!==target});target=rest[Math.floor(Math.random()*rest.length)]||pool[0];
  var others=gShuffle(pool.filter(function(p){return p!==target})).slice(0,3).map(function(p){return p.ar});
  opts=gShuffle([target.ar].concat(others));paint();
  Array.prototype.forEach.call(op.querySelectorAll('button'),function(b){b.onclick=function(){
   if(locked)return;locked=true;var ok=b.textContent===target.ar;if(ok)score++;
   Array.prototype.forEach.call(op.querySelectorAll('button'),function(x){if(x.textContent===target.ar)x.classList.add('ok')});
   if(!ok)b.classList.add('no');
   fb.innerHTML=ok?'<b class="ok">صحيح.</b> ':'<b class="no">خطأ.</b> الجواب: '+e(target.ar)+'. ';
   fb.innerHTML+=e(target.ar)+' — '+e(posAr(target))+'، '+num(target.s.totalGoals)+' هدف في '+num(target.s.appearances)+' مباراة.';
   round++;nx.style.display='';nx.textContent=round>=GQN?'شاهد النتيجة':'السؤال التالي'}})}
 function finish(){var b=gSetBest('gq_best',score);q.innerHTML='<span class="gprog">انتهت الجولة</span><b>نتيجتك: '+score+' من '+GQN+'</b>';op.innerHTML='';fb.textContent=score===GQN?'كل الأسماء صحيحة. ما شاء الله.':score>=3?'نتيجة جيدة، جرّب مرة أخرى.':'لا بأس، الأسماء تثبت مع التكرار.';bs.textContent='أفضل نتيجة لك: '+b+' من '+GQN;nx.textContent='العب مجددًا';nx.onclick=function(){round=0;score=0;nx.onclick=nextRound;nextRound()}}
 nx.onclick=nextRound;nextRound()}
var QQN=6;
function quizCard(){return '<div class="card gm"><div class="b"><h3 class="gt">اختبار سريع</h3><p class="gmin">ستة أسئلة من أرقام الفريق هذا الموسم. كل الأرقام من إحصائيات ESPN نفسها التي في صفحات الموقع.</p><div class="gq" id="zq">اضغط «ابدأ» للعب</div><div class="gopts" id="zopts"></div><p class="gfb" id="zfb"></p><button class="gbtn" id="znext">ابدأ</button><p class="sm" id="zbest">أفضل نتيجة لك: '+gBest('qq_best')+' من '+QQN+'</p></div></div>'}
function quizBank(){var Q=[],S=ST(),sq=gPool(),st=(S.standings||[]).filter(function(r){return String(r.id)==='83'||/barcelona/i.test(r.name||'')})[0],res=(D.results||[])[0],fx=(D.fixtures||[])[0];
 if(sq.length>=4){var top=sq.slice().sort(function(a,b){return (b.s.totalGoals||0)-(a.s.totalGoals||0)})[0];var bad=gShuffle(sq.filter(function(p){return p!==top})).slice(0,3).map(function(p){return p.ar});
  Q.push({q:'من هو هداف الفريق في الدوري هذا الموسم؟',o:gShuffle([top.ar].concat(bad)),a:top.ar,why:top.ar+' سجّل '+num(top.s.totalGoals)+' هدفًا.'});
  var most=sq.slice().sort(function(a,b){return (b.s.appearances||0)-(a.s.appearances||0)})[0];var bad2=gShuffle(sq.filter(function(p){return p!==most})).slice(0,3).map(function(p){return p.ar});
  Q.push({q:'من لعب أكثر مباريات هذا الموسم؟',o:gShuffle([most.ar].concat(bad2)),a:most.ar,why:most.ar+' لعب '+num(most.s.appearances)+' مباراة.'});
  var as=sq.slice().sort(function(a,b){return (b.s.goalAssists||0)-(a.s.goalAssists||0)})[0];var bad3=gShuffle(sq.filter(function(p){return p!==as})).slice(0,3).map(function(p){return p.ar});
  Q.push({q:'من أكثر لاعب صناعةً للأهداف هذا الموسم؟',o:gShuffle([as.ar].concat(bad3)),a:as.ar,why:as.ar+' صنع '+num(as.s.goalAssists)+' هدفًا.'});
  var rp=sq[Math.floor(Math.random()*sq.length)];var posAr1=posAr(rp);var others=gShuffle(['حارس مرمى','مدافع','وسط','مهاجم'].filter(function(x){return x!==posAr1})).slice(0,3);
  Q.push({q:'في أي مركز يلعب '+rp.ar+'؟',o:gShuffle([posAr1].concat(others)),a:posAr1,why:rp.ar+' — '+posAr1+'.'})}
 if(st&&st.pts!=null){var v=st.pts;Q.push({q:'كم نقطة جمعها برشلونة في الليجا هذا الموسم؟',o:gShuffle([String(v),String(v+3),String(v-3),String(v+6)]),a:String(v),why:'برشلونة جمع '+v+' نقطة في '+st.p+' مباراة.'})}
 if(st&&st.gf!=null){var g=st.gf;Q.push({q:'كم هدفًا سجّل برشلونة في الليجا هذا الموسم؟',o:gShuffle([String(g),String(g+4),String(g-5),String(g+9)]),a:String(g),why:'سجّل '+g+' هدفًا واستقبل '+st.ga+'.'})}
 if(res){var sc=String(res.score||'').split('-').map(function(x){return parseInt(x,10)});if(sc.length===2&&!isNaN(sc[0])&&!isNaN(sc[1])){var win=sc[0]>sc[1]?res.home:sc[1]>sc[0]?res.away:'تعادل';var others2=gShuffle([res.home,res.away,'تعادل'].filter(function(x){return x!==win}));
  Q.push({q:'من فاز في آخر مباراة رسمية لبرشلونة؟',o:gShuffle([win].concat(others2)),a:win,why:res.home+' '+res.score+' '+res.away+' — '+res.comp+'.'})}}
 if(fx){var who=fx.home+' ضد '+fx.away;var alt=gShuffle([(D.fixtures||[])[1],(D.fixtures||[])[2]].filter(Boolean).map(function(f){return f.home+' ضد '+f.away})).slice(0,3);
  if(alt.length===3)Q.push({q:'من هو الخصم القادم لبرشلونة؟',o:gShuffle([who].concat(alt)),a:who,why:who+'، '+fx.comp+'.'})}
 return gShuffle(Q).slice(0,QQN)}
function initQuiz(){var q=document.getElementById('zq');if(!q)return;var op=document.getElementById('zopts'),fb=document.getElementById('zfb'),nx=document.getElementById('znext'),bs=document.getElementById('zbest');
 var bank=quizBank(),i=0,score=0,locked=false;
 if(!bank.length){q.textContent='لا توجد بيانات كافية الآن.';nx.style.display='none';return}
 function paint(){var it=bank[i];q.innerHTML='<span class="gprog">سؤال '+(i+1)+' من '+bank.length+' · النتيجة '+score+'</span><b>'+e(it.q)+'</b>';op.innerHTML=it.o.map(function(x,k){return '<button type="button" data-k="'+k+'">'+e(x)+'</button>'}).join('');fb.textContent='';nx.style.display='none';locked=false;
  Array.prototype.forEach.call(op.querySelectorAll('button'),function(b){b.onclick=function(){if(locked)return;locked=true;var ok=b.textContent===it.a;if(ok)score++;
   Array.prototype.forEach.call(op.querySelectorAll('button'),function(x){if(x.textContent===it.a)x.classList.add('ok')});if(!ok)b.classList.add('no');
   fb.innerHTML=(ok?'<b class="ok">صحيح.</b> ':'<b class="no">خطأ.</b> ')+e(it.why);i++;nx.style.display='';nx.textContent=i>=bank.length?'شاهد النتيجة':'السؤال التالي'}})}
 function finish(){var b=gSetBest('qq_best',score);q.innerHTML='<span class="gprog">انتهى الاختبار</span><b>نتيجتك: '+score+' من '+bank.length+'</b>';op.innerHTML='';fb.textContent=score===bank.length?'كامل العلامة.':'الأرقام في الصفحات تتحدث كل فترة، جرّب بعد التحديث.';bs.textContent='أفضل نتيجة لك: '+b+' من '+QQN;nx.textContent='العب مجددًا';nx.onclick=function(){bank=quizBank();i=0;score=0;nx.onclick=next;next()}}
 function next(){if(i>=bank.length){finish();return}paint()}
 nx.onclick=next;next()}
/* ===== breaking news bar ===== */
function brkItems(){var n=(D.news||[]).slice().sort(function(x,y){var ax=Date.parse(x.at)||0,ay=Date.parse(y.at)||0;return ay-ax||(y.id||0)-(x.id||0)});
 var cut=Date.now()-8*36e5,out=n.filter(function(x){var t=Date.parse(x.at);return !isNaN(t)&&t>=cut});
 if(out.length<1)out=n.slice(0,2);return out.slice(0,3)}
function brkBar(){var L=brkItems();if(!L.length)return '';
 return '<div class="brk" id="brk"><div class="wrap brkw"><span class="brkt"><i></i>عاجل</span><div class="brkl" id="brkl">'+L.map(function(n,i){return '<a href="#/article/'+n.id+'"'+(i?' class="off"':'')+'>'+e(n.title)+'<span class="brks">'+e(n.source)+'</span></a>'}).join('')+'</div></div></div>'}
var BRKT=null;
function brkMob(){return !!(window.matchMedia&&window.matchMedia('(max-width:560px)').matches)}
function initBrk(){var box=document.getElementById('brkl');if(!box)return;if(BRKT){clearInterval(BRKT);BRKT=null}
 var L=box.querySelectorAll('a');if(!L.length)return;
 function show(k){for(var j=0;j<L.length;j++){L[j].className=(j===k?'bcur':'off')}}
 show(0);
 if(brkMob())return;
 if(L.length<2)return;
 if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var paused=false;box.onmouseenter=function(){paused=true};box.onmouseleave=function(){paused=false};
 var i=0;BRKT=setInterval(function(){if(paused||!document.body.contains(box)){if(!document.body.contains(box)){clearInterval(BRKT);BRKT=null}return}i=(i+1)%L.length;show(i)},6000)}
if(!window.__brkRZ){window.__brkRZ=1;window.addEventListener('resize',function(){clearTimeout(window.__brkT);window.__brkT=setTimeout(initBrk,300)})}
/* ===== followed players (item 12) ===== */
function fGet(){try{var a=JSON.parse(localStorage.getItem('barcaFollow')||'[]');return Array.isArray(a)?a:[]}catch(x){return []}}
function fSet(a){try{localStorage.setItem('barcaFollow',JSON.stringify(a.slice(0,8)))}catch(x){}}
function fHas(id){return fGet().indexOf(String(id))>-1}
function fToggle(id){var a=fGet(),k=String(id),i=a.indexOf(k);if(i>-1)a.splice(i,1);else a.unshift(k);fSet(a);return a.indexOf(k)>-1}
function fLast(p){return gNorm(String((p.ar||p.name||'')).split(' ').pop().trim())}
function fNews(ps){var out=[],seen={};(D.news||[]).forEach(function(n){var t=gNorm(n.title);for(var i=0;i<ps.length;i++){var nm=fLast(ps[i]);if(nm.length>2&&t.indexOf(nm)>-1&&!seen[n.id]){seen[n.id]=1;out.push(n);break}}});return out}
function followStrip(){var ids=fGet();if(!ids.length)return '';var ps=ids.map(function(id){return pById(id)}).filter(Boolean);if(!ps.length)return '';
 var chips=ps.map(function(p){var s=p.s||{};var im=p.photo?'<img src="'+e(p.photo)+'" alt="'+e(p.ar||p.name)+'" loading="lazy">':'<span class="fmono">'+e(p.jersey||'')+'</span>';
  return '<div class="fchip"><a class="fl" href="#/player/'+p.id+'"><span class="fimg">'+im+'</span><span class="fn">'+e(p.ar||p.name)+'<small>'+posAr(p)+(s.appearances!=null?' · '+num(s.appearances)+' ظهور':'')+'</small></span></a><button class="fx" data-id="'+p.id+'" aria-label="إلغاء المتابعة">×</button></div>'}).join('');
 var nw=fNews(ps).slice(0,4);
 return '<section class="fstrip" id="fstrip"><h2><span class="fstar">★</span> لاعبوك المتابعون<span class="fct">'+ps.length+'</span></h2><div class="fchips">'+chips+'</div>'+(nw.length?'<div class="fnews">'+nw.map(function(n){return '<a href="#/article/'+n.id+'">'+e(n.title)+'<span class="fsrc">'+e(n.source)+'</span></a>'}).join('')+'</div>':'<p class="femp">لا توجد أخبار جديدة عنهم الآن.</p>')+'</section>'}
function initFollow(){var b=document.getElementById('fbtn');if(b&&!b.onclick){b.onclick=function(){var on=fToggle(b.getAttribute('data-id'));b.className='fbtn'+(on?' on':'');b.textContent=on?'★ متابَع':'☆ متابعة اللاعب';render0()}}
 var w=document.getElementById('fstrip');if(w&&!w.onclick){w.onclick=function(ev){var t=ev.target;if(t&&t.className==='fx'){ev.preventDefault();fToggle(t.getAttribute('data-id'));render0()}}}}
/* ===== facebook share card (item 13) ===== */
function cardWrap(c,txt,max,font){c.font=font;var words=String(txt||'').split(/\s+/),lines=[],cur='';for(var i=0;i<words.length;i++){var t=cur?cur+' '+words[i]:words[i];if(c.measureText(t).width<=max||!cur){cur=t}else{lines.push(cur);cur=words[i]}}if(cur)lines.push(cur);return lines}
function cardRound(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function cardClip(c,txt,max,font){c.font=font;txt=String(txt||'');if(c.measureText(txt).width<=max)return txt;var t=txt;while(t.length>4&&c.measureText(t+'\u2026').width>max){t=t.slice(0,-1)}return t+'\u2026'}
function drawCard(cv){
 var w=1200,h=630;cv.width=w;cv.height=h;
 var c=cv.getContext('2d');
 var title=cv.getAttribute('data-title')||'',kick=cv.getAttribute('data-kick')||'',src=cv.getAttribute('data-src')||'',
     date=cv.getAttribute('data-date')||'',ph=cv.getAttribute('data-ph')||'',cred=cv.getAttribute('data-cred')||'';
 var g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#08080d');g.addColorStop(.5,'#150a19');g.addColorStop(1,'#2b0a1e');
 c.fillStyle=g;c.fillRect(0,0,w,h);
 function text(){
  c.direction='rtl';c.textAlign='right';c.textBaseline='alphabetic';
  var X=w-60;
  if(kick){c.font='700 26px PlexAr, sans-serif';var kw=c.measureText(kick).width+44;
   c.fillStyle='#A50044';cardRound(c,X-kw,58,kw,46,23);c.fill();
   c.fillStyle='#fff';c.fillText(kick,X-22,90)}
  var lines=cardWrap(c,title,560,'700 50px PlexAr, sans-serif');
  if(lines.length>4){lines=lines.slice(0,4);lines[3]=lines[3].replace(/\s+\S*$/,'')+'\u2026'}
  c.font='700 50px PlexAr, sans-serif';c.fillStyle='#ffffff';
  var y=200;for(var i=0;i<lines.length;i++){c.fillText(lines[i],X,y);y+=66}
  var base=h-118;
  c.font='700 30px PlexAr, sans-serif';c.fillStyle='#e8b4c8';c.fillText('\u0628\u0631\u0634\u0644\u0648\u0646\u0629 \u0627\u0644\u064a\u0648\u0645',X,base);
  c.font='500 23px PlexAr, sans-serif';c.fillStyle='rgba(255,255,255,.72)';
  if(date)c.fillText(cardClip(c,date,560,'500 23px PlexAr, sans-serif'),X,base+38);
  var foot=[];if(src)foot.push('\u0627\u0644\u0645\u0635\u062f\u0631: '+src);if(cred)foot.push(cred);
  if(foot.length){c.font='400 17px PlexAr, sans-serif';c.fillStyle='rgba(255,255,255,.45)';c.fillText(cardClip(c,foot.join(' \u00b7 '),560,'400 17px PlexAr, sans-serif'),X,base+70)}
  c.fillStyle='#A50044';c.fillRect(0,h-10,w,10);
 }
 function paint(){
  if(!ph){text();return}
  var im=new Image();
  im.onload=function(){
   var bw=470,bh=h,s=Math.max(bw/im.width,bh/im.height),dw=im.width*s,dh=im.height*s;
   c.save();c.beginPath();c.rect(0,0,bw,h);c.clip();c.drawImage(im,(bw-dw)/2,(bh-dh)/2,dw,dh);c.restore();
   var og=c.createLinearGradient(bw-240,0,bw+16,0);og.addColorStop(0,'rgba(13,9,17,0)');og.addColorStop(.72,'rgba(13,9,17,.82)');og.addColorStop(1,'rgba(13,9,17,1)');
   c.fillStyle=og;c.fillRect(bw-240,0,262,h);text();
  };
  im.onerror=function(){text()};
  im.src=ph;
 }
 paint();
}
function cardBlock(n,p){
 var ph=(p&&p.src)?p.src:'',cr=(p&&p.author)?('صورة: '+p.author+(p.license?' · '+p.license:'')):'';
 var u=shareUrl(n.id,'article');
 return '<section class="shcard" id="shcard"><h2>كارت المشاركة</h2><p class="shcn">كارت جاهز لفيسبوك: صورة 1200×630 فيها العنوان والصورة واسم الموقع. نزّله وارفعه مع الخبر، أو استخدم رابط المشاركة.</p>'
 +'<canvas id="shcv" width="1200" height="630" aria-label="كارت مشاركة الخبر" data-id="'+n.id+'" data-title="'+e(n.title)+'" data-kick="'+e(n.category||'')+'" data-src="'+e(n.source||'')+'" data-date="'+e(nwhen(n))+'" data-ph="'+e(ph)+'" data-cred="'+e(cr)+'"></canvas>'
 +'<div class="shcb"><button class="shbtn" id="shdl" type="button">تحميل الصورة</button><button class="shbtn" id="shcp" type="button">نسخ الكابشن</button><a class="shbtn fbb" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u)+'" target="_blank" rel="noopener">فيسبوك</a><span class="shtoast" id="shmsg" role="status"></span></div></section>'}
function cardCopy(t,msg){
 function done(){if(msg)msg.textContent='تم نسخ الكابشن.'}
 function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.top='0';ta.style.opacity='0';document.body.appendChild(ta);ta.focus();ta.select();try{document.execCommand('copy');done()}catch(x){}ta.remove()}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fb)}else fb();
}
function initCard(){var cv=document.getElementById('shcv');if(!cv||cv.getAttribute('data-done'))return;
 var dl=document.getElementById('shdl'),cp=document.getElementById('shcp'),msg=document.getElementById('shmsg');
 function fonts(fn){
  if(!(document.fonts&&document.fonts.load)){fn();return}
  Promise.all([document.fonts.load('700 50px PlexAr','برشلونة'),document.fonts.load('500 24px PlexAr','برشلونة'),document.fonts.load('400 18px PlexAr','برشلونة')]).then(fn).catch(fn);
 }
 fonts(function(){drawCard(cv);cv.setAttribute('data-done','1')});
 if(dl)dl.onclick=function(){
  fonts(function(){drawCard(cv);
   cv.toBlob(function(bl){
    if(!bl){if(msg)msg.textContent='تعذّر إنشاء الصورة.';return}
    var a=document.createElement('a'),u=URL.createObjectURL(bl);
    a.href=u;a.download='barca-card-'+cv.getAttribute('data-id')+'.png';document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(u)},5000);
    if(msg)msg.textContent='تم تحميل الكارت.';
   },'image/png')});
 };
 if(cp)cp.onclick=function(){cardCopy(cv.getAttribute('data-title')+' '+shareUrl(cv.getAttribute('data-id'),'article'),msg)};
}
/* ===== fixtures calendar .ics (item 14) ===== */
var ICSM={'يناير':0,'فبراير':1,'مارس':2,'أبريل':3,'مايو':4,'يونيو':5,'يوليو':6,'أغسطس':7,'سبتمبر':8,'أكتوبر':9,'نوفمبر':10,'ديسمبر':11};
function icsWallCairo(ts){var p=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date(ts)),o={};p.forEach(function(x){o[x.type]=x.value});return Date.UTC(+o.year,+o.month-1,+o.day,(+o.hour)%24,+o.minute)}
function icsStart(f){
 var s=String(f&&f.date||''),dm=s.match(/(\d{1,2})\s*([\u0600-\u06FF]+)/);if(!dm)return null;
 var mo=ICSM[dm[2]];if(mo==null)return null;
 var tm=String(f.cairo||'').match(/(\d{1,2}):(\d{2})/);if(!tm)return null;
 var now=new Date(),y=now.getFullYear();if(mo<now.getMonth()-6)y+=1;else if(mo>now.getMonth()+6)y-=1;
 var day=+dm[1],hh=+tm[1],mi=+tm[2];
 if(day<1||day>31||hh>23||mi>59)return null;
 var target=Date.UTC(y,mo,day,hh,mi),guess=target-2*36e5;
 for(var i=0;i<2;i++){guess+=target-icsWallCairo(guess)}
 var d=new Date(guess);
 if(isNaN(d.getTime())||d.getUTCDate()!==day)return null;
 return d;
}
function icsPad(n){return (n<10?'0':'')+n}
function icsFmt(d){return d.getUTCFullYear()+icsPad(d.getUTCMonth()+1)+icsPad(d.getUTCDate())+'T'+icsPad(d.getUTCHours())+icsPad(d.getUTCMinutes())+'00Z'}
function icsEsc(s){return String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n')}
function icsFold(line){
 var out=[],enc=new TextEncoder(),cur='',bytes=0;
 for(var i=0;i<line.length;i++){var ch=line[i],b=enc.encode(ch).length;
  if(bytes+b>73){out.push(cur);cur=' '+ch;bytes=1+b}else{cur+=ch;bytes+=b}}
 out.push(cur);return out.join('\r\n');
}
function icsBuild(){
 var site=location.origin+location.pathname,L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Barcelona Today//Fixtures AR//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:مباريات برشلونة','X-WR-TIMEZONE:Africa/Cairo','X-WR-LANGUAGE:ar'];
 var stamp=icsFmt(new Date()),n=0;
 (D.fixtures||[]).forEach(function(f){
  var st=icsStart(f);if(!st)return;n++;
  var en=new Date(st.getTime()+2*36e5);
  L.push('BEGIN:VEVENT','UID:barca-fixture-'+f.id+'@barcatoday.github.io','DTSTAMP:'+stamp,'DTSTART:'+icsFmt(st),'DTEND:'+icsFmt(en),
   'SUMMARY:'+icsEsc(f.home+' ضد '+f.away),'LOCATION:'+icsEsc(f.venue||''),
   'DESCRIPTION:'+icsEsc((f.comp||'')+(f.mecca?' · '+f.mecca+' بتوقيت مكة':'')+' · '+site),
   'URL:'+site,'TRANSP:OPAQUE','BEGIN:VALARM','TRIGGER:-PT60M','ACTION:DISPLAY','DESCRIPTION:'+icsEsc('مباراة برشلونة بعد ساعة'),'END:VALARM','END:VEVENT');
 });
 L.push('END:VCALENDAR');
 return n?L.map(icsFold).join('\r\n')+'\r\n':'';
}
function calCount(n){return n===1?'مباراة واحدة قادمة':(n===2?'مباراتان قادمتان':n+' مباريات قادمة')}
function calBlock(){var n=(D.fixtures||[]).filter(function(f){return !!icsStart(f)}).length;if(!n)return '';
 return '<section class="calb" id="calb"><div><b>تقويم المباريات</b><span>'+calCount(n)+' في ملف واحد. يفتح في تقويم جوجل أو آبل أو Outlook، وفيه تنبيه قبل كل مباراة بساعة.</span></div><button class="shbtn" id="icsdl" type="button">تحميل ملف التقويم (.ics)</button></section>'}
function initCal(){var b=document.getElementById('icsdl');if(!b||b.onclick)return;
 b.onclick=function(){
  var txt=icsBuild();if(!txt)return;
  var bl=new Blob([txt],{type:'text/calendar;charset=utf-8'}),u=URL.createObjectURL(bl),a=document.createElement('a');
  a.href=u;a.download='barca-fixtures.ics';document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(u)},5000);
  b.textContent='تم تحميل الملف';setTimeout(function(){b.textContent='تحميل ملف التقويم (.ics)'},2500);
 }}
/* ===== per-match team stats (item 15) ===== */
var MSTL=[['possession','الاستحواذ','%'],['shots','تسديدات',''],['onTarget','على المرمى',''],['corners','ركنيات',''],['fouls','أخطاء',''],['offsides','تسلل',''],['yellow','بطاقات صفراء',''],['red','بطاقات حمراء',''],['saves','تصديات',''],['passes','تمريرات',''],['passPct','دقة التمرير','%']];
function MSM(){var m=window.MATCHSTATS||{};return (m&&m.matches)||{}}
function matchStats(id){
 var m=MSM(),x=m[String(id)];if(!x||!x.stats)return '';
 var hh=x.stats.home||{},aa=x.stats.away||{},rows='';
 MSTL.forEach(function(t){
  var k=t[0],a=hh[k],b=aa[k];if(a==null&&b==null)return;
  a=(a==null?0:+a);b=(b==null?0:+b);
  var tot=a+b,hp=tot?Math.round(a/tot*100):50;
  var bar=tot?('<div class="msb"><i class="h" style="width:'+hp+'%"></i><i class="a" style="width:'+(100-hp)+'%"></i></div>'):'<div class="msd"></div>';
  rows+='<div class="msr"><div class="msv"><b>'+num(a)+(t[2]||'')+'</b><span>'+t[1]+'</span><b>'+num(b)+(t[2]||'')+'</b></div>'+bar+'</div>';
 });
 if(!rows)return '';
 function msDate(v){if(!v)return '';try{var d=new Date(v);if(isNaN(d.getTime()))return '';return new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',year:'numeric',hour12:true,numberingSystem:'latn'}).format(d)}catch(y){return ''}}
 var when=(window.MATCHSTATS&&window.MATCHSTATS.updated)?(' · آخر تحديث '+msDate(window.MATCHSTATS.updated)):'';
 var md=msDate(x.date);
 return sec('الأرقام','إحصائيات المباراة')+'<div class="card"><div class="b"><div class="mst"><span>'+e(x.home||'')+'</span><span>'+e(x.away||'')+'</span></div>'+rows+'<p class="mss">الأرقام: ESPN'+(md?' · '+md:'')+when+'</p></div></div>';
}
/* ===== league round scores, live from the same ESPN scoreboard (item 16) ===== */
var LGTM={'Real Madrid':'ريال مدريد','Barcelona':'برشلونة','Atlético Madrid':'أتلتيكو مدريد','Atletico Madrid':'أتلتيكو مدريد','Athletic Club':'أتلتيك بلباو','Athletic Bilbao':'أتلتيك بلباو','Real Sociedad':'ريال سوسيداد','Villarreal':'فياريال','Real Betis':'ريال بيتيس','Sevilla':'إشبيلية','Valencia':'فالنسيا','Girona':'جيرونا','Celta Vigo':'سيلتا فيغو','Osasuna':'أوساسونا','Mallorca':'مايوركا','Rayo Vallecano':'رايو فاييكانو','Getafe':'خيتافي','Alavés':'ألافيس','Alaves':'ألافيس','Espanyol':'إسبانيول','Elche':'إلتشي','Levante':'ليفانتي','Real Oviedo':'ريال أوفييدو','Racing Santander':'راسينغ سانتاندير','Deportivo La Coruña':'ديبورتيفو لا كورونيا','Deportivo':'ديبورتيفو لا كورونيا','Sporting Gijón':'سبورتينغ خيخون','Real Zaragoza':'ريال سرقسطة','Málaga':'مالقة','Granada':'غرناطة','Cádiz':'قادش','Almería':'ألميريا','Tenerife':'تينيريفي','Huesca':'هويسكا','Leganés':'ليغانيس','Albacete':'ألباسيتي','Eibar':'إيبار','Mirandés':'ميرانديس','Castellón':'كاستيون','Burgos':'بورغوس','Córdoba':'قرطبة','Real Sociedad B':'ريال سوسيداد ب'};
function lgTeam(n){return LGTM[n]||n}
function lgRow(ev){
 var c=(ev.competitions||[])[0]||{},st=c.status||{},comp=c.competitors||[];
 var hm=comp.filter(function(x){return x.homeAway==='home'})[0]||comp[0]||{},aw=comp.filter(function(x){return x.homeAway==='away'})[0]||comp[1]||{};
 var h=(hm.team||{}).displayName||'',a=(aw.team||{}).displayName||'';
 var state=(st.type||{}).state||'',live=(state==='in'),fin=(state==='post');
 var sc=(live||fin)?((hm.score||'0')+' - '+(aw.score||'0')):'';
 var when=live?(lvMinute(st)||'جارٍ الآن'):(fin?'انتهت':lvKick(ev.date));
 var isB=(h==='Barcelona'||a==='Barcelona');
 return '<a class="row lgr'+(isB?' on':'')+'" href="#/match/live"><div class="m"><b>'+e(lgTeam(h))+' ضد '+e(lgTeam(a))+'</b><span'+(live?' class="lv"':'')+'>'+e(when)+'</span></div><div class="e"><b>'+(sc?e(sc):'—')+'</b></div></a>';
}
function lgStrip(){
 return '<section class="lgsec" id="lgsec"><div class="lgsh"><b>نتائج الجولة</b><span>ESPN · تتحدّث لوحدها</span></div><div class="rows" id="lgbox"><div class="lgload">جارٍ تحميل نتائج الجولة…</div></div></section>'}
function lgHide(){var s=document.getElementById('lgsec');if(s)s.className='lgsec off'}
function lgRender(){
 var box=document.getElementById('lgbox');if(!box)return;
 function draw(j){
  var ev=(j&&j.events)||[];
  if(!ev.length){lgHide();return}
  box.innerHTML=ev.map(lgRow).join('');
 }
 function get(d,cb){fetch(ESPN_API+'scoreboard'+(d?('?dates='+d):'')).then(function(r){return r.json()}).then(function(j){cb(j)}).catch(function(){cb(null)})}
 get(null,function(j){
  var ev=(j&&j.events)||[];
  if(ev.length){draw(j);return}
  var y=new Date(Date.now()-864e5),ds=''+y.getUTCFullYear()+('0'+(y.getUTCMonth()+1)).slice(-2)+('0'+y.getUTCDate()).slice(-2);
  get(ds,function(k){if(!k){lgHide();return}draw(k)});
 });
}
/* ===== auto pre-match analysis (item 17) ===== */
var LGTR={};try{for(var _k in LGTM){if(!LGTR[LGTM[_k]])LGTR[LGTM[_k]]=_k}}catch(_e){}
function pvRow(arName){var st=(window.STATS&&window.STATS.standings)||[],en=LGTR[arName]||arName;
 for(var i=0;i<st.length;i++){var x=st[i];if(x.name===en||x.short===en||x.abbr===en)return x}return null}
function pvBarca(){var st=(window.STATS&&window.STATS.standings)||[];for(var i=0;i<st.length;i++){if(String(st[i].id)==='83')return st[i]}return null}
function pvTop(){var sq=(window.STATS&&window.STATS.squad)||[],best=null;
 sq.forEach(function(p){var g=(p.s||{}).totalGoals;if(g==null||+g<=0)return;if(!best||+g>+best.g)best={ar:p.ar||p.name,g:+g}});return best}
function pvW(n){return n===1?'فوز':(n===2?'فوزان':(n<=10?n+' انتصارات':n+' انتصارًا'))}
function pvD(n){return n===1?'تعادل':(n===2?'تعادلان':(n<=10?n+' تعادلات':n+' تعادلًا'))}
function pvL(n){return n===1?'خسارة':(n===2?'خسارتان':(n<=10?n+' خسائر':n+' خسارة'))}
function pvG(n){return n===1?'هدف واحد':(n===2?'هدفين':(n<=10?n+' أهداف':n+' هدفًا'))}
function pv12(t){var m=String(t||'').match(/^(\d{1,2}):(\d{2})$/);if(!m)return String(t||'');var h=+m[1],mi=m[2],ap=h>=12?'م':'ص';h=h%12||12;return h+':'+mi+' '+ap}
function pvForm(){var rs=(D.results||[]).slice(0,5);if(rs.length<3)return null;
 var w=0,d=0,l=0;rs.forEach(function(r){var o=String(r.outcome||'');if(o.indexOf('فوز')>-1)w++;else if(o.indexOf('تعادل')>-1)d++;else if(o.indexOf('خسارة')>-1)l++});
 return {n:rs.length,w:w,d:d,l:l}}
function previewBlock(){
 var f=(D.fixtures||[])[0];if(!f)return '';
 var opp=(f.home==='برشلونة')?f.away:(f.away==='برشلونة'?f.home:'');
 var B=pvBarca(),O=opp?pvRow(opp):null,lines=[];
 if(B&&O){lines.push('برشلونة يدخل المباراة في المركز '+num(B.rank)+' بـ'+num(B.pts)+' نقطة من '+num(B.p)+' مباراة، و'+opp+' في المركز '+num(O.rank)+' بـ'+num(O.pts)+' نقطة.')}
 else if(B){lines.push('برشلونة يدخل المباراة في المركز '+num(B.rank)+' بـ'+num(B.pts)+' نقطة من '+num(B.p)+' مباراة.')}
 var F=pvForm();
 if(F){var parts=[];if(F.w)parts.push(pvW(F.w));if(F.d)parts.push(pvD(F.d));if(F.l)parts.push(pvL(F.l));
  lines.push('في آخر '+num(F.n)+' مباريات: '+parts.join('، ')+'.')}
 var T=pvTop();
 if(T)lines.push('هداف الفريق في الدوري حتى الآن: '+T.ar+' بـ'+pvG(T.g)+'.');
 var when=[];if(f.venue)when.push(f.venue);if(f.date)when.push(f.date);if(f.mecca)when.push('الساعة '+pv12(f.mecca)+' بتوقيت مكة');
 if(when.length)lines.push('المباراة على '+when.join(' · ')+'.');
 if(!lines.length)return '';
 return sec('قبل المباراة','تحليل: '+f.home+' ضد '+f.away)+'<div class="card pv"><div class="b">'+lines.map(function(x){return '<p>'+e(x)+'</p>'}).join('')+'<p class="pvsrc">مكتوب آليًا من أرقام الموقع: ترتيب الدوري وأرقام اللاعبين من ESPN، والنتائج من صفحة النتائج.</p></div></div>';
}
pages['/table']=tablePageLive;pages['/squad']=squadPage;
/* ===== player photo gallery (licensed only) ===== */
function gNorm(s){return String(s||'').replace(/[إأآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u0652\u0640]/g,'').replace(/\s+/g,' ').trim()}
function gMatch(xi,who){var a=gNorm(xi),b=gNorm(who);if(!a||!b)return false;if(b.indexOf(a)>=0||a.indexOf(b)>=0)return true;var la=a.split(' '),lb=b.split(' ');for(var i=0;i<la.length;i++){if(la[i].length>2&&lb.indexOf(la[i])>=0)return true}return false}
function galPhotos(){var out=[],ph=D.photos||{};for(var k in ph){var p=ph[k];if(p&&p.src)out.push(p)}out.sort(function(a,b){return String(a.who||'').localeCompare(String(b.who||''),'ar')});return out}
function galCard(p){return '<a class="galc" href="'+e(p.page||'#')+'" target="_blank" rel="noopener"><img src="'+e(p.src)+'" alt="'+e(p.alt||p.who||'')+'" loading="lazy" decoding="async" style="object-position:'+e(p.pos||'50% 30%')+'"><span class="galn"><b>'+e(p.who||'')+'</b><small>'+e(p.author||'')+' · '+e(p.license||'')+' · ويكيميديا</small></span></a>'}
function galleryPage(id){var all=galPhotos(),sub='',list=all,back='';
 if(id){var M=(D.results||[]).filter(function(x){return String(x.id)===String(id)})[0]||(D.fixtures||[]).filter(function(x){return String(x.id)===String(id)})[0];
  var L=(D.lineups||[])[0];
  back='<a class="back gback" href="#/gallery">‹ كل الصور</a>';
  if(M&&L){var xi=[].concat(L.homeXI||[],L.awayXI||[],L.homeSubs||[],L.awaySubs||[]);
   list=all.filter(function(p){for(var i=0;i<xi.length;i++){if(gMatch(xi[i],p.who))return true}return false});
   sub='صور لاعبي '+e(M.home)+' ضد '+e(M.away)+' المتاحة بترخيص حر. هذه صور اللاعبين لا صور من أرض المباراة.'}
  else if(M){sub='لا توجد تشكيلة منشورة لهذه المباراة، وهذه الصور المتاحة.'}}
 return back+sec('صور','صور اللاعبين')+'<p class="galnote">'+(sub||'صور اللاعبين والمدربين المتاحة على الموقع في مكان واحد. جميعها من ويكيميديا كومنز بتراخيص حرة، وتحت كل صورة اسم المصوّر والترخيص، والضغط عليها يفتح صفحتها الأصلية. لا نستخدم صورًا من أرض المباراة لأنها مملوكة للنادي أو للوكالات.')+' · '+list.length+' صورة</p>'
 +(list.length?'<div class="gal">'+list.map(galCard).join('')+'</div>':'<div class="note">لا توجد صور متاحة لهذه المباراة بترخيص حر. الصور التي تُلتقط داخل المباريات مملوكة للنادي أو لوكالة، ولا نستخدمها.</div>')
 +'<p class="sm" style="margin-top:16px">المزيد من الصور الحرة على <a class="src" href="https://commons.wikimedia.org/wiki/Category:FC_Barcelona" target="_blank" rel="noopener">تصنيف نادي برشلونة في ويكيميديا كومنز</a>.</p>'}
pages['/gallery']=function(){return galleryPage()};pages['/table']=tablePageLive;pages['/squad']=squadPage;
var tabs=[['/','الرئيسية','⌂'],['/news','الأخبار','▤'],['/fixtures','المباريات','◷'],['/results','النتائج','✓'],['/videos','فيديوهات','▷'],['/stories','قصص','★'],['/analysis','التحليل','✎'],['/games','ألعاب','▶']];
function render(){var same=RK===(location.hash||'#/');RK=location.hash||'#/';document.documentElement.classList.toggle('ra',same);var o=D;if(LANG!=='ar')D=loc(o);try{render0()}finally{D=o}setTimeout(initBrk,0);setTimeout(initFollow,0);setTimeout(initCard,0);setTimeout(initCal,0);setTimeout(lgRender,0);if(LANG!=='ar')trTree(document.getElementById('app'))}
function ST(){return window.STATS||{standings:[],squad:[],updated:'',season:'',sources:{}}}
function stDate(){var s=ST();if(!s.updated)return '';try{return new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true,numberingSystem:'latn',calendar:'gregory'}).format(new Date(s.updated))+' بتوقيت مكة'}catch(x){return ''}}
function num(v){return (v===null||v===undefined||isNaN(v))?'—':Math.round(v)}
function pById(id){var L=ST().squad||[];for(var i=0;i<L.length;i++)if(String(L[i].id)===String(id))return L[i];return null}
function posAr(p){var m={G:'حارس مرمى',D:'مدافع',M:'وسط',F:'مهاجم'};return m[p.pos]||p.posName||p.pos||''}
function monogram(name){var w=String(name||'').trim().split(/\s+/);return (w[0]||'').charAt(0)+(w[1]?w[1].charAt(0):'')}
function trow(r){var me=(r.name||'').toLowerCase().indexOf('barcelona')>-1;return '<tr class="'+(me?'me':'')+'"><td class="pos">'+e(r.rank)+'</td><td class="tm"><span class="ab">'+e(r.abbr||'')+'</span> '+e(r.name)+'</td><td>'+num(r.p)+'</td><td>'+num(r.w)+'</td><td>'+num(r.d)+'</td><td>'+num(r.l)+'</td><td>'+num(r.gf)+'</td><td>'+num(r.ga)+'</td><td>'+(r.gd>0?'+':'')+num(r.gd)+'</td><td class="pts">'+num(r.pts)+'</td></tr>'}
function espnRows(d){var g=(d.children&&d.children[0]&&d.children[0].standings)||d.standings;var E=(g&&g.entries)||[];var out=[];E.forEach(function(e){var t=e.team||{},m={};e.stats.forEach(function(x){m[x.name]=x.value});out.push({id:t.id,name:t.displayName||t.name,short:t.shortDisplayName,abbr:t.abbreviation,rank:Math.round(m.rank||0),p:Math.round(m.gamesPlayed||0),w:Math.round(m.wins||0),d:Math.round(m.ties||0),l:Math.round(m.losses||0),gf:Math.round(m.pointsFor||0),ga:Math.round(m.pointsAgainst||0),gd:Math.round(m.pointDifferential||0),pts:Math.round(m.points||0)})});out.sort(function(a,b){return a.rank-b.rank||b.pts-a.pts});return out}
function liveTable(){var tb=document.querySelector('.tbl tbody');if(!tb)return;var el=document.getElementById('tbltime');if(el)el.textContent='جارٍ التحديث…';fetch('https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){var rows=espnRows(d);if(!rows.length)throw 0;var S=ST();S.standings=rows;S.updated=new Date().toISOString();window.STATS=S;tb.innerHTML=rows.map(trow).join('');var e2=document.getElementById('tbltime');if(e2)e2.textContent=stDate()}).catch(function(){var e2=document.getElementById('tbltime');if(e2)e2.textContent='تعذّر التحديث الآن · '+stDate()})}
function tablePage(){var s=ST();var R=(s.standings||[]).slice().sort(function(a,b){return (a.rank||99)-(b.rank||99)||b.pts-a.pts});
var rows=R.map(trow).join('');
return sec('الدوري','ترتيب الدوري الإسباني ⁦2026-27⁩')
+'<div class="tblcard"><div class="tblwrap"><table class="tbl"><thead><tr><th>#</th><th>الفريق</th><th>لعب</th><th>فاز</th><th>تعادل</th><th>خسر</th><th>له</th><th>عليه</th><th>الفارق</th><th>النقاط</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
+'<div class="tblfoot"><span>المصدر: ESPN · جدول الدوري الإسباني</span><span id="tbltime">'+e(stDate())+'</span></div></div>'
+'<p class="sm" style="margin-top:12px">الجدول يُحدَّث مباشرة من ESPN عند فتح الصفحة. الأرقام منهم، وليست من عندنا.</p>'
+'<a class="src" href="'+(s.sources&&s.sources.standings||'https://www.espn.com/soccer/table/_/league/esp.1')+'" target="_blank" rel="noopener">الجدول الكامل على ESPN ↗</a>'}
function tablePageLive(){var h=tablePage();setTimeout(liveTable,0);return h}

function pcard(p){var pos=posAr(p);var img=p.photo?'<img src="'+e(p.photo)+'" alt="'+e(p.ar||p.name)+'" loading="lazy" decoding="async">':'<span class="mono"><b>'+e(p.jersey||'')+'</b><i>'+e(posAr(p))+'</i></span>';
return '<a class="pcard'+(p.photo?'':' nophoto')+'" href="#/player/'+p.id+'">'+img+'<span class="pnum">'+(p.jersey||'')+'</span><span class="pb"><b>'+e(p.ar||p.name)+'</b><small>'+e(pos)+'</small><span class="pst"><i>'+num(p.s&&p.s.appearances)+'</i> مباراة · <i>'+num(p.s&&p.s.totalGoals)+'</i> هدف</span></span></a>'}
function squadPage(){var S=ST().squad||[];var G={G:'حراس المرمى',D:'الدفاع',M:'الوسط',F:'الهجوم'};
var h=sec('الفريق','لاعبو الفريق الأول','/scorers','الهدافون')+'<p class="sm" style="margin:-6px 0 16px">الأرقام في الدوري الإسباني هذا الموسم، من ESPN. اضغط على أي لاعب لصفحته.</p>';
['G','D','M','F'].forEach(function(k){var L=S.filter(function(p){return p.pos===k});if(!L.length)return;
 h+='<h3 class="sh">'+G[k]+'</h3><div class="pgrid">'+L.sort(function(a,b){return (a.jersey||99)-(b.jersey||99)}).map(pcard).join('')+'</div>'});
h+='<p class="sm" style="margin-top:18px">صور اللاعبين من ويكيميديا كومنز بتراخيص حرة، والمصوّر مذكور في صفحة كل لاعب.</p>';
return h}
function playerPage(id){var p=pById(id);if(!p)return '<a class="back" href="#/squad">الفريق</a>'+sec('لاعب','لم يُعثر على اللاعب');
var s=p.s||{};var img=p.photo?'<img src="'+e(p.photo)+'" alt="'+e(p.ar||p.name)+'">':'<span class="mono big"><b>'+e(p.jersey||'')+'</b><i>'+e(posAr(p))+'</i></span>';
var news=(D.news||[]).filter(function(n){var nm=gNorm(String((p.ar||'').split(' ').pop()));return nm&&nm.length>2&&gNorm(n.title).indexOf(nm)>-1}).slice(0,3);
var tiles=[['مباريات',s.appearances],['دقائق',s.minutes],['أهداف',s.totalGoals],['صناعة',s.goalAssists],['بطاقات صفراء',s.yellowCards],['بطاقات حمراء',s.redCards]];
if(p.pos==='G')tiles=[['مباريات',s.appearances],['دقائق',s.minutes],['شباك نظيفة',s.cleanSheet],['تصديات',s.saves],['أهداف عليه',null],['بطاقات صفراء',s.yellowCards]];
return '<a class="back" href="#/squad">الفريق</a><article class="pl"><header class="plh"><div class="plimg">'+img+'<span class="pnum big">'+(p.jersey||'')+'</span></div><div class="plt"><span class="kick">'+posAr(p)+'</span><h1>'+e(p.ar||p.name)+'</h1><p class="plm">'+e(p.name||'')+(p.age?' · '+p.age+' سنة':'')+'</p>'+'<button class="fbtn'+(fHas(p.id)?' on':'')+'" id="fbtn" data-id="'+p.id+'">'+(fHas(p.id)?'\u2605 \u0645\u062a\u0627\u0628\u064e\u0639':'\u2606 \u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0644\u0627\u0639\u0628')+'</button>'+'<div class="pltiles">'+tiles.map(function(t){return '<div><b>'+num(t[1])+'</b><span>'+t[0]+'</span></div>'}).join('')+'</div></div></header>'
+(news.length?'<div class="plnews">'+news.map(mini).join('')+'</div>':'')
+'<div class="srcbox"><span>الأرقام: ESPN · الدوري الإسباني '+e('⁦'+(ST().season||'')+'⁩')+'</span><a class="src" href="https://www.espn.com/soccer/player/_/id/'+p.id+'" target="_blank" rel="noopener">صفحة اللاعب على ESPN ↗</a></div>'
+((p.credit&&p.credit.artist)?'<p class="cred">صورة: '+e(p.credit.artist)+' · '+e(p.credit.license||'Wikimedia')+' · <a href="'+e(p.credit.page||'')+'" target="_blank" rel="noopener">ويكيميديا</a></p>':'')+'</article>'}
function render0(){var r=(location.hash||'#/').slice(1);var mm=r.match(/^\/match\/(\d+|live)$/);var sm=r.match(/^\/story\/(\d+)$/);var am=r.match(/^\/article\/(\d+)$/);var lm=r.match(/^\/lineup\/(\d+)$/);var pl=r.match(/^\/player\/(\d+)$/,gl=r.match(/^\/gallery(?:\/(\d+))?$/));var tabR=r;if(gl){tabR='/gallery'}else if(pl){tabR='/squad'}else if(lm){tabR='/fixtures'}else if(am){tabR='/news'}else if(sm){tabR='/stories'}else if(mm){tabR='/results'}else if(!pages[r]){r='/';tabR='/'}function TABS(){return tabs.map(function(t){return '<a href="#'+t[0]+'"'+(t[0]===tabR?' class="on"':'')+'>'+t[1]+'</a>'}).join('')}
var DL='';try{DL=new Intl.DateTimeFormat('ar-EG',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric',numberingSystem:'latn',calendar:'gregory'}).format(new Date())}catch(x){}
var I1='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.2 12 4.5l8 6.7V20a1 1 0 0 1-1 1h-4.6v-6.2H9.6V21H5a1 1 0 0 1-1-1z"/></svg>';
var I2='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h10.5A2.5 2.5 0 0 1 18 7v13H7.5A2.5 2.5 0 0 1 5 17.5z"/><path d="M9 9h5M9 12.5h5M9 16h3"/></svg>';
var I3='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>';
var I4='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
var I5='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></svg>';
function BNAV(){var B=[['/','الرئيسية',I1],['/news','الأخبار',I2],['/fixtures','المباريات',I3],['/results','النتائج',I4]];return '<nav class="bnav" aria-label="تنقل"><div class="bnw">'+B.map(function(b){return '<a href="#'+b[0]+'"'+(tabR===b[0]?' class="on"':'')+'>'+b[2]+'<span>'+b[1]+'</span></a>'}).join('')+'<button class="bnm" id="mb2" type="button">'+I5+'<span>المزيد</span></button></div></nav>'}
var HEAD='<header class="sh"><div class="strip"><div class="wrap stri"><span class="dl">'+e(DL)+'</span><span class="sep"></span><span class="up"><i class="live"></i>'+e('آخر تحديث: '+stamp())+'</span></div></div><div class="wrap mh"><a class="brand" href="#/"><span class="mk"></span><span class="bt"><b>برشلونة اليوم</b><small>'+e('أخبار ومباريات ونتائج برشلونة')+'</small></span></a><div class="ha"><button id="thb" class="ib thb" aria-label="الوضع الليلي أو النهاري" title="الوضع الليلي أو النهاري">◐</button><a id="sbt" class="ib" href="#/search" aria-label="بحث">'+ICS+'</a><button id="lg" class="ib lgb" aria-label="Language" aria-haspopup="true" data-nt>'+LANGS[LANG].c+'</button><button id="mb" class="ib" aria-label="القائمة">'+ICM+'</button></div></div><nav class="tabs" aria-label="أقسام"><div class="wrap">'+TABS()+'</div></nav></header>'+brkBar();
var FTR='<footer class="ft"><div class="wrap"><div class="ftg"><div class="ftc ftb-brand"><b>برشلونة اليوم</b><p>تطبيق مشجعين غير رسمي وغير تابع للنادي، دون شعارات. المواعيد والنتائج من موقع النادي الرسمي، والأخبار ملخصات بصياغتنا مع رابط المصدر. جميع الصور من ويكيميديا كومنز بتراخيص حرة، والمصوّر مذكور أسفل كل صورة.</p></div><div class="ftc"><b>الأقسام</b><a href="#/news">الأخبار</a><a href="#/fixtures">المباريات</a><a href="#/results">النتائج</a><a href="#/stories">قصص</a><a href="#/analysis">التحليل</a><a href="#/games">ألعاب</a></div><div class="ftc"><b>الموقع</b><a href="#/about">عن الموقع</a><a href="#/contact">تواصل معنا</a><a href="#/privacy">الخصوصية</a><a href="#/disclaimer">إخلاء مسؤولية</a><a class="fblink" href="https://www.facebook.com/profile.php?id=100090815015369" target="_blank" rel="noopener">صفحتنا على فيسبوك</a></div></div><div class="ftsrc"><b>مصادر الأخبار</b><p class="srcs">'+Array.from(new Set(D.news.map(function(n){return n.source}))).map(e).join(' · ')+'</p></div><div class="ftbot"><span>'+e('آخر تحديث: '+stamp())+'</span><span>© '+new Date().getFullYear()+' برشلونة اليوم</span></div></div></footer>';
setTimeout(function(){initShare();initTheme()},0);app.innerHTML=HEAD+'<main class="wrap"><div class="ftsc"><div class="fts'+(FT?' ok':'')+'" id="fts" role="button" tabindex="0" aria-label="تحديث">'+ftxt()+'</div></div>'+(gl?galleryPage(gl[1]):pl?playerPage(pl[1]):lm?lineupPage(lm[1]):am?articlePage(am[1]):sm?storyPage(sm[1]):mm?matchPage(mm[1]):pages[r]())+'</main>'+FTR+drawerHTML()+BNAV();setTimeout(function(){seo();initAds()},0);
var tr=document.getElementById('track');if(tr){var ds=document.querySelectorAll('#dots i'),idx=0,paused=false,n=ds.length;function go(k){idx=(k+n)%n;tr.dataset.idx=idx;var w=tr.clientWidth,rtl=getComputedStyle(tr).direction==='rtl',x=(rtl?-1:1)*idx*w;tr.style.scrollSnapType='none';try{tr.scrollTo({left:x,behavior:/nosmooth/.test(location.search)?'auto':'smooth'})}catch(er){tr.scrollLeft=x}setTimeout(function(){if(Math.abs(tr.scrollLeft-x)>2)tr.scrollLeft=x;tr.style.scrollSnapType=''},650)}
tr.addEventListener('scroll',function(){var w=tr.clientWidth||1;var k=Math.round(Math.abs(tr.scrollLeft)/w);if(k>=n)k=n-1;ds.forEach(function(d,m){d.className=m===k?'on':''});idx=k});
['touchstart','mousedown','pointerdown'].forEach(function(ev){tr.addEventListener(ev,function(){paused=true;clearTimeout(window.__cp);window.__cp=setTimeout(function(){paused=false},9000)},{passive:true})});
clearInterval(window.__ci);window.__ci=setInterval(function(){if(!paused&&!document.hidden&&document.getElementById('track')===tr)go(idx+1)},4500)}
app.querySelectorAll('.chips button').forEach(function(b){b.onclick=function(){cat=b.dataset.c;lim=15;render()}});var ss=document.getElementById('srcsel');if(ss)ss.onchange=function(){src=ss.value;lim=15;render()};var mb=document.getElementById('more');if(mb)mb.onclick=function(){lim+=15;var y=window.scrollY;render();window.scrollTo(0,y)};
var dr=document.getElementById('dr'),dov=document.getElementById('dov');function dopen(o){dr.className='dr'+(o?' on':'');dov.className='dov'+(o?' on':'');dr.setAttribute('aria-hidden',o?'false':'true')}document.getElementById('mb').onclick=function(){dopen(true)};document.getElementById('dx').onclick=function(){dopen(false)};dov.onclick=function(){dopen(false)};dr.querySelectorAll('a').forEach(function(x){x.addEventListener('click',function(){dopen(false)})});clearInterval(window.__cdi);tickCD();if(document.querySelector('.cd,[data-lv]'))window.__cdi=setInterval(tickCD,1000);window.scrollTo(0,0)}
try{history.scrollRestoration='manual'}catch(x){}var SP={},curKey=location.hash||'#/',lastY=0,fwd=false,lastSc=0,RK='';
window.addEventListener('scroll',function(){lastY=window.scrollY;lastSc=Date.now()},{passive:true});
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href^="#/"]');if(a)fwd=true},true);
function sig(o){var c={};for(var k in o)if(k!=='updatedAt'&&k!=='photos')c[k]=o[k];return JSON.stringify(c)}
function idle(fn){var w=900-(Date.now()-lastSc);if(w>0)setTimeout(function(){idle(fn)},w);else fn()}
function softRender(sb){if(sig(D)===sb)return;if(/^#\/(games|search)/.test(location.hash))return;idle(function(){var y=window.scrollY;render();window.scrollTo(0,y)})}
window.addEventListener('hashchange',function(){SP[curKey]=lastY;curKey=location.hash||'#/';var back=!fwd;fwd=false;render();window.scrollTo(0,back?(SP[curKey]||0):0)});
var REMOTE='https://barcatoday.github.io/barca-data/content.json';
function adopt(o){if(!o||!o.news||!o.results||!o.fixtures)return false;if(D.updatedAt&&!(o.updatedAt&&o.updatedAt>D.updatedAt))return false;var photos=Object.assign({},D.photos,o.photos||{});D=o;D.photos=photos;window.BARCA=D;return true}
try{var ls=localStorage.getItem('barca-remote');if(ls)adopt(JSON.parse(ls))}catch(x){}
(function(){var done=false;function boot(){if(done)return;done=true;render()}
var ms=document.createElement('script');ms.src='matchstats.js?v='+Date.now();ms.onload=boot;ms.onerror=boot;document.head.appendChild(ms);setTimeout(boot,1500)})();
fetch(REMOTE+'?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(o){FT=Date.now();setFts();var sb=sig(D);if(adopt(o)){try{localStorage.setItem('barca-remote',JSON.stringify(o))}catch(x){}softRender(sb)}}).catch(function(){});
function forceRefresh(){var el=document.getElementById('fts');if(!el||el.classList.contains('spin'))return;el.classList.add('spin');el.textContent='جارٍ التحديث…';var t0=Date.now();fetch(REMOTE+'?f='+Date.now()+Math.random().toString(36).slice(2,6),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(o){var ch=false,sb=sig(D);if(o&&o.news&&o.results&&o.fixtures&&(!D.updatedAt||(o.updatedAt&&o.updatedAt>D.updatedAt)))ch=adopt(o);if(ch){try{localStorage.setItem('barca-remote',JSON.stringify(o))}catch(x){}}FT=Date.now();var w=Math.max(0,700-(Date.now()-t0));setTimeout(function(){if(ch&&sig(D)!==sb&&!/^#\/(games|search)/.test(location.hash)){var y=window.scrollY;render();window.scrollTo(0,y)}var n=document.getElementById('fts');if(n){n.classList.remove('spin');n.classList.add('flash');setFts();setTimeout(function(){n.classList.remove('flash')},1400)}},w)}).catch(function(){var n=document.getElementById('fts');if(n){n.classList.remove('spin');n.classList.add('err');n.textContent='تعذّر التحديث';setTimeout(function(){n.classList.remove('err');setFts()},2000)}})}
document.addEventListener('click',function(ev){var t=ev.target;if(t&&t.closest&&t.closest('#fts'))forceRefresh()});
var busy=0;function refresh(){if(document.hidden||busy)return;busy=1;fetch(REMOTE+'?r='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(o){busy=0;FT=Date.now();setFts();var sb=sig(D);if(o.updatedAt&&o.updatedAt>(D.updatedAt||'')&&adopt(o)){try{localStorage.setItem('barca-remote',JSON.stringify(o))}catch(x){}softRender(sb)}}).catch(function(){busy=0})}
setInterval(refresh,60000);document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh()});window.addEventListener('focus',refresh);window.addEventListener('online',refresh);

setTimeout(function(){document.getElementById('splash').classList.add('hide')},/nosplash/.test(location.search)?0:900);
if('serviceWorker' in navigator){var hadC=!!navigator.serviceWorker.controller,rl=false;navigator.serviceWorker.addEventListener('controllerchange',function(){if(hadC&&!rl){rl=true;location.reload()}});navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){r.update&&r.update()}).catch(function(){})}

;(function(){function want(){var L=D.live;if(liveOn())return true;var f=D.fixtures&&D.fixtures[0];var k=f?fxMs(f):NaN;return !isNaN(k)&&Math.abs(Date.now()-k)<3*36e5}
function poll(){if(document.hidden||!want())return;fetch(REMOTE+'?l='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(o){var n=JSON.stringify(o.live||null),c=JSON.stringify(D.live||null);if(n===c)return;var was=!!liveOn(),box=document.querySelector('.lvc');D.live=o.live||null;var is=!!liveOn();if(box&&is&&was){var full=!box.querySelector('.lulink[href="#/match/live"]');var t=document.createElement('div');t.innerHTML=liveBox(liveOn(),full);box.replaceWith(t.firstChild);tickLV()}else render()}).catch(function(){})}
setInterval(poll,30000);document.addEventListener('visibilitychange',poll)})();

;(function(){var menu=null;function closeM(){if(menu){menu.classList.remove('on');var m=menu;menu=null;setTimeout(function(){m.remove()},200);var b=document.getElementById('lg');if(b)b.setAttribute('aria-expanded','false')}}
function openM(b){closeM();var m=document.createElement('div');m.className='lgm';m.setAttribute('data-nt','');m.setAttribute('role','menu');m.innerHTML=Object.keys(LANGS).map(function(k){var M=LANGS[k];return '<button role="menuitem" data-l="'+k+'" dir="'+M.d+'"'+(k===LANG?' class="cur"':'')+'><span class="lc">'+M.c+'</span><span class="ln">'+M.n+'</span><i>'+(k===LANG?'✓':'')+'</i></button>'}).join('');document.body.appendChild(m);var r=b.getBoundingClientRect(),w=m.offsetWidth,x=document.documentElement.dir==='rtl'?r.right-w:r.left;x=Math.max(8,Math.min(x,window.innerWidth-w-8));m.style.top=(r.bottom+8)+'px';m.style.left=x+'px';b.setAttribute('aria-expanded','true');requestAnimationFrame(function(){m.classList.add('on')});menu=m}
document.addEventListener('click',function(ev){var t=ev.target,b=t.closest&&t.closest('#lg');if(b){ev.preventDefault();menu?closeM():openM(b);return}var it=t.closest&&t.closest('.lgm button[data-l]');if(it){ev.preventDefault();var l=it.getAttribute('data-l');closeM();if(l!==LANG){setLang(l);var y=window.scrollY;render();window.scrollTo(0,y)}return}closeM()});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape')closeM()});window.addEventListener('scroll',closeM,{passive:true});window.addEventListener('resize',closeM);
function boot(){if(LANG!=='ar'){trTree(document.body)}new MutationObserver(function(ms){if(LANG==='ar')return;ms.forEach(function(m){if(m.type==='characterData')trNode(m.target);else m.addedNodes.forEach(function(n){trTree(n)})})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)boot()})();

})();
