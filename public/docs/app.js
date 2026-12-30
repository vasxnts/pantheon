/*
 * PANTHEON // /docs Interactive Engine
 * Copy-to-Clipboard, Scroll-Spy TOC, Smooth Scrolling, and API Domain Filter
 */

(function () {
  "use strict";

  // 1. Copy to Clipboard (target element or literal value)
  function copyText(text, btn) {
    const markCopied = () => {
      if (!btn) return;
      const original = btn.dataset.originalLabel || btn.textContent;
      btn.dataset.originalLabel = original;
      btn.textContent = "Copied";
      btn.classList.add("copied");
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1400);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => fallbackCopy(text, markCopied));
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } finally {
      document.body.removeChild(ta);
    }
  }

  document.querySelectorAll("[data-copy-target], [data-copy-value]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const literal = btn.getAttribute("data-copy-value");
      if (literal !== null) {
        copyText(literal, btn);
        return;
      }
      const targetId = btn.getAttribute("data-copy-target");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        copyText((target.textContent || "").trim(), btn);
      }
    });
  });

  // 2. Scroll Progress + Sticky TOC Scroll-Spy
  const progressEl = document.getElementById("scroll-progress");
  const sectionIds = ["overview", "architecture", "schema", "api", "credentials"];
  const tocLinks = Array.from(document.querySelectorAll("#toc-list a"));
  const topLinks = Array.from(document.querySelectorAll(".topnav a"));

  function updateScrollState() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressEl && maxScroll > 0) {
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      progressEl.style.width = `${pct.toFixed(1)}%`;
    }

    const probe = window.scrollY + 140;
    let activeId = sectionIds[0];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= probe) {
        activeId = id;
      }
    }

    for (const link of [...tocLinks, ...topLinks]) {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    }
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // 3. API Domain Filter
  const filterBtns = Array.from(document.querySelectorAll("[data-api-filter]"));
  const apiGroups = Array.from(document.querySelectorAll("[data-api-group]"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-api-filter");
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      apiGroups.forEach((grp) => {
        const match = filter === "all" || grp.getAttribute("data-api-group") === filter;
        grp.hidden = !match;
      });
    });
  });
})();
