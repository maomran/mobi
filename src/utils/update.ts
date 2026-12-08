// Home-screen apps on iPhone resume from memory and keep cached pages, so they
// rarely pick up a new deploy on their own. Check version.json (never cached)
// on launch and whenever the app comes back to the screen; if a newer build is
// live, reload from a fresh URL so iOS can't serve the old page.
declare const __BUILD_ID__: string;

let checking = false;

async function check() {
  if (checking || import.meta.env.DEV) return;
  checking = true;
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const { id } = (await res.json()) as { id?: string };
    if (!id || id === __BUILD_ID__) return;
    // Only try once per new version, in case the server is still catching up.
    if (sessionStorage.getItem("mobi:updating") === id) return;
    sessionStorage.setItem("mobi:updating", id);
    location.replace(`${location.pathname}?v=${id}`);
  } catch {
    // offline — keep using the current version
  } finally {
    checking = false;
  }
}

export function watchForUpdates() {
  check();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") check();
  });
  window.addEventListener("pageshow", (e) => {
    if ((e as PageTransitionEvent).persisted) check();
  });
}
