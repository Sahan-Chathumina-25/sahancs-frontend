/**
 * Coordinated body scroll lock.
 *
 * Several components (preloader, mobile menu, screenshot lightbox) lock page
 * scrolling at the same time. A naive save/restore per component clobbers the
 * saved value — e.g. a lightbox opened during the preloader captures
 * `overflow: hidden` as its "previous" value and leaks it on close. A shared
 * counter keeps the original value until the last holder releases it.
 */
let holds = 0;
let savedOverflow = "";

export function lockBodyScroll(): void {
  if (holds === 0) savedOverflow = document.body.style.overflow;
  holds += 1;
  document.body.style.overflow = "hidden";
}

export function unlockBodyScroll(): void {
  if (holds === 0) return;
  holds -= 1;
  if (holds === 0) document.body.style.overflow = savedOverflow;
}
