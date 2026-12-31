const hearts = ['❤️','💕','💖','💗','🌸','🌷','💛'];
const bg = document.getElementById('heartsBg');

function createHeart() {
  const h = document.createElement('div');
  h.className = 'heart';
  h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  h.style.left = Math.random() * 100 + '%';
  h.style.fontSize = (15 + Math.random() * 20) + 'px';
  h.style.animationDuration = (6 + Math.random() * 6) + 's';
  bg.appendChild(h);
  setTimeout(() => h.remove(), 12000);
}
setInterval(createHeart, 400);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal, .promise-list li').forEach(el => observer.observe(el));

let musicStarted = false;
const audio = document.getElementById('bgMusic');
audio.volume = 0.3;

audio.play().then(() => {
  musicStarted = true;
}).catch(() => {
  function startMusicOnInteraction() {
    if (!musicStarted) {
      audio.play().then(() => {
        musicStarted = true;
      }).catch(err => {
        console.log("Не удалось запустить музыку:", err);
      });
    }
  }
  
  window.addEventListener('click', startMusicOnInteraction, { once: true });
  window.addEventListener('touchstart', startMusicOnInteraction, { once: true });
  window.addEventListener('scroll', startMusicOnInteraction, { once: true });
});