const bgMusic = document.getElementById('bgMusic');
const playPauseBtn = document.getElementById('playPause');
const volumeSlider = document.getElementById('volume');

// Fade in autoplay (เบราว์เซอร์บางตัวบล็อก ต้องกดปุ่มก่อนถึงเล่นจริง)
bgMusic.volume = 0.0;
bgMusic.play().catch(() => {
  // ถ้า autoplay ถูกบล็อกก็ไม่เป็นไร
});

// Fade in
let fadeInterval = setInterval(() => {
  if (bgMusic.volume < 0.3) {
    bgMusic.volume = Math.min(bgMusic.volume + 0.01, 0.3);
  } else {
    clearInterval(fadeInterval);
  }
}, 200);

// Play/Pause toggle
playPauseBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    playPauseBtn.textContent = 'Pause';
  } else {
    bgMusic.pause();
    playPauseBtn.textContent = 'Play';
  }
});

// ปรับ volume
volumeSlider.addEventListener('input', () => {
  bgMusic.volume = volumeSlider.value;
});
