const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ease=(v,a,b)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
const head=$('.top'),bar=()=>head.classList.toggle('on',scrollY>innerHeight*.6&&!inTrack);let inTrack=false;

/* 1 Living type: one wave on load, afterwards the letters only answer the mouse */
{const h=$('h1'),L=[...h.children].flatMap((s,r)=>{const t=[...s.textContent];s.textContent='';return t.map(c=>{const e=document.createElement('i');e.textContent=c===' '?'\u00a0':c;s.append(e);return {e,r,k:.4,x:0,y:0}})});
let mx=-1e4,my=0,over=false,t0=null;const hero=$('.hero');hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;over=true});hero.addEventListener('pointerleave',()=>over=false);
const set=l=>l.e.style.fontVariationSettings=`"wght" ${(150+l.k*800).toFixed(0)},"wdth" ${(46+l.k*72).toFixed(1)}`;
const fit=()=>{const w=h.clientWidth-2*parseFloat(getComputedStyle(h).paddingLeft);h.style.setProperty('--fs',Math.min(w*.232,innerHeight*.4)+'px');for(const l of L){const b=l.e.getBoundingClientRect();l.x=b.left+b.width/2;l.y=b.top+scrollY+b.height/2}};
const loop=t=>{t0??=t;if(scrollY<innerHeight){const p=calm?3.4:Math.min((t-t0)/900,3.4);for(const l of L){const g=over?Math.exp(-(((l.x-mx)/(innerWidth*.2))**2+((l.y-scrollY-my)/(innerHeight*.33))**2)):.5+.5*Math.sin(p-l.x/innerWidth*5-l.r*1.3);const d=g-l.k;if(Math.abs(d)>.003){l.k+=d*(calm?1:.1);set(l)}}}requestAnimationFrame(loop)};
document.fonts.load('100px D').catch(()=>{}).then(()=>{h.classList.add('ready');L.forEach(set);fit();requestAnimationFrame(loop)});addEventListener('resize',fit)}

/* 2 Blueprint. x, y, w, h in % of the screenshot, height when exploded, moment it fills with content */
{const A=[['Kopfzeile',0,0,100,13.4,70,.46],['Ärztinnen',0,13.4,100,50.2,40,.49],['Begrüßung',0,63.6,100,36.4,70,.52],['Dr. Baur',12.3,18,36.8,40.9,170,.55],['Dr. Pfisterer',50.8,18,36.9,40.9,170,.58],['Termin',74.8,6.5,13,4.9,250,.62],['Doctolib',92.9,22.2,7.1,12.2,250,.64]];
const HOLES={'Kopfzeile':[[74.6,48,13.4,38,'#fff']],'Ärztinnen':[[12.1,8.8,37.2,82.4,'#ebe4df'],[50.6,8.8,37.3,82.4,'#ebe4df'],[92.8,17.3,7.2,24.8,'#ebe4df']]};
const pg=$('.page'),tr=$('.track'),st=$('.stage'),steps=$$('.step'),ph=$$('.phase li'),cut=[0,.18,.44,.74,1];
const E=A.map(([n,x,y,w,h])=>{const e=document.createElement('div');e.className='lay';e.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%;background-size:${1e4/w}% ${1e4/h}%;background-position:${w<100?x/(100-w)*100:0}% ${y/(100-h)*100}%`;e.innerHTML=(HOLES[n]||[]).map(([l,t,a,b,c])=>`<u style="left:${l}%;top:${t}%;width:${a}%;height:${b}%;background:${c}"></u>`).join('');pg.append(e);return e});
// Callouts: layer, anchor inside it in %, side, offset of the label in % of the scene width
const NOTES=[['Kopfzeile',0,0,50,-1,-5,-4],['Dr. Baur',3,0,50,-1,-6,-5],['Termin',5,0,50,-1,-6,-1],['Doctolib',6,100,50,1,4,-2],['Dr. Pfisterer',4,100,30,1,4,-3],['Begrüßung',2,62,100,1,4,6]];
const nb=$('.notes'),sv=nb.firstChild,C=NOTES.map(([,l,x,y,side,dx,dy],n)=>{const a=document.createElement('s');a.style.cssText=`left:${x}%;top:${y}%`;E[l].append(a);const b=nb.querySelectorAll('b')[n];sv.insertAdjacentHTML('beforeend','<path/><circle r="3"/>');return {a,b,side,dx,dy,p:sv.children[sv.children.length-2],c:sv.lastChild}});
const notes=v=>{nb.style.setProperty('--n',v);nb.style.visibility=v>0?'visible':'hidden';if(!v)return;const r=nb.getBoundingClientRect(),u=r.width/100;for(const n of C){const q=n.a.getBoundingClientRect(),x=q.left-r.left,y=q.top-r.top,X=x+n.dx*u,Y=y+n.dy*u;n.c.setAttribute('cx',x);n.c.setAttribute('cy',y);n.p.setAttribute('d',`M${x} ${y}L${X} ${Y}h${n.side*10}`);n.b.style.transform=`translate(${X+n.side*16}px,${Y}px) translate(${n.side<0?-100:0}%,-50%)`}};
// Conversation: the questions light up word by word, already while the sheet scrolls in
const W=$$('.ask p').flatMap(p=>{const w=p.textContent.split(' ');p.textContent='';return w.map((x,i)=>{const e=document.createElement('i');e.textContent=x;p.append(i?' ':'',e);return e})});let near=0,said=-1;
const ask=()=>{const q=(near*.22+Math.min(1,Math.max(0,s)/.1)*.78)*(W.length+.5);if(Math.abs(q-said)<.004)return;said=q;W.forEach((e,i)=>e.style.opacity=.13+.87*Math.min(1,Math.max(0,q-i)))};
let s=-1,want=0;const read=()=>{const r=tr.getBoundingClientRect();want=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));near=ease(-r.top/innerHeight,-.7,.05);st.style.setProperty('--g',near);inTrack=r.top<=60&&r.bottom>60;bar()};
const draw=()=>{const open=.12+.88*ease(s,.14,.36),flat=Math.max(ease(s,.7,.88),1-ease(s,.105,.21)),o=open*(1-flat),k=Math.min(pg.offsetWidth/820,innerHeight/960);
pg.style.transform=`rotateX(${52*(1-flat)}deg) rotateZ(${-34*(1-flat)}deg) scale(${.72+.28*flat})`;
E.forEach((e,i)=>{e.style.transform=`translateZ(${(A[i][5]*o*k+i*.6+1).toFixed(1)}px)`;e.style.setProperty('--w',1-ease(s,A[i][6],A[i][6]+.08))});st.style.setProperty('--l',ease(s,.5,.88));st.style.setProperty('--a',1-ease(s,.11,.16));st.style.setProperty('--d',ease(s,.12,.2));notes(ease(s,.2,.34)*(1-ease(s,.68,.75)));
const i=Math.max(0,cut.findIndex((c,j)=>s<cut[j+1]));steps.forEach((e,j)=>e.classList.toggle('on',(s>=1?3:i)===j));ph.forEach((e,j)=>{e.classList.toggle('on',(s>=1?3:i)===j);e.style.setProperty('--f',Math.min(1,Math.max(0,(s-cut[j])/(cut[j+1]-cut[j]))))})};
const loop=()=>{read();const d=want-s;if(Math.abs(d)>.0002){s+=calm||s<0||Math.abs(d)<.001?d:d*.16;draw()}ask();requestAnimationFrame(loop)};loop();addEventListener('resize',draw)}

/* 3 Services: tabs */
{const T=$$('.pick button'),v=[...$('.view').children],panes=$$('.pane');
const go=(i,f)=>{T.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;panes[j].hidden=i!==j;v[j].classList.toggle('on',i===j);v[j].setAttribute('aria-hidden',i!==j)});if(f)T[i].focus()};
T.forEach((b,i)=>{b.onclick=()=>go(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go((i+d+3)%3,true)}}});
$$('[data-service]').forEach(a=>a.onclick=()=>{$('#contact-form').elements.service.value=a.dataset.service});
const p=$('.view svg path[stroke-dasharray]'),dr=$('#dr'),n=p.getTotalLength(),put=k=>{const q=p.getPointAtLength(n*k);dr.setAttribute('transform',`translate(${q.x} ${q.y})`)};put(.76);
T[2].addEventListener('click',()=>{if(calm)return;const t=performance.now(),f=x=>{const k=Math.min(1,(x-t)/2600);put(.06+.7*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}

/* 5 Reviews: short version first, full text on click */
$$('.more').forEach(b=>b.onclick=()=>{const f=b.closest('figure'),q=f.querySelector('blockquote'),open=b.getAttribute('aria-expanded')!=='true',t=open?b.dataset.less:b.dataset.more;q.querySelector('[data-short]').hidden=open;q.querySelector('[data-full]').hidden=!open;b.setAttribute('aria-expanded',open);b.textContent=t;b.setAttribute('aria-label',t+': '+f.querySelector('b').textContent);if(!open&&b.getBoundingClientRect().top<90)f.scrollIntoView({block:'start'})});

/* 6 Contact: send in place, confirm in place */
{const f=$('#contact-form'),btn=f.querySelector('button'),st=$('.status'),done=$('.done'),need=[...f.querySelectorAll('[required]')];
need.forEach(e=>e.onblur=()=>e.classList.add('touched'));
f.onsubmit=async e=>{e.preventDefault();st.textContent='';
if(!f.checkValidity()){need.forEach(e=>e.classList.add('touched'));st.textContent=f.dataset.invalid;f.querySelector(':invalid').focus();return}
const label=btn.textContent;btn.disabled=true;btn.textContent=f.dataset.sending;
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();need.forEach(e=>e.classList.remove('touched'));f.hidden=true;done.hidden=false;done.focus({preventScroll:true})}
catch{st.textContent=f.dataset.error}finally{btn.disabled=false;btn.textContent=label}};
done.querySelector('button').onclick=()=>{done.hidden=true;f.hidden=false;f.elements.name.focus()}}

/* Before/after slider: swings once to both sides when it comes into view, until someone takes over */
$$('.ba input').forEach(r=>{const pos=v=>r.parentElement.style.setProperty('--pos',v+'%'),keys=[+r.value,12,88,+r.value];let taken=calm;
r.oninput=()=>{taken=true;pos(r.value)};['pointerdown','touchstart','keydown'].forEach(e=>r.addEventListener(e,()=>taken=true,{passive:true}));pos(r.value);if(calm)return;
const play=()=>{const t0=performance.now(),tick=now=>{if(taken)return;const p=Math.min(1,Math.max(0,(now-t0)/2600))*3,i=Math.min(2,p|0),v=keys[i]+(keys[i+1]-keys[i])*ease(p-i,0,1);pos(v);r.value=v;if(p<3)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();setTimeout(play,400)}},{threshold:.6});io.observe(r.parentElement)});

/* 7 Language: coming from the other version, return to the same place with the form still filled */
{const S=$$('main>section'),f=$('#contact-form'),keep=['name','email','service','message'];
$$('.lang').forEach(l=>l.addEventListener('click',()=>{const i=Math.max(0,S.findLastIndex(x=>x.getBoundingClientRect().top<=innerHeight*.3)),r=S[i].getBoundingClientRect();try{sessionStorage.setItem('switch',JSON.stringify([i,-r.top/r.height,keep.map(n=>f.elements[n].value)]))}catch{}}));
try{const x=JSON.parse(sessionStorage.getItem('switch'));if(x){sessionStorage.removeItem('switch');keep.forEach((n,i)=>f.elements[n].value=x[2][i]);const r=S[x[0]].getBoundingClientRect();scrollTo({top:r.top+scrollY+x[1]*r.height,behavior:'instant'})}}catch{}}
