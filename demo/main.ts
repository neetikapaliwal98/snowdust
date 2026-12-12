import { snowGlobe } from 'snowdust';

const stage = document.getElementById('stage') as HTMLElement;

// ── the one line the reel is about ───────────────────────────────────────────
const globe = snowGlobe({ container: stage, count: 90, size: [6, 20] });

// copy button
const copyBtn = document.getElementById('copy') as HTMLButtonElement;
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('npm install snowdust');
    copyBtn.textContent = 'Copied!';
  } catch {
    copyBtn.textContent = 'Press Ctrl+C';
  }
  setTimeout(() => (copyBtn.textContent = 'Copy'), 1600);
});

// ── demo-only keys ───────────────────────────────────────────────────────────
// F = 16:9 stage + fullscreen (for screen recording). S = shake from the keyboard.
const toggleStage = () => {
  const on = !document.body.classList.contains('stage');
  document.body.classList.toggle('stage', on);
  if (on) document.documentElement.requestFullscreen?.().catch(() => {});
  else if (document.fullscreenElement) document.exitFullscreen();
};
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) document.body.classList.remove('stage');
});
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'f') toggleStage();
  else if (k === 's') globe.shake(1);
});
