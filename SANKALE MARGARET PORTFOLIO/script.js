document.documentElement.classList.add('js');
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ---------- Projects: EDIT THESE with your own work ----------
   Add a live website address after link: to show a "View project" button. */
const projects = [
  {title:"Maggy Bazaar", type:"software", image:"assets/bazaar.jpg", text:"Online shop with a product catalogue, user accounts, cart, wishlist, orders and an admin dashboard.", tools:["JavaScript","Python Flask","PostgreSQL"], link:""},
  {title:"Ledger: Business Finance System", type:"software", image:"assets/tracker.jpg", text:"Tracks expenses, invoices, inventory, payroll, clients, suppliers and cash flow, with reports.", tools:["HTML","CSS","JavaScript","PWA"], link:""},
  {title:"Green Eco-Global Initiative", type:"web", image:"assets/gegi.jpg", text:"Organisation website with membership and contact forms and a password-protected admin dashboard.", tools:["Node.js","Express","MySQL"], link:""},
  {title:"Maasai Girls Secondary School", type:"web", image:"assets/school.jpg", text:"School website for Narok with history, news and a student portal.", tools:["HTML","CSS","JavaScript"], link:""}
];

function showProjects(filter){
  $('#projectGrid').innerHTML = projects
    .filter(p => filter === 'all' || p.type === filter)
    .map(p => `
      <article class="card">
        <img class="shot" src="${p.image}" alt="Screenshot of ${p.title}">
        <h3>${p.title}</h3>
        <p class="muted">${p.text}</p>
        <div class="tags">${p.tools.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        ${p.link ? `<p><a href="${p.link}" target="_blank" rel="noopener">View project →</a></p>` : ''}
      </article>`).join('');
}
showProjects('all');

$$('.filters button').forEach(button => button.addEventListener('click', () => {
  $$('.filters button').forEach(b => b.classList.remove('active'));
  button.classList.add('active');
  showProjects(button.dataset.filter);
}));

/* ---------- Mobile menu ---------- */
$('#menuBtn').addEventListener('click', () => {
  const open = $('#menu').classList.toggle('open');
  $('#menuBtn').setAttribute('aria-expanded', open);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => {
  $('#menu').classList.remove('open');
  $('#menuBtn').setAttribute('aria-expanded', false);
}));

/* ---------- Dark mode (remembers your choice) ---------- */
try { if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark'); } catch (e) {}
$('#themeBtn').addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

/* ---------- Typing effect ---------- */
const roles = ["Computer Science Graduate", "Web Developer", "ICT Support Enthusiast"];
let role = 0, letter = 0, deleting = false;
function type(){
  const word = roles[role];
  letter += deleting ? -1 : 1;
  $('#typed').textContent = word.slice(0, letter) || '\u00a0';
  let wait = deleting ? 40 : 80;
  if (!deleting && letter === word.length) { deleting = true; wait = 1500; }
  else if (deleting && letter === 0) { deleting = false; role = (role + 1) % roles.length; wait = 300; }
  setTimeout(type, wait);
}
type();

/* ---------- Scroll animation and active menu link ---------- */
const revealer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('show');
}), {threshold:0.08});
$$('.reveal').forEach(el => revealer.observe(el));

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) {
    $$('#menu a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }
}), {rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s => spy.observe(s));

/* ---------- Copy buttons ---------- */
$$('.copy').forEach(button => button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied!';
  } catch (e) {
    button.textContent = 'Press and hold to copy';
  }
  setTimeout(() => button.textContent = 'Copy', 1800);
}));

/* ---------- Contact form: opens the visitor's email app ---------- */
$('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  const message = $('#message').value.trim();
  if (!name || !message) { $('#status').textContent = 'Please fill in every field.'; return; }
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(message + '\n\nFrom: ' + name + '\nReply to: ' + email);
  window.location.href = `mailto:maggyfancy@gmail.com?subject=${subject}&body=${body}`;
  $('#status').textContent = 'Your email app should open. Press Send there to deliver it.';
});

$('#year').textContent = new Date().getFullYear();
