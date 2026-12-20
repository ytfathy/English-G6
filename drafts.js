// One independent local snapshot per unfinished test. Keep the randomized
// questions and option order together with the answers, even across reloads.
const Drafts = (() => {
  let profile = "local";
  try { profile = document.cookie.match(/(?:^|;\s*)em_profile=([^;]+)/)?.[1] || profile; } catch {}
  const prefix = "iee-em-draft-v1:" + profile + ":";
  const failed = new Map();
  const warning = "Not saved. Browser storage is full or blocked. Keep this tab open.";
  const saved = "Saved in this browser";
  function read(route) {
    if (failed.has(route)) return failed.get(route);
    try {
      const d = JSON.parse(localStorage.getItem(prefix + route));
      if (d?.route === route && /^[\w-]+$/.test(route) && Array.isArray(d.state?.items) &&
          d.state.items.length && !d.state.done && !d.state.submitted) return d;
    } catch {}
    return null;
  }
  function save(route, title, state, count) {
    const draft = { route, title, state, count, updated: Date.now() };
    try {
      localStorage.setItem(prefix + route, JSON.stringify(draft));
      failed.delete(route);
    } catch { failed.set(route, draft); }
    const label = document.getElementById("draft-status");
    if (label) label.textContent = failed.has(route) ? warning : saved;
  }
  function remove(route) {
    failed.delete(route);
    try { localStorage.removeItem(prefix + route); } catch {}
  }
  function list() {
    const keys = new Set(failed.keys());
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith(prefix)) keys.add(key.slice(prefix.length));
      }
    } catch {}
    return [...keys].map(read).filter(Boolean).sort((a, b) => b.updated - a.updated);
  }
  function panel(esc) {
    const drafts = list();
    if (!drafts.length) return "";
    return `<section class="band" style="padding-block:16px"><div class="wrap panel">
      <h2>Unfinished tests</h2>
      ${drafts.map(d => `<div class="row" style="justify-content:space-between;margin-top:10px">
        <div><b>${esc(d.title)}</b><br><small>${esc(d.count)}/${d.state.items.length} answered · ${new Date(d.updated).toLocaleString()}
        ${failed.has(d.route) ? warning : ""}${d.state.end ? " · Timed test: deadline " + new Date(d.state.end).toLocaleString() : ""}</small></div>
        <a class="btn sm" href="#${d.route}">Resume test</a></div>`).join("")}
      </div></section>`;
  }
  function status(route) {
    return `<div class="row" style="margin-bottom:12px"><small id="draft-status" role="status">${failed.has(route) ? warning : saved}</small>
      <a class="btn ghost sm" href="#home">Exit test</a></div>`;
  }
  window.addEventListener("beforeunload", e => {
    if (failed.size) { e.preventDefault(); e.returnValue = ""; }
  });
  return { read, save, remove, list, panel, status };
})();
