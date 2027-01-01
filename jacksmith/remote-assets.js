/*
 * remote-assets.js
 * ----------------
 * Fetches the game's assets (everything under "Game Files/", the fonts in
 * "AIR-Runtime/fonts/" and the Ruffle .wasm files in
 * "AIR-Runtime/vendor/ruffle/") from the GitHub repo
 * https://github.com/Bigbopperbops/jacksmith at runtime:
 *
 *   1. https://raw.githubusercontent.com/Bigbopperbops/jacksmith/main/
 *   2. https://cdn.jsdelivr.net/gh/Bigbopperbops/jacksmith@main/
 *   3. the local "Game Files/" copy (last fallback, e.g. offline)
 *
 * Load this script before ruffle-loader.js, air-fs.js and script.js. Requests
 * made with fetch() are rewritten here; air-fs.js asks window.ASSETS for the
 * candidate URLs of its synchronous XHR reads.
 */

(function () {
  "use strict";

  const REPO = "Bigbopperbops/jacksmith";
  const BRANCH = "main";
  const REMOTE_BASES = [
    "https://raw.githubusercontent.com/" + REPO + "/" + BRANCH + "/",
    "https://cdn.jsdelivr.net/gh/" + REPO + "@" + BRANCH + "/",
  ];
  const ASSET_DIRS = ["Game Files/", "AIR-Runtime/fonts/", "AIR-Runtime/vendor/ruffle/"];
  const pageDir = new URL(".", document.baseURI);
  const basePath = decodeURIComponent(pageDir.pathname);

  /**
   * The repo-relative path for a local asset URL, e.g.
   * "Game Files/Data/assets/Main.assets", or null when the URL is not an asset.
   */
  function assetPath(url) {
    try {
      const abs = new URL(String(url), document.baseURI);
      if (abs.origin !== pageDir.origin) return null;
      const path = decodeURIComponent(abs.pathname);
      if (!path.startsWith(basePath)) return null;
      const rel = path.slice(basePath.length);
      const lower = rel.toLowerCase();
      return ASSET_DIRS.some((dir) => lower.startsWith(dir.toLowerCase())) ? rel : null;
    } catch (e) {
      return null;
    }
  }

  function encodePath(rel) {
    return rel.split("/").map(encodeURIComponent).join("/");
  }

  function localUrl(url) {
    return new URL(String(url), document.baseURI).href;
  }

  // Base that worked last time, per asset path, so later requests skip dead hosts.
  const preferred = new Map();

  /** URLs to try for an asset, in order: remote hosts first, local file last. */
  function candidates(url) {
    const rel = assetPath(url);
    if (!rel) return [localUrl(url)];
    const encoded = encodePath(rel);
    const bases = REMOTE_BASES.slice();
    // Fonts, .wasm and .js need their real Content-Type (raw serves them as
    // octet-stream / text/plain, which browsers block), so jsDelivr goes first.
    if (/\.(ttf|wasm|js)$/i.test(rel)) bases.reverse();
    const known = preferred.get(rel);
    if (known && bases.includes(known)) {
      bases.splice(bases.indexOf(known), 1);
      bases.unshift(known);
    }
    return bases.map((b) => b + encoded).concat(localUrl(url));
  }

  // Track requests made with fetch() (script.js, ruffle-loader.js, Ruffle).
  const realFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    const rawUrl = typeof input === "string" ? input : (input && input.url) || "";
    const rel = rawUrl ? assetPath(rawUrl) : null;
    if (!rel) return realFetch(input, init);

    const own = localUrl(rawUrl);
    let lastResponse = null;
    let lastError = null;

    for (const candidate of candidates(rawUrl)) {
      try {
        const res = await realFetch(candidate, init);
        if (res.ok) {
          if (candidate !== own) {
            const encoded = encodePath(rel);
            preferred.set(rel, candidate.slice(0, candidate.length - encoded.length));
          }
          // Keep the page's own URL: Ruffle picks the movie's sandbox from it
          // and relative chapter loads resolve next to the main file.
          try {
            Object.defineProperty(res, "url", { value: own });
          } catch (e) { /* not definable here */ }
          return res;
        }
        lastResponse = res;
      } catch (err) {
        lastError = err;
      }
    }
    if (lastResponse) return lastResponse;
    throw lastError || new Error("Could not fetch " + rel);
  };

  window.ASSETS = {
    repo: REPO,
    branch: BRANCH,
    remoteBases: REMOTE_BASES.slice(),
    assetPath,
    candidates,
  };
})();
