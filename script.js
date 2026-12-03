const layer = document.querySelector('#hearts');
const button = document.querySelector('#surprise');
const message = document.querySelector('#message');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function floatingHeart() {
  if (reduced.matches || document.hidden) return;
  const heart = document.createElement('span');
  heart.className = 'floating';
  heart.textContent = Math.random() > .5 ? '♥' : '♡';
  heart.style.left = `${Math.random()*100}%`;
  heart.style.fontSize = `${12+Math.random()*25}px`;
  heart.style.setProperty('--duration', `${6+Math.random()*6}s`);
  heart.style.setProperty('--drift', `${Math.random()*100-50}px`);
  layer.append(heart);
  heart.addEventListener('animationend', () => heart.remove(), {once:true});
  setTimeout(() => heart.remove(), 13000);
}
setInterval(floatingHeart, 450);
button.addEventListener('click', () => {
  message.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  button.textContent = 'Siempre tú ♡';
  if (reduced.matches) return;
  const rect = button.getBoundingClientRect();
  for(let i=0;i<28;i++) {
    const heart = document.createElement('span');
    heart.className = 'burst'; heart.textContent = '♥'; heart.setAttribute('aria-hidden','true');
    heart.style.left = `${rect.left+rect.width/2}px`;
    heart.style.top = `${rect.top+rect.height/2}px`;
    heart.style.fontSize = `${12+Math.random()*20}px`;
    const angle = Math.random()*Math.PI*2, distance = 60+Math.random()*180;
    heart.style.setProperty('--x', `${Math.cos(angle)*distance}px`);
    heart.style.setProperty('--y', `${Math.sin(angle)*distance}px`);
    document.body.append(heart);
    setTimeout(() => heart.remove(), 1500);
  }
});


const audio = document.querySelector('#music');
const track = document.querySelector('#track');
const toggle = document.querySelector('#music-toggle');
const status = document.querySelector('#music-status');
const volume = document.querySelector('#volume');
audio.volume = Number(volume.value);
function update() {
  toggle.textContent = audio.paused ? '▶ Reproducir canción' : 'Ⅱ Pausar canción';
}
async function play() {
  try { await audio.play(); status.textContent = '♫ ' + track.selectedOptions[0].textContent; }
  catch (e) { if(e.name !== 'AbortError') status.textContent = 'No se pudo reproducir. Intenta nuevamente.'; }
  update();
}
toggle.addEventListener('click', () => { if(audio.paused) play(); else audio.pause(); });
track.addEventListener('change', () => { audio.pause(); audio.src = track.value; audio.load(); play(); });
volume.addEventListener('input', () => { audio.volume = Number(volume.value); });
audio.addEventListener('play', update);
audio.addEventListener('pause', update);
audio.addEventListener('error', () => { status.textContent = 'No se pudo cargar el audio.'; update(); });
