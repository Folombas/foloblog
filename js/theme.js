// Material Design 3 Theme Engine (без внешних битых зависимостей)
const SEEDS = {
  purple: { primary: '#6750A4', onPrimary: '#FFFFFF', pc: '#EADDFF', onPc: '#21005D', sc: '#E8DEF8', onSc: '#1D192B' },
  blue:   { primary: '#00658F', onPrimary: '#FFFFFF', pc: '#C4E7FF', onPc: '#001E2C', sc: '#CDE5FF', onSc: '#001D31' },
  green:  { primary: '#2E7D32', onPrimary: '#FFFFFF', pc: '#B7F1B5', onPc: '#002106', sc: '#A8F0B0', onSc: '#00210A' },
  orange: { primary: '#B85C00', onPrimary: '#FFFFFF', pc: '#FFDCC2', onPc: '#3B1A00', sc: '#FFDCC4', onSc: '#2E1500' }
};

export function applyTheme(seedName = 'purple', mode = 'light') {
  const s = SEEDS[seedName] || SEEDS.purple;
  const root = document.documentElement;
  root.style.setProperty('--md-sys-color-primary', s.primary);
  root.style.setProperty('--md-sys-color-on-primary', s.onPrimary);
  root.style.setProperty('--md-sys-color-primary-container', s.pc);
  root.style.setProperty('--md-sys-color-on-primary-container', s.onPc);
  root.style.setProperty('--md-sys-color-secondary-container', s.sc);
  root.style.setProperty('--md-sys-color-on-secondary-container', s.onSc);

  if (mode === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
  localStorage.setItem('md-seed', seedName);
  localStorage.setItem('md-mode', mode);
}

export function toggleDarkMode() {
  const current = localStorage.getItem('md-mode') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(localStorage.getItem('md-seed') || 'purple', next);
  updateThemeIcon(next);
}

export function setSeedColor(seedName) {
  const mode = localStorage.getItem('md-mode') || 'light';
  applyTheme(seedName, mode);
}

function updateThemeIcon(mode) {
  document.querySelectorAll('.theme-icon').forEach(el => {
    el.textContent = mode === 'dark' ? 'light_mode' : 'dark_mode';
  });
}

// Инициализация при загрузке
const savedSeed = localStorage.getItem('md-seed') || 'purple';
const savedMode = localStorage.getItem('md-mode') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedSeed, savedMode);

document.addEventListener('DOMContentLoaded', () => {
  updateThemeIcon(savedMode);
});
