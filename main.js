const navToggle = document.getElementById('nav-toggle');
const nav = document.querySelector('.site-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

const items = document.querySelectorAll('[data-lightbox]');
let overlay;
function openLightbox(src, alt) {
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    const img = document.createElement('img');
    overlay.appendChild(img);
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
  }
  const img = overlay.querySelector('img');
  img.src = src;
  img.alt = alt || '';
  overlay.style.display = 'flex';
}
function closeLightbox() {
  if (overlay) overlay.style.display = 'none';
}
items.forEach(i => i.addEventListener('click', e => {
  const t = e.currentTarget;
  openLightbox(t.src, t.alt);
}));

const style = document.createElement('style');
style.textContent = `
.lightbox-overlay{position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:center;justify-content:center;z-index:1000}
.lightbox-overlay img{max-width:90vw;max-height:90vh;border-radius:12px}
`;
document.head.appendChild(style);

const acc = document.querySelector('[data-accordion]');
if (acc) {
  acc.addEventListener('toggle', e => {
    const open = acc.querySelectorAll('details[open]');
    if (open.length > 1) {
      open.forEach((d, idx) => { if (idx) d.removeAttribute('open'); });
    }
  }, true);
}

const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
function maskPhone(v) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  const p = d.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d{4})$/, '$1-$2');
  return p;
}
if (form) {
  const phone = form.querySelector('input[name="telefone"]');
  if (phone) phone.addEventListener('input', () => { phone.value = maskPhone(phone.value); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get('website')) return;
    const required = ['nome','sobrenome','email','telefone','mensagem','lgpd'];
    for (const r of required) {
      const v = data.get(r);
      if (!v || (r==='lgpd' && v!=='on')) { feedback.textContent = 'Preencha todos os campos obrigatórios.'; feedback.style.color = '#b00020'; return; }
    }
    const email = String(data.get('email')||'');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { feedback.textContent = 'Email inválido.'; feedback.style.color = '#b00020'; return; }
    feedback.textContent = 'Mensagem enviada com sucesso.';
    feedback.style.color = '#1b5e20';
    form.reset();
  });
}