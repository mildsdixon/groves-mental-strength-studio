const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
function closeMenu() {menuButton.setAttribute('aria-expanded','false'); navigation.classList.remove('is-open');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));navigation.classList.toggle('is-open',open);});
navigation.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus();}});
window.matchMedia('(min-width:901px)').addEventListener('change',closeMenu);
const form=document.querySelector('#inquiry-form');
if(form){
 form.querySelector('button[type="submit"]').disabled=false;
 const message=form.elements.message, review=document.querySelector('#inquiry-review'), intents=document.querySelectorAll('[data-intent]');
 const allowed=['Schedule a Session','Ask a Question','Team Support Inquiry','Sports Performance Counseling','Individual Therapy & Emotional Wellness','Anger & Stress Reduction','Gambling Addiction Support','Student Athletes & Young Adults'];
 function setIntent(topic,focus=false){if(!allowed.includes(topic))return;intents.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.intent===topic)));if(!message.value.trim()||message.dataset.preset===message.value){message.value=topic==='Ask a Question'?'':`I’d like to ask about ${topic==='Schedule a Session'?'scheduling a session':topic.toLowerCase()}.`;message.dataset.preset=message.value;}if(focus)form.elements.name.focus();}
 setIntent(new URLSearchParams(location.search).get('topic'));
 intents.forEach(b=>b.addEventListener('click',()=>setIntent(b.dataset.intent,true)));
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;for(const key of ['name','email','phone','message'])review.querySelector(`[data-review="${key}"]`).textContent=form.elements[key].value.trim()||'Not provided';form.hidden=true;review.hidden=false;review.querySelector('h2').focus();});
 document.querySelector('#edit-inquiry').addEventListener('click',()=>{review.hidden=true;form.hidden=false;form.elements.name.focus();});
 document.querySelector('#clear-inquiry').addEventListener('click',()=>{form.reset();message.dataset.preset='';review.hidden=true;form.hidden=false;review.querySelectorAll('[data-review]').forEach(el=>el.textContent='');intents.forEach(b=>b.setAttribute('aria-pressed','false'));form.elements.name.focus();});
}
