/*
 * ARC Social site behaviour: English / Marathi switching and the home hero slideshow.
 * The catalogue search lives in js/catalogue.js.
 * All wording comes from js/translations.js (window.ARC_I18N), which must load first.
 *
 * Page markup:
 *   data-i18n="key"                       replace the element's text (icon children are kept)
 *   data-i18n-html="key"                  replace the element's HTML (for values with <br>)
 *   data-i18n-attr="alt:key; aria-label:key"   translate attributes
 *
 * JavaScript:
 *   ARC.t("key")             text in the current language
 *   ARC.getLanguage()        "en" or "mr"
 *   ARC.setLanguage("mr")    switch language
 *   ARC.apply(element)       translate newly added content
 *   document.addEventListener("arc:languagechange", e => e.detail.lang)
 *
 * Add ?i18n=check to a page URL to list missing translations in the browser console.
 */
(function () {
  const STORAGE_KEY = "arc-language";
  const LANGUAGES = ["en", "mr"];
  const dictionary = window.ARC_I18N || { en: {}, mr: {} };
  const missing = new Set();
  let current = "en";

  if (!window.ARC_I18N) console.warn("ARC: js/translations.js did not load; showing page text as written.");

  function t(key, lang) {
    lang = lang || current;
    const value = (dictionary[lang] || {})[key];
    if (value !== undefined && value !== "") return value;
    missing.add(`${lang}: ${key}`);
    if (lang !== "en") return t(key, "en");
    return undefined;
  }

  // Replace an element's label text without removing icon children such as <span>↗︎</span>.
  function setText(el, value) {
    if (!el.children.length) {
      el.textContent = value;
      return;
    }
    const textNode = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
    if (!textNode) {
      el.insertBefore(document.createTextNode(value + " "), el.firstChild);
      return;
    }
    const lead = textNode.textContent.match(/^\s*/)[0];
    const trail = textNode.textContent.match(/\s*$/)[0];
    textNode.textContent = lead + value + trail;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (value !== undefined) setText(el, value);
    });
    root.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const value = t(el.dataset.i18nHtml);
      if (value !== undefined) el.innerHTML = value;
    });
    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s && s.trim());
        if (!attr || !key) return;
        const value = t(key);
        if (value !== undefined) el.setAttribute(attr, value);
      });
    });
  }

  function setLanguage(lang) {
    current = LANGUAGES.includes(lang) ? lang : "en";
    document.documentElement.lang = current;
    apply(document);
    document.querySelectorAll(".language-switch").forEach((button) => {
      const active = button.dataset.lang === current;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem(STORAGE_KEY, current);
    } catch (e) {
      /* storage unavailable (private mode / file://): language still switches */
    }
    document.dispatchEvent(new CustomEvent("arc:languagechange", { detail: { lang: current } }));
  }

  function checkTranslations() {
    const used = new Set();
    document.querySelectorAll("[data-i18n]").forEach((el) => used.add(el.dataset.i18n));
    document.querySelectorAll("[data-i18n-html]").forEach((el) => used.add(el.dataset.i18nHtml));
    document.querySelectorAll("[data-i18n-attr]").forEach((el) =>
      el.dataset.i18nAttr.split(";").forEach((pair) => pair.includes(":") && used.add(pair.split(":")[1].trim()))
    );
    const problems = [];
    used.forEach((key) =>
      LANGUAGES.forEach((lang) => {
        if (!(dictionary[lang] || {})[key]) problems.push({ key, missingIn: lang });
      })
    );
    const enKeys = Object.keys(dictionary.en || {});
    const mrKeys = Object.keys(dictionary.mr || {});
    enKeys.filter((k) => !mrKeys.includes(k)).forEach((key) => problems.push({ key, missingIn: "mr (file)" }));
    mrKeys.filter((k) => !enKeys.includes(k)).forEach((key) => problems.push({ key, missingIn: "en (file)" }));
    if (problems.length) console.table(problems);
    else console.info(`ARC i18n check: all ${used.size} keys on this page exist in English and Marathi.`);
  }

  window.ARC = Object.assign(window.ARC || {}, {
    t,
    apply,
    setLanguage,
    getLanguage: () => current,
    missingTranslations: () => [...missing],
  });

  let saved = "en";
  try {
    saved = localStorage.getItem(STORAGE_KEY) || "en";
  } catch (e) {
    /* ignore */
  }
  document.querySelectorAll(".language-switch").forEach((button) =>
    button.addEventListener("click", () => setLanguage(button.dataset.lang))
  );
  setLanguage(saved);
  if (/[?&]i18n=check\b/.test(location.search)) checkTranslations();

  // ---- Home hero slideshow: fade to the next image every few seconds
  const slideshow = document.querySelector(".hero-slides");
  if (slideshow) {
    const SLIDE_SECONDS = 4;
    const slides = Array.from(slideshow.querySelectorAll(".hero-photo"));
    const visual = slideshow.closest(".hero-visual");
    const currentLabel = visual && visual.querySelector(".hero-index-current");
    const totalLabel = visual && visual.querySelector(".hero-index-total");
    const pad = (n) => String(n).padStart(2, "0");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let index = 0;
    let timer = null;

    if (totalLabel) totalLabel.textContent = pad(slides.length);

    // Slides marked data-image-defer start without a src (js/site-images.js keeps the path in
    // data-src). Each one is loaded a slide ahead, so the page does not fetch every photo at once.
    const load = (i) => {
      const img = slides[i];
      if (img && !img.getAttribute("src") && img.dataset.src) img.src = img.dataset.src;
    };
    const ready = (img) => img.complete && img.naturalWidth > 0;

    const show = (next) => {
      slides[index].classList.remove("is-active");
      slides[index].setAttribute("aria-hidden", "true");
      index = next;
      slides[index].classList.add("is-active");
      slides[index].removeAttribute("aria-hidden");
      if (currentLabel) currentLabel.textContent = pad(index + 1);
      load((index + 1) % slides.length);
    };
    const advance = () => {
      const next = (index + 1) % slides.length;
      load(next);
      // Never fade to a photo that has not arrived yet; try again on the next tick.
      if (ready(slides[next])) show(next);
    };
    const start = () => {
      if (timer || slides.length < 2 || reduceMotion) return;
      timer = setInterval(advance, SLIDE_SECONDS * 1000);
    };
    const stop = () => {
      clearInterval(timer);
      timer = null;
    };

    // Pause while the visitor hovers over the image or the browser tab is hidden.
    slideshow.addEventListener("mouseenter", stop);
    slideshow.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    start();
    // Fetch the second photo once the rest of the page has loaded, ready for the first fade.
    // With reduced motion the slideshow never moves, so the other photos are never needed.
    if (!reduceMotion) {
      if (document.readyState === "complete") load(1);
      else window.addEventListener("load", () => load(1), { once: true });
    }
  }
})();
