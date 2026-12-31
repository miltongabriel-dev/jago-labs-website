const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
document.getElementById('year').textContent = new Date().getFullYear();

/* Mobile menu */
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuButton.focus(); }
});

/* Curumim and BeeAware open in a phone-sized window */
document.querySelectorAll('.popup-link').forEach(link => {
  link.addEventListener('click', e => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const w = 430, h = 860;
    const left = Math.round((window.screen.availWidth - w) / 2);
    const top = Math.round((window.screen.availHeight - h) / 2);
    const popup = window.open(link.href, link.dataset.popupName || '_blank', `width=${w},height=${h},left=${left},top=${top}`);
    if (!popup) return; // blocked: let the link open normally
    e.preventDefault();
    const enforceSize = () => { try { popup.resizeTo(w, h); popup.moveTo(left, top); } catch (err) { /* other origin */ } };
    enforceSize();
    setTimeout(enforceSize, 400);
    setTimeout(enforceSize, 1200);
  });
});

/* Contact: opens the visitor's email app, nothing is stored or sent from here */
const contactModal = document.getElementById('contactModal');
const contactForm = document.getElementById('contactForm');
document.querySelectorAll('[data-open-contact]').forEach(el => el.addEventListener('click', e => {
  e.preventDefault();
  contactForm.elements.topic.value = el.dataset.topic || 'other';
  contactModal.showModal();
  document.getElementById('contactName').focus();
}));
document.getElementById('contactModalClose').addEventListener('click', () => contactModal.close());
contactModal.addEventListener('click', e => { if (e.target === contactModal) contactModal.close(); });
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const field = name => contactForm.elements[name].value.trim();
  const topic = contactForm.elements.topic.selectedOptions[0].textContent;
  const subject = encodeURIComponent(`${topic} - ${field('name')}`);
  const body = encodeURIComponent(`Topic: ${topic}\nName: ${field('name')}\nContact: ${field('contact')}\n\n${field('message')}`);
  window.location.href = `mailto:info@jagolabs.tech?subject=${subject}&body=${body}`;
});

/* Industry tabs. Without JavaScript every panel is shown. */
document.querySelectorAll('[data-tabs]').forEach(box => {
  const tabs = [...box.querySelectorAll('[role=tab]')];
  const list = box.querySelector('[role=tablist]');
  const select = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).classList.toggle('on', on);
    });
    if (focus) tab.focus({ preventScroll: true });
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reducedMotion ? 'auto' : 'smooth' });
  };
  tabs.forEach(t => t.addEventListener('click', () => select(t)));
  list.addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement), n = tabs.length;
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1 + n, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(tabs[next % n], true);
  });
});
