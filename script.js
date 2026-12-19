"use strict";

const STORAGE_KEY = "bluept.codetraining.v3";

const CHALLENGES = {
  lua: [
    {
      id: "lua-hello", title: "Say Hello", difficulty: "Starter", xp: 15,
      description: 'Print the exact words <code>Hello, World!</code> to the console.',
      hint: 'Lua uses print(...) to write a line. Put the text in quotes.',
      expected: "Hello, World!",
      starterCode: "-- Write your solution here",
      solution: 'print("Hello, World!")',
      check(code) {
        if (!/\bprint\s*\(/i.test(code)) return fail("Use print() to send text to the console.");
        const text = extractLuaStrings(code);
        if (!text.includes("Hello, World!")) return fail('The console should print exactly "Hello, World!".');
        return pass("Hello, World!", "Nice — Lua knows how to say hello.");
      }
    },
    {
      id: "lua-hero", title: "Hero Greeting", difficulty: "Warmup", xp: 20,
      description: 'Create a local variable named <code>hero</code> with the value <code>Nova</code>, then print <code>Hello, Nova!</code>',
      hint: 'In Lua, local values are declared with local. Concatenate strings with ..',
      expected: "Hello, Nova!",
      starterCode: "-- Write your solution here",
      solution: 'local hero = "Nova"\nprint("Hello, " .. hero .. "!")',
      check(code) {
        if (!/\blocal\s+hero\s*=\s*["']Nova["']/i.test(code)) return fail('Declare local hero = "Nova" first.');
        if (!/\bprint\s*\(/i.test(code)) return fail("Use print() to show the greeting.");
        if (!code.includes("..") || !/hero/i.test(code)) return fail("Join the greeting string with the hero variable using ..");
        return pass("Hello, Nova!", "Excellent — Nova has entered the scene.");
      }
    },
    {
      id: "lua-counting", title: "Counting Loop", difficulty: "Builder", xp: 25,
      description: "Use a Lua <code>for</code> loop to print the numbers <code>1</code>, <code>2</code>, and <code>3</code> on separate lines.",
      hint: "A numeric Lua loop looks like for i = 1, 3 do ... end.",
      expected: "1\n2\n3",
      starterCode: "-- Write your solution here",
      solution: "for i = 1, 3 do\n  print(i)\nend",
      check(code) {
        if (!/\bfor\s+\w+\s*=\s*1\s*,\s*3\s+do\b/i.test(code)) return fail("Create a for loop from 1 through 3.");
        if (!/\bend\b/i.test(code)) return fail("A Lua for loop needs an end.");
        if (!/\bprint\s*\(\s*\w+\s*\)/i.test(code)) return fail("Print the loop variable inside the loop.");
        return pass("1\n2\n3", "Clean counting — loop complete.");
      }
    },
    {
      id: "lua-double", title: "Double Function", difficulty: "Challenge", xp: 35,
      description: "Define <code>double(n)</code>, return <code>n * 2</code>, and print <code>double(7)</code>.",
      hint: "Define a function with one parameter, return a calculated value, then call it with 7.",
      expected: "14",
      starterCode: "-- Write your solution here",
      solution: "function double(n)\n  return n * 2\nend\n\nprint(double(7))",
      check(code) {
        if (!/\bfunction\s+double\s*\(\s*n\s*\)/i.test(code)) return fail("Define a function named double with one parameter named n.");
        if (!/\breturn\s+n\s*\*\s*2\b/i.test(code)) return fail("The function should return n * 2.");
        if (!/\bend\b/i.test(code)) return fail("The Lua function needs an end.");
        if (!/\bprint\s*\(\s*double\s*\(\s*7\s*\)\s*\)/i.test(code)) return fail("Print the result of double(7).");
        return pass("14", "Function mastered — 7 doubled is 14.");
      }
    }
  ],
  python: [
    {
      id: "python-hello", title: "Hello Python", difficulty: "Starter", xp: 15,
      description: 'Print the exact words <code>Hello, Python!</code> to the console.',
      hint: "Python uses print() and either single or double quotes.",
      expected: "Hello, Python!",
      starterCode: "# Write your solution here",
      solution: 'print("Hello, Python!")',
      check(code) {
        if (!/\bprint\s*\(/i.test(code)) return fail("Use print() to send text to the console.");
        const text = extractPythonStrings(code);
        if (!text.includes("Hello, Python!")) return fail('The console should print exactly "Hello, Python!".');
        return pass("Hello, Python!", "Hello, Python — a fine start.");
      }
    },
    {
      id: "python-banner", title: "F-String Banner", difficulty: "Warmup", xp: 20,
      description: 'Create <code>name = "Blue"</code>, then print <code>Welcome, Blue</code> using an f-string.',
      hint: "Prefix the string with f so Python substitutes the value inside its braces.",
      expected: "Welcome, Blue",
      starterCode: "# Write your solution here",
      solution: 'name = "Blue"\nprint(f"Welcome, {name}")',
      check(code) {
        if (!/\bname\s*=\s*["']Blue["']/i.test(code)) return fail('Set name equal to "Blue".');
        if (!/\bprint\s*\(\s*f["']Welcome,\s*\{name\}["']\s*\)/i.test(code)) return fail("Use an f-string inside print() to display Welcome, Blue.");
        return pass("Welcome, Blue", "A crisp banner, with a warm welcome.");
      }
    },
    {
      id: "python-adder", title: "Adder Function", difficulty: "Builder", xp: 30,
      description: "Define <code>add(a, b)</code> that returns <code>a + b</code>, then print <code>add(4, 6)</code>.",
      hint: "Define a function with two parameters, indent its return statement, and call it with 4 and 6.",
      expected: "10",
      starterCode: "# Write your solution here",
      solution: "def add(a, b):\n  return a + b\n\nprint(add(4, 6))",
      check(code) {
        if (!/\bdef\s+add\s*\(\s*a\s*,\s*b\s*\)\s*:/i.test(code)) return fail("Define add(a, b) with a colon.");
        if (!/\breturn\s+a\s*\+\s*b\b/i.test(code)) return fail("The add function should return a + b.");
        if (!/\bprint\s*\(\s*add\s*\(\s*4\s*,\s*6\s*\)\s*\)/i.test(code)) return fail("Print the result of add(4, 6).");
        return pass("10", "Four and six make ten.");
      }
    }
  ],
  js: [
    {
      id: "js-greeting", title: "Console Greeting", difficulty: "Starter", xp: 15,
      description: 'Log the exact words <code>Hello, JS!</code> with <code>console.log()</code>.',
      hint: "Use console.log(...); and quote the text.",
      expected: "Hello, JS!",
      starterCode: "// Write your solution here",
      solution: 'console.log("Hello, JS!");',
      check(code) {
        if (!/\bconsole\s*\.\s*log\s*\(/i.test(code)) return fail("Use console.log() to write to the console.");
        const text = extractJSStrings(code);
        if (!text.includes("Hello, JS!")) return fail('The console should log exactly "Hello, JS!".');
        return pass("Hello, JS!", "JavaScript is ready for you.");
      }
    },
    {
      id: "js-square", title: "Square Arrow", difficulty: "Warmup", xp: 20,
      description: 'Create <code>square</code> as an arrow function that returns <code>n * n</code>, then log <code>square(5)</code>.',
      hint: "An arrow function can take n and return its square. Log the function's result for 5.",
      expected: "25",
      starterCode: "// Write your solution here",
      solution: "const square = n => n * n;\nconsole.log(square(5));",
      check(code) {
        if (!/\b(?:const|let|var)\s+square\s*=\s*(?:n\s*=>\s*n\s*\*\s*n|\(\s*n\s*\)\s*=>\s*n\s*\*\s*n)\s*;?/i.test(code)) return fail("Create a square arrow function using n => n * n.");
        if (!/\bconsole\s*\.\s*log\s*\(\s*square\s*\(\s*5\s*\)\s*\)\s*;?/i.test(code)) return fail("Log the result of square(5).");
        return pass("25", "Five squared — right on target.");
      }
    },
    {
      id: "js-double-array", title: "Double Array", difficulty: "Builder", xp: 30,
      description: 'Transform <code>[1, 2, 3]</code> with <code>map</code> so each number is doubled, then log the result.',
      hint: "Use map to transform each array value, then log the transformed array.",
      expected: "[ 2, 4, 6 ]",
      starterCode: "// Write your solution here",
      solution: "const doubled = [1, 2, 3].map(n => n * 2);\nconsole.log(doubled);",
      check(code) {
        if (!/\[\s*1\s*,\s*2\s*,\s*3\s*\]\s*\.map\s*\(\s*(?:n\s*=>\s*n\s*\*\s*2|\(?\s*n\s*\)?\s*=>\s*n\s*\*\s*2)\s*\)/i.test(code)) return fail("Map [1, 2, 3] with n => n * 2.");
        if (!/\bconsole\s*\.\s*log\s*\(/i.test(code)) return fail("Log the resulting doubled array.");
        return pass("[ 2, 4, 6 ]", "Every number is doubled.");
      }
    }
  ]
};

const DEFAULT_STATE = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: "",
  lastSolvedDate: "",
  completed: {},
  activeLanguage: "lua",
  activeIndex: { lua: 0, python: 0, js: 0 },
  drafts: {},
  theme: "light",
  accent: "graphite",
  fontScale: "default",
  layoutMode: "split",
  motionMode: "fluid",
  soundEnabled: false
};

let state = loadState();
let runTimeout = null;
let resetConfirmTimer = null;

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  migrateAndApplyState();
  bindEvents();
  renderAll();
  requestAnimationFrame(() => {
    updateSegmentedThumb(document.querySelector(".language-switcher"));
    document.querySelectorAll(".setting-segment").forEach(updateSegmentedThumb);
  });
});

function cacheElements() {
  [
    "workbench","missionContent","challengeIndex","difficultyTag","rewardTag","completionMark","challengeTitle",
    "challengeDescription","expectedOutput","hintButton","hintContent","hintText","revealSolution","solutionReveal","previousChallenge","nextChallenge",
    "challengeDots","fileName","codeEditor","lineGutter","resetCode","copyCode","runButton","runShortcut",
    "consoleStatus","consoleOutput","consoleFeedback","nextSuccessButton","xpPill","xpText","levelText","levelRing",
    "xpProgressText","streakCount","challengesButton","customizeButton","challengeDrawer","drawerScrim","closeDrawer",
    "drawerTitle","drawerLanguage","challengeList","customizePopover","popoverBackdrop","closeCustomize",
    "accentSwatches","resetProgress","toastRegion","copyExpected"
  ].forEach(id => { els[id] = document.getElementById(id); });
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return structuredClone(DEFAULT_STATE);
    return mergeState(saved);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function mergeState(saved) {
  const merged = structuredClone(DEFAULT_STATE);
  for (const key of Object.keys(merged)) {
    if (saved[key] !== undefined) {
      if (typeof merged[key] === "object" && merged[key] !== null && !Array.isArray(merged[key]) && typeof saved[key] === "object") {
        merged[key] = { ...merged[key], ...saved[key] };
      } else {
        merged[key] = saved[key];
      }
    }
  }
  merged.completed = saved.completed && typeof saved.completed === "object" ? saved.completed : {};
  merged.drafts = saved.drafts && typeof saved.drafts === "object" ? saved.drafts : {};
  return merged;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function migrateAndApplyState() {
  if (!["lua","python","js"].includes(state.activeLanguage)) state.activeLanguage = "lua";
  for (const key of Object.keys(DEFAULT_STATE.activeIndex)) {
    if (!Number.isInteger(state.activeIndex[key])) state.activeIndex[key] = 0;
  }
  applyAppearance();
  updateDailyStreak();
  saveState();
}

function applyAppearance() {
  const root = document.documentElement;
  root.dataset.theme = state.theme;
  root.dataset.accent = state.accent;
  root.dataset.fontScale = state.fontScale;
  root.dataset.motion = state.motionMode;
  els.workbench.classList.toggle("focus-mode", state.layoutMode === "focus");
  const dark = state.theme === "dark" || (state.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#0b0b0d" : "#f5f5f7");
}

function bindEvents() {
  document.querySelectorAll(".language-switcher .segmented-button").forEach(button => {
    button.addEventListener("click", () => switchLanguage(button.dataset.language));
  });
  document.querySelectorAll(".setting-segment").forEach(segment => {
    segment.querySelectorAll(".segmented-button").forEach(button => {
      button.addEventListener("click", () => changeSetting(segment.dataset.setting, button.dataset.value));
    });
  });
  document.querySelectorAll(".accent-swatch").forEach(button => {
    button.addEventListener("click", () => changeSetting("accent", button.dataset.accent));
  });
  els.codeEditor.addEventListener("input", () => {
    saveDraft();
    updateLineNumbers();
  });
  els.codeEditor.addEventListener("scroll", () => {
    els.lineGutter.scrollTop = els.codeEditor.scrollTop;
  });
  els.codeEditor.addEventListener("keydown", handleEditorKeydown);
  els.runButton.addEventListener("click", runChallenge);
  els.resetCode.addEventListener("click", resetDraft);
  els.copyCode.addEventListener("click", () => copyText(els.codeEditor.value, "Code copied"));
  els.copyExpected.addEventListener("click", () => copyText(activeChallenge().expected, "Output copied"));
  els.previousChallenge.addEventListener("click", () => moveChallenge(-1));
  els.nextChallenge.addEventListener("click", () => moveChallenge(1));
  els.nextSuccessButton.addEventListener("click", () => moveChallenge(1));
  els.hintButton.addEventListener("click", toggleHint);
  els.revealSolution.addEventListener("click", toggleSolutionReveal);
  els.challengesButton.addEventListener("click", openDrawer);
  els.closeDrawer.addEventListener("click", closeDrawer);
  els.drawerScrim.addEventListener("click", closeDrawer);
  els.customizeButton.addEventListener("click", toggleCustomize);
  els.closeCustomize.addEventListener("click", closeCustomize);
  els.popoverBackdrop.addEventListener("click", closeCustomize);
  els.resetProgress.addEventListener("click", handleResetProgress);
  document.querySelector(".brand").addEventListener("click", event => {
    event.preventEventDefault?.();
  });
  window.addEventListener("resize", () => {
    document.querySelectorAll(".segmented").forEach(updateSegmentedThumb);
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyAppearance);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeDrawer();
      closeCustomize();
    }
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      runChallenge();
    }
  });
}

function renderAll() {
  renderChallenge();
  renderProgress();
  renderLanguageSwitcher();
  renderSettings();
  renderDrawer();
  updateRunShortcut();
}

function activeChallenge() {
  const catalog = CHALLENGES[state.activeLanguage];
  const index = clamp(state.activeIndex[state.activeLanguage], 0, catalog.length - 1);
  state.activeIndex[state.activeLanguage] = index;
  return catalog[index];
}

function renderChallenge(animate = false) {
  const challenge = activeChallenge();
  const catalog = CHALLENGES[state.activeLanguage];
  const index = state.activeIndex[state.activeLanguage];
  if (animate) els.missionContent.classList.add("is-changing");

  const update = () => {
    els.challengeIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${String(catalog.length).padStart(2, "0")}`;
    els.difficultyTag.textContent = challenge.difficulty;
    els.rewardTag.textContent = `+${challenge.xp} XP`;
    els.challengeTitle.textContent = challenge.title;
    els.challengeDescription.innerHTML = challenge.description;
    els.expectedOutput.textContent = challenge.expected;
    els.hintText.textContent = challenge.hint;
    els.fileName.textContent = `solution.${state.activeLanguage === "lua" ? "lua" : state.activeLanguage === "python" ? "py" : "js"}`;
    els.completionMark.classList.toggle("complete", Boolean(state.completed[challenge.id]));
    els.completionMark.setAttribute("aria-label", state.completed[challenge.id] ? "Completed" : "Not completed");
    els.previousChallenge.disabled = index === 0;
    els.nextChallenge.disabled = index === catalog.length - 1;
    els.hintButton.setAttribute("aria-expanded", "false");
    els.hintContent.classList.remove("open");
    els.revealSolution.setAttribute("aria-expanded", "false");
    els.revealSolution.textContent = "Reveal Solution";
    els.solutionReveal.hidden = true;
    els.solutionReveal.textContent = "";
    els.codeEditor.value = state.drafts[challenge.id] ?? challenge.starterCode;
    els.consoleStatus.textContent = "Ready";
    els.consoleStatus.className = "console-status";
    els.consoleOutput.textContent = "Your output will appear here.";
    els.consoleOutput.className = "console-output";
    els.consoleFeedback.textContent = "";
    els.consoleFeedback.className = "console-feedback";
    els.nextSuccessButton.classList.remove("show");
    renderDots();
    updateLineNumbers();
    if (animate) requestAnimationFrame(() => els.missionContent.classList.remove("is-changing"));
  };

  if (animate) setTimeout(update, 120); else update();
  saveState();
}

function renderDots() {
  const catalog = CHALLENGES[state.activeLanguage];
  const index = state.activeIndex[state.activeLanguage];
  els.challengeDots.innerHTML = "";
  catalog.forEach((challenge, dotIndex) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `challenge-dot${dotIndex === index ? " active" : ""}`;
    dot.setAttribute("aria-label", `Open ${challenge.title}`);
    dot.addEventListener("click", () => selectChallenge(dotIndex));
    els.challengeDots.appendChild(dot);
  });
}

function renderLanguageSwitcher() {
  document.querySelectorAll(".language-switcher .segmented-button").forEach(button => {
    const active = button.dataset.language === state.activeLanguage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  requestAnimationFrame(() => updateSegmentedThumb(document.querySelector(".language-switcher")));
}

function renderProgress() {
  const levelInfo = getLevelInfo(state.xp);
  els.xpText.textContent = `${state.xp} XP`;
  els.levelText.textContent = levelInfo.level;
  els.xpProgressText.textContent = `${levelInfo.next - state.xp} XP to level ${levelInfo.level + 1}`;
  els.levelRing.style.setProperty("--level-progress", `${levelInfo.progress}%`);
  els.streakCount.textContent = state.streak;
}

function renderSettings() {
  document.querySelectorAll(".setting-segment").forEach(segment => {
    let value = state[segment.dataset.setting];
    if (segment.dataset.setting === "soundEnabled") value = String(value);
    segment.querySelectorAll(".segmented-button").forEach(button => {
      const active = button.dataset.value === value;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  });
  document.querySelectorAll(".accent-swatch").forEach(button => {
    const active = button.dataset.accent === state.accent;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll(".setting-segment").forEach(updateSegmentedThumb);
}

function renderDrawer() {
  const catalog = CHALLENGES[state.activeLanguage];
  const languageName = { lua: "Lua", python: "Python", js: "JavaScript" }[state.activeLanguage];
  els.drawerTitle.textContent = `${languageName} Challenges`;
  els.drawerLanguage.textContent = `${catalog.length} challenges · ${Object.values(catalog).filter(c => state.completed[c.id]).length} completed`;
  els.challengeList.innerHTML = "";
  catalog.forEach((challenge, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "challenge-item";
    if (index === state.activeIndex[state.activeLanguage]) button.classList.add("active");
    if (state.completed[challenge.id]) button.classList.add("complete");
    button.innerHTML = `
      <span class="challenge-number">${state.completed[challenge.id] ? "✓" : String(index + 1).padStart(2, "0")}</span>
      <span class="challenge-item-copy"><strong>${escapeHTML(challenge.title)}</strong><span>${challenge.difficulty}</span></span>
      <span class="challenge-item-xp">+${challenge.xp} XP</span>`;
    button.addEventListener("click", () => {
      selectChallenge(index);
      closeDrawer();
    });
    els.challengeList.appendChild(button);
  });
}

function switchLanguage(language) {
  if (!CHALLENGES[language] || language === state.activeLanguage) return;
  state.activeLanguage = language;
  saveState();
  renderChallenge(true);
  renderLanguageSwitcher();
  renderDrawer();
}

function selectChallenge(index) {
  const catalog = CHALLENGES[state.activeLanguage];
  if (index < 0 || index >= catalog.length) return;
  state.activeIndex[state.activeLanguage] = index;
  saveState();
  renderChallenge(true);
  renderDrawer();
}

function moveChallenge(direction) {
  selectChallenge(state.activeIndex[state.activeLanguage] + direction);
}

function saveDraft() {
  const challenge = activeChallenge();
  state.drafts[challenge.id] = els.codeEditor.value;
  saveState();
}

function resetDraft() {
  const challenge = activeChallenge();
  delete state.drafts[challenge.id];
  els.codeEditor.value = challenge.starterCode;
  saveState();
  els.consoleStatus.textContent = "Ready";
  els.consoleStatus.className = "console-status";
  els.consoleOutput.textContent = "Starter code restored.";
  els.consoleFeedback.textContent = "";
  els.nextSuccessButton.classList.remove("show");
  updateLineNumbers();
  showToast("Starter code restored");
}

function updateLineNumbers() {
  const count = Math.max(1, els.codeEditor.value.split("\n").length);
  els.lineGutter.innerHTML = Array.from({ length: count }, (_, i) => `<span>${i + 1}</span>`).join("");
  els.lineGutter.scrollTop = els.codeEditor.scrollTop;
}

function handleEditorKeydown(event) {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = els.codeEditor.selectionStart;
    const end = els.codeEditor.selectionEnd;
    els.codeEditor.setRangeText("  ", start, end, "end");
    saveDraft();
    updateLineNumbers();
  }
}

function runChallenge() {
  clearTimeout(runTimeout);
  const challenge = activeChallenge();
  els.consoleStatus.textContent = "Running";
  els.consoleStatus.className = "console-status running";
  els.consoleOutput.textContent = "Checking your solution…";
  els.consoleFeedback.textContent = "";
  els.nextSuccessButton.classList.remove("show");
  playChime("run");
  runTimeout = setTimeout(() => {
    let result;
    try {
      result = challenge.check(els.codeEditor.value);
    } catch {
      result = fail("This solution could not be checked. Review the challenge and try again.");
    }
    els.consoleOutput.textContent = result.output;
    if (result.success) {
      els.consoleStatus.textContent = "Passed";
      els.consoleStatus.className = "console-status pass";
      els.consoleOutput.className = "console-output pass";
      els.consoleFeedback.textContent = result.message;
      els.consoleFeedback.className = "console-feedback success";
      els.nextSuccessButton.classList.toggle("show", state.activeIndex[state.activeLanguage] < CHALLENGES[state.activeLanguage].length - 1);
      els.consoleStatus.classList.add("celebrating");
      celebrateProgress();
      burstSparkles();
      playChime("pass");
      completeChallenge(challenge);
    } else {
      els.consoleStatus.textContent = "Try again";
      els.consoleStatus.className = "console-status fail";
      els.consoleOutput.className = "console-output";
      els.consoleFeedback.textContent = result.message;
      els.consoleFeedback.className = "console-feedback error";
    }
  }, 260);
}

function completeChallenge(challenge) {
  if (state.completed[challenge.id]) {
    els.completionMark.classList.add("complete");
    return;
  }
  state.completed[challenge.id] = true;
  state.xp += challenge.xp;
  updateDailyStreak();
  state.lastSolvedDate = todayKey();
  els.completionMark.classList.add("complete");
  els.completionMark.setAttribute("aria-label", "Completed");
  saveState();
  renderProgress();
  renderDrawer();
  showToast(`Challenge complete · +${challenge.xp} XP`);
}

function updateDailyStreak() {
  const today = todayKey();
  if (state.lastActiveDate !== today) {
    if (state.lastActiveDate) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const expected = dateKey(yesterday);
      state.streak = state.lastActiveDate === expected ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastActiveDate = today;
  }
}

function getLevelInfo(xp) {
  let level = 1;
  let start = 0;
  let needed = 50;
  while (xp >= start + needed) {
    start += needed;
    level += 1;
    needed = 50 + (level - 1) * 25;
  }
  return { level, start, next: start + needed, progress: clamp(((xp - start) / needed) * 100, 0, 100) };
}

function toggleHint() {
  const open = els.hintButton.getAttribute("aria-expanded") !== "true";
  els.hintButton.setAttribute("aria-expanded", String(open));
  els.hintContent.classList.toggle("open", open);
}

function toggleSolutionReveal() {
  const revealed = els.revealSolution.getAttribute("aria-expanded") !== "true";
  const challenge = activeChallenge();
  els.revealSolution.setAttribute("aria-expanded", String(revealed));
  els.revealSolution.textContent = revealed ? "Hide Solution" : "Reveal Solution";
  els.solutionReveal.hidden = !revealed;
  els.solutionReveal.textContent = revealed ? challenge.solution : "";
}

function celebrateProgress() {
  els.xpPill.classList.remove("xp-celebrating");
  void els.xpPill.offsetWidth;
  els.xpPill.classList.add("xp-celebrating");
  els.levelRing.classList.remove("progress-celebrating");
  void els.levelRing.offsetWidth;
  els.levelRing.classList.add("progress-celebrating");
  setTimeout(() => {
    els.xpPill.classList.remove("xp-celebrating");
    els.levelRing.classList.remove("progress-celebrating");
  }, 900);
}

function burstSparkles() {
  const positions = [
    ["-16px", "-10px"], ["-9px", "-19px"], ["2px", "-22px"],
    ["13px", "-17px"], ["20px", "-7px"], ["9px", "4px"]
  ];
  positions.forEach(([x, y], index) => {
    const sparkle = document.createElement("span");
    sparkle.className = "pass-sparkle";
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.style.setProperty("--spark-x", x);
    sparkle.style.setProperty("--spark-y", y);
    sparkle.style.setProperty("--spark-delay", `${index * 24}ms`);
    els.consoleStatus.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 760);
  });
}

function openDrawer() {
  renderDrawer();
  els.drawerScrim.hidden = false;
  els.drawerScrim.classList.add("open");
  els.challengeDrawer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => els.challengeDrawer.classList.add("open"));
  els.closeDrawer.focus();
}

function closeDrawer() {
  if (!els.challengeDrawer.classList.contains("open")) return;
  els.challengeDrawer.classList.remove("open");
  els.challengeDrawer.setAttribute("aria-hidden", "true");
  els.drawerScrim.classList.remove("open");
  setTimeout(() => { els.drawerScrim.hidden = true; }, 280);
  els.challengesButton.focus();
}

function toggleCustomize() {
  if (els.customizePopover.classList.contains("open")) closeCustomize();
  else openCustomize();
}

function openCustomize() {
  els.popoverBackdrop.hidden = false;
  els.customizePopover.setAttribute("aria-hidden", "false");
  els.customizeButton.setAttribute("aria-expanded", "true");
  els.customizePopover.classList.add("open");
  renderSettings();
  els.closeCustomize.focus();
}

function closeCustomize() {
  if (!els.customizePopover.classList.contains("open")) return;
  els.customizePopover.classList.remove("open");
  els.customizePopover.setAttribute("aria-hidden", "true");
  els.customizeButton.setAttribute("aria-expanded", "false");
  els.popoverBackdrop.hidden = true;
  els.customizeButton.focus();
}

function changeSetting(setting, value) {
  if (setting === "soundEnabled") value = value === "true";
  if (setting === "accent" && !["graphite","blue","sage","amber","coral","plum"].includes(value)) return;
  if (setting === "theme" && !["light","dark","system"].includes(value)) return;
  if (setting === "fontScale" && !["compact","default","comfortable"].includes(value)) return;
  if (setting === "layoutMode" && !["split","focus"].includes(value)) return;
  if (setting === "motionMode" && !["fluid","reduced"].includes(value)) return;
  state[setting] = value;
  saveState();
  applyAppearance();
  renderSettings();
  if (setting === "layoutMode") els.workbench.classList.toggle("focus-mode", value === "focus");
  showToast("Preference updated");
}

function handleResetProgress() {
  if (els.resetProgress.classList.contains("confirming")) {
    clearTimeout(resetConfirmTimer);
    const language = state.activeLanguage;
    const activeIndex = { ...state.activeIndex };
    state = structuredClone(DEFAULT_STATE);
    state.activeLanguage = language;
    state.activeIndex = activeIndex;
    saveState();
    applyAppearance();
    els.resetProgress.textContent = "Reset";
    els.resetProgress.classList.remove("confirming");
    renderAll();
    closeCustomize();
    showToast("Progress reset");
    return;
  }
  els.resetProgress.textContent = "Confirm";
  els.resetProgress.classList.add("confirming");
  resetConfirmTimer = setTimeout(() => {
    els.resetProgress.textContent = "Reset";
    els.resetProgress.classList.remove("confirming");
  }, 3500);
}

function updateSegmentedThumb(segment) {
  if (!segment) return;
  const thumb = segment.querySelector(".segmented-thumb");
  const active = segment.querySelector(".segmented-button.active");
  if (!thumb || !active) return;
  const segmentRect = segment.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  thumb.style.width = `${activeRect.width}px`;
  thumb.style.transform = `translateX(${activeRect.left - segmentRect.left - 3}px)`;
}

function updateRunShortcut() {
  els.runShortcut.textContent = /Mac|iPhone|iPad/i.test(navigator.platform) ? "⌘↵" : "Ctrl↵";
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  showToast(message);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-mark"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5.5 10.5 3 3 6-7"></path></svg></span><span>${escapeHTML(message)}</span>`;
  els.toastRegion.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("leaving");
    setTimeout(() => toast.remove(), 240);
  }, 2200);
}

let audioContext = null;
function playChime(kind) {
  if (!state.soundEnabled) return;
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const notes = kind === "run" ? [523.25] : [659.25, 783.99];
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      const start = now + index * 0.08;
      const duration = kind === "run" ? 0.09 : 0.16;
      const volume = kind === "run" ? 0.008 : 0.025;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.02);
    });
  } catch (error) {
    if (error.name !== "NotAllowedError" && error.name !== "InvalidStateError") console.warn("Audio feedback unavailable.", error);
  }
}

function pass(output, message) { return { success: true, output, message }; }
function fail(message) { return { success: false, output: "No output match yet.", message }; }

function extractLuaStrings(code) {
  return (code.match(/["']([^"']*)["']/g) || []).map(value => value.slice(1, -1));
}
function extractPythonStrings(code) {
  return (code.match(/(?:f)?["']([^"']*)["']/g) || []).map(value => value.replace(/^f["']|["']$/g, ""));
}
function extractJSStrings(code) {
  return (code.match(/["'`]([^"'`]*)["'`]/g) || []).map(value => value.slice(1, -1));
}

function todayKey() {
  return dateKey(new Date());
}
function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character]);
}
