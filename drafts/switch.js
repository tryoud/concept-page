{const n=+location.pathname.match(/(\d+)\.html/)[1],s=document.createElement('nav');s.id='sw';s.setAttribute('aria-label','Entwürfe');
s.innerHTML=Array.from({length:11},(_,i)=>i+1).map(i=>`<a href="${i}.html" ${i===n?'aria-current="page"':''}>${i}</a>`).join('');document.body.append(s);
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,select,textarea'))return;if(/^[0-9]$/.test(e.key))location.href=(e.key==='0'?10:e.key)+'.html'})}
