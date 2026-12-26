/**
 * Coordinated body scroll lock.
 *
 * Several components (preloader, mobile menu, screenshot lightbox) lock page
 * scrolling at the same time. A naive save/restore per component clobbers the
 * saved value — e.g. a lightbox opened during the preloader captures
 * `overflow: hidden` as its "previous" value and leaks it on close. A shared
 * counter keeps the original state until the last holder releases it.
 *
 * The lock pins the body with `position: fixed` instead of hiding the
 * scrollbar via `overflow: hidden`. Hiding the scrollbar widens the viewport,
 * which shifts fixed and centered content sideways — a visible jump the moment
 * the preloader releases the lock. With `html { overflow-y: scroll }` the
 * scrollbar lane never changes width, and a fixed body (no scroll range)
 * stops the page from scrolling just as firmly.
 */
let holds = 0;
let savedPosition = "";
let savedTop = "";
let savedWidth = "";
let scrollY = 0;
let lockedPath = "";

export function lockBodyScroll(): void {
  if (holds === 0) {
    scrollY = window.scrollY;
    lockedPath = location.pathname;
    const style = document.body.style;
    savedPosition = style.position;
    savedTop = style.top;
    savedWidth = style.width;
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.width = "100%";
  }
  holds += 1;
}

export function unlockBodyScroll(): void {
  if (holds === 0) return;
  holds -= 1;
  if (holds === 0) {
    const style = document.body.style;
    style.position = savedPosition;
    style.top = savedTop;
    style.width = savedWidth;
    // Restore where the page was before the lock — but only if we are still
    // on the same page: after client-side navigation the router owns the
    // scroll position (new pages start at the top) and must not be overridden.
    if (location.pathname === lockedPath) {
      // Instant so the site-wide `scroll-behavior: smooth` doesn't animate it.
      window.scrollTo({ top: scrollY, behavior: "instant" });
    }
  }
}
