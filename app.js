const pages=[...document.querySelectorAll('.page')];const nav=[...document.querySelectorAll('.nav-item')];
function showPage(id){pages.forEach(p=>p.classList.toggle('active',p.id===id));nav.forEach(n=>n.classList.toggle('active',n.dataset.page===id));document.querySelector('.main-content').scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>showPage(el.dataset.page)));
document.querySelectorAll('.day').forEach(el=>el.addEventListener('click',()=>{document.querySelectorAll('.day').forEach(d=>d.classList.remove('selected'));el.classList.add('selected')}));
document.querySelectorAll('[data-theme]').forEach(el=>el.addEventListener('click',()=>{const t=el.dataset.theme;document.body.classList.toggle('dark',t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches));localStorage.setItem('unicore-theme',t)}));
const saved=localStorage.getItem('unicore-theme');if(saved){document.body.classList.toggle('dark',saved==='dark'||(saved==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))}
document.getElementById('askBtn').addEventListener('click',()=>{const q=document.getElementById('question').value.trim();document.getElementById('helperReply').textContent=q?'Демо-режим: вопрос принят локально. Для ответа Helper потребуется подключить AI-сервис.':'Напиши вопрос, и UNIcorE Helper поможет подготовить запрос.'});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
