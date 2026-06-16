/**
 * Subthread-return scroll restoration.
 *
 * Flow:
 *   1. Main page → user clicks "Enter subthread" → saveMainThreadPosition()
 *      records scrollY + a section id (and optional panel id) so we have a
 *      backup anchor if exact-y restoration fails.
 *   2. Subthread → user clicks "Return to main thread" → markReturnToMain()
 *      sets a flag and the router navigates to "/".
 *   3. MainStoryPage mounts → restoreMainThreadPosition() reads the flag,
 *      sets scroll-position back to the saved Y once the document is tall
 *      enough (images load asynchronously, so we retry on rAF), and falls
 *      back to scrolling the saved section into view if exact-y fails.
 *
 * Normal navigation (logo click, "Main Thread" nav) does NOT set the flag,
 * so it lands at the top — only "Return to main thread" restores.
 */

const KEYS = {
  flag: "returnToMainThread",
  scrollY: "mainThreadScrollY",
  sectionId: "mainThreadSectionId",
  panelId: "mainThreadPanelId",
} as const;

export function saveMainThreadPosition(
  sectionId: string,
  panelId?: string,
): void {
  try {
    sessionStorage.setItem(KEYS.scrollY, String(window.scrollY));
    sessionStorage.setItem(KEYS.sectionId, sectionId);
    sessionStorage.setItem(KEYS.panelId, panelId ?? "");
  } catch {
    /* sessionStorage may be unavailable; degrade silently */
  }
}

export function markReturnToMain(): void {
  try {
    sessionStorage.setItem(KEYS.flag, "true");
  } catch {
    /* ignore */
  }
}

function clearAll(): void {
  try {
    sessionStorage.removeItem(KEYS.flag);
    sessionStorage.removeItem(KEYS.scrollY);
    sessionStorage.removeItem(KEYS.sectionId);
    sessionStorage.removeItem(KEYS.panelId);
  } catch {
    /* ignore */
  }
}

/**
 * Call once on MainStoryPage mount. Returns a cleanup function.
 * No-op unless the user explicitly returned from a subthread.
 *
 * Restoration is INSTANT, not animated. The global `html { scroll-behavior:
 * smooth }` would otherwise animate every programmatic scrollTo — even with
 * `behavior: "auto"` — so we toggle an override class for the duration of
 * the restore. The class also hides the body so the reader never sees the
 * page sitting at scrollY=0 before we jump.
 */
export function restoreMainThreadPosition(): () => void {
  let flag: string | null = null;
  let savedYStr: string | null = null;
  let savedSection: string | null = null;
  try {
    flag = sessionStorage.getItem(KEYS.flag);
    savedYStr = sessionStorage.getItem(KEYS.scrollY);
    savedSection = sessionStorage.getItem(KEYS.sectionId);
  } catch {
    return () => {};
  }
  if (flag !== "true") return () => {};

  // Consume immediately so an interrupted reload doesn't re-trigger.
  clearAll();

  const target = savedYStr ? Number(savedYStr) : NaN;
  const hasY = Number.isFinite(target) && target > 0;
  const start = performance.now();
  // Once exact-Y restoration has been waiting this long (lazy images above
  // the target are still loading and shifting layout), stop waiting and land
  // on the saved section anchor instead — close enough, and far quicker.
  const FAST_ANCHOR_MS = 600;
  // Hard cap so the page is never hidden for an extended time.
  const TIMEOUT_MS = 2500;
  const root = document.documentElement;

  // Begin restoration: disable smooth-scroll + hide paint immediately.
  root.classList.add("is-restoring-scroll");

  let rafId = 0;
  let cancelled = false;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    root.classList.remove("is-restoring-scroll");
  };

  const fallbackToSection = () => {
    if (!savedSection) return;
    const el = document.getElementById(savedSection);
    if (el) {
      el.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };

  const tick = () => {
    if (cancelled) return;
    const maxY =
      document.documentElement.scrollHeight - window.innerHeight;
    if (hasY) {
      window.scrollTo({ top: target, left: 0, behavior: "auto" });
    }
    const elapsed = performance.now() - start;
    const reachedTarget = maxY >= target - 2;
    const landed = hasY && Math.abs(window.scrollY - target) <= 2;
    if (hasY && reachedTarget && landed) {
      finish();
      return;
    }
    // Exact-Y is still blocked (document not tall enough / images loading).
    // After a short grace period, accept the section anchor and reveal now
    // rather than keeping the reader on a hidden page.
    if (elapsed > FAST_ANCHOR_MS && savedSection) {
      const el = document.getElementById(savedSection);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        finish();
        return;
      }
    }
    if (elapsed > TIMEOUT_MS) {
      if (!landed) fallbackToSection();
      finish();
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);

  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
    finish();
  };
}
