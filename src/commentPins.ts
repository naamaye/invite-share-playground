export type CommentPin = {
  id: string;
  /** Horizontal position as % of the modal stage. */
  x: number;
  /** Vertical position as % of the modal stage. */
  y: number;
  /** Short label derived from the marked element. */
  label: string;
  text: string;
  createdAt: number;
  resolved?: boolean;
};

export function createCommentPin(
  partial: Omit<CommentPin, "id" | "createdAt" | "text"> & { text?: string }
): CommentPin {
  return {
    id: `pin-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
    text: partial.text ?? "",
    x: clampPercent(partial.x),
    y: clampPercent(partial.y),
    label: partial.label || "Element",
    resolved: partial.resolved,
  };
}

function clampPercent(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value * 10) / 10));
}

/** Best-effort label from the DOM node under a comment pin. */
export function labelFromElement(el: Element | null): string {
  if (!el || !(el instanceof HTMLElement)) return "Element";

  let node: HTMLElement | null = el;
  for (let i = 0; i < 8 && node; i += 1) {
    const aria = node.getAttribute("aria-label")?.trim();
    if (aria) return truncate(aria, 48);

    const title = node.getAttribute("title")?.trim();
    if (title) return truncate(title, 48);

    if (node.tagName === "BUTTON" || node.tagName === "A" || node.tagName === "LABEL") {
      const text = cleanText(node.innerText || node.textContent);
      if (text) return truncate(text, 48);
    }

    if (
      node.tagName === "H1" ||
      node.tagName === "H2" ||
      node.tagName === "H3" ||
      node.tagName === "P" ||
      node.tagName === "SPAN"
    ) {
      const text = cleanText(node.innerText || node.textContent);
      if (text && text.length <= 60) return truncate(text, 48);
    }

    node = node.parentElement;
  }

  const fallback = cleanText(el.innerText || el.textContent);
  return fallback ? truncate(fallback, 48) : "Element";
}

function cleanText(value: string | null | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1)}…`;
}
