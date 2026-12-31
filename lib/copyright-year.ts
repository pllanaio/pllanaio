// Berlin is on CET (UTC+1) at every year boundary. Summer time never
// affects the year, so no time zone data needs to load during hydration.
export function berlinYear() {
  return new Date(Date.now() + 3_600_000).getUTCFullYear();
}

export function subscribeYear(update: () => void) {
  let timer: number;
  function schedule() {
    window.clearTimeout(timer);
    const next = Date.UTC(berlinYear() + 1, 0, 1, -1);
    // Long delays overflow the browser's signed 32-bit timeout.
    timer = window.setTimeout(refresh, Math.min(next - Date.now(), 2_147_483_647));
  }
  function refresh() {
    update();
    schedule();
  }
  schedule();
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  window.addEventListener("focus", refresh);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("pageshow", refresh);
    window.removeEventListener("focus", refresh);
  };
}
