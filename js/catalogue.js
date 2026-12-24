/*
 * ARC Social · catalogue page: search form, filters, results list and book details.
 * Uses window.ARC (js/site.js) for language and wording, and window.ARC_CATALOGUE
 * (js/catalogue-api.js) for the Apps Script search. Loaded on catalogue.html only.
 *
 * Rules:
 *  - The site language (EN / मराठी) decides which catalogue is searched.
 *  - A search needs at least MIN_CHARS characters of a title or author, OR a chosen genre
 *    or age group (then any text, or none, is allowed). Nothing lists the whole catalogue.
 *  - URL parameters: ?q=text (from the home page search) and ?language=English|Marathi.
 */
(function () {
  const form = document.getElementById("catalogue-search");
  if (!form || !window.ARC || !window.ARC_CATALOGUE) return;

  const MIN_CHARS = 3;
  const API = window.ARC_CATALOGUE;
  const t = (key) => window.ARC.t(key) || key;
  const lang = () => window.ARC.getLanguage();

  // Age options per language. Each option sends one request per exact Age value in
  // the catalogue data (the API matches Age exactly), and the results are merged.
  const AGE_GROUPS = {
    en: [
      { label: "Young Children", values: ["Young Children"] },
      { label: "Children", values: ["Children"] },
      { label: "Teen", values: ["Teen"] },
      { label: "Young Adult", values: ["Young Adult"] },
      { label: "Adult", values: ["Adult", "Adults"] },
    ],
    mr: [
      { label: "प्रौढ", values: ["प्रौढ", "प्रौढ "] },
      { label: "युवा / प्रौढ", values: ["युवा / प्रौढ"] },
      { label: "सर्व वयोगट", values: ["सर्व वयोगट"] },
      { label: "पालकांसाठी", values: ["पालकांसाठी"] },
    ],
  };

  const els = {
    query: document.getElementById("book-search"),
    genre: document.getElementById("genre-filter"),
    age: document.getElementById("age-filter"),
    message: document.getElementById("catalogue-message-text"),
    retry: document.getElementById("retry-search"),
    clear: document.getElementById("clear-filters"),
    nav: document.getElementById("alphabet-nav"),
    results: document.getElementById("book-results"),
    dialog: document.getElementById("book-dialog"),
  };

  let books = [];
  let hasSearched = false;
  let searchId = 0;
  let message = { key: "catalogue.msg.prompt" };

  // ---- Status message (re-rendered on language change, so it stores the key, not text)
  function showMessage(key, count) {
    message = { key, count };
    els.message.removeAttribute("data-i18n");
    let text = t(key);
    if (count !== undefined) {
      const locale = lang() === "mr" ? "mr-IN" : "en-IN";
      text = text.replace("{n}", count.toLocaleString(locale));
    }
    els.message.textContent = text;
    els.retry.hidden = key !== "catalogue.msg.error";
    // Spinner before "Searching the catalogue…"; any other message removes it.
    els.message.parentElement.classList.toggle("is-searching", key === "catalogue.msg.searching");
  }

  // ---- Filters
  function addOption(select, value, label) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  }

  function resetSelect(select) {
    while (select.options.length > 1) select.remove(1);
    select.value = "";
  }

  async function loadFilters() {
    const language = lang();
    resetSelect(els.age);
    (AGE_GROUPS[language] || []).forEach((group, i) => addOption(els.age, String(i), group.label));

    resetSelect(els.genre);
    try {
      const response = await fetch(`data/genre${language}`);
      if (!response.ok) throw new Error(response.statusText);
      const genres = (await response.text())
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
      if (language !== lang()) return; // language changed while loading
      genres.forEach((genre) => addOption(els.genre, genre, genre));
    } catch (error) {
      console.error("ARC: could not load genre list", error);
    }
  }

  function selectedAgeValues() {
    const group = (AGE_GROUPS[lang()] || [])[Number(els.age.value)];
    return els.age.value !== "" && group ? group.values : [];
  }

  // ---- Search
  const longEnough = (text) => [...text].length >= MIN_CHARS;

  // Bring the status line ("Searching…", hints, results count) into view, unless it is
  // already in the top three-quarters of the screen, so visitors see the search react.
  const controls = els.message.closest(".catalogue-controls");
  function revealStatus() {
    const box = controls.getBoundingClientRect();
    if (box.top >= 0 && box.bottom <= window.innerHeight * 0.75) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    controls.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }

  // options.reveal = false skips the scroll (used when the language switch re-runs a search).
  async function search(options) {
    const reveal = !(options && options.reveal === false);
    let query = els.query.value.trim();
    const filtered = els.genre.value !== "" || els.age.value !== "";
    if (!filtered && !longEnough(query)) {
      clearResults();
      showMessage("catalogue.msg.min-chars");
      if (reveal) revealStatus();
      return;
    }

    const id = ++searchId;
    hasSearched = true;
    clearResults(); // remove the previous search's results while the new one runs
    showMessage("catalogue.msg.searching");
    if (reveal) revealStatus();
    els.results.setAttribute("aria-busy", "true");

    try {
      // As on the live site: in Marathi, text typed in English letters is transliterated.
      if (lang() === "mr") {
        if (query && API.isEnglish(query)) query = await API.transliterate(query);
      }
      const found = await API.searchBooks({
        query,
        genre: els.genre.value,
        ageGroups: selectedAgeValues(),
      });
      if (id !== searchId) return;
      render(found);
    } catch (error) {
      if (error.name === "AbortError" || id !== searchId) return;
      console.error("ARC: catalogue search failed", error);
      clearResults();
      showMessage("catalogue.msg.error");
    } finally {
      if (id === searchId) els.results.removeAttribute("aria-busy");
    }
  }

  function clearResults() {
    books = [];
    els.results.replaceChildren();
    els.nav.replaceChildren();
    els.nav.hidden = true;
    els.results.classList.remove("has-alphabet");
  }

  // The A–Z bar floats on the right edge, but only once the results list reaches the top
  // 60% of the screen, so it never sits over the search form and filters.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => els.nav.classList.toggle("is-visible", entries[0].isIntersecting),
      { rootMargin: "0px 0px -40% 0px" }
    ).observe(els.results);
  } else {
    els.nav.classList.add("is-visible");
  }

  // ---- Results list: grouped by the first letter of the author's surname
  function letterOf(book) {
    const first = [...String(book.LName || "").trim()][0];
    return first ? first.toUpperCase() : "#";
  }

  function isPmgNumber(number) {
    return /^\d/.test(String(number || "").trim());
  }

  function render(found) {
    clearResults();
    books = found;
    if (!books.length) {
      showMessage("catalogue.msg.no-results");
      return;
    }
    showMessage(books.length === 1 ? "catalogue.msg.found-one" : "catalogue.msg.found-many", books.length);

    const groups = new Map();
    books.forEach((book, index) => {
      const letter = letterOf(book);
      if (!groups.has(letter)) groups.set(letter, []);
      groups.get(letter).push(index);
    });
    const letters = [...groups.keys()].sort((a, b) =>
      a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b)
    );

    const fragment = document.createDocumentFragment();
    letters.forEach((letter, i) => {
      const section = document.createElement("section");
      section.className = "letter-section";
      section.id = `letter-${i}`;
      const heading = document.createElement("h3");
      heading.className = "letter-header";
      heading.textContent = letter;
      section.appendChild(heading);

      const list = document.createElement("ul");
      list.className = "book-list";
      groups.get(letter).forEach((index) => list.appendChild(bookRow(books[index], index)));
      section.appendChild(list);
      fragment.appendChild(section);
    });
    els.results.appendChild(fragment);

    // Jump bar, shown with the same rule as the live site.
    if (books.length >= 10 && letters.length >= 3) {
      letters.forEach((letter, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = letter;
        button.dataset.target = `letter-${i}`;
        els.nav.appendChild(button);
      });
      els.nav.hidden = false;
      els.results.classList.add("has-alphabet");
    }
  }

  function bookRow(book, index) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "book-row";
    button.dataset.index = String(index);

    const title = document.createElement("strong");
    title.className = "book-row-title";
    title.textContent = String(book.Title || "").trim();
    button.appendChild(title);

    const meta = document.createElement("span");
    meta.className = "book-row-meta";
    meta.textContent = [book.Author, book.Genre || book.Category, book.Age]
      .map((part) => String(part || "").trim())
      .filter(Boolean)
      .join(" · ");
    button.appendChild(meta);

    if (isPmgNumber(book.Number)) {
      const badge = document.createElement("span");
      badge.className = "pmg-badge";
      badge.textContent = "PMG";
      badge.title = t("catalogue.pmg-badge");
      button.appendChild(badge);
    }
    item.appendChild(button);
    return item;
  }

  // ---- Book details pop-up
  let detailToken = 0;

  function setFact(id, value) {
    const dd = document.getElementById(id);
    const text = String(value || "").trim();
    dd.textContent = text || "—";
  }

  async function openDetails(book) {
    const token = ++detailToken;
    const title = String(book.Title || "").trim();
    const author = String(book.Author || "").trim();
    const cover = document.getElementById("book-dialog-cover");
    const synopsis = document.getElementById("book-dialog-synopsis");

    document.getElementById("book-dialog-title").textContent = title;
    setFact("book-dialog-author", author);
    setFact("book-dialog-genre", book.Genre || book.Category);
    setFact("book-dialog-age", book.Age);
    setFact("book-dialog-number", book.Number);
    cover.hidden = true;
    cover.removeAttribute("src");
    cover.alt = "";
    synopsis.textContent = t("catalogue.detail.loading");

    if (typeof els.dialog.showModal === "function") {
      if (!els.dialog.open) els.dialog.showModal();
    } else {
      els.dialog.setAttribute("open", "");
    }

    const info = await API.getBookInfo(title, author);
    if (token !== detailToken) return;
    synopsis.textContent = info.success && info.synopsis ? info.synopsis : t("catalogue.detail.no-info");
    if (info.success && info.coverImage) {
      cover.src = info.coverImage;
      cover.alt = `${title} — ${author}`;
      cover.hidden = false;
    }
  }

  function closeDetails() {
    detailToken++;
    if (typeof els.dialog.close === "function") els.dialog.close();
    else els.dialog.removeAttribute("open");
  }

  // ---- Events
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    search();
  });

  els.retry.addEventListener("click", search);

  els.clear.addEventListener("click", () => {
    searchId++; // ignore any search still in progress
    els.results.removeAttribute("aria-busy"); // that search will not clear it now
    form.reset();
    els.query.value = "";
    els.genre.value = "";
    els.age.value = "";
    hasSearched = false;
    clearResults();
    showMessage("msg.catalogue.cleared");
  });

  els.results.addEventListener("click", (e) => {
    const row = e.target.closest(".book-row");
    if (row) openDetails(books[Number(row.dataset.index)]);
  });

  els.nav.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-target]");
    const section = button && document.getElementById(button.dataset.target);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("book-dialog-close").addEventListener("click", closeDetails);
  els.dialog.addEventListener("click", (e) => {
    if (e.target === els.dialog) closeDetails(); // click on the backdrop
  });

  // ---- Start-up: URL parameters, filter lists, then the language-change listener
  const params = new URLSearchParams(location.search);
  const urlLanguage = { english: "en", marathi: "mr" }[(params.get("language") || "").toLowerCase()];
  if (urlLanguage && urlLanguage !== lang()) window.ARC.setLanguage(urlLanguage);

  showMessage("catalogue.msg.prompt");
  const ready = loadFilters();

  document.addEventListener("arc:languagechange", () => {
    showMessage(message.key, message.count);
    loadFilters();
    if (hasSearched) search({ reveal: false }); // the other language is a different catalogue
  });

  const q = (params.get("q") || "").trim();
  if (q) {
    els.query.value = q;
    ready.then(search);
  } else if (urlLanguage) {
    els.query.focus();
  }
})();
