/* Home page: intro, hero scroll, services switcher, work list */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const N='#0b1437',CR='#fff0d2';const {C}=window.BSChars;const H=window.BSHOME;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

/* intro: S knocks, B pops out, zoom through the door (about 4 seconds, once per visit) */
const intro=$('#intro'),stage=$('#stage');
let seen=false;try{seen=sessionStorage.getItem('bs6')==='1'}catch(e){}
const T=[],at=(ms,f)=>T.push(setTimeout(f,ms));
const done=()=>{T.forEach(clearTimeout);intro.remove();document.documentElement.style.overflow='';try{sessionStorage.setItem('bs6','1')}catch(e){}};
if(seen||RM||location.hash.length>1){intro.remove()}
else{document.documentElement.style.overflow='hidden';scrollTo(0,0);
  const c=stage.classList,on=k=>()=>c.add(k),off=k=>()=>c.remove(k);
  /* story: B asks for marketing, knocks, S comes out with a 40-slide plan, B cuts the BS, they head in */
  window.BSIntro=[[1100,on('t1')],[2700,()=>{c.remove('t1');c.add('knock')}],[3200,()=>{c.remove('knock');c.add('open')}],[3400,on('out1')],
   [3800,on('t2')],[5600,()=>{c.remove('t2');c.add('t3')}],[7200,()=>{c.remove('t3');c.add('party')}],[8700,on('go')],[9700,on('zoom')],[10500,done]];
  window.BSIntro.forEach(([ms,f])=>at(ms,f));
  $('#skip').addEventListener('click',done)}

/* hero: scrolling opens the door, B and S walk out, every panel changes */
const hero=$('#top'),leaf=$('#dleaf'),wB=$('#wB'),wS=$('#wS'),hv=$('.ph3 video');let sw=false;
const scrub=()=>{const r=hero.getBoundingClientRect(),p=RM?1:cl(-r.top/(r.height-innerHeight));
  const d=cl(p/.35),w=cl((p-.2)/.4);
  leaf.style.transform=`rotateY(${-d*112}deg)`;
  wB.style.transform=`translateX(${-w*118}%) scale(${.55+.45*w})`;wB.style.opacity=w>0?1:0;
  wS.style.transform=`translateX(${w*118}%) scale(${.55+.45*w})`;wS.style.opacity=w>0?1:0;
  const s=p>.5;if(s!==sw){sw=s;hero.classList.toggle('sw',s);$('.h1w .a').setAttribute('aria-hidden',s);$('.h1w .b').setAttribute('aria-hidden',!s);if(s&&!RM)hv.play().catch(()=>{});else hv.pause()}};
window.BSOnScroll(scrub);scrub();

/* reels section video plays only on screen */


/* doodles for the service splat */
const D={
 clap:`<svg viewBox="0 0 60 60"><rect x="6" y="22" width="48" height="32" rx="3" fill="${CR}" stroke="${N}" stroke-width="4"/><path d="M6 22 L50 8 L54 20 Z" fill="${N}"/><path d="M16 18l6 8M28 14l6 8M40 11l6 8" stroke="${CR}" stroke-width="3"/></svg>`,
 star:`<svg viewBox="0 0 60 60"><path d="M30 4 L37 22 L56 23 L41 35 L46 54 L30 43 L14 54 L19 35 L4 23 L23 22Z" fill="#ffc21a" stroke="${N}" stroke-width="4" stroke-linejoin="round"/></svg>`,
 rec:`<svg viewBox="0 0 80 40"><rect x="2" y="4" width="76" height="32" rx="16" fill="${CR}" stroke="${N}" stroke-width="4"/><circle cx="20" cy="20" r="8" fill="#ff4a08"/><text x="34" y="28" font-family="Big Shoulders Display,Impact" font-weight="900" font-size="22" fill="${N}">REC</text></svg>`,
 note:`<svg viewBox="0 0 60 60"><path d="M22 44V10l26-6v34" fill="none" stroke="${N}" stroke-width="5"/><ellipse cx="16" cy="45" rx="9" ry="7" fill="#ff8db4" stroke="${N}" stroke-width="4"/><ellipse cx="42" cy="39" rx="9" ry="7" fill="#ff8db4" stroke="${N}" stroke-width="4"/></svg>`,
 pen:`<svg viewBox="0 0 60 60"><path d="M10 50 L14 38 L44 8 L52 16 L22 46Z" fill="#ffc21a" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M10 50 L14 38 L22 46Z" fill="${N}"/></svg>`,
 dots:`<svg viewBox="0 0 70 40"><circle cx="14" cy="20" r="11" fill="#ff4a08" stroke="${N}" stroke-width="4"/><circle cx="35" cy="20" r="11" fill="#ffc21a" stroke="${N}" stroke-width="4"/><circle cx="56" cy="20" r="11" fill="#2f5bff" stroke="${N}" stroke-width="4"/></svg>`,
 heart:`<svg viewBox="0 0 60 60"><path d="M30 52 C4 34 4 12 18 10 C26 9 30 16 30 18 C30 16 34 9 42 10 C56 12 56 34 30 52Z" fill="#ff4a08" stroke="${N}" stroke-width="4"/></svg>`,
 chart:`<svg viewBox="0 0 60 60"><rect x="6" y="36" width="10" height="18" fill="${CR}" stroke="${N}" stroke-width="4"/><rect x="24" y="24" width="10" height="30" fill="#ffc21a" stroke="${N}" stroke-width="4"/><rect x="42" y="10" width="10" height="44" fill="#ff8db4" stroke="${N}" stroke-width="4"/></svg>`,
 bub:`<svg viewBox="0 0 60 60"><path d="M8 10h44v30H26l-12 12v-12H8z" fill="${CR}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><circle cx="20" cy="25" r="3" fill="${N}"/><circle cx="30" cy="25" r="3" fill="${N}"/><circle cx="40" cy="25" r="3" fill="${N}"/></svg>`
};
const cal=`<svg viewBox="0 0 200 180" style="width:100%;display:block" aria-hidden="true"><rect x="6" y="20" width="188" height="154" rx="10" fill="${CR}" stroke="${N}" stroke-width="5"/><rect x="6" y="20" width="188" height="36" rx="10" fill="#ff4a08" stroke="${N}" stroke-width="5"/><text x="100" y="48" text-anchor="middle" font-family="Bangers,Impact" font-size="24" fill="${CR}">POSTING PLAN</text><path d="M50 8v24M150 8v24" stroke="${N}" stroke-width="7" stroke-linecap="round"/>${[0,1,2,3,4].map(c=>[0,1,2].map(r=>`<rect x="${20+c*34}" y="${68+r*34}" width="26" height="26" rx="4" fill="${(c+r)%3===0?'#ffc21a':(c+r)%3===1?'#fff':'#ff8db4'}" stroke="${N}" stroke-width="3"/>${(c*3+r)%4===1?`<path d="M${25+c*34} ${82+r*34} l6 6 l11 -13" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`:''}`).join('')).join('')}</svg>`;
const LOOK=[
 {c:'meg',bg:'#ffc21a',tx:N,tab:'#ffc21a',bits:['clap','star','rec','note'],obj:`<div class="phone"><img src="media/popxcoz.jpg" alt="Still from the Pop × Coz reel"><b><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z" fill="${N}"/></svg></b></div>`,href:'#work',filter:'v',ext:false},
 {c:'tag',bg:'#ff8db4',tx:N,tab:'#ff8db4',bits:['pen','dots','star','pen'],obj:`<div class="card"><img src="media/menu-4.webp" alt="Breakfast pizzas menu design"></div>`,href:'work/menus.html',ext:false},
 {c:'bill',bg:'#2f5bff',tx:CR,tab:'#9db2ff',bits:['heart','chart','bub','heart'],obj:`<div class="calw">${cal}</div>`,href:'https://wa.me/919361780920',ext:true,contact:'Marketing'}
];
const SV=H.sv,sec=$('#services'),wave=$('#wave'),st2=$('#st2'),cta=$('#scta');let cur=-1,busy=false;
$('#tabs').innerHTML=SV.map((s,i)=>`<button class="tb" role="tab" type="button" id="tab-${i}" aria-controls="svp" aria-selected="false" style="background:${LOOK[i].tab}"><span class="ic" data-c="${LOOK[i].c}" aria-hidden="true"></span>${s.name}</button>`).join('');
window.BSPaint($('#tabs'));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fill=i=>{const s=SV[i],L=LOOK[i];
  $$('.tb').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});$('#svp').setAttribute('aria-labelledby','tab-'+i);
  $('#svn').textContent=s.intro;$('#svh').textContent=s.name;$('#svw').textContent=s.words;
  $('#gets').innerHTML=s.gets.map(g=>`<li>${esc(g)}</li>`).join('');
  $('#obj').innerHTML=L.obj;$('#mate').innerHTML=C[L.c]();
  ['bt1','bt2','bt3','bt4'].forEach((id,k)=>$('#'+id).innerHTML=D[L.bits[k]]);
  cta.innerHTML=`${esc(s.cta)} <span aria-hidden="true">→</span>`;cta.href=L.href;
  if(L.ext){cta.target='_blank';cta.rel='noopener noreferrer'}else{cta.removeAttribute('target');cta.removeAttribute('rel')}
  cta.dataset.filter=L.filter||'';
  sec.style.setProperty('--sbg',L.bg);sec.style.setProperty('--stx',L.tx);document.documentElement.style.setProperty('--sbg',L.bg)};
const show=(i,anim)=>{if(i===cur||busy)return;cur=i;
  const go=()=>{fill(i);st2.classList.remove('show');$('#svp').classList.remove('show');void st2.offsetWidth;st2.classList.add('show');$('#svp').classList.add('show')};
  if(!anim||RM){go();return}
  busy=true;wave.style.background=LOOK[i].bg;wave.classList.remove('go');void wave.offsetWidth;wave.classList.add('go');
  setTimeout(()=>{go();wave.classList.remove('go');busy=false},600)};
$$('.tb').forEach((b,i)=>b.addEventListener('click',()=>show(i,true)));
$('#tabs').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const n=(cur+(e.key==='ArrowRight'?1:2))%3;show(n,true);$$('.tb')[n].focus()});
show(0,false);
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){st2.classList.add('show');$('#svp').classList.add('show');o.disconnect()}}),{threshold:.3}).observe(st2);
cta.addEventListener('click',()=>{if(cta.dataset.filter)setFilter(cta.dataset.filter)});

/* work list: hover shows the project, click opens its page */
const W=H.work,pvm=$('#pvm'),paint=$('#paint');let act=-1,sub=0,cyc,pt;
const src=f=>f.startsWith('menu-')?`media/${f}.webp`:`media/${f}.jpg`;
const setMedia=f=>{pvm.querySelectorAll('img,video').forEach(e=>e.remove());let m;
  if(!f.startsWith('menu-')){m=document.createElement('video');Object.assign(m,{src:`media/${f}.mp4`,poster:src(f),muted:true,loop:true,playsInline:true,preload:'none'});m.setAttribute('playsinline','')}else{m=document.createElement('img');m.src=src(f);m.alt=''}
  pvm.prepend(m);if(m.play&&!RM)m.play().catch(()=>{})};
const wipe=(cb,col)=>{if(RM){cb();return}paint.style.background=col;paint.classList.remove('go');void paint.offsetWidth;paint.classList.add('go');clearTimeout(pt);pt=setTimeout(cb,300)};
const showSub=(j,anim)=>{const p=W[act];sub=j;const go=()=>{setMedia(p.items[j]);$('#dots').innerHTML=p.n>1?p.items.map((_,n)=>`<i class="${n===j?'on':''}"></i>`).join(''):''};anim?wipe(go,['#ff4a08','#ffc21a','#ff8db4','#2f5bff'][j%4]):go()};
const preview=(i,anim)=>{if(i===act)return;act=i;const p=W[i];
  $$('#wl li').forEach(li=>li.classList.toggle('on',+li.dataset.i===i));
  $('#pvb').innerHTML=`${p.n}<small>${p.k==='v'?(p.n>1?'reels':'reel'):'menus'}</small>`;$('#pvc').textContent=p.cap;
  showSub(0,anim);clearInterval(cyc);
  if(p.n>1&&!RM)cyc=setInterval(()=>showSub((sub+1)%p.n,true),p.k==='p'?2200:6000)};
$$('#wl li').forEach(li=>{const i=+li.dataset.i,a=li.querySelector('a');a.addEventListener('mouseenter',()=>preview(i,true));a.addEventListener('focus',()=>preview(i,true))});
const setFilter=f=>{$$('#ft button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===f));
  let first=-1;$$('#wl li').forEach(li=>{const hide=f!=='all'&&li.dataset.k!==f;li.hidden=hide;if(!hide&&first<0)first=+li.dataset.i});act=-1;preview(first,true)};
$$('#ft button').forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.f)));
preview(0,false);

/* buttons that open the brief form */
cta.addEventListener('click',e=>{const L=LOOK[cur];if(L&&L.contact){e.preventDefault();window.BSContact&&window.BSContact('',L.contact)}});
})();
