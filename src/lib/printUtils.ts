export function safePrint(): void {
  try {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  } catch (err) {
    console.warn('Safe print fallback triggered:', err);
  }
}
