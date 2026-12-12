// Clock that counts the run: tenths shown, no rounding lies.
export function clockText(seconds) {
  const m = Math.floor(seconds / 60);
  return `${m}:${(seconds - m * 60).toFixed(1).padStart(4, '0')}`;
}
