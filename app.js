(function () {
  var data = window.SITE_DATA;
  if (!data) return;

  var THEME_KEY = "hz_v6_theme";
  var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  var CROSS_IN_MS = 340;
  var GLIDE_MS = 420;

  function initialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "zh" || q === "en") return q;
    } catch (e) {}
    return "en";
  }

  var lang = initialLang();
  var switchToken = 0;
  var activeTimers = [];

  var themeToggle = document.getElementById("themeToggle");
  var langToggle = document.getElementById("langToggle");

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function later(fn, ms) {
    var id = setTimeout(fn, ms);
    activeTimers.push(id);
    return id;
  }

  function clearTimers() {
    activeTimers.forEach(clearTimeout);
    activeTimers = [];
  }

  /* --- Theme (Light / Dark) --- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {}
    }
    updateControlLabels();
  }

  function updateControlLabels() {
    if (themeToggle) {
      var isDark = currentTheme() === "dark";
      var themeLabel =
        lang === "zh"
          ? isDark
            ? "切换到浅色模式"
            : "切换到深色模式"
          : isDark
            ? "Switch to light mode"
            : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", themeLabel);
      themeToggle.setAttribute("title", themeLabel);
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }

    if (langToggle) {
      var langLabel = lang === "zh" ? "Switch to English" : "切换为中文";
      langToggle.setAttribute("data-lang", lang);
      langToggle.setAttribute("aria-label", langLabel);
      langToggle.setAttribute("title", langLabel);
      langToggle.setAttribute("aria-pressed", String(lang === "zh"));
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemChange = function (e) {
      try {
        if (localStorage.getItem(THEME_KEY)) return;
      } catch (err) {}
      applyTheme(e.matches ? "dark" : "light", false);
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", onSystemChange);
    }
  }

  requestAnimationFrame(function () {
    document.documentElement.classList.add("theme-ready");
  });

  /* --- Clipboard --- */
  function copyToClipboard(text, onSuccess) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (e) {}
    document.body.removeChild(ta);
  }

  /* --- Unit Builders --- */
  function renderProfileIntro(targetLang) {
    var t = data[targetLang];
    var intro = document.getElementById("profileIntro");
    if (intro) intro.setAttribute("data-unit-lang", targetLang);
    document.getElementById("name").textContent = t.name;
    document.getElementById("altName").textContent = t.altName;
    document.getElementById("subtitle").textContent = t.subtitle;
    document.getElementById("affiliation").textContent = t.affiliation;
  }

  function renderMeta(targetLang) {
    var t = data[targetLang];
    var container = document.getElementById("metaList");
    if (!container) return;
    container.setAttribute("data-unit-lang", targetLang);

    var items = ['<li class="meta-item muted">' + t.location + "</li>"];

    var profiles = [
      { url: data.meta.scholarUrl, label: "Google Scholar" },
      { url: data.meta.githubUrl, label: "GitHub" },
      { url: data.meta.xUrl, label: "X" },
    ].filter(function (item) {
      return Boolean(item.url);
    });

    if (profiles.length) {
      items.push(
        '<li class="meta-item meta-links">' +
          profiles
            .map(function (item) {
              return (
                '<a href="' +
                item.url +
                '" target="_blank" rel="noopener noreferrer">' +
                item.label +
                "</a>"
              );
            })
            .join('<span class="sep" aria-hidden="true">·</span>') +
          "</li>"
      );
    }

    items.push(
      '<li class="meta-item"><span class="contact-group"><a href="mailto:' +
        data.meta.email +
        '">' +
        data.meta.email +
        '</a><button type="button" class="copy-btn" data-copy="' +
        data.meta.email +
        '" aria-label="Copy email address">' +
        t.copyLabel +
        "</button></span></li>"
    );

    container.innerHTML = items.join("");

    container.querySelectorAll(".copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-copy");
        if (!value) return;
        copyToClipboard(value, function () {
          btn.textContent = data[lang].copiedLabel;
          btn.classList.add("is-copied");
          if (btn._timer) clearTimeout(btn._timer);
          btn._timer = setTimeout(function () {
            btn.textContent = data[lang].copyLabel;
            btn.classList.remove("is-copied");
          }, 1600);
        });
      });
    });
  }

  function workItemInnerHtml(item) {
    var metricsHtml = "";
    if (item.metrics && item.metrics.length) {
      metricsHtml =
        '<p class="metrics">' +
        item.metrics
          .map(function (m) {
            var note = m.note ? " <em>(" + m.note + ")</em>" : "";
            return (
              '<span class="metric">' +
              m.label +
              " <strong>" +
              m.value +
              "</strong>" +
              note +
              "</span>"
            );
          })
          .join('<span class="sep" aria-hidden="true">·</span>') +
        "</p>";
    }
    var titleHtml = item.url
      ? '<a class="work-link" href="' +
        item.url +
        '" target="_blank" rel="noopener noreferrer">' +
        item.title +
        '<span class="ext-arrow" aria-hidden="true">↗</span></a>'
      : item.title;

    return (
      '<div class="work-head">' +
      '<h3 class="work-title">' +
      titleHtml +
      "</h3>" +
      '<span class="work-meta">' +
      item.meta +
      "</span>" +
      "</div>" +
      '<p class="work-desc">' +
      item.desc +
      "</p>" +
      metricsHtml
    );
  }

  function ledgerRowInnerHtml(row) {
    return (
      '<span class="ledger-period">' +
      row.period +
      "</span>" +
      '<div class="ledger-body">' +
      "<strong>" +
      row.org +
      "</strong>" +
      '<span class="ledger-role">' +
      row.role +
      "</span>" +
      "</div>"
    );
  }

  function renderAll(targetLang) {
    var t = data[targetLang];
    document.documentElement.lang = targetLang;
    document.title = t.pageTitle;
    updateControlLabels();

    renderProfileIntro(targetLang);
    renderMeta(targetLang);

    var aboutUnit = document.getElementById("aboutUnit");
    aboutUnit.setAttribute("data-unit-lang", targetLang);
    document.getElementById("aboutHeading").textContent = t.aboutHeading;
    document.getElementById("bioParagraphs").innerHTML = t.bio
      .map(function (p) {
        return '<p class="bio-p">' + p + "</p>";
      })
      .join("");

    var workHeading = document.getElementById("workHeading");
    workHeading.setAttribute("data-unit-lang", targetLang);
    workHeading.textContent = t.workHeading;

    document.getElementById("workList").innerHTML = t.work
      .map(function (item) {
        return (
          '<article class="work-item unit-stage">' +
          '<div class="stage-live" data-unit-lang="' +
          targetLang +
          '">' +
          workItemInnerHtml(item) +
          "</div></article>"
        );
      })
      .join("");

    var expHeading = document.getElementById("expHeading");
    expHeading.setAttribute("data-unit-lang", targetLang);
    expHeading.textContent = t.expHeading;
    document.getElementById("ledgerList").innerHTML = t.experience
      .map(function (row) {
        return (
          '<li class="ledger-row unit-stage">' +
          '<div class="ledger-row-grid stage-live" data-unit-lang="' +
          targetLang +
          '">' +
          ledgerRowInnerHtml(row) +
          "</div></li>"
        );
      })
      .join("");

    var footerInner = document.getElementById("footerInner");
    footerInner.setAttribute("data-unit-lang", targetLang);
    document.getElementById("footerMeta").textContent = t.footerMeta;
    document.getElementById("footerNote").textContent = t.footerNote;
  }

  /* --- Incremental Non-Nested FLIP Helpers --- */
  function getCurrentY(el) {
    var st = window.getComputedStyle(el).transform;
    if (!st || st === "none") return 0;
    var m = st.match(/^matrix\(([^)]+)\)$/);
    if (m) return parseFloat(m[1].split(",")[5]) || 0;
    var m3 = st.match(/^matrix3d\(([^)]+)\)$/);
    if (m3) return parseFloat(m3[1].split(",")[13]) || 0;
    return 0;
  }

  function flipMutate(downstreamEls, mutateFn) {
    var before = downstreamEls.map(function (el) {
      return {
        el: el,
        top: el.getBoundingClientRect().top,
        curY: getCurrentY(el),
      };
    });

    mutateFn();

    var moved = [];
    before.forEach(function (item) {
      var afterTop = item.el.getBoundingClientRect().top;
      var delta = item.top - afterTop;
      if (Math.abs(delta) > 0.35 || Math.abs(item.curY) > 0.35) {
        var startY = item.curY + delta;
        item.el.style.transition = "none";
        item.el.style.transform = "translateY(" + startY.toFixed(2) + "px)";
        moved.push(item.el);
      }
    });

    if (!moved.length) return;
    void document.body.offsetHeight;

    requestAnimationFrame(function () {
      moved.forEach(function (el) {
        el.style.transition = "transform " + GLIDE_MS + "ms " + EASE;
        el.style.transform = "translateY(0)";
      });
    });
  }

  /* --- Simultaneous Ghost Cross-Dissolve (Zero Blank Stripe) --- */
  function stripIds(node) {
    if (node.removeAttribute) node.removeAttribute("id");
    if (node.querySelectorAll) {
      node.querySelectorAll("[id]").forEach(function (el) {
        el.removeAttribute("id");
      });
    }
  }

  function crossfadeStage(stageEl, liveEl, swapFn, downstreamEls, token) {
    // 1. Clone current live block as an exact pixel-matched ghost overlay
    var ghost = liveEl.cloneNode(true);
    stripIds(ghost);
    ghost.classList.remove("stage-live", "ink-cross-in");
    ghost.classList.add("lang-ghost", "ink-cross-out");
    ghost.setAttribute("aria-hidden", "true");
    stageEl.appendChild(ghost);

    // 2. Swap real content immediately + smoothly FLIP-glide everything below
    flipMutate(downstreamEls, swapFn);

    // 3. Reveal new content simultaneously with complementary diagonal mask
    liveEl.classList.remove("ink-cross-in");
    void liveEl.offsetWidth;
    liveEl.classList.add("ink-cross-in");

    // 4. Clean up ghost and mask class once settled
    later(function () {
      if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
      if (token !== switchToken) return;
      liveEl.classList.remove("ink-cross-in");
    }, CROSS_IN_MS + 30);
  }

  /* --- Cohesive Top-Left -> Bottom-Right Wave Plan --- */
  function buildWavePlan(targetLang) {
    var t = data[targetLang];

    var profileIntroStage = document.getElementById("profileIntroStage");
    var profileIntro = document.getElementById("profileIntro");
    var metaWrap = document.getElementById("metaWrap");
    var metaStage = document.getElementById("metaStage");
    var metaList = document.getElementById("metaList");

    var aboutHead = document.getElementById("aboutHead");
    var aboutStage = document.getElementById("aboutStage");
    var aboutUnit = document.getElementById("aboutUnit");
    var aboutHeading = document.getElementById("aboutHeading");
    var bioContainer = document.getElementById("bioParagraphs");

    var workHead = document.getElementById("workHead");
    var workHeadStage = document.getElementById("workHeadStage");
    var workHeading = document.getElementById("workHeading");
    var workItems = Array.from(document.querySelectorAll("#workList .work-item"));

    var expHead = document.getElementById("expHead");
    var expHeadStage = document.getElementById("expHeadStage");
    var expHeading = document.getElementById("expHeading");
    var ledgerRows = Array.from(
      document.querySelectorAll("#ledgerList .ledger-row")
    );

    var pageFooter = document.getElementById("pageFooter");
    var footerStage = document.getElementById("footerStage");
    var footerInner = document.getElementById("footerInner");

    // Non-nested FLIP tracks
    var leftTrack = [profileIntroStage, metaWrap];
    var rightTrack = [aboutHead, workHead]
      .concat(workItems)
      .concat([expHead])
      .concat(ledgerRows)
      .concat([pageFooter]);

    var steps = [];

    // Left column (origin: top-left)
    steps.push({
      delay: 0,
      run: function (token) {
        crossfadeStage(
          profileIntroStage,
          profileIntro,
          function () {
            renderProfileIntro(targetLang);
          },
          [metaWrap],
          token
        );
      },
    });
    steps.push({
      delay: 32,
      run: function (token) {
        crossfadeStage(
          metaStage,
          metaList,
          function () {
            renderMeta(targetLang);
          },
          [],
          token
        );
      },
    });

    // Right column: About as ONE unified block
    steps.push({
      delay: 52,
      run: function (token) {
        var idx = rightTrack.indexOf(aboutHead);
        crossfadeStage(
          aboutStage,
          aboutUnit,
          function () {
            aboutUnit.setAttribute("data-unit-lang", targetLang);
            aboutHeading.textContent = t.aboutHeading;
            bioContainer.innerHTML = t.bio
              .map(function (p) {
                return '<p class="bio-p">' + p + "</p>";
              })
              .join("");
          },
          rightTrack.slice(idx + 1),
          token
        );
      },
    });

    // Selected Work: each complete entry as ONE block
    var cursor = 108;
    workItems.forEach(function (itemStage, itemIdx) {
      var liveEl = itemStage.querySelector(".stage-live");
      var delay = cursor;
      steps.push({
        delay: delay,
        run: function (token) {
          if (itemIdx === 0) {
            crossfadeStage(
              workHeadStage,
              workHeading,
              function () {
                workHeading.setAttribute("data-unit-lang", targetLang);
                workHeading.textContent = t.workHeading;
              },
              [],
              token
            );
          }
          var trackIdx = rightTrack.indexOf(itemStage);
          crossfadeStage(
            itemStage,
            liveEl,
            function () {
              liveEl.setAttribute("data-unit-lang", targetLang);
              liveEl.innerHTML = workItemInnerHtml(t.work[itemIdx]);
            },
            rightTrack.slice(trackIdx + 1),
            token
          );
        },
      });
      cursor += 56;
    });

    // Experience & Education: each experience row as its own staggered block
    // (section heading arrives harmoniously with the first row)
    ledgerRows.forEach(function (rowStage, rowIdx) {
      var liveEl = rowStage.querySelector(".stage-live");
      var delay = cursor;
      steps.push({
        delay: delay,
        run: function (token) {
          if (rowIdx === 0) {
            crossfadeStage(
              expHeadStage,
              expHeading,
              function () {
                expHeading.setAttribute("data-unit-lang", targetLang);
                expHeading.textContent = t.expHeading;
              },
              [],
              token
            );
          }
          var trackIdx = rightTrack.indexOf(rowStage);
          crossfadeStage(
            rowStage,
            liveEl,
            function () {
              liveEl.setAttribute("data-unit-lang", targetLang);
              liveEl.innerHTML = ledgerRowInnerHtml(t.experience[rowIdx]);
            },
            rightTrack.slice(trackIdx + 1),
            token
          );
        },
      });
      cursor += 34;
    });

    // Footer as final quiet beat
    var footerDelay = cursor + 18;
    steps.push({
      delay: footerDelay,
      run: function (token) {
        crossfadeStage(
          footerStage,
          footerInner,
          function () {
            footerInner.setAttribute("data-unit-lang", targetLang);
            document.getElementById("footerMeta").textContent = t.footerMeta;
            document.getElementById("footerNote").textContent = t.footerNote;
          },
          [],
          token
        );
      },
    });

    return {
      steps: steps,
      allTracks: leftTrack.concat(rightTrack),
      maxDelay: footerDelay,
    };
  }

  function cleanupPending() {
    document.querySelectorAll(".lang-ghost").forEach(function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    document.querySelectorAll(".ink-cross-in").forEach(function (el) {
      el.classList.remove("ink-cross-in");
    });
  }

  var lastTracks = [];

  function switchLanguageWave() {
    var nextLang = lang === "en" ? "zh" : "en";
    var token = ++switchToken;

    clearTimers();
    cleanupPending();
    lastTracks.forEach(function (el) {
      if (el) {
        el.style.transition = "";
        el.style.transform = "";
      }
    });

    lang = nextLang;
    document.title = data[nextLang].pageTitle;
    document.documentElement.lang = nextLang;
    updateControlLabels();

    if (prefersReducedMotion()) {
      renderAll(nextLang);
      return;
    }

    var plan = buildWavePlan(nextLang);
    lastTracks = plan.allTracks;

    plan.steps.forEach(function (step) {
      later(function () {
        if (token !== switchToken) return;
        step.run(token);
      }, step.delay);
    });

    later(function () {
      if (token !== switchToken) return;
      plan.allTracks.forEach(function (el) {
        if (el) {
          el.style.transition = "";
          el.style.transform = "";
        }
      });
    }, plan.maxDelay + GLIDE_MS + 80);
  }

  if (langToggle) {
    langToggle.addEventListener("click", switchLanguageWave);
  }

  renderAll(lang);
})();
