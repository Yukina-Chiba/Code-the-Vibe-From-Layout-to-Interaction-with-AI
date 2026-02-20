// script.js

// DOM elements
const toggleTrack = document.getElementById('themeToggle');
const body = document.body;
const knob = document.getElementById('toggleKnob');

// helper: apply theme and sync knob emoji + ARIA
function setTheme(isDark) {
  if (isDark) {
    body.classList.add('dark');
    knob.textContent = '☀️';    // sun icon indicates "switch to light"
  } else {
    body.classList.remove('dark');
    knob.textContent = '🌙';    // moon icon indicates "switch to dark"
  }
  // update ARIA checked state
  toggleTrack.setAttribute('aria-checked', isDark);
  // store in localStorage
  localStorage.setItem('lumen-theme', isDark ? 'dark' : 'light');
}

// init theme from localStorage or system preference
const stored = localStorage.getItem('lumen-theme');
if (stored === 'dark') {
  setTheme(true);
} else if (stored === 'light') {
  setTheme(false);
} else {
  // no stored → check system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(prefersDark);
}

// click toggle
toggleTrack.addEventListener('click', (e) => {
  e.preventDefault();
  const isDarkNow = body.classList.contains('dark');
  setTheme(!isDarkNow);
});

// keyboard (Enter / Space)
toggleTrack.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleTrack.click();
  }
});

// Optional: subtle hover glow sync (just for fun) - no action needed

// (No extra JS needed for animations – all in CSS)

// tiny extra: ensure toggle knob stays in sync if class changed outside (just in case)
// but we already control it via setTheme.