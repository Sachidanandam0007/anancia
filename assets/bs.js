/* Briefly Speaking character kit: hand-inked cartoon style.
   Each function returns an SVG string. Shared defs (ink filter, halftone) live once in the page. */
(function(){
const N='#0b1437',CR='#fff0d2',OR='#ff4a08',YL='#ffc21a',PK='#ff8db4',BL='#2f5bff',W='#ffffff';
let uid=0;
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>
<pattern id="tone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.5" cy="3.5" r="1.7" fill="${N}"/></pattern>
</defs></svg>`;

const glove=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
<circle cx="-7" cy="-21" r="5.5" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="0" cy="-24" r="5.5" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="7" cy="-21" r="5.5" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="-12" cy="-9" r="5" fill="${W}" stroke="${N}" stroke-width="4"/>
<circle cx="0" cy="-11" r="11" fill="${W}" stroke="${N}" stroke-width="4"/><path d="M-3 -18v6M3 -18v6" stroke="${N}" stroke-width="2.4" stroke-linecap="round"/>
<rect x="-10" y="-2" width="20" height="9" rx="4" fill="${W}" stroke="${N}" stroke-width="4"/></g>`;
const shoe=(x,y,flip=1,c=OR)=>`<g transform="translate(${x} ${y}) scale(${flip} 1)">
<path d="M-14 0 C-16 -13 -6 -19 5 -17 C17 -15 27 -8 28 0 Z" fill="${c}" stroke="${N}" stroke-width="4.5" stroke-linejoin="round"/>
<ellipse cx="19" cy="-5" rx="7" ry="4.5" fill="${W}" stroke="${N}" stroke-width="3"/><path d="M0 -14l6 4M5 -16l6 4" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M-15 1H29" stroke="${N}" stroke-width="6" stroke-linecap="round"/></g>`;
const hose=(d)=>`<path d="${d}" fill="none" stroke="${N}" stroke-width="7" stroke-linecap="round"/>`;
const eyes=(x1,x2,y,look=3,rx=11,ry=14)=>[x1,x2].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${W}" stroke="${N}" stroke-width="4.5"/><circle cx="${x+look}" cy="${y+3}" r="${rx*.55}" fill="${N}"/><circle cx="${x+look-2}" cy="${y-1}" r="2.2" fill="${W}"/>`).join('');
const brows=(x1,x2,y,mood=0)=>`<path d="M${x1-10} ${y+mood} q10 -${8+mood} 20 -2" stroke="${N}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x2-10} ${y-2} q10 -${8-mood} 20 ${mood}" stroke="${N}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const grin=(x,y,w=30)=>{const id='m'+(++uid);return `<clipPath id="${id}"><path d="M${x-w/2} ${y} q${w/2} ${w*.75} ${w} 0 z"/></clipPath><path d="M${x-w/2} ${y} q${w/2} ${w*.75} ${w} 0 z" fill="${N}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><g clip-path="url(#${id})"><ellipse cx="${x+3}" cy="${y+w*.42}" rx="${w*.32}" ry="${w*.2}" fill="#ff6f8f"/><rect x="${x-w/2}" y="${y-2}" width="${w}" height="5" fill="${W}"/></g>`};
const blush=(x1,x2,y)=>`<ellipse cx="${x1}" cy="${y}" rx="8" ry="5" fill="${PK}" opacity=".85"/><ellipse cx="${x2}" cy="${y}" rx="8" ry="5" fill="${PK}" opacity=".85"/>`;
const shadeClip=(clip,x,y,w,h,col)=>`<g clip-path="url(#${clip})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" opacity=".35"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#tone)" opacity=".28"/></g>`;

/* B and S: logo letters (Bangers caps) with a 3D edge, like the Instagram logo */
const letter=(L,fill,shade,o={})=>{
  const c='L'+(++uid),fx=o.fx||'Bangers';
  const T=(x,y,extra)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="${fx},Impact,sans-serif" font-size="196" ${extra}>${L}</text>`;
  return `<svg viewBox="0 0 200 250" aria-hidden="true" class="chr"><g filter="url(#ink)">
<clipPath id="${c}">${T(100,196,'')}</clipPath>
${hose('M84 190 Q80 208 76 226')}${hose('M116 190 Q120 208 126 226')}
${shoe(70,232,-1)}${shoe(130,232,1)}
${hose('M58 120 Q34 112 26 88')}${glove(25,86,-20)}
${T(106,203,`fill="${N}" stroke="${N}" stroke-width="12" stroke-linejoin="round"`)}
${T(100,196,`fill="${fill}" stroke="${N}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`)}
${shadeClip(c,118,20,80,200,shade)}${shadeClip(c,40,158,160,60,shade)}
<g clip-path="url(#${c})"><path d="M66 62 q4 -18 22 -22" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/></g>
${hose('M142 118 Q168 108 176 84')}${glove(177,82,18)}
${brows(86,116,72+(o.fy||0),o.mood||0)}${eyes(86,116,96+(o.fy||0))}${blush(70,132,120+(o.fy||0))}${grin(101,124+(o.fy||0),30)}
</g></svg>`};

const C={
B:()=>letter('B',CR,'#c9a77a'),
S:()=>letter('S',YL,'#d77e00',{fy:22}),

/* Meg the megaphone: advertising */
meg:()=>{const c='g'+(++uid);return `<svg viewBox="0 0 220 250" aria-hidden="true" class="chr"><g filter="url(#ink)">
${hose('M92 178 Q88 204 84 226')}${hose('M124 178 Q128 204 132 226')}${shoe(78,232,-1)}${shoe(138,232,1,YL)}
${hose('M64 128 Q40 132 30 110')}${glove(29,108,-30)}
<g transform="rotate(-10 110 120)">
<clipPath id="${c}"><path d="M40 92 L140 62 L140 182 L40 152 Z"/></clipPath>
<path d="M46 99 L146 69 L146 189 L46 159 Z" fill="${N}"/>
<path d="M40 92 L140 62 L140 182 L40 152 Z" fill="${YL}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
${shadeClip(c,40,140,110,50,'#d77e00')}
<path d="M70 85 V160" stroke="${N}" stroke-width="5"/><path d="M50 98 q6 -6 14 -6" stroke="${W}" stroke-width="6" fill="none" stroke-linecap="round"/>
<rect x="22" y="104" width="22" height="38" rx="7" fill="${OR}" stroke="${N}" stroke-width="5"/>
<ellipse cx="150" cy="122" rx="24" ry="64" fill="${OR}" stroke="${N}" stroke-width="6"/>
<ellipse cx="153" cy="122" rx="12" ry="40" fill="${N}"/><ellipse cx="150" cy="104" rx="4" ry="12" fill="${W}" opacity=".7"/>
${brows(88,116,86,2)}${eyes(88,116,106,3,10,13)}${grin(102,130,26)}
</g>
<path d="M186 58l16 -14M192 100h22M186 146l16 14" stroke="${N}" stroke-width="6" stroke-linecap="round"/>
${hose('M120 170 Q140 180 150 160')}${glove(152,158,30,.9)}
</g></svg>`},

/* Tag the price tag: branding */
tag:()=>{const c='t'+(++uid);return `<svg viewBox="0 0 200 250" aria-hidden="true" class="chr"><g filter="url(#ink)">
${hose('M86 188 Q82 208 78 226')}${hose('M114 188 Q118 208 124 226')}${shoe(72,232,-1)}${shoe(128,232,1,PK)}
<path d="M100 40 C120 6 168 10 160 46 C156 64 140 62 136 54" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
${hose('M58 120 Q34 118 26 96')}${glove(25,94,-18)}
<clipPath id="${c}"><path d="M54 66 L100 30 L146 66 V190 H54 Z"/></clipPath>
<path d="M61 73 L107 37 L153 73 V197 H61 Z" fill="${N}"/>
<path d="M54 66 L100 30 L146 66 V190 H54 Z" fill="${PK}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
${shadeClip(c,120,20,40,180,'#c4467a')}
<path d="M62 80 V120" stroke="${W}" stroke-width="6" stroke-linecap="round" opacity=".85"/>
<circle cx="100" cy="58" r="10" fill="${CR}" stroke="${N}" stroke-width="5"/>
${brows(86,114,84)}${eyes(86,114,104,3,10,13)}${blush(70,130,128)}${grin(100,128,26)}
<rect x="70" y="152" width="60" height="26" rx="3" fill="${W}" stroke="${N}" stroke-width="3"/>
<path d="M76 156v18M80 156v18M86 156v18M89 156v18M94 156v18M100 156v18M104 156v18M109 156v18M115 156v18M119 156v18M124 156v18" stroke="${N}" stroke-width="2.4"/>
${hose('M142 118 Q168 110 176 86')}${glove(177,84,20)}
</g></svg>`},

/* Bill the billboard: marketing */
bill:()=>{const c='b'+(++uid);return `<svg viewBox="0 0 220 250" aria-hidden="true" class="chr"><g filter="url(#ink)">
<path d="M84 150 V226 M136 150 V226" stroke="${N}" stroke-width="9" stroke-linecap="round"/>${shoe(72,232,-1,YL)}${shoe(148,232,1,YL)}
<path d="M70 16 v20 M110 12 v24 M150 16 v20" stroke="${N}" stroke-width="5"/>
<path d="M58 8 h24 l-6 12 h-12 Z M98 4 h24 l-6 12 h-12 Z M138 8 h24 l-6 12 h-12 Z" fill="${YL}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
${hose('M28 92 Q10 80 14 58')}${glove(14,56,-8)}
<clipPath id="${c}"><rect x="24" y="36" width="172" height="118" rx="8"/></clipPath>
<rect x="31" y="43" width="172" height="118" rx="8" fill="${N}"/>
<rect x="24" y="36" width="172" height="118" rx="8" fill="${YL}" stroke="${N}" stroke-width="6"/>
<rect x="36" y="48" width="148" height="94" rx="4" fill="${BL}" stroke="${N}" stroke-width="4"/>
${shadeClip(c,164,30,40,130,'#0b1437')}
<path d="M46 60 h30" stroke="${W}" stroke-width="5" stroke-linecap="round" opacity=".8"/>
${brows(92,128,70,-1)}${eyes(92,128,92,3,12,15)}${grin(110,118,36)}
${hose('M196 92 Q214 82 210 58')}${glove(210,56,10)}
</g></svg>`}
};
window.BSChars={C,DEFS};
})();

/* ---------- shared behaviour for every page ---------- */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const {C,DEFS}=window.BSChars;
document.body.insertAdjacentHTML('afterbegin',DEFS);
const paint=root=>(root||document).querySelectorAll('[data-c]').forEach(el=>{const f=C[el.dataset.c];if(f)el.innerHTML=f()});
window.BSPaint=paint;paint();
(document.fonts?.ready||Promise.resolve()).then(()=>paint());

/* torn paper edges */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
$$('[data-torn]').forEach(s=>{let d='M0 0H1440V18',x=1440;while(x>0){x-=8+rnd()*30;const y=10+rnd()*22+(rnd()<.15?8:0);d+=` L${Math.max(0,x).toFixed(0)} ${y.toFixed(1)}`}s.innerHTML=`<path d="${d} L0 20Z" fill="currentColor"/>`});

/* nav + full-screen menu */
const nav=$('#nav'),menu=$('#menu'),bg=$('#burger');const MC=['#ff4a08','#2f5bff','#ff8db4','#ffc21a'];let mci=0;
const setMenu=o=>{if(!menu)return;if(o)menu.style.background=MC[mci++%MC.length];const was=menu.classList.contains('open');menu.classList.toggle('open',o);menu.inert=!o;menu.setAttribute('aria-hidden',!o);bg.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';if(o)setTimeout(()=>$('#mx').focus(),300);else if(was)bg.focus()};
window.BSMenu=setMenu;if(menu)menu.inert=true;
if(bg){bg.addEventListener('click',()=>setMenu(true));$('#mx').addEventListener('click',()=>setMenu(false));
menu.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));}

/* footer flood, nav state, scroll hooks */
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const foot=$('#foot'),flood=$('#flood');
const hooks=[];window.BSOnScroll=f=>hooks.push(f);
let tick=false;
const onScroll=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{nav&&nav.classList.toggle('on',scrollY>40);
  if(foot){const r=foot.getBoundingClientRect();flood.style.setProperty('--f',RM?1:cl((innerHeight-r.top)/(r.height*.85)))}
  hooks.forEach(f=>f());tick=false})};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);

/* reveal + Meg shouting into the footer */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
window.BSReveal=root=>(root||document).querySelectorAll('.pop:not(.in)').forEach(el=>io.observe(el));window.BSReveal();
if(foot)new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$('#shout').classList.add('in');o.disconnect()}}),{threshold:.2}).observe(foot);

/* footer wordmark fit */
const wmk=$('#wmk');if(wmk){const fit=()=>{wmk.style.fontSize='100px';const cs=getComputedStyle(wmk.parentElement),inner=wmk.parentElement.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);const r=inner*.9/wmk.scrollWidth;wmk.style.fontSize=Math.min(240,Math.floor(100*r))+'px'};
(document.fonts?.ready||Promise.resolve()).then(fit);new ResizeObserver(fit).observe(wmk.parentElement)}

/* contact: name, brand, need, details -> WhatsApp (or copy for Instagram) */
const cd=$('#contact');
if(cd){const K=window.BS.contact,WA='919361780920';
 const v=id=>$('#'+id).value.trim();
 const need=()=>$$('#cform input[name=need]:checked').map(x=>x.value);
 const msg=()=>`Hi Briefly Speaking!\nName: ${v('c1')}\nBusiness: ${v('c2')||'-'}\nNeed: ${need().join(', ')||'Not sure yet'}\nDetails: ${v('c3')}`;
 const ok=()=>v('c1')&&v('c3');
 const sync=()=>{$('#cwa').href=`https://wa.me/${WA}?text=${encodeURIComponent(msg())}`};
 const open=(pre,reason)=>{$('#cform').hidden=false;$('#cig').hidden=true;$('#cerr').textContent='';
   if(pre)$('#c3').value=pre;if(reason)$$('#cform input[name=need]').forEach(x=>x.checked=x.value===reason);sync();setMenu(false);cd.showModal();$('#c1').focus()};
 window.BSContact=open;
 $$('[data-contact]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open('',a.dataset.contact)}));
 $('#cform').addEventListener('input',sync);$('#cform').addEventListener('change',sync);
 const bad=()=>{$('#cerr').textContent=K.err;$(v('c1')?'#c3':'#c1').focus()};
 $('#cwa').addEventListener('click',e=>{sync();if(!ok()){e.preventDefault();bad()}else setTimeout(()=>cd.close(),400)});
 $('#cigb').addEventListener('click',async()=>{if(!ok()){bad();return}const t=msg();$('#cout').textContent=t;let c=false;try{await navigator.clipboard.writeText(t);c=true}catch(err){}
   $('#cst').textContent=c?K.ig_sub:K.not_copied;$('#cform').hidden=true;$('#cig').hidden=false;$('#cigo').focus()});
 $('#cback').addEventListener('click',()=>{$('#cig').hidden=true;$('#cform').hidden=false;$('#c1').focus()});
 $('#ccl').addEventListener('click',()=>cd.close());
 cd.addEventListener('click',e=>{if(e.target===cd)cd.close()});
 const one=$('#oneform');if(one)one.addEventListener('submit',e=>{e.preventDefault();open($('#oneline').value.trim().slice(0,200))});
}

/* project pages: every reel keeps playing; the one most in view plays with its own sound */
const reels=$$('.cv video,.phn video');
if(reels.length){
 let soundOK=true,active=reels[0];const ratio=new Map(),near=new Set();
 const btns=()=>$$('.snd').forEach(b=>b.hidden=soundOK||!b.parentElement.contains(active));
 const go=v=>{const p=v.play();if(p)p.catch(()=>{if(!v.muted){soundOK=false;btns();v.muted=true;v.play().catch(()=>{})}})};
 const apply=()=>{reels.forEach(v=>{const on=v===active;v.muted=!(on&&soundOK);
   if(near.has(v)||on)go(v);else v.pause()})};
 const pick=()=>{let best=null,b=0;reels.forEach(v=>{const r=ratio.get(v)||0;if(r>b){b=r;best=v}});if(best&&b>.25&&best!==active){active=best;apply();btns()}};
 const vis=new IntersectionObserver(es=>{es.forEach(e=>ratio.set(e.target,e.isIntersecting?e.intersectionRatio:0));pick()},{threshold:[0,.25,.5,.75,1]});
 const prox=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?near.add(e.target):near.delete(e.target));apply()},{rootMargin:'300px 0px'});
 reels.forEach(v=>{vis.observe(v);prox.observe(v)});
 const unmute=()=>{if(soundOK)return;soundOK=true;btns();apply()};
 addEventListener('pointerdown',unmute,true);addEventListener('keydown',unmute,true);addEventListener('touchstart',unmute,{capture:true,passive:true});
 $$('.snd').forEach(b=>b.addEventListener('click',unmute));
 reels.forEach(v=>{
   /* clicking play on another reel makes it the one with sound */
   v.addEventListener('play',()=>{if(v.controls&&!v.muted)active=v});
 });
 apply();
}
/* phones: quick-contact bar after the first screen, hidden over the footer and while menus or forms are open */
const mbar=$('#mbar');
if(mbar){let footIn=false;
 if(foot)new IntersectionObserver(es=>{footIn=es[0].isIntersecting;mb()},{threshold:0}).observe(foot);
 const mb=()=>{const open=(menu&&menu.classList.contains('open'))||!!document.querySelector('dialog[open]');mbar.classList.toggle('on',scrollY>innerHeight*.6&&!footIn&&!open)};
 hooks.push(mb);new MutationObserver(mb).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','class']});mb();}
onScroll();
})();
