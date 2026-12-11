document.documentElement.classList.add('js');
const menu=document.querySelector('#menu'), nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
const search=document.querySelector('#search');
if(search){
 const cards=[...document.querySelectorAll('#services article')];
 search.value=new URLSearchParams(location.search).get('q')||'';
 const update=()=>{let n=0;const query=search.value.trim().toLowerCase();cards.forEach(card=>{card.hidden=!(card.textContent+' '+card.dataset.category).toLowerCase().includes(query);if(!card.hidden)n++;});document.querySelector('#count').textContent=n+(n===1?' service found':' services found');document.querySelector('#no-results').hidden=n!==0;};
 search.addEventListener('input',update);
 document.querySelector('#service-search').addEventListener('submit',e=>{e.preventDefault();update();});update();
}
const form=document.querySelector('#booking');
if(form){const event=document.querySelector('#event');const requested=new URLSearchParams(location.search).get('event');if([...event.options].some(o=>o.value===requested))event.value=requested;form.addEventListener('submit',e=>{e.preventDefault();const selected=event.options[event.selectedIndex].text;const message=document.querySelector('#confirmation');message.textContent='Demo registration completed for '+selected+'. No information was sent or stored.';form.reset();message.focus();});}
