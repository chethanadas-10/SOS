const $ = id => document.getElementById(id);
let contacts = [], timer;
try { contacts = JSON.parse(localStorage.getItem('contacts')) || []; } catch {}
const save = () => { try { localStorage.setItem('contacts', JSON.stringify(contacts)); } catch {} };
function render() {
  $('list').replaceChildren(...contacts.map((c, i) => {
    const li = document.createElement('li');
    const s = document.createElement('span'); s.textContent = c.name;
    const a = document.createElement('a'); a.href = 'tel:' + c.phone; a.textContent = 'Call';
    const b = document.createElement('button'); b.textContent = 'Delete';
    b.onclick = () => { contacts.splice(i, 1); save(); render(); };
    li.append(s, a, b); return li;
  }));
}
$('form').onsubmit = e => {
  e.preventDefault();
  contacts.push({ name: $('name').value, phone: $('phone').value.replace(/ /g, '') });
  save(); render(); e.target.reset();
};
function link(text) {
  const sep = /iPhone|iPad/.test(navigator.userAgent) ? '&' : '?';
  $('sms').href = 'sms:' + contacts.map(c => c.phone).join(',') + sep + 'body=' + encodeURIComponent(text);
  $('sms').hidden = false;
}
function alertNow() {
  $('cancel').hidden = true;
  if (!contacts.length) { $('status').textContent = 'ആദ്യം കോൺടാക്ട് ചേർക്കുക'; return; }
  const msg = 'Emergency! I need help.';
  link(msg);
  $('status').textContent = 'SMS അയക്കുക, അല്ലെങ്കിൽ താഴെ Call അമർത്തുക';
  navigator.geolocation?.getCurrentPosition(p =>
    link(msg + ' https://maps.google.com/?q=' + p.coords.latitude + ',' + p.coords.longitude),
    () => {}, { timeout: 10000 });
}
$('sos').onclick = () => {
  clearTimeout(timer); $('sms').hidden = true; $('cancel').hidden = false;
  $('status').textContent = '5 സെക്കൻഡിൽ അലർട്ട് തയ്യാറാകും';
  timer = setTimeout(alertNow, 5000);
};
$('cancel').onclick = () => { clearTimeout(timer); $('cancel').hidden = true; $('status').textContent = 'റദ്ദാക്കി'; };
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
