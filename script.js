// Rotate hero track
const nowTrack = document.getElementById('nowTrack');
const tracks = ['Nimfahamishe - Episode 12', 'Morning Vibes - Live', 'Business Booster - Guest: Bozzy Bizzy'];
let idx = 0;
function rotateTrack() {
  nowTrack.textContent = tracks[idx % tracks.length];
  idx++;
}
rotateTrack();
setInterval(rotateTrack, 6000);

// Hero Slideshow
const slides = document.querySelectorAll('.hero-slideshow .slide');
let currentSlide = 0;
function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}
setInterval(nextSlide, 4000);

// Navigation toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('site-nav');
navToggle?.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// Audio Player
const audio = document.getElementById('audio');
const playBtn = document.getElementById('playPause');
const stopBtn = document.getElementById('stopBtn');
const vol = document.getElementById('volume');
const btnPlay = document.getElementById('btnPlay');

function updatePlayLabel() {
  if (!playBtn) return;
  playBtn.textContent = audio?.paused ? 'Play' : 'Pause';
}

playBtn?.addEventListener('click', () => {
  if (audio.paused) audio.play().catch(console.warn);
  else audio.pause();
  updatePlayLabel();
});

btnPlay?.addEventListener('click', () => {
  document.getElementById('player')?.scrollIntoView({ behavior: 'smooth' });
  if (audio.paused) audio.play().catch(console.warn);
  updatePlayLabel();
});

stopBtn?.addEventListener('click', () => {
  audio.pause();
  audio.currentTime = 0;
  updatePlayLabel();
});

vol?.addEventListener('input', () => {
  audio.volume = Number(vol.value);
});

// Footer Year
document.getElementById('year').textContent = new Date().getFullYear();

// Play Episode Buttons
document.querySelectorAll(".card").forEach(card => {
  const playBtn = card.querySelector(".play-episode");
  const thumbnail = card.querySelector(".thumbnail");
  const video = card.querySelector(".localVideo");
  const youtubeEmbed = card.querySelector(".youtubeEmbed");

  playBtn?.addEventListener("click", e => {
    e.preventDefault();
    if (thumbnail) thumbnail.style.display = "none";
    if (video) {
      video.style.display = "block";
      if (youtubeEmbed) youtubeEmbed.style.display = "none";
      video.play().catch(console.warn);
    } else if (youtubeEmbed) {
      youtubeEmbed.style.display = "block";
    }
  });
});

// -----------------------
// Auto-generate thumbnail
// -----------------------
document.querySelectorAll(".localVideo").forEach(video => {
  video.addEventListener("loadeddata", () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");

      // Chora frame ya mwanzo
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Badilisha kuwa poster
      const thumbnail = canvas.toDataURL("image/jpeg");
      video.setAttribute("poster", thumbnail);
    } catch (err) {
      console.warn("Thumbnail generation failed:", err);
    }
  }, { once: true });
});