/** True when text still contains a visible placeholder such as "[FUEL POLICY]" or "[CONFIRM: ...]". */
export function hasPlaceholder(text: string): boolean {
  return /\[[A-Z][^\]]*\]/.test(text);
}
