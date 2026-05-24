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

  // Consume immediately so a later interrupted reload doesn't re-trigger.
  clearAll();

  const target = savedYStr ? Number(savedYStr) : NaN;
  const hasY = Number.isFinite(target) && target > 0;
  const start = performance.now();
  const TIMEOUT_MS = 8000;

  let rafId = 0;
  let cancelled = false;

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
    if (hasY && reachedTarget && landed) return;
    if (elapsed > TIMEOUT_MS) {
      // Exact-y restoration failed — fall back to the saved section anchor.
      if (!landed) fallbackToSection();
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);

  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
  };
}
