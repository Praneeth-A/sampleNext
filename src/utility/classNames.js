// Simple helper to combine class names conditionally
export function classNames(...values) {
  return values.filter(Boolean).join(" ");
}
