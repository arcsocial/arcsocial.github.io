/*
 * ARC Social Instagram Reel manager
 * Add, remove or reorder Reels in this file. Use the canonical public Reel URL.
 * Reel titles live in js/translations.js under "reels.<id>" (e.g. "reels.reel-1"),
 * in both the en and mr blocks. A Reel without a title there shows a default title.
 */
window.ARC_INSTAGRAM_REELS = [
  { id: "reel-1", url: "https://www.instagram.com/reel/DWtFV7igD2N/" },
  { id: "reel-2", url: "https://www.instagram.com/reel/DWQp8MXDAMH/" },
  { id: "reel-3", url: "https://www.instagram.com/reel/DWA_gMtjK8c/" },
  { id: "reel-4", url: "https://www.instagram.com/reel/DOoUDgijLED/" }
];

(function () {
  const host = document.getElementById("instagram-reels");
  if (!host) return;
  const reels = window.ARC_INSTAGRAM_REELS || [];
  const english = (window.ARC_I18N && window.ARC_I18N.en) || {};
  // Text is set in English here and marked with data-i18n; js/site.js translates it
  // (now, and whenever the language changes).
  const label = (el, key, fallbackKey) => {
    const useKey = english[key] ? key : fallbackKey;
    el.dataset.i18n = useKey;
    el.textContent = english[useKey] || "";
  };
  host.replaceChildren();

  if (!reels.length) {
    const empty = document.createElement("p");
    empty.className = "reels-empty";
    label(empty, "reels.empty");
    host.appendChild(empty);
    if (window.ARC) window.ARC.apply(host);
    return;
  }

  reels.forEach((reel) => {
    const card = document.createElement("article");
    card.className = "reel-embed-card";

    const heading = document.createElement("h3");
    heading.className = "reel-embed-title";
    label(heading, `reels.${reel.id}`, "reels.default-title");
    card.appendChild(heading);

    const quote = document.createElement("blockquote");
    quote.className = "instagram-media";
    quote.setAttribute("data-instgrm-permalink", reel.url);
    quote.setAttribute("data-instgrm-version", "14");
    quote.style.cssText =
      "background:#fff; border:0; border-radius:12px; box-shadow:none; margin:0 auto;" +
      "max-width:540px; min-width:260px; padding:0; width:calc(100% - 2px);";

    const fallback = document.createElement("a");
    fallback.href = reel.url;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    label(fallback, "reels.view-on-instagram");
    fallback.style.cssText = "display:block;padding:18px;text-align:center;color:#426b4b;font-weight:600;";
    quote.appendChild(fallback);
    card.appendChild(quote);
    host.appendChild(card);
  });
  if (window.ARC) window.ARC.apply(host);

  // Load Instagram's official embed script once, then ask it to process the cards.
  const processEmbeds = () => {
    if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process();
  };
  if (document.querySelector('script[data-arc-instagram-embed="true"]')) {
    processEmbeds();
  } else {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.instagram.com/embed.js";
    script.dataset.arcInstagramEmbed = "true";
    script.onload = processEmbeds;
    document.body.appendChild(script);
  }
})();
