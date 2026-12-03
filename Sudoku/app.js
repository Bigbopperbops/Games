(() => {
  const DIFFICULTIES = ["easy", "medium", "hard"];
  const CLUE_TARGETS = { easy: 42, medium: 34, hard: 28 };
  const MANIFEST_URL = "manifest.json";

  const game = {
    manifest: null,
    solution: Array(81).fill(""),
    values: Array(81).fill(""),
    notes: Array.from({ length: 81 }, () => new Set()),
    givens: new Set(),
    selected: 0,
    difficulty: "easy",
    dateKey: "",
    gameId: "",
    history: [],
    mode: "normal",
    autoCandidate: false,
    mistakes: 0,
    startedAt: Date.now(),
    timer: null,
    complete: false,
    source: "daily"
  };

  document.addEventListener("DOMContentLoaded", init);

  async function init() {
    bindEvents();
    game.manifest = await loadManifest();
    await loadInitialPuzzle();
  }

  function bindEvents() {
    byId("sudoku-board").addEventListener("click", (event) => {
      const cell = event.target.closest(".sudoku-cell");
      if (!cell) return;
      selectCell(Number(cell.dataset.index));
    });

    document.querySelectorAll("[data-difficulty]").forEach((button) => {
      button.addEventListener("click", () => {
        const difficulty = button.dataset.difficulty;
        if (game.source === "unlimited" && game.gameId) {
          startGeneratedFromSeed(game.gameId, difficulty, false);
          return;
        }
        loadDailyPuzzle(game.dateKey || latestDateKey(), difficulty, false);
      });
    });

    document.querySelectorAll("[data-mode]").forEach((button) => {
      button.addEventListener("click", () => setMode(button.dataset.mode));
    });

    document.querySelectorAll("[data-number]").forEach((button) => {
      button.addEventListener("click", () => inputDigit(button.dataset.number));
    });

    byId("erase-button").addEventListener("click", eraseSelected);
    byId("undo-button").addEventListener("click", undoMove);
    byId("today-button").addEventListener("click", () => loadDailyPuzzle(latestDateKey(), game.difficulty, false));
    byId("new-game-button").addEventListener("click", openNewGamePage);
    byId("completion-close").addEventListener("click", closeCompletionModal);
    byId("share-result").addEventListener("click", shareResult);
    byId("copy-result").addEventListener("click", copyShareMessage);
    byId("play-again").addEventListener("click", openNewGamePage);
    byId("completion-modal").addEventListener("click", (event) => {
      if (event.target === byId("completion-modal")) {
        closeCompletionModal();
      }
    });
    byId("puzzle-date-input").addEventListener("change", (event) => {
      const dateKey = isoToDateKey(event.target.value);
      if (dateKey) loadDailyPuzzle(dateKey, game.difficulty, false);
    });

    byId("auto-candidate").addEventListener("change", (event) => {
      game.autoCandidate = event.target.checked;
      if (game.autoCandidate) {
        pushHistory();
        recalculateCandidates();
      }
      renderGame();
    });

    window.addEventListener("keydown", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === "Escape" && !byId("completion-modal").hidden) {
        event.preventDefault();
        closeCompletionModal();
        return;
      }

      if (/^[1-9]$/.test(event.key)) {
        event.preventDefault();
        inputDigit(event.key);
        return;
      }

      if (event.key === "Backspace" || event.key === "Delete" || event.key === "0") {
        event.preventDefault();
        eraseSelected();
        return;
      }

      if (event.key.toLowerCase() === "n") {
        event.preventDefault();
        setMode(game.mode === "normal" ? "candidate" : "normal");
        return;
      }

      if (event.key.toLowerCase() === "z") {
        event.preventDefault();
        undoMove();
        return;
      }

      const next = nextCellFromKey(event.key);
      if (next !== null) {
        event.preventDefault();
        selectCell(next);
      }
    });
  }

  async function loadInitialPuzzle() {
    const params = new URLSearchParams(window.location.search);
    const difficulty = normalizeDifficulty(params.get("difficulty"));
    const gameId = params.get("gameId");

    if (gameId && /^[a-zA-Z0-9_-]{3,40}$/.test(gameId)) {
      startGeneratedFromSeed(gameId, difficulty, true);
      return;
    }

    const dateParam = params.get("date");
    if (/^\d{8}$/.test(dateParam || "") || params.has("difficulty")) {
      const dateKey = /^\d{8}$/.test(dateParam || "") ? dateParam : latestDateKey();
      await loadDailyPuzzle(dateKey, difficulty, true);
      return;
    }

    await loadDailyPuzzle(latestDateKey(), "easy", true, false);
  }

  async function loadManifest() {
    try {
      const response = await fetch(MANIFEST_URL, { cache: "no-store" });
      if (!response.ok) throw new Error(`Manifest request failed: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.warn(error);
      return {
        latestDate: todayKey(),
        difficulties: DIFFICULTIES,
        dates: []
      };
    }
  }

  async function loadDailyPuzzle(dateKey, difficulty, replaceUrl, updateUrl = true) {
    setStatus("Loading puzzle...");
    game.difficulty = normalizeDifficulty(difficulty);
    game.dateKey = dateKey;
    game.gameId = "";
    game.source = "daily";
    updateControls();

    try {
      const puzzle = await fetchLocalPuzzle(dateKey, game.difficulty);
      setupPuzzle(puzzle, "daily");
      setStatus("Daily puzzle loaded.");
      if (updateUrl) updateDailyUrl(dateKey, game.difficulty, replaceUrl);
    } catch (error) {
      const seed = `${dateKey}-${game.difficulty}`;
      const puzzle = generateSudokuPuzzle(game.difficulty, seed);
      puzzle.date = dateKey;
      setupPuzzle(puzzle, "fallback");
      setStatus("Archive puzzle missing, so a generated puzzle is ready.");
      if (updateUrl) updateDailyUrl(dateKey, game.difficulty, replaceUrl);
      console.warn(error);
    }
  }

  async function fetchLocalPuzzle(dateKey, difficulty) {
    const path = puzzlePath(dateKey, difficulty);
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Puzzle file not found: ${path}`);
    }
    const puzzle = await response.json();
    if (!/^[1-9]{81}$/.test(puzzle.solution || "")) {
      throw new Error(`Puzzle has an invalid solution: ${path}`);
    }
    return puzzle;
  }

  function puzzlePath(dateKey, difficulty) {
    const day = game.manifest?.dates?.find((item) => item.date === dateKey);
    const fileName = day?.puzzles?.[difficulty] || `${dateKey}-${difficulty}.json`;
    return `/puzzles/${fileName}`;
  }

  function setupPuzzle(puzzle, source) {
    const givens = normalizeGivens(puzzle.givens, puzzle.solution);
    game.solution = puzzle.solution.split("");
    game.values = givens.map((value) => (value === "0" ? "" : value));
    game.notes = Array.from({ length: 81 }, () => new Set());
    game.givens = new Set();
    game.values.forEach((value, index) => {
      if (value) game.givens.add(index);
    });
    game.selected = firstOpenCell() ?? 0;
    game.history = [];
    game.difficulty = normalizeDifficulty(puzzle.difficulty || game.difficulty);
    game.dateKey = puzzle.date || game.dateKey || latestDateKey();
    game.gameId = source === "unlimited" ? puzzle.gameId : "";
    game.mistakes = 0;
    game.complete = false;
    game.source = source;
    game.startedAt = Date.now();
    closeCompletionModal();
    byId("auto-candidate").checked = game.autoCandidate;
    if (game.autoCandidate) recalculateCandidates();
    startTimer();
    updateControls();
    renderGame();
  }

  function normalizeGivens(givens, solution) {
    if (Array.isArray(givens)) {
      return givens.map((value) => String(value || "0"));
    }
    if (typeof givens === "string" && givens.length === 81) {
      return givens.split("");
    }
    return solution.split("").map(() => "0");
  }

  function startGeneratedFromSeed(seed, difficulty, replaceUrl) {
    setStatus("Building a fresh puzzle...");
    const puzzle = generateSudokuPuzzle(normalizeDifficulty(difficulty), seed);
    puzzle.gameId = seed;
    setupPuzzle(puzzle, "unlimited");
    setStatus("New unlimited game ready.");
    updateGameIdUrl(seed, game.difficulty, replaceUrl);
  }

  function openNewGamePage() {
    const seed = String(Date.now()) + String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    window.location.assign(`/?gameId=${seed}&difficulty=${game.difficulty}`);
  }

  function renderGame() {
    renderBoard();
    updateModeButtons();
    updateDifficultyTabs();
    byId("undo-button").disabled = game.history.length === 0;
    byId("filled-count").textContent = `${game.values.filter(Boolean).length}/81`;
    byId("mistake-count").textContent = String(game.mistakes);
  }

  function renderBoard() {
    const board = byId("sudoku-board");
    const selectedValue = game.values[game.selected];
    const cells = [];

    for (let index = 0; index < 81; index += 1) {
      const row = Math.floor(index / 9);
      const col = index % 9;
      const value = game.values[index];
      const classes = ["sudoku-cell"];

      if (game.givens.has(index)) classes.push("given");
      if (index !== game.selected && sharesHouse(index, game.selected)) classes.push("peer");
      if (value && selectedValue && value === selectedValue && index !== game.selected) classes.push("same-number");
      if (value && value !== game.solution[index]) classes.push("invalid");
      if (!game.givens.has(index) && value && value === game.solution[index]) classes.push("correct-user");
      if (index === game.selected) classes.push("selected");

      const label = `Row ${row + 1}, column ${col + 1}${value ? `, ${value}` : ", empty"}`;
      const content = value ? `<span class="cell-value">${value}</span>` : noteMarkup(game.notes[index]);

      cells.push(
        `<button class="${classes.join(" ")}" type="button" role="gridcell" aria-label="${label}" data-index="${index}">${content}</button>`
      );
    }

    board.innerHTML = cells.join("");
  }

  function noteMarkup(notes) {
    if (!notes || notes.size === 0) return "";
    let html = '<span class="notes-grid" aria-hidden="true">';
    for (let digit = 1; digit <= 9; digit += 1) {
      html += `<span>${notes.has(String(digit)) ? digit : ""}</span>`;
    }
    html += "</span>";
    return html;
  }

  function selectCell(index) {
    if (index < 0 || index > 80) return;
    game.selected = index;
    renderGame();
  }

  function inputDigit(digit) {
    const index = game.selected;
    if (game.complete || game.givens.has(index)) return;

    if (game.mode === "candidate" && !game.values[index]) {
      pushHistory();
      if (game.notes[index].has(digit)) {
        game.notes[index].delete(digit);
      } else {
        game.notes[index].add(digit);
      }
      renderGame();
      return;
    }

    if (game.values[index] === digit) return;

    pushHistory();
    game.values[index] = digit;
    game.notes[index].clear();
    if (digit !== game.solution[index]) {
      game.mistakes += 1;
    }

    if (game.autoCandidate) {
      recalculateCandidates();
    } else {
      removeCandidateFromPeers(index, digit);
    }

    checkCompletion();
    renderGame();
  }

  function eraseSelected() {
    const index = game.selected;
    if (game.complete || game.givens.has(index)) return;
    if (!game.values[index] && game.notes[index].size === 0) return;

    pushHistory();
    game.values[index] = "";
    game.notes[index].clear();
    if (game.autoCandidate) recalculateCandidates();
    renderGame();
  }

  function undoMove() {
    const snapshot = game.history.pop();
    if (!snapshot) return;

    game.values = snapshot.values;
    game.notes = snapshot.notes.map((noteList) => new Set(noteList));
    game.selected = snapshot.selected;
    game.mistakes = snapshot.mistakes;
    game.complete = snapshot.complete;
    renderGame();
    setStatus(game.complete ? "Solved." : statusText());
  }

  function pushHistory() {
    game.history.push({
      values: game.values.slice(),
      notes: game.notes.map((noteSet) => Array.from(noteSet)),
      selected: game.selected,
      mistakes: game.mistakes,
      complete: game.complete
    });

    if (game.history.length > 200) {
      game.history.shift();
    }
  }

  function setMode(mode) {
    game.mode = mode === "candidate" ? "candidate" : "normal";
    renderGame();
  }

  function updateControls() {
    updateDifficultyTabs();
    updateDateControls();
    updateDateLabel();
  }

  function updateModeButtons() {
    document.querySelectorAll("[data-mode]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.mode === game.mode);
    });
  }

  function updateDifficultyTabs() {
    document.querySelectorAll("[data-difficulty]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.difficulty === game.difficulty);
    });
  }

  function updateDateControls() {
    const input = byId("puzzle-date-input");
    const dates = game.manifest?.dates || [];
    if (dates.length > 0) {
      input.max = dates[0].iso;
      input.min = dates[dates.length - 1].iso;
    }
    if (game.dateKey) {
      input.value = dateKeyToIso(game.dateKey);
    }
  }

  function updateDateLabel() {
    const label = byId("puzzle-date-label");
    if (!label) return;

    if (game.source === "unlimited") {
      label.textContent = `Game ${game.gameId} - ${titleCase(game.difficulty)}`;
      return;
    }

    const dateLabel = formatDateLong(game.dateKey || latestDateKey());
    const sourceLabel = game.source === "fallback" ? "Generated" : titleCase(game.difficulty);
    label.textContent = `${dateLabel} - ${sourceLabel}`;
  }

  function updateDailyUrl(dateKey, difficulty, replaceUrl) {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("date", dateKey);
    url.searchParams.set("difficulty", difficulty);
    updateHistory(url, replaceUrl);
  }

  function updateGameIdUrl(gameId, difficulty, replaceUrl) {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("gameId", gameId);
    url.searchParams.set("difficulty", difficulty);
    updateHistory(url, replaceUrl);
  }

  function updateHistory(url, replaceUrl) {
    if (replaceUrl) {
      window.history.replaceState({}, "", url);
    } else {
      window.history.pushState({}, "", url);
    }
  }

  function startTimer() {
    if (game.timer) {
      window.clearInterval(game.timer);
    }
    updateTimer();
    game.timer = window.setInterval(updateTimer, 1000);
  }

  function updateTimer() {
    const elapsed = Math.max(0, Math.floor((Date.now() - game.startedAt) / 1000));
    const minutes = Math.floor(elapsed / 60);
    const seconds = String(elapsed % 60).padStart(2, "0");
    byId("game-time").textContent = `${minutes}:${seconds}`;
  }

  function setStatus(message) {
    const status = byId("game-status");
    if (status) status.textContent = message;
  }

  function statusText() {
    if (game.source === "unlimited") return "New unlimited game ready.";
    if (game.source === "fallback") return "Generated puzzle ready.";
    return "Daily puzzle loaded.";
  }

  function checkCompletion() {
    const solved = game.values.every((value, index) => value === game.solution[index]);
    if (!solved) return;

    game.complete = true;
    if (game.timer) {
      window.clearInterval(game.timer);
      game.timer = null;
    }
    setStatus(`Solved in ${byId("game-time").textContent}.`);
    openCompletionModal();
  }

  function openCompletionModal() {
    const modal = byId("completion-modal");
    const time = byId("game-time").textContent;
    const puzzleName = puzzleShareName();
    const shareText = buildShareMessage();

    byId("completion-summary").textContent = `You solved ${puzzleName} in ${time}.`;
    byId("completion-time").textContent = time;
    byId("completion-puzzle").textContent = titleCase(game.difficulty);
    byId("completion-mistakes").textContent = String(game.mistakes);
    byId("share-message").value = shareText;
    byId("copy-result").textContent = "Copy";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    byId("share-result").focus();
  }

  function closeCompletionModal() {
    const modal = byId("completion-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  async function shareResult() {
    const text = buildShareMessage();
    const url = publicPuzzleUrl();

    if (navigator.share) {
      try {
        await navigator.share({
          title: "NYT Sudoku solved",
          text,
          url
        });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    await copyShareMessage();
  }

  async function copyShareMessage() {
    const text = buildShareMessage();
    try {
      await navigator.clipboard.writeText(text);
      byId("copy-result").textContent = "Copied";
      window.setTimeout(() => {
        byId("copy-result").textContent = "Copy";
      }, 1600);
    } catch {
      byId("share-message").focus();
      byId("share-message").select();
    }
  }

  function buildShareMessage() {
    const time = byId("game-time").textContent;
    const mistakes = game.mistakes === 1 ? "1 mistake" : `${game.mistakes} mistakes`;
    return `I solved ${puzzleShareName()} in ${time} with ${mistakes}.\nPlay: ${publicPuzzleUrl()}`;
  }

  function puzzleShareName() {
    if (game.source === "unlimited") {
      return `Sudoku Game ${game.gameId} (${titleCase(game.difficulty)})`;
    }
    return `NYT Sudoku ${titleCase(game.difficulty)} for ${formatDateLong(game.dateKey || latestDateKey())}`;
  }

  function publicPuzzleUrl() {
    const url = new URL("https://www.sudokugame.io/");
    if (game.source === "unlimited" && game.gameId) {
      url.searchParams.set("gameId", game.gameId);
    } else {
      url.searchParams.set("date", game.dateKey || latestDateKey());
    }
    url.searchParams.set("difficulty", game.difficulty);
    return url.toString();
  }

  function removeCandidateFromPeers(index, digit) {
    game.notes.forEach((noteSet, peerIndex) => {
      if (peerIndex !== index && sharesHouse(index, peerIndex)) {
        noteSet.delete(digit);
      }
    });
  }

  function recalculateCandidates() {
    const grid = game.values.map((value) => Number(value) || 0);
    for (let index = 0; index < 81; index += 1) {
      if (game.values[index]) {
        game.notes[index].clear();
      } else {
        game.notes[index] = new Set(allowedDigits(grid, index).map(String));
      }
    }
  }

  function nextCellFromKey(key) {
    const row = Math.floor(game.selected / 9);
    const col = game.selected % 9;
    if (key === "ArrowUp") return Math.max(0, row - 1) * 9 + col;
    if (key === "ArrowDown") return Math.min(8, row + 1) * 9 + col;
    if (key === "ArrowLeft") return row * 9 + Math.max(0, col - 1);
    if (key === "ArrowRight") return row * 9 + Math.min(8, col + 1);
    return null;
  }

  function firstOpenCell() {
    for (let index = 0; index < 81; index += 1) {
      if (!game.values[index]) return index;
    }
    return null;
  }

  function sharesHouse(a, b) {
    if (a === b) return true;
    const rowA = Math.floor(a / 9);
    const rowB = Math.floor(b / 9);
    const colA = a % 9;
    const colB = b % 9;
    return rowA === rowB || colA === colB || boxIndex(rowA, colA) === boxIndex(rowB, colB);
  }

  function boxIndex(row, col) {
    return Math.floor(row / 3) * 3 + Math.floor(col / 3);
  }

  function generateSudokuPuzzle(difficulty, seed) {
    const rng = createRng(seed);
    const solutionGrid = generateSolvedGrid(rng);
    const puzzleGrid = solutionGrid.slice();
    const targetClues = CLUE_TARGETS[difficulty] || CLUE_TARGETS.easy;
    const order = shuffle([...Array(81).keys()], rng);
    let clues = 81;

    for (const index of order) {
      if (clues <= targetClues) break;
      const saved = puzzleGrid[index];
      puzzleGrid[index] = 0;

      const copy = puzzleGrid.slice();
      if (countSolutions(copy, 2) !== 1) {
        puzzleGrid[index] = saved;
      } else {
        clues -= 1;
      }
    }

    return {
      id: `generated-${seed}`,
      gameId: String(seed),
      date: todayKey(),
      difficulty,
      solution: solutionGrid.join(""),
      givens: puzzleGrid.map((value) => (value ? String(value) : "0")).join(""),
      source: "generated"
    };
  }

  function generateSolvedGrid(rng) {
    const base = 3;
    const side = base * base;
    const rows = shuffle([0, 1, 2], rng).flatMap((band) => shuffle([0, 1, 2], rng).map((row) => band * base + row));
    const cols = shuffle([0, 1, 2], rng).flatMap((stack) => shuffle([0, 1, 2], rng).map((col) => stack * base + col));
    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rng);
    const pattern = (row, col) => (base * (row % base) + Math.floor(row / base) + col) % side;

    return rows.flatMap((row) => cols.map((col) => nums[pattern(row, col)]));
  }

  function countSolutions(grid, limit) {
    let count = 0;

    function search() {
      if (count >= limit) return;

      let bestIndex = -1;
      let bestOptions = null;

      for (let index = 0; index < 81; index += 1) {
        if (grid[index]) continue;
        const options = allowedDigits(grid, index);
        if (options.length === 0) return;
        if (!bestOptions || options.length < bestOptions.length) {
          bestIndex = index;
          bestOptions = options;
          if (options.length === 1) break;
        }
      }

      if (bestIndex === -1) {
        count += 1;
        return;
      }

      for (const digit of bestOptions) {
        grid[bestIndex] = digit;
        search();
        if (count >= limit) break;
      }

      grid[bestIndex] = 0;
    }

    search();
    return count;
  }

  function allowedDigits(grid, index) {
    const row = Math.floor(index / 9);
    const col = index % 9;
    const used = new Set();

    for (let c = 0; c < 9; c += 1) used.add(grid[row * 9 + c]);
    for (let r = 0; r < 9; r += 1) used.add(grid[r * 9 + col]);

    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let r = boxRow; r < boxRow + 3; r += 1) {
      for (let c = boxCol; c < boxCol + 3; c += 1) {
        used.add(grid[r * 9 + c]);
      }
    }

    return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((digit) => !used.has(digit));
  }

  function createRng(seed) {
    let state = hashSeed(String(seed));
    return () => {
      state += 0x6d2b79f5;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(input) {
    let hash = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function shuffle(items, rng) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function latestDateKey() {
    return game.manifest?.latestDate || document.querySelector(".play-section")?.dataset.latestDate || todayKey();
  }

  function todayKey() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}${month}${day}`;
  }

  function dateKeyToIso(dateKey) {
    if (!/^\d{8}$/.test(dateKey || "")) return "";
    return `${dateKey.slice(0, 4)}-${dateKey.slice(4, 6)}-${dateKey.slice(6, 8)}`;
  }

  function isoToDateKey(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return "";
    return iso.replaceAll("-", "");
  }

  function formatDateLong(dateKey) {
    const date = new Date(Number(dateKey.slice(0, 4)), Number(dateKey.slice(4, 6)) - 1, Number(dateKey.slice(6, 8)));
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    }).format(date);
  }

  function normalizeDifficulty(value) {
    return DIFFICULTIES.includes(value) ? value : "easy";
  }

  function titleCase(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function byId(id) {
    return document.getElementById(id);
  }
})();
