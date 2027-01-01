/*
 * asset-source.js - where the game's assets are fetched from.
 *
 * The assets live in the GitHub repo Bigbopperbops/papas-mocharia (branch main).
 * They are fetched from GitHub's raw file host first, then from jsDelivr's
 * GitHub CDN, and finally from the local files next to the page.
 *
 * Load this script before the other page scripts.
 */
(function () {
  const REPO = "Bigbopperbops/papas-mocharia";
  const BRANCH = "main";
  const RAW_BASE = "https://raw.githubusercontent.com/" + REPO + "/" + BRANCH + "/";
  const CDN_BASE = "https://cdn.jsdelivr.net/gh/" + REPO + "@" + BRANCH + "/";

  function encodePath(path) {
    return String(path).split("/").map(encodeURIComponent).join("/");
  }

  function rawUrl(path) { return RAW_BASE + encodePath(path); }
  function cdnUrl(path) { return CDN_BASE + encodePath(path); }
  function urls(path) { return [rawUrl(path), cdnUrl(path)]; }

  // Keep the real fetch; ruffle-loader.js wraps window.fetch later.
  const nativeFetch = window.fetch.bind(window);

  async function fetchFirst(path, init) {
    let lastError = null;
    const candidates = urls(path).concat([path]);
    for (const url of candidates) {
      try {
        const res = await nativeFetch(url, init);
        if (res.ok) return res;
        lastError = new Error(url + " answered " + res.status);
      } catch (e) {
        lastError = e;
      }
    }
    throw lastError || new Error("Could not fetch " + path);
  }

  window.ASSET_SOURCE = {
    repo: REPO,
    branch: BRANCH,
    RAW_BASE: RAW_BASE,
    CDN_BASE: CDN_BASE,
    rawUrl: rawUrl,
    cdnUrl: cdnUrl,
    urls: urls,
    fetch: fetchFirst,
    nativeFetch: nativeFetch,
  };
})();
