(function(){
  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function store(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var S=SITE,L=S.labels,SEC=S.sections;
  var tones=['a','b','c'];

  /* Toast */
  var toastEl=$('toast'),toastT=null;
  function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('show')},2600)}

  /* Section heading */
  function head(sec,key,link){
    var cfg=SEC[key]||{},h=el('div','section-head'),left=el('div');
    left.appendChild(el('h2',null,cfg.title||key));
    if(cfg.sub)left.appendChild(el('p','section-sub',cfg.sub));
    h.appendChild(left);
    if(link)h.appendChild(link);
    sec.appendChild(h);
    return h;
  }

  /* Header and home */
  document.title=S.tabTitle;
  $('brandName').textContent=S.name;
  $('navDiscord').href=S.discordUrl;$('heroDiscord').href=S.discordUrl;

  $('name').textContent=S.name;
  var tag=$('tag');
  S.tagline.forEach(function(t,i){tag.appendChild(el('span',i===S.taglineHighlight?'hl':null,t))});
  $('lead').textContent=S.about[0]||'';
  var av=$('avatar');av.src=S.avatarUrl;av.alt=S.name+' profile picture';
  $('handle').textContent='@'+S.discordCopy;
  $('lWeather').textContent='Weather';
  $('dname').textContent=S.discordCopy;

  /* About */
  function linkChip(l){
    if(!l.url){var c=el('span','chip chip-soon');c.appendChild(document.createTextNode(l.label));c.appendChild(el('em',null,'coming soon'));c.title=l.label+' link coming soon';return c}
    var ext=l.url.charAt(0)!=='#';
    var a=el('a','chip',l.label);a.href=l.url;if(ext){a.target='_blank';a.rel='noopener'}return a;
  }
  var about=$('about');head(about,'about');
  var ab=el('div','story-body');
  (S.about.length>1?S.about.slice(1):S.about).forEach(function(t){ab.appendChild(el('p',null,t))});
  about.appendChild(ab);
  if((S.facts||[]).length){
    about.appendChild(el('h3','about-h','Quick facts'));
    var fg=el('div','facts');
    S.facts.forEach(function(f){var d=el('div','stat');d.appendChild(el('small',null,f.label));d.appendChild(el('b',null,f.value));fg.appendChild(d)});
    about.appendChild(fg);
  }
  about.appendChild(el('h3','about-h','Find me on'));
  var al=el('div','chips');(S.links||[]).forEach(function(l){al.appendChild(linkChip(l))});
  about.appendChild(al);

  /* Projects */
  var proj=$('projects');head(proj,'projects');
  var pg=el('div','grid-2');
  S.projects.forEach(function(p,i){
    var c=el('article','card'+(p.wide?' wide':''));
    c.appendChild(el('h3',null,p.name));c.appendChild(el('p',null,p.desc));
    if((p.features||[]).length){
      var pf=el('div','proj-feats');
      p.features.forEach(function(g){
        var fb=el('div');fb.appendChild(el('p','label-caps',g.title));
        var fc=el('div','chips');(g.items||[]).forEach(function(t){fc.appendChild(el('span','chip',t))});
        fb.appendChild(fc);pf.appendChild(fb);
      });
      c.appendChild(pf);
    }
    if(p.url){
      var ls=el('div','card-links'),b=el('a','btn btn-sm btn-primary',p.button||('Open '+p.name));
      b.href=p.url;b.target='_blank';b.rel='noopener';ls.appendChild(b);c.appendChild(ls);
    }
    pg.appendChild(c);
  });
  proj.appendChild(pg);

  /* Skills */
  var sk=$('skills');head(sk,'skills');
  var sg=el('div','grid-3 skill-cards');
  S.skills.forEach(function(g){
    var c=el('div','card'),h=el('h3'),dot=el('span','skill-dot');
    dot.style.color=g.colour;h.appendChild(dot);h.appendChild(document.createTextNode(g.title));c.appendChild(h);
    var ch=el('div','chips');g.items.forEach(function(t){ch.appendChild(el('span','chip mono',t))});
    c.appendChild(ch);sg.appendChild(c);
  });
  sk.appendChild(sg);

  $('footTag').textContent='© '+new Date().getFullYear()+' '+S.name;

  /* Privacy and terms */
  ['privacy','terms'].forEach(function(key){
    var sec=$(key),list=S[key]||[];
    head(sec,key);
    var body=el('div','legal');
    if(S.legalUpdated)body.appendChild(el('p','legal-date','Last updated: '+S.legalUpdated));
    list.forEach(function(part){
      body.appendChild(el('h3',null,part.h));
      var ul=null;
      (part.p||[]).forEach(function(t){
        if(t.indexOf('- ')===0){if(!ul){ul=el('ul');body.appendChild(ul)}ul.appendChild(el('li',null,t.slice(2)))}
        else{ul=null;body.appendChild(el('p',null,t))}
      });
    });
    sec.appendChild(body);
  });

  /* Nav highlight */
  var navLinks={};Array.prototype.forEach.call($('nav').querySelectorAll('a[href^="#"]'),function(a){if(a.getAttribute('href').length>1)navLinks[a.getAttribute('href').slice(1)]=a});
  var navEl=$('nav'),ind=$('navInd');
  function moveInd(){
    var a=navEl.querySelector('a[aria-current]');
    if(!a){ind.classList.remove('on');return}
    ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)';ind.classList.add('on');
  }
  function setActive(id){
    Object.keys(navLinks).forEach(function(k){navLinks[k].removeAttribute('aria-current')});
    var a=navLinks[id];
    if(a){
      a.setAttribute('aria-current','true');
      if(navEl.scrollWidth>navEl.clientWidth)navEl.scrollTo({left:a.offsetLeft-navEl.clientWidth/2+a.offsetWidth/2,behavior:'smooth'});
    }
    moveInd();
  }
  addEventListener('resize',moveInd);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveInd);

  /* Pages */
  var pages=Array.prototype.slice.call(document.querySelectorAll('main > .page')),current=null;
  function showPage(id){
    if(id===current)return;
    current=id;
    pages.forEach(function(pg){pg.classList.toggle('on',pg.id===id)});
    setActive(id);
    var cfg=SEC[id];
    document.title=(id==='home'||!cfg)?S.tabTitle:cfg.title+' · '+S.tabTitle;
    window.scrollTo(0,0);
  }
  function route(){
    var h=location.hash.slice(1);
    showPage($(h)&&$(h).classList.contains('page')?h:'home');
  }
  window.addEventListener('hashchange',route);
  route();

  /* Copy Discord */
  function copyDiscord(){
    function ok(){toast(L.copied)}function fail(){toast(L.failed)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(S.discordCopy).then(ok,fail);return}
    try{var t=document.createElement('textarea');t.value=S.discordCopy;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();document.execCommand('copy')?ok():fail();document.body.removeChild(t)}catch(x){fail()}
  }
  Array.prototype.forEach.call(document.querySelectorAll('.copy-discord'),function(b){b.addEventListener('click',copyDiscord);if(b.tagName!=='BUTTON')b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();copyDiscord()}})});

  /* Clock */
  var ck=$('clock'),last='';
  function tick(){
    try{
      var t=new Date().toLocaleTimeString('en-GB',{timeZone:S.timeZone,hour:'2-digit',minute:'2-digit',second:'2-digit'});
      if(t!==last){ck.textContent=t;last=t}
    }catch(e){}
  }
  tick();setInterval(tick,1000);
  /* GMT or BST */
  try{
    new Intl.DateTimeFormat('en-GB',{timeZone:S.timeZone,timeZoneName:'long'}).formatToParts(new Date()).forEach(function(p){if(p.type==='timeZoneName')$('clockSub').textContent=p.value});
  }catch(e){}

  /* Status */
  var pill=$('pill'),statEl=$('stat'),labelEl=$('statLabel'),presence=null,swapT=null;
  var calmMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SONG_COLOUR='#d7fce4',lastHi=null;
  function setStat(txt,hi){
    if(hi&&txt.indexOf(hi)>=0){
      var i=txt.lastIndexOf(hi);
      statEl.textContent=txt.slice(0,i);
      var sp=document.createElement('span');sp.textContent=txt.slice(i);sp.style.color=SONG_COLOUR;
      statEl.appendChild(sp);
    }else statEl.textContent=txt;
  }
  function swapText(txt,hi){
    hi=hi||null;
    if(statEl.textContent===txt&&lastHi===hi)return;
    lastHi=hi;
    clearTimeout(swapT);
    if(calmMotion||!statEl.textContent){setStat(txt,hi);return}
    statEl.classList.add('out');
    swapT=setTimeout(function(){
      setStat(txt,hi);
      statEl.classList.remove('out');statEl.classList.add('pre');
      void statEl.offsetWidth;statEl.classList.remove('pre');
    },260);
  }
  var k=0,timer=null;
  var KINDS={stream:['Streaming','stream'],game:['Playing','gaming'],listen:['Listening','listen'],watch:['Watching','watch'],compete:['Competing','gaming']};
  function renderStatus(){
    var P=presence,a=P&&KINDS[P.kind];
    pill.className='now'+(a?' now-'+a[1]:'');
    labelEl.textContent=a?a[0]:S.statusLabel;
    swapText(P?P.txt:S.statuses[k%S.statuses.length],P&&P.kind==='listen'?P.hi:null);
  }
  var lanyardWarned=false,dcLine=$('dcLine');
  var DC={online:'Online',idle:'Idle',dnd:'Do not disturb',offline:'Offline',streaming:'Streaming'};
  function showDiscord(d){
    var st=d&&DC[d.discord_status]?d.discord_status:'offline';
    if(d&&st!=='offline'&&(d.activities||[]).some(function(a){return a.type===1}))st='streaming';
    dcLine.className='dc-line'+(d?' dc-'+st:'');
    if(!d){dcLine.textContent='Status unavailable';return}
    var on=[];if(d.active_on_discord_desktop)on.push('desktop');if(d.active_on_discord_mobile)on.push('mobile');if(d.active_on_discord_web)on.push('web');
    dcLine.textContent=DC[st]+(st!=='offline'&&on.length?' on '+on.join(' and '):'');
  }
  function applyPresence(d){
    showDiscord(d);
    if(!d){presence=null;renderStatus();return}
    var acts=d.activities||[],kind=null,txt='',hi=null;
    if(d.listening_to_spotify&&d.spotify){
      kind='listen';hi=d.spotify.song+(d.spotify.artist?' by '+d.spotify.artist:'');txt='Listening to '+hi;
    }else{
      /* pick one activity, preferring streaming, then a game, then the rest */
      var pick=null,order={1:0,0:1,2:2,3:3,5:4};
      acts.forEach(function(a){if(a.type===4)return;if(!pick||order[a.type]<order[pick.type])pick=a});
      if(pick){
        if(pick.type===1){kind='stream';txt='Streaming'+(pick.name?' '+pick.name:'')}
        else if(pick.type===0){kind='game';txt='Playing '+pick.name}
        else if(pick.type===2){kind='listen';hi=(pick.details||pick.name)+(pick.state?' by '+pick.state:'');txt='Listening to '+hi}
        else if(pick.type===3){kind='watch';txt='Watching '+(pick.details||pick.name)}
        else if(pick.type===5){kind='compete';txt='Competing in '+pick.name}
      }else{
        var custom=acts.filter(function(a){return a.type===4&&a.state})[0];
        if(custom){kind='custom';txt=custom.state}
      }
    }
    presence=txt?{txt:txt,kind:kind,hi:hi}:null;renderStatus();
  }
  function pollPresence(){
    if(!S.discordId||document.hidden||(ws&&ws.readyState===1&&liveOk))return;
    fetch('https://api.lanyard.rest/v1/users/'+S.discordId).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.success||!j.data){
        applyPresence(null);
        if(!lanyardWarned){lanyardWarned=true;console.warn('Discord status: '+((j&&j.error&&j.error.message)||'no data from Lanyard')+'. Join discord.gg/lanyard with this account to switch it on.')}
        return;
      }
      applyPresence(j.data);
    }).catch(function(){applyPresence(null)});
  }

  /* Live updates from Lanyard's socket */
  var ws=null,beat=null,retry=1000,liveOk=false;
  function connectLive(){
    if(!S.discordId||!window.WebSocket)return;
    try{ws=new WebSocket('wss://api.lanyard.rest/socket')}catch(e){return}
    ws.onmessage=function(m){
      var msg;try{msg=JSON.parse(m.data)}catch(e){return}
      if(msg.op===1){
        clearInterval(beat);
        beat=setInterval(function(){if(ws&&ws.readyState===1)ws.send(JSON.stringify({op:3}))},(msg.d&&msg.d.heartbeat_interval)||30000);
        ws.send(JSON.stringify({op:2,d:{subscribe_to_id:S.discordId}}));
      }else if(msg.op===0&&(msg.t==='INIT_STATE'||msg.t==='PRESENCE_UPDATE')){
        retry=1000;liveOk=true;applyPresence(msg.d);
      }
    };
    ws.onclose=function(){clearInterval(beat);ws=null;liveOk=false;setTimeout(connectLive,retry);retry=Math.min(retry*2,30000)};
    ws.onerror=function(){try{ws.close()}catch(e){}};
  }
  renderStatus();
  var startRot=function(){if(!timer)timer=setInterval(function(){k++;renderStatus()},(S.statusSeconds||5)*1000)};
  var stopRot=function(){clearInterval(timer);timer=null};
  startRot();document.addEventListener('visibilitychange',function(){if(document.hidden)stopRot();else{renderStatus();startRot()}});

  /* Weather */
  var W=S.weather,CACHE_MS=(W.cacheMinutes||30)*60000;
  var STORE_KEY='weather:'+W.city+':'+W.units;
  var tempEl=$('temp'),lineEl=$('wline'),wBox=$('weatherBox');
  $('wplace').textContent=W.city+', '+W.country;
  function ft(v){return Math.round(v)+'°'+(W.units==='fahrenheit'?'F':'C')}
  function readJ(key){try{var r=localStorage.getItem(key);return r?JSON.parse(r):null}catch(e){return null}}
  function fetchJSON(url,ms){
    var ctrl=new AbortController(),to=setTimeout(function(){ctrl.abort()},ms||8000);
    return fetch(url,{signal:ctrl.signal}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).finally(function(){clearTimeout(to)});
  }
  function fetchWeather(lat,lon){
    return fetchJSON('https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max&timezone='+encodeURIComponent(S.timeZone)+'&forecast_days=1&temperature_unit='+encodeURIComponent(W.units||'celsius')).then(function(j){
      var c=j&&j.current||{},d=j&&j.daily||{};
      if(typeof c.temperature_2m!=='number')throw new Error('Bad weather payload');
      return {temp:c.temperature_2m,code:typeof c.weather_code==='number'?c.weather_code:0,min:d.temperature_2m_min&&d.temperature_2m_min[0],max:d.temperature_2m_max&&d.temperature_2m_max[0]};
    });
  }
  function render(d){
    tempEl.textContent=ft(d.temp);
    lineEl.textContent=LOGIC.weatherLine(d.code,d.min,d.max);tempEl.classList.remove('loading');
  }
  /* saved weather is only used for 3 hours */
  function saved(){var c=readJ(STORE_KEY);return c&&c.data&&Date.now()-c.ts<108e5?c:null}
  var busy=false;
  function refresh(force){
    if(busy)return;busy=true;
    var c=saved();
    if(!force&&c&&c.ts&&(Date.now()-c.ts)<CACHE_MS){render(c.data);busy=false;return}
    if(c)render(c.data);
    tempEl.classList.add('loading');if(!tempEl.textContent)tempEl.textContent='--';
    fetchWeather(W.lat,W.lon)
      .then(function(d){put(STORE_KEY,JSON.stringify({ts:Date.now(),data:d}));render(d);if(force)toast('Weather refreshed')})
      .catch(function(){if(force)toast('Couldn’t refresh the weather');var c=saved();if(c)render(c.data);else{tempEl.textContent='--°C';lineEl.textContent='Weather unavailable';tempEl.classList.remove('loading')}})
      .finally(function(){busy=false});
  }
  wBox.addEventListener('click',function(){refresh(true)});
  wBox.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();refresh(true)}});
  document.addEventListener('visibilitychange',function(){if(!document.hidden){var c=readJ(STORE_KEY);if(!c||(Date.now()-c.ts)>=CACHE_MS)refresh(false)}});
  refresh(false);
  setInterval(function(){if(!document.hidden)refresh(false)},CACHE_MS);

  pollPresence();connectLive();setInterval(pollPresence,20000);

  /* Background music */
  var M=S.music;
  var TR=(M&&M.tracks||[]).filter(function(t){return t&&t.url});
  if(TR.length){
    var cur=0,audio=new Audio(TR[0].url);
    audio.loop=TR.length===1&&M.loop!==false;audio.preload='metadata';
    var sv=parseFloat(store('music:vol'));
    audio.volume=Math.max(0,Math.min(1,isNaN(sv)?(typeof M.volume==='number'?M.volume:0.4):sv));
    var mutedByUser=store('music:on')==='0';

    var icoPlay='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    var icoPause='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
    var icoPrev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2.5v14H6zM19 5v14L9.5 12z"/></svg>';
    var icoNext='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 5H18v14h-2.5zM5 5v14l9.5-7z"/></svg>';
    var icoNote='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>';
    var icoVol='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8.5a4 4 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    var icoMute='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M15 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

    /* button in the nav */
    var mWrap=el('div','music');
    var mBtn=el('button','music-btn');mBtn.type='button';mBtn.setAttribute('aria-haspopup','true');mBtn.setAttribute('aria-expanded','false');
    mBtn.appendChild(el('span','m-text','Music'));

    /* the player card */
    var mPop=el('div','music-pop');mPop.hidden=true;mPop.setAttribute('role','dialog');mPop.setAttribute('aria-label','Music player');
    var mIn=el('div','mp-in');
    var mHead=el('div','mp-head');
    var art=el('div','mp-art');
    var meta=el('div','mp-meta');meta.appendChild(el('p','mp-label','Now playing'));var titleEl=el('p','mp-title');meta.appendChild(titleEl);
    mHead.appendChild(art);mHead.appendChild(meta);mIn.appendChild(mHead);
    var seekWrap=el('div','mp-seek');
    var seek=el('input');seek.type='range';seek.min=0;seek.max=100;seek.step=0.1;seek.value=0;seek.disabled=true;seek.setAttribute('aria-label','Seek');
    var times=el('div','mp-time');var tCur=el('span',null,'0:00'),tDur=el('span',null,'0:00');times.appendChild(tCur);times.appendChild(tDur);
    seekWrap.appendChild(seek);seekWrap.appendChild(times);mIn.appendChild(seekWrap);
    var ctl=el('div','mp-controls');
    var mPlay=el('button','mp-play');mPlay.type='button';
    var volBox=el('div','mp-vol');
    var mMute=el('button','mp-mute');mMute.type='button';
    var mSlider=el('input');mSlider.type='range';mSlider.min=0;mSlider.max=1;mSlider.step=0.01;mSlider.value=audio.volume;mSlider.setAttribute('aria-label','Volume');
    var volVal=el('span','mp-vol-val');
    volBox.appendChild(mMute);volBox.appendChild(mSlider);volBox.appendChild(volVal);
    var mPrev=el('button','mp-skip');mPrev.type='button';mPrev.innerHTML=icoPrev;mPrev.setAttribute('aria-label','Previous song');
    var mNext=el('button','mp-skip');mNext.type='button';mNext.innerHTML=icoNext;mNext.setAttribute('aria-label','Next song');
    if(TR.length>1){ctl.classList.add('multi');ctl.appendChild(mPrev);ctl.appendChild(mPlay);ctl.appendChild(mNext)}else ctl.appendChild(mPlay);
    ctl.appendChild(volBox);mIn.appendChild(ctl);
    mPop.appendChild(mIn);
    mWrap.appendChild(mBtn);
    document.body.appendChild(mPop);
    var navHost=$('nav');if(navHost)navHost.appendChild(mWrap);else $('footTag').parentNode.appendChild(mWrap);

    function fmt(s){if(!isFinite(s)||s<0)s=0;var m=Math.floor(s/60),ss=Math.floor(s%60);return m+':'+('0'+ss).slice(-2)}
    function mUI(on){mPlay.innerHTML=on?icoPause:icoPlay;mPlay.setAttribute('aria-label',on?'Pause':'Play');mBtn.classList.toggle('playing',on)}
    function volUI(){var m=audio.muted||audio.volume===0;mMute.innerHTML=m?icoMute:icoVol;mMute.setAttribute('aria-label',audio.muted?'Unmute':'Mute');volVal.textContent=audio.muted?'Muted':Math.round(audio.volume*100)+'%'}
    function mStart(){var p=audio.play();if(p&&p.catch)p.catch(function(){})}
    function showTrack(){
      var t=TR[cur];titleEl.textContent=t.title||'Background music';art.textContent='';
      if(t.cover){var c=el('img','mp-cover');c.src=t.cover;c.alt=(t.title||'Song')+' cover';art.appendChild(c)}else art.innerHTML=icoNote;
    }
    function goTrack(i){
      cur=(i+TR.length)%TR.length;seeking=false;
      seek.value=0;seek.disabled=true;tCur.textContent=tDur.textContent='0:00';
      showTrack();audio.src=TR[cur].url;mStart();
    }
    mUI(false);volUI();showTrack();

    audio.addEventListener('play',function(){mUI(true);put('music:on','1')});
    audio.addEventListener('pause',function(){mUI(false)});
    audio.addEventListener('error',function(){if(!audio.paused)toast('Couldn’t play that song');mUI(false)});
    audio.addEventListener('loadedmetadata',function(){if(isFinite(audio.duration)){seek.disabled=false;tDur.textContent=fmt(audio.duration)}});
    var seeking=false;
    audio.addEventListener('timeupdate',function(){
      if(seeking||!isFinite(audio.duration))return;
      seek.value=(audio.currentTime/audio.duration)*100;tCur.textContent=fmt(audio.currentTime);
    });
    seek.addEventListener('input',function(){seeking=true;if(isFinite(audio.duration))tCur.textContent=fmt(audio.duration*seek.value/100)});
    seek.addEventListener('change',function(){if(isFinite(audio.duration))audio.currentTime=audio.duration*seek.value/100;seeking=false});

    mPrev.addEventListener('click',function(){if(audio.currentTime>3)audio.currentTime=0;else goTrack(cur-1)});
    mNext.addEventListener('click',function(){goTrack(cur+1)});
    audio.addEventListener('ended',function(){if(TR.length>1&&(cur<TR.length-1||M.loop!==false))goTrack(cur+1)});
    mPlay.addEventListener('click',function(){if(audio.paused)mStart();else{audio.pause();put('music:on','0')}});
    mSlider.addEventListener('input',function(){audio.volume=parseFloat(mSlider.value);if(audio.volume>0)audio.muted=false;put('music:vol',mSlider.value);volUI()});
    mMute.addEventListener('click',function(){audio.muted=!audio.muted;volUI()});

    var moved=false;
    function placePop(){var r=mBtn.getBoundingClientRect(),w=mPop.offsetWidth||320;var left=Math.min(Math.max(10,r.right-w),window.innerWidth-w-10);mPop.style.top=(r.bottom+10)+'px';mPop.style.left=left+'px'}
    function openPop(){moved=false;mPop.hidden=false;placePop();mBtn.setAttribute('aria-expanded','true')}
    function closePop(){mPop.hidden=true;mBtn.setAttribute('aria-expanded','false')}
    mBtn.addEventListener('click',function(e){e.stopPropagation();mPop.hidden?openPop():closePop()});
    document.addEventListener('click',function(e){var path=e.composedPath();if(!mPop.hidden&&path.indexOf(mPop)<0&&path.indexOf(mBtn)<0)closePop()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mPop.hidden)closePop()});
    window.addEventListener('resize',function(){if(!mPop.hidden&&!moved)placePop()});
    window.addEventListener('scroll',function(){if(!mPop.hidden&&!moved)placePop()},true);

    /* drag the card around by its header */
    var drag=null;
    mHead.addEventListener('pointerdown',function(e){
      var r=mPop.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,l:r.left,t:r.top};moved=true;
      try{mHead.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();
    });
    mHead.addEventListener('pointermove',function(e){
      if(!drag)return;
      var w=mPop.offsetWidth,h=mPop.offsetHeight;
      var nl=Math.min(Math.max(6,drag.l+(e.clientX-drag.x)),window.innerWidth-w-6);
      var nt=Math.min(Math.max(6,drag.t+(e.clientY-drag.y)),window.innerHeight-h-6);
      mPop.style.left=nl+'px';mPop.style.top=nt+'px';
    });
    function endDrag(e){drag=null;try{mHead.releasePointerCapture(e.pointerId)}catch(_){}}
    mHead.addEventListener('pointerup',endDrag);mHead.addEventListener('pointercancel',endDrag);

    /* try to autoplay, and if the browser blocks it, start on the first click or key */
    if(M.autoplay!==false&&!mutedByUser){
      mStart();
      /* click works on phones too, pointerdown doesn't */
      var arm=function(e){if(mPop.contains(e.target))return;if(audio.paused)mStart()};
      var disarm=function(){document.removeEventListener('click',arm,true);document.removeEventListener('keydown',arm,true)};
      document.addEventListener('click',arm,true);
      document.addEventListener('keydown',arm,true);
      audio.addEventListener('playing',disarm);
      mPop.addEventListener('click',disarm);
    }
  }

  /* Protection */
  var PR=S.protect||{};
  function inField(t){return t&&(t.closest&&t.closest('input,textarea,select,[contenteditable]'))}
  /* stop other sites framing this one */
  if(window.top!==window.self){try{window.top.location=window.location.href}catch(e){}}
  var hosts=(PR.allowedHosts||[]).map(function(x){return String(x).toLowerCase().replace(/^www\./,'')});
  var host=location.hostname.toLowerCase().replace(/^www\./,'');
  if(hosts.length&&location.protocol.indexOf('http')===0&&host!=='localhost'&&hosts.indexOf(host)<0){
    var lock=el('div','copy-lock'),lw=el('div');
    lw.appendChild(el('h2',null,'Not the original'));
    lw.appendChild(el('p',null,'This is a copy of '+S.name+'’s website. Please visit the real one.'));
    var la=el('a','btn btn-primary','Go to the real site');la.href='https://'+hosts[0];lw.appendChild(la);
    lock.appendChild(lw);document.body.appendChild(lock);
  }
  if(PR.blockShortcuts!==false){
    document.addEventListener('contextmenu',function(e){if(!inField(e.target))e.preventDefault()});
    document.addEventListener('dragstart',function(e){if(e.target.tagName==='IMG')e.preventDefault()});
    document.addEventListener('keydown',function(e){
      var k=(e.key||'').toLowerCase(),mod=e.ctrlKey||e.metaKey;
      var bad=k==='f12'||(mod&&(k==='u'||k==='s'||k==='p'))||(mod&&(e.shiftKey||e.altKey)&&(k==='i'||k==='j'||k==='c'));
      if(bad){e.preventDefault();toast(L.blocked)}
    });
  }
  if(PR.copyCredit!==false){
    document.addEventListener('copy',function(e){
      if(inField(e.target))return;
      var t=String(window.getSelection()||'');
      if(t.length<40||!e.clipboardData)return;
      e.clipboardData.setData('text/plain',t+'\n\nCopied from '+S.name+'’s website'+(location.protocol.indexOf('http')===0?' ('+location.href.split('#')[0]+')':''));
      e.preventDefault();
    });
  }
  try{console.log('%cHey, this is '+S.name+'’s site.','font-size:16px;font-weight:700;color:#63b27a');console.log('Please don’t copy or reupload it. If you like something, just ask on Discord.')}catch(e){}
})();
