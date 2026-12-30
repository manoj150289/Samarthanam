(() => {
const button=document.querySelector('.menu'),nav=document.querySelector('.nav');
if(button&&nav){const close=()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent='Menu';};button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.textContent=open?'Close':'Menu';});nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button.focus();}});}
const form=document.querySelector('#enquiry-form');
if(form) form.addEventListener('submit', e=>{
e.preventDefault();
const f=new FormData(form);
const body=['Hello Samarthanam Techworks,','','I would like to discuss a project.','','Name: '+f.get('name'),'Work email: '+f.get('email'),'Organisation: '+f.get('company'),'Service: '+f.get('service'),'','Project details:',f.get('message')].join('\n');
const link='mailto:contact@samarthanam.com?subject='+encodeURIComponent('Project enquiry: '+f.get('service'))+'&body='+encodeURIComponent(body);
document.querySelector('#form-result').textContent='Your email draft is ready. Send it from your email app; the website has not submitted your enquiry.';
window.location.href=link;
});
})();
