/* Language toggle, Drive players, small reveal animations. */

(function () {
  var STORE = "mae-portfolio-lang";
  var html = document.documentElement;

  function stored() {
    try {
      return localStorage.getItem(STORE);
    } catch (e) {
      return null;
    }
  }

  function applyLang(lang) {
    if (lang !== "ar" && lang !== "en") lang = "ar";
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll("[data-ar]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang);
      if (v !== null) el.textContent = v;
    });

    document.querySelectorAll("[data-alt-ar]").forEach(function (el) {
      var v = el.getAttribute("data-alt-" + lang);
      if (v !== null) el.setAttribute("alt", v);
    });

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    var title = html.getAttribute("data-title");
    if (title) document.title = title;

    try {
      localStorage.setItem(STORE, lang);
    } catch (e) {}
  }

  applyLang(stored() || "ar");

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      applyLang(b.getAttribute("data-lang"));
    });
  });

  /* Drive players: load the iframe only when someone asks for the video. */
  document.querySelectorAll(".player[data-drive]").forEach(function (p) {
    p.addEventListener("click", function () {
      if (p.classList.contains("is-live")) return;
      var frame = document.createElement("iframe");
      frame.src = "https://drive.google.com/file/d/" + p.getAttribute("data-drive") + "/preview";
      frame.setAttribute("allow", "autoplay; encrypted-media; fullscreen");
      frame.setAttribute("allowfullscreen", "");
      frame.setAttribute("title", p.getAttribute("data-title") || "");
      p.appendChild(frame);
      p.classList.add("is-live");
      p.removeAttribute("aria-label");
    });
  });

  /* Header hairline once the page moves. */
  var head = document.querySelector(".site-head");
  if (head) {
    var onScroll = function () {
      head.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Gentle reveal. */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }
})();
