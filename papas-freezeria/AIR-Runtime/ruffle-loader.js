/*
 * AIR-Runtime / ruffle-loader.js
 * -------------------------------
 * Creates the Ruffle player and loads a SWF into it.
 *
 * The engine is a patched build of Ruffle (https://ruffle.rs) vendored in
 * vendor/ruffle/ - see AIR-Runtime/README.md and ruffle-patches/ for what was
 * changed and how to rebuild it. Stock Ruffle cannot run this game: it runs out
 * of WebAssembly memory while loading, and its AIR file classes are empty stubs.
 *
 * Also tracks download progress of every .swf Ruffle fetches (the hub movie and
 * the three chapter files it loads itself), so the page can show a progress bar.
 */

(function () {
  // Ruffle (engine, wasm, fonts) loads from the remote repo copy of AIR-Runtime/.
  // raw.githubusercontent.com is tried first; cdn.jsdelivr.net is the fallback.
  const RUNTIME_SOURCES = [
    "https://raw.githubusercontent.com/Bigbopperbops/papa-freezeria/main/",
    "https://cdn.jsdelivr.net/gh/Bigbopperbops/papa-freezeria@main/",
  ];
  window.AIRRuntime = window.AIRRuntime || {};
  window.AIRRuntime.runtimeSources = RUNTIME_SOURCES;

  const RUFFLE_SOURCES = RUNTIME_SOURCES.map(
    (root) => root + "AIR-Runtime/vendor/ruffle/ruffle.js"
  );

  // Ruffle can't see installed fonts on the web; these metric-compatible open
  // fonts (SIL OFL, see fonts/) stand in for Flash's generic _sans/_serif.
  const FONT_SOURCES = [
    "LiberationSans-Regular.ttf",
    "LiberationSans-Bold.ttf",
    "LiberationSerif-Regular.ttf",
    "LiberationSerif-Bold.ttf",
  ].map((f) => RUNTIME_SOURCES[0] + "AIR-Runtime/fonts/" + f);

  // ---- download progress ---------------------------------------------------
  // Ruffle's WebAssembly fetches through window.fetch, looked up at call time,
  // so wrapping it here sees every SWF request - including the chapter files
  // the game loads with its own Loader objects.
  const downloads = new Map(); // url -> { loaded, total, done }
  let progressListener = null;

  function reportProgress() {
    if (!progressListener) return;
    let loaded = 0, total = 0, active = 0;
    downloads.forEach((d) => {
      loaded += d.loaded;
      total += d.total || d.loaded;
      if (!d.done) active++;
    });
    progressListener({ loaded, total, active, files: downloads.size });
  }

  // ---- SWF byte patches -----------------------------------------------------
  // A games.json entry may list "patches": [{ file, offset, hex }]. Each patch
  // replaces bytes at offset (in the uncompressed SWF body, after the 8-byte
  // header) of the named file, in memory. This lets a game start without
  // editing the original game files on disk.
  window.AIRRuntime = window.AIRRuntime || {};
  window.AIRRuntime.swfPatches = window.AIRRuntime.swfPatches || [];

  function hexToBytes(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }

  async function patchSwfResponse(response, url) {
    const patches = window.AIRRuntime.swfPatches;
    if (!patches || !patches.length || !response.ok || !response.body) return response;
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(url, document.baseURI).pathname).toLowerCase();
    } catch (e) {
      return response;
    }
    const hits = patches.filter((p) => p && p.file && (pathname === p.file.toLowerCase() || pathname.endsWith("/" + p.file.toLowerCase())));
    if (!hits.length) return response;

    const raw = new Uint8Array(await response.arrayBuffer());
    const sig = String.fromCharCode(raw[0], raw[1], raw[2]);
    let body;
    if (sig === "CWS") {
      body = new Uint8Array(await new Response(new Blob([raw.subarray(8)]).stream()
        .pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());
    } else if (sig === "FWS") {
      body = raw.slice(8);
    } else {
      return response;
    }
    for (const p of hits) body.set(hexToBytes(p.hex), p.offset);
    // The patched body has the same size, so the "uncompressed length" header
    // stays valid; deflate it again in SWF (zlib) format.
    const comp = new Uint8Array(await new Response(new Blob([body]).stream()
      .pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
    const out = new Uint8Array(8 + comp.length);
    out.set(raw.subarray(0, 8), 0);
    out.set(comp, 8);
    const patched = new Response(out, { status: response.status, statusText: response.statusText, headers: response.headers });
    try {
      Object.defineProperty(patched, "url", { value: response.url });
    } catch (e) { /* not definable here */ }
    return patched;
  }

  const realFetch = window.fetch.bind(window);

  // ---- asset source fallback -------------------------------------------------
  // Requests for the remote repo root (Ruffle wasm, fonts, and the Game Files/
  // assets) are retried on the other roots if the first root fails. This covers
  // the main movie, the files listed in games.json, and anything Ruffle resolves
  // against the movie's base URL (e.g. Player.swf).
  async function fetchFromSources(input, init) {
    let href;
    try {
      href = new URL(typeof input === "string" ? input : input.url, document.baseURI).href;
    } catch (e) {
      href = "";
    }
    const sources = window.AIRRuntime.runtimeSources || [];
    let urls = null;
    if (href && sources.length > 1) {
      const base = new URL(sources[0], document.baseURI).href;
      const baseDecoded = decodeURI(base);
      const hrefDecoded = decodeURI(href);
      let rest = null;
      if (href.startsWith(base)) rest = href.slice(base.length);
      else if (hrefDecoded.startsWith(baseDecoded)) rest = hrefDecoded.slice(baseDecoded.length);
      if (rest !== null) {
        const order = sources.slice(1).concat(sources[0]);
        urls = [href].concat(order.map((s) => new URL(s, document.baseURI).href + rest));
      }
    }
    if (!urls) return realFetch(input, init);
    let lastError = null;
    for (const u of urls) {
      if (init && init.signal && init.signal.aborted) break;
      try {
        const res = await realFetch(u, init);
        if (res.ok) return res;
        if (u === urls[urls.length - 1]) return res;
      } catch (err) {
        lastError = err;
      }
    }
    if (lastError) throw lastError;
    return realFetch(urls[0], init);
  }

  window.fetch = async function (input, init) {
    let response = await fetchFromSources(input, init);
    const url = typeof input === "string" ? input : (input && input.url) || "";
    response = await patchSwfResponse(response, url);
    // .swf files, and .assets files (renamed SWFs, e.g. Flipline Deluxe games).
    if (!/\.(swf|assets)(\?|#|$)/i.test(url) || !response.body || !response.ok) return response;

    const entry = { loaded: 0, total: Number(response.headers.get("content-length")) || 0, done: false };
    downloads.set(url, entry);
    reportProgress();
    const counter = new TransformStream({
      transform(chunk, controller) {
        entry.loaded += chunk.byteLength;
        reportProgress();
        controller.enqueue(chunk);
      },
      flush() {
        entry.done = true;
        reportProgress();
      },
    });
    const wrapped = new Response(response.body.pipeThrough(counter), {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
    // A new Response has an empty URL. Ruffle reads the URL to pick the movie's
    // sandbox (needed for SharedObject saves), so keep the original one.
    try {
      Object.defineProperty(wrapped, "url", { value: response.url });
    } catch (e) { /* not definable here */ }
    return wrapped;
  };

  // ---- audio unlock -----------------------------------------------------------
  // Browsers keep audio suspended until the first click, and this game's intro is
  // synced to streamed audio, so it waits on a black frame until then. Keep hold
  // of the AudioContext(s) Ruffle creates so the page can resume them from its
  // own "click to start" prompt without passing that click to the game.
  const audioContexts = [];
  const NativeAudioContext = window.AudioContext || window.webkitAudioContext;
  if (NativeAudioContext) {
    const Tracked = class extends NativeAudioContext {
      constructor(...args) {
        super(...args);
        audioContexts.push(this);
      }
    };
    window.AudioContext = Tracked;
    if (window.webkitAudioContext) window.webkitAudioContext = Tracked;
  }

  function audioBlocked() {
    return audioContexts.some((c) => c.state === "suspended");
  }

  function resumeAudio() {
    return Promise.all(audioContexts.map((c) => (c.state === "suspended" ? c.resume() : null)));
  }

  function onAudioUnblocked(callback) {
    for (const c of audioContexts) {
      c.addEventListener("statechange", () => { if (!audioBlocked()) callback(); });
    }
  }

  // ---- Ruffle ---------------------------------------------------------------
  let readyPromise = null;

  function ensureRuffle() {
    if (readyPromise) return readyPromise;
    window.RufflePlayer = window.RufflePlayer || {};
    window.RufflePlayer.config = Object.assign(
      { polyfills: false, fontSources: FONT_SOURCES, defaultFonts: { sans: ["Liberation Sans"], serif: ["Liberation Serif"] } },
      window.RufflePlayer.config || {}
    );
    readyPromise = new Promise((resolve, reject) => {
      (function tryNext(i) {
        if (i >= RUFFLE_SOURCES.length) {
          reject(new Error("Failed to load Ruffle from " + RUFFLE_SOURCES.join(", ")));
          return;
        }
        const s = document.createElement("script");
        s.src = RUFFLE_SOURCES[i];
        s.onload = () => resolve();
        s.onerror = () => { s.remove(); tryNext(i + 1); };
        document.head.appendChild(s);
      })(0);
    }).then(() => {
      if (!window.RufflePlayer || typeof window.RufflePlayer.newest !== "function") {
        throw new Error("Ruffle loaded but window.RufflePlayer.newest() is missing.");
      }
      return window.RufflePlayer.newest();
    });
    readyPromise.catch(() => { readyPromise = null; });
    return readyPromise;
  }

  /**
   * Loads a .swf into mountEl.
   * @param {HTMLElement} mountEl
   * @param {string} swfUrl
   * @param {object} [opts] - { base, renderer, logLevel, onProgress, onTrace }
   * @returns {Promise<HTMLElement>} the Ruffle player element
   */
  async function loadSwf(mountEl, swfUrl, opts) {
    opts = opts || {};
    progressListener = opts.onProgress || null;
    downloads.clear();
    const ruffle = await ensureRuffle();
    unload(mountEl);

    const player = ruffle.createPlayer();
    player.style.width = "100%";
    player.style.height = "100%";
    mountEl.appendChild(player);

    const config = {
      // Absolute URLs: Ruffle derives the movie's security sandbox from them.
      url: new URL(swfUrl, document.baseURI).href,
      base: opts.base ? new URL(opts.base, document.baseURI).href : undefined,
      // AIR mode exposes flash.desktop / flash.filesystem (patched, see README).
      playerRuntime: "air",
      // The AIR file classes reach the page via ExternalInterface (air-fs.js).
      allowScriptAccess: true,
      // The page's "Play" button already provided the user gesture audio needs.
      autoplay: "on",
      unmuteOverlay: "hidden",
      splashScreen: false,
      letterbox: "on",
      backgroundColor: "#000000",
      allowFullscreen: true,
      // The game uses right-click itself (right-click a character to unlock their
      // bio), so Ruffle's own context menu must not pop up over it.
      contextMenu: "off",
      preferredRenderer: opts.renderer || null,
      logLevel: opts.logLevel || "error",
      // Don't let Ruffle's own "this is taking a while" / version prompts appear.
      warnOnUnsupportedContent: false,
      showSwfDownload: false,
    };
    await player.ruffle().load(config);
    // The game's trace() output, e.g. to tell which screen is showing.
    if (opts.onTrace) player.ruffle().traceObserver = opts.onTrace;
    return player;
  }

  function unload(mountEl) {
    mountEl.querySelectorAll("ruffle-player, ruffle-object, ruffle-embed").forEach((p) => {
      try { p.ruffle && p.ruffle().destroy ? p.ruffle().destroy() : p.remove(); } catch (e) { /* already gone */ }
    });
    mountEl.innerHTML = "";
  }

  window.AIRRuntime.ensureRuffle = ensureRuffle;
  window.AIRRuntime.loadSwf = loadSwf;
  window.AIRRuntime.unload = unload;
  window.AIRRuntime.audioBlocked = audioBlocked;
  window.AIRRuntime.resumeAudio = resumeAudio;
  window.AIRRuntime.onAudioUnblocked = onAudioUnblocked;
})();
