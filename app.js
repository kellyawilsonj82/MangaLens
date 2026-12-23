const q=s=>document.querySelector(s),slide=q('input'),box=q('.demo');
function show(x){slide.value=x;box.style.setProperty('--pos',x+'%')}
slide.oninput=()=>show(slide.value);q('#src').onclick=()=>show(0);q('#zh').onclick=()=>show(100);
for(const btn of document.querySelectorAll('[data-id]'))btn.onclick=()=>{
 let id=btn.dataset.id; q('[aria-pressed=true]').setAttribute('aria-pressed','false');btn.setAttribute('aria-pressed','true');
 q('#orig').src=id+'-original.png';q('#result').src=id+'-result.png';show(100);
 q('#sample').textContent={ja:'本当に大丈夫　→　真的没事',ko:'오늘은 눈이 와.　→　今天下雪了。',en:'Where is my bag?　→　我的行李箱在哪里？'}[id]};
q('[data-id=ja]').click();show(65);
q('#menu').onclick=()=>q('#menu').setAttribute('aria-expanded',q('#nav').classList.toggle('open'));
q('nav').addEventListener('click',e=>{if(e.target.closest('a')){q('#nav').classList.remove('open');q('#menu').setAttribute('aria-expanded','false')}});
for(let b of document.querySelectorAll('[data-copy]'))b.onclick=async()=>{try{await navigator.clipboard.writeText(b.nextElementSibling.textContent);b.textContent='已复制'}catch{const r=document.createRange();r.selectNodeContents(b.nextElementSibling);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='已选中，请复制'}};
if(location.protocol!='file:')fetch('release.json').then(r=>r.json()).then(rows=>rows.forEach((r,i)=>{
 let f=q('#file'+i);f.querySelector('code').textContent=r.sha256;f.querySelector('b').textContent='v'+r.version+' · '+r.size+' · Android '+r.minAndroid+'+';
 document.querySelectorAll('em')[i].textContent='v'+r.version+' · '+r.size;
 if(r.download&&r.download.startsWith('https://github.com/'))document.querySelectorAll(i?'.mint':'.violet').forEach(a=>a.href=r.download)
}));