export function formatGreeting(name) {
  const trimmed = name?.trim() || "there";
  return `Welcome, ${trimmed}`;
}
