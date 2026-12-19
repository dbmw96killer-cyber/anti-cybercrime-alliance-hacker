// Menu mobile
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('open'));

// Tahun di footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Efek mengetik di hero
const lines = [
  '> scanning threats...',
  '> memblokir phishing...',
  '> melindungi data pengguna...',
  '> sistem aman ✔'
];
const term = document.getElementById('term');
let li = 0, ci = 0, del = false;

(function type() {
  const t = lines[li];
  term.textContent = t.slice(0, ci) + (ci % 2 ? '_' : '');
  if (!del && ci < t.length) { ci++; setTimeout(type, 70); }
  else if (!del) { del = true; setTimeout(type, 1300); }
  else if (ci > 0) { ci--; setTimeout(type, 30); }
  else { del = false; li = (li + 1) % lines.length; setTimeout(type, 300); }
})();

// Animasi muncul saat di-scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('show');
    io.unobserve(e.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Hitung angka statistik
document.querySelectorAll('[data-n]').forEach(el => {
  const end = +el.dataset.n;
  let n = 0;
  const step = Math.max(1, Math.ceil(end / 60));
  const iv = setInterval(() => {
    n += step;
    if (n >= end) { n = end; clearInterval(iv); }
    el.textContent = n.toLocaleString('id-ID') + (end >= 100 ? '+' : '');
  }, 25);
});

// Formulir: membuka aplikasi email (ganti alamat tujuan sesuai milikmu)
document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  const f = id => document.getElementById(id).value;
  const body = `Nama: ${f('nama')}\nKontak: ${f('kontak')}\nJenis: ${f('jenis')}\n\nKronologi:\n${f('cerita')}`;
  location.href = 'mailto:anticybercrime.hacker.alliance@gmail.com?subject='
    + encodeURIComponent('Laporan: ' + f('jenis'))
    + '&body=' + encodeURIComponent(body);
};
