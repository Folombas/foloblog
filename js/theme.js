// Material Design 3 Theme Engine for FoloBlog
const PALETTES = {
  purple: {
    light: { primary: '#6750A4', onPrimary: '#FFFFFF', pc: '#EADDFF', onPc: '#21005D', sc: '#E8DEF8', onSc: '#1D192B' },
    dark:  { primary: '#D0BCFF', onPrimary: '#381E72', pc: '#4F378B', onPc: '#EADDFF', sc: '#4A4458', onSc: '#E8DEF8' }
  },
  blue: {
    light: { primary: '#00658F', onPrimary: '#FFFFFF', pc: '#C4E7FF', onPc: '#001E2C', sc: '#CDE5FF', onSc: '#001D31' },
    dark:  { primary: '#84CFFF', onPrimary: '#00344C', pc: '#004C6D', onPc: '#C4E7FF', sc: '#004D67', onSc: '#CDE5FF' }
  },
  green: {
    light: { primary: '#2E7D32', onPrimary: '#FFFFFF', pc: '#B7F1B5', onPc: '#002106', sc: '#A8F0B0', onSc: '#00210A' },
    dark:  { primary: '#9BD49B', onPrimary: '#00390B', pc: '#14521B', onPc: '#B7F1B5', sc: '#1E5222', onSc: '#A8F0B0' }
  },
  orange: {
    light: { primary: '#B85C00', onPrimary: '#FFFFFF', pc: '#FFDCC2', onPc: '#3B1A00', sc: '#FFDCC4', onSc: '#2E1500' },
    dark:  { primary: '#FFB77C', onPrimary: '#5E3000', pc: '#7E4500', onPc: '#FFDCC2', sc: '#6E3900', onSc: '#FFDCC4' }
  },
  teal: {
    light: { primary: '#006A6A', onPrimary: '#FFFFFF', pc: '#9CF1EF', onPc: '#002020', sc: '#9CF1EF', onSc: '#002020' },
    dark:  { primary: '#80D5D3', onPrimary: '#003737', pc: '#004F4F', onPc: '#9CF1EF', sc: '#004F4F', onSc: '#9CF1EF' }
  },
  rose: {
    light: { primary: '#B32755', onPrimary: '#FFFFFF', pc: '#FFD9E1', onPc: '#3F0018', sc: '#FFD9E1', onSc: '#3F0018' },
    dark:  { primary: '#FFB1C5', onPrimary: '#65002B', pc: '#8E003F', onPc: '#FFD9E1', sc: '#8E003F', onSc: '#FFD9E1' }
  }
};

export function applyTheme(seedName = 'purple', mode = 'light') {
  const seed = PALETTES[seedName] || PALETTES.purple;
  const p = mode === 'dark' ? seed.dark : seed.light;
  const root = document.documentElement;

  root.style.setProperty('--md-sys-color-primary', p.primary);
  root.style.setProperty('--md-sys-color-on-primary', p.onPrimary);
  root.style.setProperty('--md-sys-color-primary-container', p.pc);
  root.style.setProperty('--md-sys-color-on-primary-container', p.onPc);
  root.style.setProperty('--md-sys-color-secondary-container', p.sc);
  root.style.setProperty('--md-sys-color-on-secondary-container', p.onSc);

  if (mode === 'dark') root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');

  localStorage.setItem('md-seed', seedName);
  localStorage.setItem('md-mode', mode);

  updateChipStates(seedName);
  updateThemeIcons(mode);
}

export function toggleDarkMode() {
  const current = localStorage.getItem('md-mode') || 'light';
  applyTheme(localStorage.getItem('md-seed') || 'purple', current === 'dark' ? 'light' : 'dark');
}

export function setSeedColor(seedName) {
  applyTheme(seedName, localStorage.getItem('md-mode') || 'light');
}

function updateChipStates(seedName) {
  document.querySelectorAll('[data-seed]').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.seed === seedName);
  });
}

function updateThemeIcons(mode) {
  document.querySelectorAll('.theme-icon').forEach(el => {
    el.textContent = mode === 'dark' ? 'light_mode' : 'dark_mode';
  });
}

// Init on load
const savedSeed = localStorage.getItem('md-seed') || 'purple';
const savedMode = localStorage.getItem('md-mode') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedSeed, savedMode);

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(savedSeed, savedMode);
});
