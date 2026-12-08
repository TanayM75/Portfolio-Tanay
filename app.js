/* ==========================================================================
   Mateti Venkat Tanay — Portfolio Interactive Application
   Dependency-free vanilla JS, sandbox-safe, strict DOM APIs (zero innerHTML)
   ========================================================================== */

(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var THEME_KEY = "tanay-portfolio-theme";

  var state = {
    theme: "dark",
    projectCategory: "All",
    certCategory: "All",
    drawerOpen: false,
    modalOpen: false,
    lastFocused: null,
    toastTimer: null
  };

  /* ------------------------------------------------------------------------
     1. Safe DOM & SVG Helpers
     ------------------------------------------------------------------------ */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === undefined || val === null || val === false) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "text") {
          node.textContent = String(val);
        } else if (key === "dataset" && typeof val === "object") {
          Object.keys(val).forEach(function (dKey) {
            node.dataset[dKey] = String(val[dKey]);
          });
        } else if (key.slice(0, 2) === "on" && typeof val === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, val === true ? "" : String(val));
        }
      });
    }
    if (children !== undefined && children !== null) {
      appendChildren(node, children);
    }
    return node;
  }

  function appendChildren(parent, children) {
    if (Array.isArray(children)) {
      children.forEach(function (child) {
        appendChildren(parent, child);
      });
      return;
    }
    if (children === undefined || children === null || children === false) return;
    if (typeof children === "string" || typeof children === "number") {
      parent.appendChild(document.createTextNode(String(children)));
    } else {
      parent.appendChild(children);
    }
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    return node;
  }

  function createIcon(name) {
    var svg = svgEl("svg", {
      width: 18,
      height: 18,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });

    if (name === "sun") {
      svg.appendChild(svgEl("circle", { cx: 12, cy: 12, r: 5 }));
      [
        [12, 1, 12, 3],
        [12, 21, 12, 23],
        [4.22, 4.22, 5.64, 5.64],
        [18.36, 18.36, 19.78, 19.78],
        [1, 12, 3, 12],
        [21, 12, 23, 12],
        [4.22, 19.78, 5.64, 18.36],
        [18.36, 5.64, 19.78, 4.22]
      ].forEach(function (coords) {
        svg.appendChild(
          svgEl("line", { x1: coords[0], y1: coords[1], x2: coords[2], y2: coords[3] })
        );
      });
    } else if (name === "moon") {
      svg.appendChild(
        svgEl("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
      );
    } else if (name === "menu") {
      [6, 12, 18].forEach(function (y) {
        svg.appendChild(svgEl("line", { x1: 3, y1: y, x2: 21, y2: y }));
      });
    } else if (name === "close") {
      svg.appendChild(svgEl("line", { x1: 18, y1: 6, x2: 6, y2: 18 }));
      svg.appendChild(svgEl("line", { x1: 6, y1: 6, x2: 18, y2: 18 }));
    } else if (name === "copy") {
      svg.setAttribute("width", "14");
      svg.setAttribute("height", "14");
      svg.appendChild(
        svgEl("rect", { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 })
      );
      svg.appendChild(
        svgEl("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
      );
    } else if (name === "arrow-right") {
      svg.setAttribute("width", "15");
      svg.setAttribute("height", "15");
      svg.appendChild(svgEl("line", { x1: 5, y1: 12, x2: 19, y2: 12 }));
      svg.appendChild(svgEl("polyline", { points: "12 5 19 12 12 19" }));
    }

    return svg;
  }

  /* ------------------------------------------------------------------------
     2. Safe Storage, Clipboard, Print & Toast
     ------------------------------------------------------------------------ */
  function readStoredTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // Sandboxed iframe: ignore storage errors
    }
    return null;
  }

  function writeStoredTheme(theme) {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      // Sandboxed iframe: keep in-memory state only
    }
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
    state.toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
      state.toastTimer = null;
    }, 2600);
  }

  function copyWithFallback(text) {
    var copied = false;
    var textarea = el("textarea", {
      "aria-hidden": "true",
      tabindex: "-1"
    });
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);

    try {
      textarea.focus();
      textarea.select();
      copied = Boolean(document.execCommand && document.execCommand("copy"));
    } catch (_) {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function copyText(value, label) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard
          .writeText(value)
          .then(function () {
            showToast(label + " copied to clipboard");
          })
          .catch(function () {
            if (copyWithFallback(value)) {
              showToast(label + " copied to clipboard");
            } else {
              showToast(label + ": " + value);
            }
          });
        return;
      }
    } catch (_) {
      // Sandboxed iframe: fall through to execCommand fallback
    }

    if (copyWithFallback(value)) {
      showToast(label + " copied to clipboard");
    } else {
      showToast(label + ": " + value);
    }
  }

  function triggerPrint() {
    if (state.drawerOpen) setDrawerOpen(false);
    if (state.modalOpen) closeProjectModal();
    try {
      window.print();
    } catch (_) {
      showToast("Use your browser's Print menu (Ctrl/Cmd + P)");
    }
  }

  /* ------------------------------------------------------------------------
     3. Theme Toggle
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    var next = theme === "light" ? "light" : "dark";
    state.theme = next;
    document.documentElement.setAttribute("data-theme", next);

    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var isLight = next === "light";
      btn.setAttribute("aria-pressed", isLight ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
      btn.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");
      clearNode(btn);
      btn.appendChild(createIcon(isLight ? "moon" : "sun"));
    }
  }

  function initTheme() {
    var stored = readStoredTheme();
    var initial = stored || document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(initial);

    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = state.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        writeStoredTheme(next);
        showToast(next === "light" ? "Light theme enabled" : "Dark theme enabled");
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Mobile Drawer & Navigation Scroll-Spy
     ------------------------------------------------------------------------ */
  function setDrawerOpen(open) {
    state.drawerOpen = Boolean(open);
    var drawer = document.getElementById("mobile-drawer");
    var toggle = document.getElementById("menu-toggle");

    if (drawer) {
      drawer.classList.toggle("is-open", state.drawerOpen);
      drawer.setAttribute("aria-hidden", state.drawerOpen ? "false" : "true");
    }
    if (toggle) {
      toggle.setAttribute("aria-expanded", state.drawerOpen ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        state.drawerOpen ? "Close navigation menu" : "Open navigation menu"
      );
      clearNode(toggle);
      toggle.appendChild(createIcon(state.drawerOpen ? "close" : "menu"));
    }
  }

  function initNavigation() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");

    if (toggle) {
      toggle.addEventListener("click", function () {
        setDrawerOpen(!state.drawerOpen);
      });
    }

    if (drawer) {
      drawer.querySelectorAll(".nav-link").forEach(function (link) {
        link.addEventListener("click", function () {
          setDrawerOpen(false);
        });
      });
    }

    document.addEventListener("click", function (event) {
      if (!state.drawerOpen) return;
      var target = event.target;
      if (drawer && drawer.contains(target)) return;
      if (toggle && toggle.contains(target)) return;
      setDrawerOpen(false);
    });

    window.addEventListener("resize", function () {
      if (state.drawerOpen && window.innerWidth > 860) {
        setDrawerOpen(false);
      }
    });

    document.querySelectorAll("[data-print-trigger]").forEach(function (btn) {
      btn.addEventListener("click", triggerPrint);
    });
  }

  function setActiveNav(sectionId) {
    document.querySelectorAll(".nav-link[data-section]").forEach(function (link) {
      var active = link.getAttribute("data-section") === sectionId;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initScrollSpy() {
    var sectionIds = [
      "about",
      "projects",
      "experience",
      "education",
      "skills",
      "certifications",
      "contact"
    ];
    var sections = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (!sections.length) return;

    function updateFromScroll() {
      var scrollPos = window.scrollY || window.pageYOffset || 0;
      var offset = 140;
      var current = "";

      if (
        window.innerHeight + scrollPos >=
        Math.max(document.documentElement.scrollHeight - 24, 0)
      ) {
        setActiveNav(sections[sections.length - 1].id);
        return;
      }

      for (var i = 0; i < sections.length; i++) {
        var top = sections[i].offsetTop - offset;
        if (scrollPos >= top) {
          current = sections[i].id;
        }
      }
      setActiveNav(current);
    }

    if ("IntersectionObserver" in window) {
      var visibleRatios = {};
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            visibleRatios[entry.target.id] = entry.isIntersecting
              ? entry.intersectionRatio
              : 0;
          });

          var bestId = "";
          var bestRatio = 0;
          sectionIds.forEach(function (id) {
            if ((visibleRatios[id] || 0) > bestRatio) {
              bestRatio = visibleRatios[id];
              bestId = id;
            }
          });

          if (bestId) {
            setActiveNav(bestId);
          } else {
            updateFromScroll();
          }
        },
        {
          rootMargin: "-18% 0px -55% 0px",
          threshold: [0, 0.2, 0.45, 0.7]
        }
      );

      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    updateFromScroll();
  }

  /* ------------------------------------------------------------------------
     5. Section Renderers
     ------------------------------------------------------------------------ */
  function renderHero(data) {
    var mount = document.getElementById("hero-content");
    if (!mount || !data.profile) return;
    clearNode(mount);

    var p = data.profile;
    var edu = data.education || {};

    var copy = el("div", { className: "hero-copy" }, [
      el("span", { className: "status-pill", text: p.availability }),
      el("h1", { className: "hero-title", id: "hero-heading", text: p.name }),
      el("p", {
        className: "mono text-accent",
        text: p.headline + " · " + p.location
      }),
      el("p", { className: "hero-tagline", text: p.tagline }),
      el("div", { className: "hero-actions" }, [
        el("a", { className: "btn btn-primary", href: "#projects", text: "Explore Projects" }),
        el("a", { className: "btn btn-secondary", href: "#contact", text: "Get in Touch" }),
        p.github
          ? el("a", {
              className: "btn btn-ghost",
              href: p.github,
              target: "_blank",
              rel: "noopener noreferrer",
              text: "GitHub"
            })
          : null,
        el("button", {
          type: "button",
          className: "btn btn-ghost",
          text: "Print Resume",
          onClick: triggerPrint
        })
      ])
    ]);

    var stats = el(
      "div",
      { className: "stats-grid" },
      (p.highlights || []).map(function (item) {
        return el("div", { className: "stat-item" }, [
          el("span", { className: "stat-value", text: item.value }),
          el("span", { className: "stat-label", text: item.label })
        ]);
      })
    );

    var card = el("aside", { className: "hero-card", "aria-label": "Profile snapshot" }, [
      el("div", { className: "stack-sm" }, [
        el("span", { className: "section-eyebrow", text: "Engineering Snapshot" }),
        el("p", {
          className: "text-muted mono",
          text: (edu.institution ? edu.institution + " · " : "") + (edu.period || p.location)
        })
      ]),
      stats,
      edu.capstone
        ? el("div", { className: "capstone-callout" }, [
            el("span", { className: "contact-label", text: "B.Tech Capstone" }),
            el("strong", { text: edu.capstone })
          ])
        : null
    ]);

    mount.appendChild(el("div", { className: "hero-grid" }, [copy, card]));
  }

  function renderAbout(data) {
    var mount = document.getElementById("about-content");
    if (!mount || !data.profile) return;
    clearNode(mount);

    var p = data.profile;
    mount.appendChild(
      el("div", { className: "stack-md" }, [
        el("p", { text: p.summary }),
        el("ul", { className: "tag-list", "aria-label": "Profile highlights" }, [
          el("li", { className: "tag", text: "Location: " + p.location }),
          el("li", { className: "tag", text: p.headline }),
          el("li", { className: "tag", text: p.availability })
        ])
      ])
    );
  }

  function renderProjectsSection(data) {
    var filtersMount = document.getElementById("project-filters");
    var gridMount = document.getElementById("projects-grid");
    if (!filtersMount || !gridMount) return;

    var projects = data.projects || [];
    var categories = ["All"];
    projects.forEach(function (proj) {
      if (proj.category && categories.indexOf(proj.category) === -1) {
        categories.push(proj.category);
      }
    });

    function drawFilters() {
      clearNode(filtersMount);
      categories.forEach(function (cat) {
        var count =
          cat === "All"
            ? projects.length
            : projects.filter(function (item) {
                return item.category === cat;
              }).length;
        var active = state.projectCategory === cat;

        filtersMount.appendChild(
          el("button", {
            type: "button",
            className: "filter-pill" + (active ? " is-active" : ""),
            "aria-pressed": active ? "true" : "false",
            text: cat + " (" + count + ")",
            onClick: function () {
              state.projectCategory = cat;
              drawFilters();
              drawGrid();
            }
          })
        );
      });
    }

    function drawGrid() {
      clearNode(gridMount);
      var visible =
        state.projectCategory === "All"
          ? projects
          : projects.filter(function (proj) {
              return proj.category === state.projectCategory;
            });

      visible.forEach(function (proj) {
        var openHandler = function (event) {
          openProjectModal(proj, event.currentTarget);
        };

        var detailBtn = el(
          "button",
          {
            type: "button",
            className: "card-link",
            "aria-label": "View details for " + proj.title,
            onClick: function (event) {
              event.stopPropagation();
              openProjectModal(proj, detailBtn);
            }
          },
          ["View details", createIcon("arrow-right")]
        );

        var repoLink = proj.repoUrl
          ? el("a", {
              className: "card-link",
              href: proj.repoUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "View " + proj.title + " source code on GitHub",
              text: "GitHub",
              onClick: function (event) {
                event.stopPropagation();
              }
            })
          : null;

        var card = el(
          "article",
          {
            className: "project-card",
            dataset: { projectId: proj.id, category: proj.category },
            onClick: openHandler
          },
          [
            el("div", { className: "project-meta" }, [
              el("span", { className: "project-category", text: proj.category }),
              el("span", { className: "project-duration", text: proj.duration })
            ]),
            el("h3", { className: "project-title", text: proj.title }),
            el("p", { className: "project-summary", text: proj.summary }),
            el(
              "div",
              { className: "project-footer" },
              [
                el(
                  "ul",
                  { className: "tag-list", "aria-label": "Technologies used" },
                  (proj.tech || []).map(function (tech) {
                    return el("li", { className: "tag", text: tech });
                  })
                ),
                el("div", { className: "hero-actions" }, [repoLink, detailBtn])
              ]
            )
          ]
        );

        card.style.cursor = "pointer";
        gridMount.appendChild(card);
      });
    }

    drawFilters();
    drawGrid();
  }

  function renderExperience(data) {
    var mount = document.getElementById("experience-timeline");
    if (!mount) return;
    clearNode(mount);

    (data.experience || []).forEach(function (item) {
      var header = el("div", { className: "timeline-header" }, [
        el("div", { className: "stack-sm" }, [
          el("h3", { className: "timeline-role", text: item.role }),
          el("p", {
            className: "timeline-company",
            text: item.company + (item.location ? " · " + item.location : "")
          })
        ]),
        el("span", { className: "timeline-period", text: item.period })
      ]);

      var bullets = el(
        "ul",
        { className: "timeline-bullets" },
        (item.bullets || []).map(function (bullet) {
          return el("li", { text: bullet });
        })
      );

      mount.appendChild(el("li", { className: "timeline-item" }, [header, bullets]));
    });
  }

  function renderEducation(data) {
    var mount = document.getElementById("education-content");
    if (!mount || !data.education) return;
    clearNode(mount);

    var edu = data.education;

    var degreeCard = el("article", { className: "edu-card" }, [
      el("span", { className: "section-eyebrow", text: "Undergraduate Degree" }),
      el("h3", { className: "project-title", text: edu.degree }),
      el("div", { className: "edu-meta" }, [
        el("strong", { text: edu.institution }),
        el("span", { text: "·" }),
        el("span", { className: "mono", text: edu.period }),
        el("span", { text: "·" }),
        el("span", { text: edu.location })
      ]),
      el("span", { className: "cgpa-badge", text: "CGPA: " + edu.cgpa }),
      edu.capstone
        ? el("div", { className: "capstone-callout" }, [
            el("span", { className: "contact-label", text: "Capstone Project" }),
            el("strong", { text: edu.capstone })
          ])
        : null
    ]);

    var moocCard = el("article", { className: "edu-card" }, [
      el("span", { className: "section-eyebrow", text: "Online Learning & MOOCs" }),
      el("h3", { className: "project-title", text: "Focused Engineering Coursework" }),
      el(
        "ul",
        { className: "mooc-list" },
        (edu.moocs || []).map(function (course) {
          return el("li", { text: course });
        })
      )
    ]);

    mount.appendChild(degreeCard);
    mount.appendChild(moocCard);
  }

  function renderSkills(data) {
    var mount = document.getElementById("skills-grid");
    if (!mount) return;
    clearNode(mount);

    (data.skills || []).forEach(function (group) {
      var card = el("article", { className: "skill-card" }, [
        el("h3", { className: "skill-category", text: group.category }),
        el(
          "ul",
          { className: "tag-list" },
          (group.items || []).map(function (skill) {
            return el("li", { className: "tag", text: skill });
          })
        )
      ]);
      mount.appendChild(card);
    });
  }

  function renderCertificationsSection(data) {
    var filtersMount = document.getElementById("cert-filters");
    var gridMount = document.getElementById("certs-grid");
    if (!filtersMount || !gridMount) return;

    var certs = data.certifications || [];
    var categories = ["All"];
    certs.forEach(function (cert) {
      if (cert.category && categories.indexOf(cert.category) === -1) {
        categories.push(cert.category);
      }
    });

    function drawTabs() {
      clearNode(filtersMount);
      categories.forEach(function (cat) {
        var count =
          cat === "All"
            ? certs.length
            : certs.filter(function (item) {
                return item.category === cat;
              }).length;
        var active = state.certCategory === cat;

        filtersMount.appendChild(
          el("button", {
            type: "button",
            role: "tab",
            className: "filter-pill" + (active ? " is-active" : ""),
            "aria-selected": active ? "true" : "false",
            text: cat + " (" + count + ")",
            onClick: function () {
              state.certCategory = cat;
              drawTabs();
              drawCerts();
            }
          })
        );
      });
    }

    function drawCerts() {
      clearNode(gridMount);
      var visible =
        state.certCategory === "All"
          ? certs
          : certs.filter(function (cert) {
              return cert.category === state.certCategory;
            });

      visible.forEach(function (cert) {
        gridMount.appendChild(
          el("article", { className: "cert-card" }, [
            el("h3", { className: "cert-title", text: cert.title }),
            el("div", { className: "cert-meta" }, [
              el("span", { className: "cert-year", text: cert.year }),
              el("span", { className: "cert-cat", text: cert.category })
            ])
          ])
        );
      });
    }

    drawTabs();
    drawCerts();
  }

  function renderContact(data) {
    var mount = document.getElementById("contact-card");
    if (!mount || !data.profile) return;
    clearNode(mount);

    var p = data.profile;
    var phoneHref = "tel:" + String(p.phone || "").replace(/\s+/g, "");

    var emailItem = el("div", { className: "contact-item" }, [
      el("div", { className: "stack-sm" }, [
        el("span", { className: "contact-label", text: "Email" }),
        el("div", { className: "contact-value" }, [
          el("a", { href: "mailto:" + p.email, text: p.email })
        ])
      ]),
      el(
        "button",
        {
          type: "button",
          className: "copy-btn",
          "aria-label": "Copy email address",
          onClick: function () {
            copyText(p.email, "Email");
          }
        },
        [createIcon("copy"), "Copy Email"]
      )
    ]);

    var phoneItem = el("div", { className: "contact-item" }, [
      el("div", { className: "stack-sm" }, [
        el("span", { className: "contact-label", text: "Phone" }),
        el("div", { className: "contact-value" }, [
          el("a", { href: phoneHref, text: p.phone })
        ])
      ]),
      el(
        "button",
        {
          type: "button",
          className: "copy-btn",
          "aria-label": "Copy phone number",
          onClick: function () {
            copyText(p.phone, "Phone");
          }
        },
        [createIcon("copy"), "Copy Phone"]
      )
    ]);

    var githubItem = p.github
      ? el("div", { className: "contact-item" }, [
          el("div", { className: "stack-sm" }, [
            el("span", { className: "contact-label", text: "GitHub" }),
            el("div", { className: "contact-value" }, [
              el("a", {
                href: p.github,
                target: "_blank",
                rel: "noopener noreferrer",
                text: p.githubHandle || p.github
              })
            ])
          ]),
          el(
            "button",
            {
              type: "button",
              className: "copy-btn",
              "aria-label": "Copy GitHub URL",
              onClick: function () {
                copyText(p.github, "GitHub URL");
              }
            },
            [createIcon("copy"), "Copy URL"]
          )
        ])
      : null;

    var locationItem = el("div", { className: "contact-item" }, [
      el("div", { className: "stack-sm" }, [
        el("span", { className: "contact-label", text: "Location" }),
        el("div", { className: "contact-value", text: p.location })
      ]),
      el("span", { className: "text-muted mono", text: p.availability })
    ]);

    mount.appendChild(
      el("div", { className: "contact-grid" }, [emailItem, phoneItem, githubItem, locationItem])
    );

    var footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
      footerCopy.textContent = p.name + " · " + p.location;
    }
  }

  /* ------------------------------------------------------------------------
     6. Project Detail Modal (#project-modal)
     ------------------------------------------------------------------------ */
  function openProjectModal(project, triggerEl) {
    var backdrop = document.getElementById("project-modal");
    var metaMount = document.getElementById("modal-meta");
    var titleMount = document.getElementById("modal-title");
    var bodyMount = document.getElementById("modal-body");
    var closeBtn = document.getElementById("modal-close");
    if (!backdrop || !metaMount || !titleMount || !bodyMount) return;

    state.lastFocused = triggerEl || document.activeElement;
    state.modalOpen = true;

    clearNode(metaMount);
    metaMount.appendChild(
      el("span", { className: "project-category", text: project.category })
    );
    metaMount.appendChild(
      el("span", { className: "project-duration", text: "Duration: " + project.duration })
    );

    titleMount.textContent = project.title;

    clearNode(bodyMount);
    bodyMount.appendChild(el("p", { text: project.details || project.summary }));

    if (project.tech && project.tech.length) {
      bodyMount.appendChild(
        el("div", { className: "stack-sm" }, [
          el("span", { className: "contact-label", text: "Tech Stack" }),
          el(
            "ul",
            { className: "tag-list" },
            project.tech.map(function (t) {
              return el("li", { className: "tag", text: t });
            })
          )
        ])
      );
    }

    if (project.highlights && project.highlights.length) {
      bodyMount.appendChild(
        el("div", { className: "stack-sm" }, [
          el("span", { className: "contact-label", text: "Key Highlights" }),
          el(
            "ul",
            { className: "modal-highlights" },
            project.highlights.map(function (h) {
              return el("li", { text: h });
            })
          )
        ])
      );
    }

    if (project.repoUrl) {
      bodyMount.appendChild(
        el("div", { className: "hero-actions" }, [
          el("a", {
            className: "btn btn-primary",
            href: project.repoUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "View Source on GitHub"
          })
        ])
      );
    }

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeProjectModal() {
    var backdrop = document.getElementById("project-modal");
    if (!backdrop || !state.modalOpen) return;

    state.modalOpen = false;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      try {
        state.lastFocused.focus();
      } catch (_) {
        // Ignore if element is no longer in DOM
      }
    }
    state.lastFocused = null;
  }

  function initModal() {
    var backdrop = document.getElementById("project-modal");
    var closeBtn = document.getElementById("modal-close");

    if (closeBtn) {
      closeBtn.addEventListener("click", closeProjectModal);
    }

    if (backdrop) {
      backdrop.addEventListener("click", function (event) {
        if (event.target === backdrop) {
          closeProjectModal();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (state.modalOpen) {
          closeProjectModal();
        } else if (state.drawerOpen) {
          setDrawerOpen(false);
        }
        return;
      }

      if (event.key === "Tab" && state.modalOpen && backdrop) {
        var focusable = backdrop.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal (with Reduced-Motion & Failsafe Visibility)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!nodes.length) return;

    var reduceMotion = false;
    try {
      reduceMotion =
        Boolean(window.matchMedia) &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_) {
      reduceMotion = false;
    }

    function revealAll() {
      nodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    nodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        node.classList.add("is-visible");
      } else {
        observer.observe(node);
      }
    });

    // Safety fallback: ensure nothing remains invisible if observer callbacks do not fire
    window.setTimeout(function () {
      var scrollBottom = (window.scrollY || 0) + window.innerHeight;
      nodes.forEach(function (node) {
        if (!node.classList.contains("is-visible")) {
          var rect = node.getBoundingClientRect();
          if (rect.top <= window.innerHeight + 60 || scrollBottom >= document.body.scrollHeight - 40) {
            node.classList.add("is-visible");
          }
        }
      });
    }, 800);

    // Final catch-all so full-page screenshots / tall iframe renders never hide sections
    window.setTimeout(revealAll, 2400);
  }

  /* ------------------------------------------------------------------------
     8. Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    var data = window.PORTFOLIO_DATA;
    initTheme();
    initNavigation();
    initModal();

    if (data) {
      renderHero(data);
      renderAbout(data);
      renderProjectsSection(data);
      renderExperience(data);
      renderEducation(data);
      renderSkills(data);
      renderCertificationsSection(data);
      renderContact(data);
    }

    initScrollSpy();
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
