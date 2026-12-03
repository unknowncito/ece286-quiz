// Circuits Review Trainer - app logic
(function () {
  "use strict";

  const setupEl = document.getElementById("setup");
  const quizEl = document.getElementById("quiz");
  const resultsEl = document.getElementById("results");
  const catListEl = document.getElementById("catList");

  const qCounterEl = document.getElementById("qCounter");
  const scorePillEl = document.getElementById("scorePill");
  const progressFillEl = document.getElementById("progressFill");
  const qTagEl = document.getElementById("qTag");
  const qMultiHintEl = document.getElementById("qMultiHint");
  const qTextEl = document.getElementById("qText");
  const qImageWrapEl = document.getElementById("qImageWrap");
  const qImageEl = document.getElementById("qImage");
  const optionsListEl = document.getElementById("optionsList");
  const explanationEl = document.getElementById("explanation");
  const nextBtn = document.getElementById("nextBtn");
  const checkBtn = document.getElementById("checkBtn");
  const quitBtn = document.getElementById("quitBtn");

  const bigScoreEl = document.getElementById("bigScore");
  const scoreMsgEl = document.getElementById("scoreMsg");
  const breakdownEl = document.getElementById("breakdown");
  const reviewListEl = document.getElementById("reviewList");

  let categories = [];
  let activeQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let answeredThisQuestion = false;
  let pickedSet = new Set(); // used for multi-select questions
  let sessionLog = []; // {q, chosenText, correctText, correct}

  function buildCategoryList() {
    const map = {};
    QUESTIONS.forEach((q) => {
      map[q.category] = (map[q.category] || 0) + 1;
    });
    categories = Object.keys(map);
    catListEl.innerHTML = "";
    categories.forEach((cat) => {
      const chip = document.createElement("label");
      chip.className = "cat-chip selected";
      chip.innerHTML =
        '<input type="checkbox" checked data-cat="' + escapeHtml(cat) + '" />' +
        "<span>" + escapeHtml(cat) + "</span>" +
        '<span class="count">' + map[cat] + "</span>";
      const input = chip.querySelector("input");
      input.addEventListener("change", () => {
        chip.classList.toggle("selected", input.checked);
      });
      catListEl.appendChild(chip);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function getSelectedCategories() {
    return Array.from(catListEl.querySelectorAll("input[type=checkbox]"))
      .filter((i) => i.checked)
      .map((i) => i.dataset.cat);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuestionPool(cats) {
    return QUESTIONS.filter((q) => cats.includes(q.category));
  }

  function prepareOptions(q, shuffleOpts) {
    const opts = q.options.map((text, idx) => ({ text, origIndex: idx }));
    const finalOpts = shuffleOpts ? shuffle(opts) : opts;
    if (q.multi) {
      const correctOrig = new Set(q.answer);
      const correctFinalIndices = finalOpts
        .map((o, i) => (correctOrig.has(o.origIndex) ? i : -1))
        .filter((i) => i !== -1);
      return { finalOpts, correctFinalIndices };
    }
    const correctFinalIndex = finalOpts.findIndex((o) => o.origIndex === q.answer);
    return { finalOpts, correctFinalIndex };
  }

  function startQuiz(questionList, shuffleOpts) {
    activeQuestions = questionList.map((q) => {
      const prepared = prepareOptions(q, shuffleOpts);
      return Object.assign({}, q, prepared);
    });
    currentIndex = 0;
    score = 0;
    sessionLog = [];
    setupEl.style.display = "none";
    resultsEl.style.display = "none";
    quizEl.style.display = "block";
    renderQuestion();
  }

  function renderQuestion() {
    answeredThisQuestion = false;
    pickedSet = new Set();
    nextBtn.disabled = true;
    nextBtn.textContent = currentIndex === activeQuestions.length - 1 ? "Finish" : "Next Question";
    explanationEl.classList.remove("show");
    explanationEl.innerHTML = "";

    const q = activeQuestions[currentIndex];
    qCounterEl.textContent = "Question " + (currentIndex + 1) + " / " + activeQuestions.length;
    scorePillEl.textContent = "Score: " + score + " / " + currentIndex;
    progressFillEl.style.width = (currentIndex / activeQuestions.length * 100) + "%";

    qTagEl.textContent = q.category;
    qMultiHintEl.style.display = q.multi ? "inline-block" : "none";
    qTextEl.textContent = q.question;

    if (q.image) {
      qImageEl.src = q.image;
      qImageWrapEl.classList.add("show");
    } else {
      qImageEl.removeAttribute("src");
      qImageWrapEl.classList.remove("show");
    }

    checkBtn.style.display = q.multi ? "inline-block" : "none";
    checkBtn.disabled = true;

    optionsListEl.innerHTML = "";
    const letters = ["A", "B", "C", "D", "E", "F"];
    q.finalOpts.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerHTML =
        '<span class="letter">' + letters[idx] + '</span><span>' + escapeHtml(opt.text) + "</span>";
      btn.addEventListener("click", () => {
        if (q.multi) toggleOption(idx, btn);
        else selectOption(idx);
      });
      optionsListEl.appendChild(btn);
    });
  }

  function toggleOption(idx, btn) {
    if (answeredThisQuestion) return;
    if (pickedSet.has(idx)) {
      pickedSet.delete(idx);
      btn.classList.remove("picked");
    } else {
      pickedSet.add(idx);
      btn.classList.add("picked");
    }
    checkBtn.disabled = pickedSet.size === 0;
  }

  function selectOption(idx) {
    if (answeredThisQuestion) return;
    answeredThisQuestion = true;
    nextBtn.disabled = false;

    const q = activeQuestions[currentIndex];
    const correct = idx === q.correctFinalIndex;
    if (correct) score++;

    const optionEls = optionsListEl.querySelectorAll(".option");
    optionEls.forEach((el, i) => {
      el.classList.add("locked");
      if (i === q.correctFinalIndex) el.classList.add("correct");
      else if (i === idx) el.classList.add("incorrect");
    });

    showExplanation(correct, q.explanation);
    scorePillEl.textContent = "Score: " + score + " / " + (currentIndex + 1);

    sessionLog.push({
      question: q.question,
      category: q.category,
      chosenText: q.finalOpts[idx].text,
      correctText: q.finalOpts[q.correctFinalIndex].text,
      correct: correct,
      originalRef: q
    });
  }

  function checkMultiAnswer() {
    if (answeredThisQuestion) return;
    answeredThisQuestion = true;
    nextBtn.disabled = false;
    checkBtn.disabled = true;

    const q = activeQuestions[currentIndex];
    const correctSet = new Set(q.correctFinalIndices);
    const correct =
      pickedSet.size === correctSet.size &&
      Array.from(pickedSet).every((i) => correctSet.has(i));
    if (correct) score++;

    const optionEls = optionsListEl.querySelectorAll(".option");
    optionEls.forEach((el, i) => {
      el.classList.add("locked");
      const isCorrectOpt = correctSet.has(i);
      const isPicked = pickedSet.has(i);
      if (isCorrectOpt && isPicked) el.classList.add("correct");
      else if (isCorrectOpt && !isPicked) el.classList.add("missed");
      else if (!isCorrectOpt && isPicked) el.classList.add("incorrect");
    });

    showExplanation(correct, q.explanation);
    scorePillEl.textContent = "Score: " + score + " / " + (currentIndex + 1);

    const chosenText = Array.from(pickedSet)
      .sort((a, b) => a - b)
      .map((i) => q.finalOpts[i].text)
      .join("; ") || "(nothing selected)";
    const correctText = q.correctFinalIndices
      .slice()
      .sort((a, b) => a - b)
      .map((i) => q.finalOpts[i].text)
      .join("; ");

    sessionLog.push({
      question: q.question,
      category: q.category,
      chosenText: chosenText,
      correctText: correctText,
      correct: correct,
      originalRef: q
    });
  }

  function showExplanation(correct, text) {
    explanationEl.classList.add("show");
    const label = correct
      ? '<b class="correct-label">Correct!</b> '
      : '<b class="incorrect-label">Not quite.</b> ';
    explanationEl.innerHTML = label + escapeHtml(text);
  }

  function nextQuestion() {
    if (currentIndex < activeQuestions.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    quizEl.style.display = "none";
    resultsEl.style.display = "block";
    progressFillEl.style.width = "100%";

    const pct = Math.round((score / activeQuestions.length) * 100);
    bigScoreEl.textContent = pct + "%";
    bigScoreEl.style.color = pct >= 80 ? "var(--good)" : pct >= 60 ? "var(--accent)" : "var(--bad)";

    let msg;
    if (pct === 100) msg = "Perfect score! You know this material cold.";
    else if (pct >= 85) msg = "Excellent work - just polish a couple weak spots.";
    else if (pct >= 70) msg = "Solid. Review your missed questions below.";
    else if (pct >= 50) msg = "Getting there - revisit the chapters you missed.";
    else msg = "Keep practicing! Re-read those chapters, then retry.";
    scoreMsgEl.textContent = msg + "  (" + score + " / " + activeQuestions.length + " correct)";

    // Per-chapter breakdown
    const byCat = {};
    sessionLog.forEach((entry) => {
      byCat[entry.category] = byCat[entry.category] || { correct: 0, total: 0 };
      byCat[entry.category].total++;
      if (entry.correct) byCat[entry.category].correct++;
    });
    breakdownEl.innerHTML = "";
    Object.keys(byCat).sort().forEach((cat) => {
      const d = byCat[cat];
      const pctCat = Math.round((d.correct / d.total) * 100);
      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML =
        "<span>" + escapeHtml(cat) + "</span><span class='pct'>" + d.correct + " / " + d.total + " (" + pctCat + "%)</span>";
      breakdownEl.appendChild(row);
    });

    // Review missed
    reviewListEl.innerHTML = "";
    const missed = sessionLog.filter((e) => !e.correct);
    if (missed.length) {
      const heading = document.createElement("h3");
      heading.textContent = "Review missed questions (" + missed.length + ")";
      heading.style.marginBottom = "8px";
      reviewListEl.appendChild(heading);
      missed.forEach((entry) => {
        const div = document.createElement("div");
        div.className = "review-item";
        div.innerHTML =
          '<div class="q">[' + escapeHtml(entry.category) + "] " + escapeHtml(entry.question) + "</div>" +
          '<div>Your answer: <span class="you">' + escapeHtml(entry.chosenText) + "</span></div>" +
          '<div>Correct answer: <span class="correct-ans">' + escapeHtml(entry.correctText) + "</span></div>";
        reviewListEl.appendChild(div);
      });
    }

    window._lastMissedQuestions = missed.map((e) => e.originalRef);
  }

  function goToSetup() {
    quizEl.style.display = "none";
    resultsEl.style.display = "none";
    setupEl.style.display = "block";
  }

  // ---- wire up setup screen ----
  buildCategoryList();

  document.getElementById("selectAllBtn").addEventListener("click", () => {
    catListEl.querySelectorAll("input[type=checkbox]").forEach((i) => {
      i.checked = true;
      i.closest(".cat-chip").classList.add("selected");
    });
  });
  document.getElementById("selectNoneBtn").addEventListener("click", () => {
    catListEl.querySelectorAll("input[type=checkbox]").forEach((i) => {
      i.checked = false;
      i.closest(".cat-chip").classList.remove("selected");
    });
  });

  document.getElementById("startBtn").addEventListener("click", () => {
    const cats = getSelectedCategories();
    if (!cats.length) {
      alert("Pick at least one chapter first!");
      return;
    }
    let pool = buildQuestionPool(cats);
    pool = shuffle(pool);
    const n = Math.max(1, Math.min(parseInt(document.getElementById("numQ").value, 10) || pool.length, pool.length));
    const chosen = pool.slice(0, n);
    const shuffleOpts = document.getElementById("shuffleOpts").checked;
    startQuiz(chosen, shuffleOpts);
  });

  document.getElementById("fullExamBtn").addEventListener("click", () => {
    const all = shuffle(QUESTIONS);
    startQuiz(all, document.getElementById("shuffleOpts").checked);
  });

  checkBtn.addEventListener("click", checkMultiAnswer);
  nextBtn.addEventListener("click", nextQuestion);
  quitBtn.addEventListener("click", goToSetup);

  document.getElementById("restartBtn").addEventListener("click", goToSetup);
  document.getElementById("retryMissedBtn").addEventListener("click", () => {
    const missed = window._lastMissedQuestions || [];
    if (!missed.length) {
      alert("No missed questions to retry - great job!");
      return;
    }
    startQuiz(shuffle(missed), document.getElementById("shuffleOpts").checked);
  });
})();
