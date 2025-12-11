const btn = document.querySelector('.menu-toggle');

btn && btn.addEventListener('click', ()=>{
  const nav = document.querySelector('nav');
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  if(nav.style.display === 'flex') nav.style.display = 'none'; else nav.style.display = 'flex';
});

function submitForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  const out = document.getElementById('formMsg');
  if(!name || !email || !msg){
    out.style.display = 'block'; out.style.color = 'crimson'; out.textContent = 'Rellena los campos obligatorios.'; return false;
  }
  out.style.display = 'block'; out.style.color = 'var(--brand-1)'; out.textContent = 'Gracias, tu solicitud ha sido registrada (simulación). Nos pondremos en contacto pronto.';
  document.getElementById('contactForm').reset();
  return false;
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      const target = document.querySelector(href);
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    }
  })
});