const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.textContent=open?'×':'☰';
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
  menuButton.textContent='☰';
}));
document.getElementById('year').textContent=new Date().getFullYear();

document.querySelectorAll('.add-gift').forEach(button=>button.addEventListener('click',()=>{
  document.getElementById('interest').value=button.dataset.product;
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>document.getElementById('name').focus({preventScroll:true}),500);
}));
document.querySelectorAll('[data-interest]').forEach(button=>button.addEventListener('click',()=>{
  document.getElementById('interest').value=button.dataset.interest;
}));

document.getElementById('enquiry-form').addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const message=[
    'Hello Grief & Grace,',
    '',
    'My name is '+data.get('name')+'.',
    data.get('email') ? 'Email: '+data.get('email') : '',
    'I am interested in: '+data.get('interest'),
    '',
    data.get('message') || '',
    '',
    'Kind regards,',
    data.get('name')
  ].filter(Boolean).join('\n');
  window.open('https://wa.me/27725927886?text='+encodeURIComponent(message),'_blank','noopener');
});
