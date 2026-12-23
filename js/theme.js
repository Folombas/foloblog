import { applyDynamicColor } from 'https://esm.run/@aphrody/m3-tokens/dynamic-color';

// Применяем динамический цвет при загрузке страницы
const savedSeed = localStorage.getItem('md-seed-color') || '#6750A4';
const savedDark = localStorage.getItem('md-dark-mode') === 'true';

applyDynamicColor(savedSeed, {
  dark: savedDark || matchMedia('(prefers-color-scheme: dark)').matches,
});

// Экспортируем функции для использования в других скриптах
export function setSeedColor(hex) {
  localStorage.setItem('md-seed-color', hex);
  applyDynamicColor(hex, { dark: localStorage.getItem('md-dark-mode') === 'true' });
}

export function toggleDarkMode() {
  const isDark = localStorage.getItem('md-dark-mode') === 'true';
  localStorage.setItem('md-dark-mode', String(!isDark));
  applyDynamicColor(localStorage.getItem('md-seed-color') || '#6750A4', { dark: !isDark });
}
