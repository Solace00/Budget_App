export function useCurrentMonth() {
  return new Date().toISOString().slice(0, 7)
}
