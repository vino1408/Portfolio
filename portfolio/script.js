const $ = s => document.querySelector(s);
const menu = $('#menu'), links = $('#links'), navLinks = [...links.querySelectorAll('a')];
document.documentElement.classList.add('js');

function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
}), { threshold: 0.08 });
document.querySelectorAll('main section:not(.hero)').forEach(s => { s.classList.add('reveal'); reveal.observe(s); });

function onScroll() {
  let current = '';
  document.querySelectorAll('main section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = 'contact';
  navLinks.forEach(a => a.classList.toggle('active', a.hash === '#' + current));
  $('#top').classList.toggle('show', scrollY > 500);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const fields = ['name', 'email', 'subject', 'message'].map(id => $('#' + id));
  let firstBad;
  fields.forEach(f => {
    const value = f.value.trim();
    let error = value ? '' : `Enter your ${f.id}.`;
    if (f.id === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Enter a valid email address.';
    $(`#${f.id}-err`).textContent = error;
    f.setAttribute('aria-invalid', Boolean(error));
    if (error && !firstBad) firstBad = f;
  });
  if (firstBad) return firstBad.focus();
  const [name, email, subject, message] = fields.map(f => f.value.trim());
  location.href = `mailto:muruganvinoth2005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
  $('#status').textContent = 'Opening your email app. Press send there to deliver the message.';
});
