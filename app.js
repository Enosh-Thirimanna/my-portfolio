// Mobile navigation and keyboard dismissal.
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : 'Menu';
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
// Tab and Shift+Tab should not leave a floating menu over the next control.
document.addEventListener('focusin', event => {
  if (menu.getAttribute('aria-expanded') === 'true' &&
      event.target !== menu && !nav.contains(event.target)) {
    setMenu(false);
  }
});
const sections = [...document.querySelectorAll('section')];
function highlight() {
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = bottom ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= 115).pop();
  for (const link of nav.children) {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();
// DAY3
// Filter the three case studies by framework and search terms together.
const filters = document.querySelectorAll('[data-filter]');
const query = document.querySelector('#findProject');
const projects = [...document.querySelectorAll('[data-stack]')];
function filterWork() {
  const selected = document.querySelector('[data-filter][aria-pressed=true]').dataset.filter;
  const words = query.value.trim().toLowerCase().split(/\s+/);
  let matches = 0;
  for (const card of projects) {
    const text = card.textContent.toLowerCase();
    const visible = (selected === 'All' || selected === card.dataset.stack) && words.every(word => text.includes(word));
    card.hidden = !visible;
    if (visible) matches++;
  }
  document.querySelector('#result').textContent = matches ? matches + ' of 3 projects' : 'No matches. Try another keyword.';
  document.querySelector('#reset').hidden = selected === 'All' && !query.value;
}
filters.forEach(filter => filter.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
  filterWork();
});
query.oninput = filterWork;
document.querySelector('#reset').onclick = () => {
  query.value = '';
  filters[0].click();
  query.focus();
};
filterWork();
// A horizontal swipe is an alternative to the previous and next controls.
for (const panel of document.querySelectorAll('article dialog')) {
  let start;
  panel.addEventListener('touchstart',e => {
    start = e.target.matches('img') && e.touches.length === 1 ? e.touches[0] : null;
  },{passive:true});
  panel.addEventListener('touchend',e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) panel.querySelector(dx<0 ? '.next' : '.previous').click();
  });
}
for (const trigger of document.querySelectorAll('[data-details]')) {
  const panel = document.getElementById(trigger.dataset.details);
  trigger.onclick = () => {
    panel.showModal();
    panel.scrollTop = 0;
  };
  panel.querySelector('.close').onclick = () => panel.close();
}
// DAY4
document.querySelector('#copy').onclick = async () => {
  const address = document.querySelector('.email');
  const message = document.querySelector('output');
  try {
    await navigator.clipboard.writeText(address.textContent);
    message.textContent = 'Email copied.';
  } catch {
    window.getSelection().selectAllChildren(address);
    message.textContent = 'Email selected. Use Copy on your device.';
  }
};
// DAY5
const theme = document.querySelector('#theme');
function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.textContent = dark ? 'Light' : 'Dark';
}
let preferred = 'dark';
try { preferred = localStorage.getItem('dpTheme') || preferred; } catch {}
applyTheme(preferred === 'dark');
theme.onclick = () => {
  applyTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('dpTheme', document.documentElement.dataset.theme); } catch {}
};

// Scroll feedback without hiding content when animations are disabled.
const progress = document.querySelector('#progress');
const topLink = document.querySelector('#top');
function trackScroll() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (distance > 0 ? scrollY / distance : 0) + ')';
  topLink.hidden = scrollY < 500;
}
window.addEventListener('scroll', trackScroll, {passive:true});
window.addEventListener('resize', trackScroll);
trackScroll();
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrive');
        reveal.unobserve(entry.target);
      }
    }
  });
  sections.forEach(section => reveal.observe(section));
}
// STAGE2
function activate(button, group) {
  for (const item of group) item.setAttribute('aria-pressed', String(item === button));
}
const schools = document.querySelectorAll('[data-school]');
schools.forEach(button => button.onclick = () => {
  activate(button, schools);
  for (const item of schools) {
    document.getElementById(item.dataset.school).hidden = item !== button;
  }
});
const skillButtons = document.querySelectorAll('[data-skill]');
skillButtons.forEach(button => button.onclick = () => {
  activate(button, skillButtons);
  const info = button.dataset;
  document.querySelector('#category').textContent = info.category;
  document.querySelector('#skillName').textContent = info.skill;
  document.querySelector('#skillText').textContent = info.text;
  document.querySelector('#context').textContent = info.context;
  document.querySelector('.example').getAnimations().forEach(animation => animation.cancel());
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelector('.example').animate([{opacity:.5},{opacity:1}],{duration:260});
  }
});
skillButtons[0].click();
// Independent viewers for the landscape certificate and portrait diploma.
for (const viewer of document.querySelectorAll('#certificate, #aquinas')) {
  const button = viewer.querySelector('.viewer .btn');
  const frame = viewer.querySelector('.scrollImage');
  function setZoom(on) {
    frame.classList.toggle('large', on);
    button.setAttribute('aria-pressed', String(on));
    button.textContent = on ? 'Fit image' : 'Zoom in';
    frame.scrollTo(0, 0);
  }
  button.onclick = () => setZoom(!frame.classList.contains('large'));
  viewer.addEventListener('close', () => setZoom(false));
}
document.querySelector('#codeCopy').onclick = async () => {
  const code = document.querySelector('code');
  const note = document.querySelector('#codeStatus');
  try {
    await navigator.clipboard.writeText(code.textContent);
    note.textContent = 'Copied';
  } catch {
    window.getSelection().selectAllChildren(code);
    note.textContent = 'Selected for copying';
  }
};
// STAGE3
// Keep each gallery independent, including keyboard navigation.
for (const panel of document.querySelectorAll('article dialog')) {
  const slides = [...panel.querySelectorAll('img')];
  const caption = panel.querySelector('.caption');
  let index = 0;
  function show(step) {
    index = (index + step + slides.length) % slides.length;
    slides.forEach((photo,i) => photo.hidden = i !== index);
    caption.textContent = (index + 1) + ' / ' + slides.length + ' · ' + slides[index].alt;
  }
  panel.querySelector('.previous').onclick = () => show(-1);
  panel.querySelector('.next').onclick = () => show(1);
  panel.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(1);
    if (e.key === 'ArrowLeft') show(-1);
  });
  show(0);
}
// STAGE4
const topic = document.querySelector('#topic');
function draft() {
  const address = document.querySelector('.email').textContent;
  document.querySelector('#draft').href = 'mailto:' + address + '?subject=' + encodeURIComponent(topic.value) + '&body=' + encodeURIComponent(document.querySelector('#message').value);
}
topic.onchange = draft;
document.querySelector('#message').oninput = draft;
draft();

// Reveal updated information when the corresponding panel is below the fold.
for (const control of document.querySelectorAll('[data-skill],[data-school]')) {
  control.addEventListener('click', () => {
    if (innerWidth > 850) return;
    const panel = document.querySelector(control.dataset.skill ? '.example' : '.feature');
    if (panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({block:'nearest'});
  });
}

// Decorative contour lines respond to the pointer and page position.
// Draw on demand, with no continuous animation while the page is idle.
const canvas = document.querySelector('#landscape');
const pen = canvas.getContext('2d');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
let x = 0, y = 0, targetX = 0, targetY = 0, pending = false;
function schedule() {
  if (!pending) requestAnimationFrame(draw);
  pending = true;
}
function draw() {
  pending = false;
  const width = innerWidth, height = innerHeight;
  const scale = Math.min(devicePixelRatio, 1.5);
  if (canvas.width !== Math.round(width*scale) || canvas.height !== Math.round(height*scale)) {
    canvas.width = Math.round(width*scale);
    canvas.height = Math.round(height*scale);
  }
  pen.setTransform(scale,0,0,scale,0,0);
  pen.clearRect(0,0,width,height);
  x += (targetX-x)*0.1;
  y += (targetY-y)*0.1;
  const phase = quiet.matches ? 0 : scrollY/780 + x;
  const dark = document.documentElement.dataset.theme === 'dark';
  pen.strokeStyle = dark ? '#719dff19' : '#627bc81a';
  pen.lineWidth = 0.85;
  for (let side of [-1,1]) {
    const cx = side < 0 ? -width*.08 : width*1.09;
    const cy = height*(side < 0 ? .73 : .26) + 32*Math.sin(phase) + (quiet.matches ? 0 : y*30);
    for (let i=0;i<9;i++) {
      pen.beginPath();
      pen.ellipse(cx,cy, width*(.14+i*.009),height*(.29+i*.012),side*.46+.08*Math.cos(phase),0,Math.PI*2);
      pen.stroke();
      if (i === 4 && width > 650) {
        const t = (side < 0 ? 0 : Math.PI) + Math.sin(phase)*0.35;
        pen.save();
        pen.translate(cx,cy);
        pen.rotate(side*.46+.08*Math.cos(phase));
        pen.fillStyle = dark ? '#6ae8ff55' : '#726ada45';
        pen.beginPath();
        pen.arc(width*(.14+i*.009)*Math.cos(t),height*(.29+i*.012)*Math.sin(t),3,0,Math.PI*2);
        pen.fill();
        pen.restore();
      }
    }
  }
  if (Math.abs(x-targetX)+Math.abs(y-targetY)>.005) schedule();
}
window.addEventListener('pointermove', e => {
  if (quiet.matches || e.pointerType !== 'mouse') return;
  targetX = e.clientX/innerWidth-.5;
  targetY = e.clientY/innerHeight-.5;
  schedule();
},{passive:true});
window.addEventListener('resize',schedule);
window.addEventListener('scroll',()=>{ if (!quiet.matches) schedule(); },{passive:true});
quiet.addEventListener('change',schedule);
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
schedule();

// One-page PDF preview works even in browsers without a PDF viewer.
const resume = document.querySelector('#resume');
const viewport = resume.querySelector('.pageView');
const scaleButton = document.querySelector('#scaleCV');
function scaleCV(large) {
  viewport.classList.toggle('magnified',large);
  scaleButton.textContent = large ? 'Fit page' : 'Zoom in';
  scaleButton.setAttribute('aria-pressed',String(large));
  viewport.scrollTo(0,0);
}
scaleButton.onclick = () => scaleCV(!viewport.classList.contains('magnified'));
resume.onclose = () => scaleCV(false);

// Keep drafts in memory only. A visitor can recover the previous text.
const note = document.querySelector('#message');
const starter = document.querySelector('#starter');
const templates = [
  'Hi Dilini, I’m reaching out about a systems analysis internship at ',
  'Hi Dilini, I saw your portfolio and would like to discuss ',
  'Hi Dilini, I have a question about '
];
let previous = '';
function updateNote() {
  document.querySelector('#remaining').textContent = note.value.length + ' / 600';
  starter.textContent = note.value ? 'Clear' : previous ? 'Undo clear' : 'Use example';
  draft();
}
starter.onclick = () => {
  if (note.value) {
    previous = note.value;
    note.value = '';
  } else {
    note.value = previous || templates[topic.selectedIndex];
    previous = '';
  }
  updateNote();
  note.focus();
};
note.oninput = () => { previous = ''; updateNote(); };
topic.onchange = () => {
  if (templates.includes(note.value)) note.value = templates[topic.selectedIndex];
  updateNote();
};
updateNote();

// Restrict parallax to the decorative ring. Keep all text stationary.
const portrait = document.querySelector('.portrait');
portrait.onpointermove = e => {
  if (quiet.matches || e.pointerType !== 'mouse') return;
  const box = portrait.getBoundingClientRect();
  portrait.style.setProperty('--dx', ((e.clientX-box.left)/box.width-.5)*16+'px');
  portrait.style.setProperty('--dy', ((e.clientY-box.top)/box.height-.5)*16+'px');
};
portrait.onpointerleave = () => {
  portrait.style.removeProperty('--dx');
  portrait.style.removeProperty('--dy');
};

// Type the hero tagline once, then leave the complete sentence visible.
const heroTagline = document.querySelector('#hero-typewriter');
const heroTaglineText = 'Turning user needs into clear system designs.';
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroTagline.textContent = heroTaglineText;
} else {
  let character = 0;
  const typing = setInterval(() => {
    heroTagline.textContent += heroTaglineText[character++];
    if (character === heroTaglineText.length) clearInterval(typing);
  }, 45);
}

// Do not intercept typing inside the email form or an open dialog.
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.target.matches('input,textarea,select') || document.querySelector('dialog[open]')) return;
  if (event.key === '/') {
    event.preventDefault();
    document.querySelector('#findProject').focus();
  }
});
