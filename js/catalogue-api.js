/*
 * ARC Social · catalogue API client
 *
 * Calls the EXISTING Google Apps Script book search used by arcsocial.in.
 * The request and response format must stay exactly as the live site uses it
 * (live repo: js/api.js and js/library-api-client.js); do not change the Apps Script.
 *
 *   Request:  GET <API_URL>?action=getFilteredBooks&apiKey=…&origin=…&language=en|mr
 *             [&query=…][&genre=…][&ageGroup=…][&author=…]   (empty values are left out)
 *   Response: { status: "success", data: [{ Title, Author, Category, Genre, Age, LName, Number }] }
 *             or { status: "error", message }
 *
 * The script only answers pages served from https://arcsocial.in, https://arcsocial.github.io
 * or http://localhost:8000 (it checks `origin`). Opening the file directly (file://) or using
 * another port shows the "could not be reached" message.
 *
 * Exposes window.ARC_CATALOGUE. Loaded on catalogue.html only, after js/site.js.
 */
(function () {
  const API_URL =
    "https://script.google.com/macros/s/AKfycbwzbqTijTdpMjc-9ZRcOf_twDJ3xxxVu_-VCd9CEZArRaymCpefupk9OXHPw-IB4m71/exec";
  // Same public key the live site sends from its browser code.
  const API_KEY = "ARCvCZVYHN89ZO6zPLwTedKosWgXXgdcEdKusW";

  function getLanguage() {
    return (window.ARC && window.ARC.getLanguage()) || document.documentElement.lang || "en";
  }

  // One getFilteredBooks request, built the same way as the live makeRequest().
  async function request(params, signal) {
    const all = Object.assign({}, params, {
      apiKey: API_KEY,
      origin: window.location.origin,
      language: getLanguage(),
      action: "getFilteredBooks",
    });
    const url = new URL(API_URL);
    Object.keys(all).forEach((key) => {
      if (all[key]) url.searchParams.append(key, all[key]);
    });
    const response = await fetch(url, { method: "GET", redirect: "follow", signal });
    if (!response.ok) throw new Error(`API error: ${response.status} ${response.statusText}`);
    const result = await response.json();
    if (result.status === "error") throw new Error(`API returned error: ${result.message}`);
    // The script answers {success:false, error:"Unauthorized origin"} when the page is not
    // served from an allowed address (arcsocial.in, arcsocial.github.io, http://localhost:8000).
    if (result.success === false) throw new Error(`API refused the request: ${result.error}`);
    return Array.isArray(result.data) ? result.data : [];
  }

  let controller = null;

  /*
   * searchBooks({ query, genre, author, ageGroups })
   * ageGroups is a list of exact Age values. The API matches one value per request,
   * so when there are several (e.g. "Adult" and "Adults") one request is sent per
   * value and the results are merged and sorted by author surname.
   * A new search cancels the one still in progress (it rejects with AbortError).
   */
  async function searchBooks(criteria) {
    if (controller) controller.abort();
    controller = new AbortController();
    const signal = controller.signal;
    const base = { query: criteria.query, genre: criteria.genre, author: criteria.author };
    const ages = criteria.ageGroups && criteria.ageGroups.length ? criteria.ageGroups : [""];

    const lists = await Promise.all(
      ages.map((age) => request(Object.assign({}, base, { ageGroup: age }), signal))
    );
    if (lists.length === 1) return lists[0];
    return lists
      .flat()
      .sort((a, b) => String(a.LName || "").localeCompare(String(b.LName || "")));
  }

  // Cover and synopsis from Google Books (port of the live getBookInfo).
  async function getBookInfo(title, author) {
    const query = encodeURIComponent(`intitle:${title} inauthor:${author}`);
    const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=1`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (!data.totalItems || !data.items || !data.items.length) return { success: false };
      const book = data.items[0].volumeInfo || {};
      // Titles like "Series - Book" are compared on the part after the dash, as on the live site.
      const parts = title.split("-");
      const check = (parts.length > 1 ? parts[1] : title).trim().toLowerCase();
      if (!String(book.title || "").trim().toLowerCase().includes(check)) return { success: false };
      return {
        success: true,
        synopsis: book.description ? book.description.substring(0, 450) + "..." : "",
        coverImage: book.imageLinks ? book.imageLinks.thumbnail.replace(/^http:/, "https:") : null,
      };
    } catch (error) {
      return { success: false };
    }
  }

  // True when most of the text is Latin letters (port of the live isEnglish).
  function isEnglish(text) {
    const letterCount = (text.match(/[a-zA-Z]/g) || []).length;
    const totalChars = text.replace(/\s/g, "").length;
    return totalChars > 0 && letterCount / totalChars > 0.6;
  }

  // Latin → Devanagari for Marathi searches (port of the live transliterate).
  async function transliterate(text) {
    try {
      const response = await fetch(
        "https://inputtools.google.com/request?text=" +
          encodeURIComponent(text) +
          "&itc=mr-t-i0-und&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8"
      );
      const data = await response.json();
      return data[0] === "SUCCESS" ? data[1][0][1][0] : text;
    } catch (error) {
      return text;
    }
  }

  window.ARC_CATALOGUE = { getLanguage, searchBooks, getBookInfo, isEnglish, transliterate };
})();
