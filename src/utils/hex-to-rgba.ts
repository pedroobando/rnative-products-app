/**
 * Convierte un color hexadecimal (#RGB / #RRGGBB) a rgba() con la transparencia indicada.
 * Si el color no es un hex válido, se devuelve tal cual.
 */
export const hexToRgba = (hex: string, alpha = 1): string => {
  const normalized = hex.replace('#', '').trim();

  const isValid = /^(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(normalized);
  if (!isValid) return hex;

  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((char) => char + char)
          .join('')
      : normalized;

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
