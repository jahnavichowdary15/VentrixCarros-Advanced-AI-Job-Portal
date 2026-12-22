// Page behaviour ported from frontend/help.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const faqQuestions = document.querySelectorAll(".faq-question");
    const faqItems = document.querySelectorAll(".faq-item");
    const helpSearch = document.getElementById("helpSearch");
    const helpSearchInput = document.getElementById("helpSearchInput");
    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const API_BASE_URL = API_ORIGIN + "/api/v1";

    const token = localStorage.getItem("ventrixToken") || sessionStorage.getItem("ventrixToken");
    document.getElementById("loginButton").hidden = Boolean(token);
    document.getElementById("signupButton").hidden = Boolean(token);
    document.getElementById("dashboardButton").hidden = !token;
    document.getElementById("profileButton").hidden = !token;

    faqQuestions.forEach((question) => {
      question.addEventListener("click", () => {
        const currentItem = question.parentElement;
        faqItems.forEach((item) => {
          if (item !== currentItem) item.classList.remove("open");
        });
        currentItem.classList.toggle("open");
      });
    });

    // Search: every word of the query is matched against each article's
    // question, answer and keywords (also partial words, e.g. "interv").
    // When nothing matches, the closest articles are suggested instead of an alert.
    const helpStatus = document.getElementById("helpSearchStatus");
    const STOP = new Set(["a","an","the","to","i","my","me","how","do","can","is","are","what","where","for","of","in","on","and","or","with","it","does","why","when","not"]);
    const words = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w));
    const itemText = (item) => (item.textContent + " " + (item.dataset.keywords || "")).toLowerCase();
    const itemWords = new Map([...faqItems].map((item) => [item, words(itemText(item))]));

    const scoreItem = (item, terms) => {
      const list = itemWords.get(item);
      let score = 0;
      for (const term of terms) {
        if (list.includes(term)) score += 3;
        else if (list.some((w) => w.startsWith(term) || (term.length > 3 && term.startsWith(w.slice(0, Math.max(4, w.length - 2)))))) score += 2;
        else if (term.length > 3 && list.some((w) => w.includes(term.slice(0, 4)))) score += 1;
      }
      return score;
    };

    const showAll = () => {
      faqItems.forEach((item) => { item.style.display = ""; item.classList.remove("open"); item.style.order = ""; });
      helpStatus.hidden = true;
      helpStatus.innerHTML = "";
    };

    const setStatus = (html) => { helpStatus.innerHTML = html; helpStatus.hidden = false; };
    const escapeHtml = (v) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const runSearch = (raw) => {
      const query = raw.trim();
      if (!query) { showAll(); return; }
      const terms = words(query);
      const scored = [...faqItems].map((item) => ({ item, score: terms.length ? scoreItem(item, terms) : 0 }));
      const best = Math.max(0, ...scored.map((s) => s.score));
      const threshold = Math.max(2, Math.ceil(best * 0.5));
      const matches = scored.filter((s) => s.score >= threshold).sort((a, b) => b.score - a.score);

      if (matches.length) {
        faqItems.forEach((item) => { item.style.display = "none"; item.classList.remove("open"); });
        matches.forEach(({ item }, index) => {
          item.style.display = "";
          item.style.order = String(index);
          if (index === 0) item.classList.add("open");
        });
        setStatus(`Showing ${matches.length} article${matches.length === 1 ? "" : "s"} for “${escapeHtml(query)}”. <button type="button" class="help-status-link" data-action="clear">Show all articles</button>`);
      } else {
        // No match: suggest popular articles and offer to ask the team.
        const suggested = [...faqItems].slice(0, 4);
        faqItems.forEach((item) => { item.style.display = "none"; item.classList.remove("open"); });
        suggested.forEach((item, index) => { item.style.display = ""; item.style.order = String(index); });
        setStatus(`We couldn't find an article for “${escapeHtml(query)}”. Here are some popular articles instead, or <button type="button" class="help-status-link" data-action="ask">ask our support team</button>. <button type="button" class="help-status-link" data-action="clear">Show all articles</button>`);
      }
      document.getElementById("faq").scrollIntoView({ behavior: "smooth", block: "start" });
    };

    helpSearch.addEventListener("submit", (event) => {
      event.preventDefault();
      runSearch(helpSearchInput.value);
    });

    helpSearchInput.addEventListener("input", () => {
      if (!helpSearchInput.value.trim()) showAll();
    });

    helpStatus.addEventListener("click", (event) => {
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (action === "clear") { helpSearchInput.value = ""; showAll(); }
      if (action === "ask") {
        const subject = document.getElementById("contactSubject");
        subject.value = `Help with: ${helpSearchInput.value.trim()}`.slice(0, 150);
        contactForm.scrollIntoView({ behavior: "smooth", block: "center" });
        document.getElementById("contactName").focus({ preventScroll: true });
      }
    });

    // Category cards show only the articles in that category.
    document.querySelectorAll(".category-card[data-category]").forEach((card) => {
      card.addEventListener("click", () => {
        const category = card.dataset.category;
        const label = card.querySelector("h2")?.textContent.trim() || "this topic";
        helpSearchInput.value = "";
        faqItems.forEach((item) => {
          item.style.order = "";
          item.classList.remove("open");
          item.style.display = item.dataset.category === category ? "" : "none";
        });
        setStatus(`Showing articles about ${escapeHtml(label)}. <button type="button" class="help-status-link" data-action="clear">Show all articles</button>`);
      });
    });

    // Open the matching category when arriving with #jobs, #ai, #profile or #account
    // (the Contact page links here), or run a search from ?q=.
    const params = new URLSearchParams(window.location.search);
    const hashCategory = window.location.hash.replace("#", "");
    if (params.get("q")) { helpSearchInput.value = params.get("q"); runSearch(params.get("q")); }
    else if (hashCategory) document.querySelector(`.category-card[data-category="${CSS.escape(hashCategory)}"]`)?.click();

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const originalButtonText = submitButton.textContent;
      const payload = {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        category: "Help Center",
        subject: document.getElementById("contactSubject").value.trim(),
        message: document.getElementById("contactMessage").value.trim()
      };
      contactSuccess.classList.remove("error");
      contactSuccess.classList.add("show");
      contactSuccess.textContent = "Sending your message...";
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        let result;
        try { result = await response.json(); }
        catch { throw new Error("The server returned an invalid response."); }
        if (!response.ok || result.success !== true) {
          throw new Error(result.message || "Unable to send your message. Please try again.");
        }
        contactSuccess.textContent = "Thank you! Your message has been sent successfully.";
        contactForm.reset();
      } catch (error) {
        contactSuccess.textContent = error.message || "Unable to send your message. Please try again later.";
        contactSuccess.classList.add("error");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    });
  
}
