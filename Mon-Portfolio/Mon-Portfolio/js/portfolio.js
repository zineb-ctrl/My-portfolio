(function() {
  "use strict";
  var UI = window.ESRFT_UI || {};
  var ICONS = window.ESRFT_ICONS || {};
  var FLAGS = window.ESRFT_FLAGS || {};
  var SOCIAL = window.ESRFT_SOCIAL || {};
  var LANGS = [ "fr", "en", "ar" ];
  var THEMES = [ "majorelle", "chefchaouen", "atlas", "grenade", "encre" ];
  var LEVELS = [ "A1", "A2", "B1", "B2", "C1", "C2" ];
  var SECTIONS = [ "about", "languages", "services", "work", "journey", "certificates" ];
  var SHAPES = {
    arch: {
      w: 400,
      h: 500,
      d: "M55 500V250A165 165 0 1 1 345 250V500Z"
    },
    rect: {
      w: 400,
      h: 500,
      d: "M28 0H372A28 28 0 0 1 400 28V472A28 28 0 0 1 372 500H28A28 28 0 0 1 0 472V28A28 28 0 0 1 28 0Z"
    },
    circle: {
      w: 400,
      h: 400,
      d: "M0 200A200 200 0 1 0 400 200A200 200 0 1 0 0 200Z"
    },
    rounded: {
      w: 400,
      h: 400,
      d: "M80 0H320A80 80 0 0 1 400 80V320A80 80 0 0 1 320 400H80A80 80 0 0 1 0 320V80A80 80 0 0 1 80 0Z"
    }
  };
  var MENU_FLAGS = {
    fr: "fr",
    en: "gb",
    ar: "ma"
  };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PREVIEW_URL = /[?&]preview=1(&|$)/.test(window.location.search);
  var PREVIEW = PREVIEW_URL && window.parent !== window;
  var SHELL = PREVIEW_URL && window.parent === window;
  var MSG_ORIGIN = /^https?:$/.test(window.location.protocol) ? window.location.origin : "*";
  function trusted(e) {
    return MSG_ORIGIN === "*" ? e.origin === "null" || e.origin === "file://" : e.origin === MSG_ORIGIN;
  }
  var DATA = window.PORTFOLIO_DATA || {};
  var lang = "fr";
  var activeId = "";
  var observers = [];
  function $(s, r) {
    return (r || document).querySelector(s);
  }
  function $$(s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  }
  function arr(v) {
    return Array.isArray(v) ? v : [];
  }
  var store = {
    get: function(k) {
      try {
        return window.localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set: function(k, v) {
      try {
        window.localStorage.setItem(k, v);
      } catch (e) {}
    }
  };
  function tx(v) {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    var def = DATA.meta && DATA.meta.defaultLanguage || "fr";
    var cur = v[lang] != null ? String(v[lang]).trim() : "";
    return (cur || String(v[def] || v.fr || v.en || v.ar || "").trim()).replace(/\*/g, "");
  }
  function has(v) {
    return tx(v) !== "";
  }
  function ui(path) {
    function get(o) {
      return path.split(".").reduce(function(a, k) {
        return a == null ? a : a[k];
      }, o);
    }
    var r = get(UI[lang]);
    return r != null ? r : get(UI.fr) != null ? get(UI.fr) : "";
  }
  function safeUrl(u) {
    if (!u) return "";
    u = String(u).trim();
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (/^blob:/i.test(u)) return u;
    if (/^data:(image\/(png|jpe?g|webp|gif)|application\/pdf);base64,/i.test(u)) return u;
    if (/^(assets|data)\/[^:]*$/i.test(u) && u.indexOf("..") === -1) return u;
    return "";
  }
  function h(tag, props) {
    var el = document.createElement(tag);
    if (props) Object.keys(props).forEach(function(k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v; else if (k === "text") el.textContent = v; else if (k.indexOf("on") === 0) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) {
      c.forEach(function(x) {
        add(el, x);
      });
      return;
    }
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  var NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function(k) {
      n.setAttribute(k, attrs[k]);
    });
    return n;
  }
  function icon(name, cls) {
    var s = svg("svg", {
      viewBox: "0 0 24 24",
      class: "i" + (cls ? " " + cls : ""),
      "aria-hidden": "true"
    });
    (ICONS[name] || ICONS.fileText || []).forEach(function(node) {
      s.append(svg(node[0], node[1]));
    });
    return s;
  }
  function flag(code) {
    if (!code || !FLAGS[code]) return null;
    var span = h("span", {
      class: "flag",
      "aria-hidden": "true"
    });
    span.innerHTML = FLAGS[code];
    return span;
  }
  function menuFlag(l) {
    var m = DATA.meta && DATA.meta.menuFlags || {};
    return flag(FLAGS[m[l]] ? m[l] : MENU_FLAGS[l]);
  }
  function socialIcon(type) {
    var s = SOCIAL[type];
    if (!s) return icon(type === "website" ? "globe" : type === "proz" ? "languages" : "link");
    var el = svg("svg", {
      viewBox: "0 0 24 24",
      class: "i i--brand",
      "aria-hidden": "true"
    });
    el.append(svg("path", {
      d: s.d,
      "fill-rule": type === "linkedin" ? "evenodd" : "nonzero"
    }));
    return el;
  }
  function youtubeId(u) {
    u = String(u || "").trim();
    var m = /^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#/].*)?$/.exec(u);
    return m ? m[1] : "";
  }
  function paragraphs(text) {
    return String(text || "").split(/\n\s*\n|\n/).map(function(p) {
      return p.trim();
    }).filter(Boolean).map(function(p) {
      return h("p", {
        text: p
      });
    });
  }
  function latinName() {
    var p = DATA.profile || {};
    return String(p.name && (p.name.fr || p.name.en) || tx(p.name) || "").trim();
  }
  function initials() {
    var parts = latinName().split(/\s+/).filter(Boolean);
    if (!parts.length) return "";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }
  function cvUrl() {
    var cv = DATA.cv || {};
    var order = [ lang ].concat(LANGS.filter(function(l) {
      return l !== lang;
    }));
    for (var i = 0; i < order.length; i++) if (safeUrl(cv[order[i]])) return safeUrl(cv[order[i]]);
    return "";
  }
  function star8(cx, cy, R, r) {
    var pts = [];
    for (var i = 0; i < 16; i++) {
      var a = Math.PI / 8 * i - Math.PI / 2, rad = i % 2 ? r : R;
      pts.push((cx + rad * Math.cos(a)).toFixed(1) + "," + (cy + rad * Math.sin(a)).toFixed(1));
    }
    return pts.join(" ");
  }
  function fmtDate(v) {
    var m = /^(\d{4})(?:-(\d{2}))?$/.exec(String(v || ""));
    if (!m) return String(v || "");
    if (!m[2]) return m[1];
    try {
      return new Intl.DateTimeFormat(ui("locale"), {
        month: "short",
        year: "numeric",
        numberingSystem: "latn"
      }).format(new Date(+m[1], +m[2] - 1, 15));
    } catch (e) {
      return m[2] + "/" + m[1];
    }
  }
  function period(e) {
    if (e.period && !e.start && !e.end) return String(e.period);
    var a = fmtDate(e.start), b = e.current ? ui("present") : fmtDate(e.end);
    return a && b && a !== b ? a + " – " + b : a || b;
  }
  function sortKey(e) {
    if (e.current) return 999999;
    var src = String(e.end || e.start || e.period || "");
    var m = src.match(/(\d{4})(?:-(\d{2}))?/g);
    if (!m) return 0;
    var last = m[m.length - 1].split("-");
    return +last[0] * 100 + (+last[1] || 12);
  }
  function renderHeader(vis, order) {
    var p = DATA.profile || {};
    var photo = safeUrl(p.photo);
    var brand = $("#brand");
    brand.replaceChildren.apply(brand, [ p.showPhoto === false ? null : h("span", {
      class: "brand__avatar",
      "aria-hidden": "true"
    }, photo ? h("img", {
      src: photo,
      alt: ""
    }) : initials()), h("span", {
      class: "brand__name",
      text: tx(p.name)
    }) ].filter(Boolean));
    var keys = order.concat([ "contact" ]).filter(function(k) {
      return vis[k];
    });
    $("#navLinks").replaceChildren.apply($("#navLinks"), keys.map(function(k) {
      return h("li", null, h("a", {
        href: "#" + k,
        "data-id": k,
        text: ui("nav." + k),
        onclick: closeMenu
      }));
    }));
    var cv = cvUrl();
    var cvLink = $("#cvLink");
    cvLink.hidden = !cv;
    if (cv) {
      cvLink.setAttribute("href", cv);
      cvLink.replaceChildren(icon("download"), h("span", {
        text: ui("cv")
      }));
    }
    renderLangMenu();
    $("#menuBtn").setAttribute("aria-label", document.body.classList.contains("menu-open") ? ui("close") : ui("menu"));
    $(".skip").textContent = ui("skip");
  }
  function renderLangMenu() {
    var btn = $("#langBtn"), list = $("#langList");
    btn.replaceChildren(menuFlag(lang), h("span", {
      class: "lang-menu__label",
      text: UI[lang].langLabel
    }), icon("chevronDown", "lang-menu__chev"));
    btn.setAttribute("aria-label", ui("chooseLang") + " : " + UI[lang].langLabel);
    list.setAttribute("aria-label", ui("chooseLang"));
    list.replaceChildren.apply(list, LANGS.map(function(l) {
      return h("li", {
        role: "option",
        id: "opt-" + l,
        "data-lang": l,
        lang: l,
        "aria-selected": l === lang ? "true" : "false",
        tabindex: "-1"
      }, menuFlag(l), h("span", {
        text: UI[l].langLabel
      }), l === lang ? icon("check", "lang-menu__tick") : null);
    }));
  }
  function openLangMenu() {
    var btn = $("#langBtn"), list = $("#langList");
    list.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    var cur = $('[aria-selected="true"]', list) || list.firstChild;
    cur.focus();
  }
  function closeLangMenu(focusBtn) {
    $("#langList").hidden = true;
    $("#langBtn").setAttribute("aria-expanded", "false");
    if (focusBtn) $("#langBtn").focus();
  }
  function bindLangMenu() {
    var btn = $("#langBtn"), list = $("#langList");
    btn.addEventListener("click", function() {
      list.hidden ? openLangMenu() : closeLangMenu();
    });
    btn.addEventListener("keydown", function(e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        openLangMenu();
      }
    });
    list.addEventListener("click", function(e) {
      var li = e.target.closest("[data-lang]");
      if (li) {
        closeLangMenu(true);
        setLang(li.getAttribute("data-lang"));
      }
    });
    list.addEventListener("keydown", function(e) {
      var items = $$("[data-lang]", list), i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[(i + 1) % items.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[(i - 1 + items.length) % items.length].focus();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        var l = document.activeElement.getAttribute("data-lang");
        closeLangMenu(true);
        setLang(l);
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeLangMenu(true);
      } else if (e.key === "Tab") closeLangMenu();
    });
    document.addEventListener("click", function(e) {
      if (!list.hidden && !e.target.closest(".lang-menu")) closeLangMenu();
    });
  }
  function portrait() {
    var p = DATA.profile || {};
    var photo = safeUrl(p.photo);
    var key = SHAPES[p.photoShape] ? p.photoShape : "arch";
    var S = SHAPES[key];
    var root = svg("svg", {
      viewBox: "-20 -20 " + (S.w + 60) + " " + (S.h + 60),
      class: "portrait portrait--" + key,
      role: "img",
      "aria-label": tx(p.name)
    });
    var defs = svg("defs");
    var clip = svg("clipPath", {
      id: "portraitClip"
    });
    clip.append(svg("path", {
      d: S.d
    }));
    var pat = svg("pattern", {
      id: "portraitTiles",
      width: "50",
      height: "50",
      patternUnits: "userSpaceOnUse"
    });
    var g = svg("g", {
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1"
    });
    g.append(svg("rect", {
      x: "12.5",
      y: "12.5",
      width: "25",
      height: "25"
    }), svg("rect", {
      x: "12.5",
      y: "12.5",
      width: "25",
      height: "25",
      transform: "rotate(45 25 25)"
    }));
    pat.append(g);
    defs.append(clip, pat);
    root.append(defs);
    root.append(svg("path", {
      d: S.d,
      class: "portrait__offset",
      transform: "translate(18 18)"
    }));
    var inner = svg("g", {
      "clip-path": "url(#portraitClip)"
    });
    inner.append(svg("rect", {
      x: "0",
      y: "0",
      width: String(S.w),
      height: String(S.h),
      class: "portrait__bg"
    }));
    if (photo) {
      inner.append(svg("image", {
        href: photo,
        x: "0",
        y: "0",
        width: String(S.w),
        height: String(S.h),
        preserveAspectRatio: "xMidYMid slice"
      }));
    } else {
      inner.append(svg("rect", {
        x: "0",
        y: "0",
        width: String(S.w),
        height: String(S.h),
        fill: "url(#portraitTiles)",
        class: "portrait__tiles"
      }));
      var t = svg("text", {
        x: String(S.w / 2),
        y: String(S.h / 2 + 55),
        "text-anchor": "middle",
        class: "portrait__initials"
      });
      t.textContent = initials();
      inner.append(t);
    }
    root.append(inner, svg("path", {
      d: S.d,
      class: "portrait__edge"
    }));
    return root;
  }
  function renderHero(vis) {
    var p = DATA.profile || {};
    var deco = svg("svg", {
      viewBox: "0 0 600 600",
      class: "hero__star",
      "aria-hidden": "true"
    });
    deco.append(svg("polygon", {
      points: star8(300, 300, 300, 230)
    }));
    var solo = p.showPhoto === false;
    if (solo) deco.setAttribute("class", "hero__star hero__star--solo");
    var top = $("#top");
    top.replaceChildren.apply(top, [ solo ? deco : null, h("div", {
      class: "wrap hero__grid" + (solo ? " hero__grid--solo" : "")
    }, h("div", {
      class: "hero__text"
    }, h("h1", {
      id: "heroTitle",
      class: "hero__name",
      text: tx(p.name)
    }), has(p.title) ? h("p", {
      class: "hero__role",
      text: tx(p.title)
    }) : null, has(p.location) ? h("p", {
      class: "hero__place"
    }, icon("mapPin"), tx(p.location)) : null, has(p.tagline) ? h("blockquote", {
      class: "hero__voice"
    }, h("p", {
      text: tx(p.tagline)
    })) : null, h("p", {
      class: "hero__actions"
    }, vis.work ? h("a", {
      class: "btn btn--accent",
      href: "#work"
    }, ui("seeWork")) : null, vis.contact ? h("a", {
      class: "btn btn--ghost",
      href: "#contact"
    }, ui("contactMe")) : null)), solo ? null : h("div", {
      class: "hero__art"
    }, deco, portrait())) ].filter(Boolean));
  }
  function sectionHead(key) {
    var t = h("h2", {
      class: "sec__title",
      id: key + "-title"
    });
    var mark = svg("svg", {
      viewBox: "0 0 20 20",
      class: "sec__mark",
      "aria-hidden": "true"
    });
    mark.append(svg("polygon", {
      points: star8(10, 10, 10, 7.4)
    }));
    t.append(mark, document.createTextNode(ui("titles." + key)));
    return t;
  }
  function wrapSection(key, body) {
    return h("div", {
      class: "wrap"
    }, sectionHead(key), body);
  }
  function renderAbout() {
    $("#about").replaceChildren(wrapSection("about", h("div", {
      class: "prose about"
    }, paragraphs(tx((DATA.about || {}).bio)))));
  }
  function renderLanguages() {
    var langs = arr(DATA.languages).filter(function(l) {
      return has(l.name);
    });
    $("#languages").replaceChildren(wrapSection("languages", h("ul", {
      class: "langs"
    }, langs.map(function(l) {
      var native = l.level === "native";
      var count = native ? 6 : LEVELS.indexOf(l.level) + 1;
      var label = native ? ui("levels.native") : count > 0 ? ui("levels." + l.level) + " (" + l.level + ")" : "";
      return h("li", {
        class: "lang" + (native ? " lang--native" : "")
      }, h("div", {
        class: "lang__top"
      }, flag(l.flag), h("h3", {
        class: "lang__name",
        text: tx(l.name)
      })), label ? h("p", {
        class: "lang__level"
      }, h("bdi", {
        text: label
      })) : null, count > 0 ? h("div", {
        class: "meter",
        role: "img",
        "aria-label": tx(l.name) + " : " + label
      }, h("div", {
        class: "meter__bar"
      }, LEVELS.map(function(_, k) {
        return h("span", {
          class: k < count ? "on" : null
        });
      })), h("div", {
        class: "meter__scale",
        "aria-hidden": "true"
      }, LEVELS.map(function(s) {
        return h("span", {
          text: s
        });
      }))) : null);
    }))));
  }
  function renderServices() {
    var list = arr(DATA.services).filter(function(s) {
      return has(s.title);
    });
    $("#services").replaceChildren(wrapSection("services", h("ul", {
      class: "services"
    }, list.map(function(s) {
      return h("li", {
        class: "service"
      }, h("span", {
        class: "service__icon"
      }, icon(ICONS[s.icon] ? s.icon : "fileText")), h("h3", {
        text: tx(s.title)
      }), has(s.description) ? h("p", {
        text: tx(s.description)
      }) : null);
    }))));
  }
  function thumbSrc(item) {
    var img = safeUrl(item.image);
    if (img) return img;
    var yt = youtubeId(item.video);
    return yt ? "https://i.ytimg.com/vi/" + yt + "/hqdefault.jpg" : "";
  }
  function thumb(item, cover) {
    var src = thumbSrc(item), yt = youtubeId(item.video);
    if (src) return h("span", {
      class: "card__thumb"
    }, h("img", {
      src: src,
      alt: "",
      loading: "lazy",
      decoding: "async"
    }), yt ? h("span", {
      class: "card__play",
      "aria-hidden": "true"
    }, icon("play")) : null);
    return h("span", {
      class: "card__thumb card__thumb--cover"
    }, cover);
  }
  function renderWork() {
    var list = arr(DATA.projects).filter(function(p) {
      return has(p.title);
    });
    var cats = [];
    list.forEach(function(p) {
      var c = tx(p.category);
      if (c && cats.indexOf(c) === -1) cats.push(c);
    });
    var filters = cats.length > 1 ? h("div", {
      class: "chips",
      role: "group",
      "aria-label": ui("nav.work")
    }, [ ui("all") ].concat(cats).map(function(c, i) {
      return h("button", {
        type: "button",
        class: "chip",
        "aria-pressed": i === 0 ? "true" : "false",
        "data-f": i === 0 ? "*" : c,
        onclick: filterWork,
        text: c
      });
    })) : null;
    var grid = h("ul", {
      class: "gallery"
    }, list.map(function(p) {
      var pdf = safeUrl(p.file), yt = youtubeId(p.video);
      return h("li", {
        "data-cat": tx(p.category)
      }, h("button", {
        type: "button",
        class: "card",
        "aria-haspopup": "dialog",
        onclick: function() {
          openViewer("work", p);
        }
      }, thumb(p, h("span", {
        class: "cover__pair"
      }, h("bdi", {
        text: p.pair || ""
      }))), h("span", {
        class: "card__badges"
      }, p.pair ? h("span", {
        class: "badge"
      }, h("bdi", {
        text: p.pair
      })) : null, yt ? h("span", {
        class: "badge badge--video"
      }, icon("play"), ui("video")) : null, pdf ? h("span", {
        class: "badge badge--pdf"
      }, icon("fileText"), ui("pdf")) : null), h("span", {
        class: "card__body"
      }, has(p.category) ? h("span", {
        class: "card__kicker",
        text: tx(p.category)
      }) : null, h("span", {
        class: "card__title",
        text: tx(p.title)
      }), has(p.summary) ? h("span", {
        class: "card__text",
        text: tx(p.summary)
      }) : null)));
    }));
    $("#work").replaceChildren(wrapSection("work", [ filters, grid ]));
  }
  function filterWork(e) {
    var b = e.currentTarget, f = b.getAttribute("data-f");
    $$("#work .chip").forEach(function(x) {
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    $$("#work .gallery > li").forEach(function(li) {
      li.hidden = !(f === "*" || li.getAttribute("data-cat") === f);
    });
  }
  function renderJourney() {
    function block(key, iconName, list) {
      list = list.filter(function(e) {
        return has(e.title);
      }).sort(function(a, b) {
        return sortKey(b) - sortKey(a);
      });
      if (!list.length) return null;
      return h("div", {
        class: "cv"
      }, h("h3", {
        class: "cv__head"
      }, icon(iconName), ui(key)), h("ol", {
        class: "cv__list"
      }, list.map(function(e) {
        var where = [ tx(e.organization), tx(e.place) ].filter(Boolean).join(", ");
        return h("li", {
          class: "cv__row" + (e.current ? " is-current" : "")
        }, h("p", {
          class: "cv__when"
        }, h("bdi", {
          text: period(e)
        })), h("div", {
          class: "cv__what"
        }, h("h4", {
          text: tx(e.title)
        }), where ? h("p", {
          class: "cv__where",
          text: where
        }) : null, has(e.description) ? h("p", {
          class: "cv__desc",
          text: tx(e.description)
        }) : null));
      })));
    }
    $("#journey").replaceChildren(wrapSection("journey", h("div", {
      class: "cv-wrap"
    }, block("education", "graduationCap", arr(DATA.education)), block("experience", "briefcase", arr(DATA.experience)))));
  }
  function renderCertificates() {
    var list = arr(DATA.certificates).filter(function(c) {
      return has(c.title);
    });
    $("#certificates").replaceChildren(wrapSection("certificates", h("ul", {
      class: "gallery gallery--certs"
    }, list.map(function(c) {
      var pdf = safeUrl(c.file), proof = safeUrl(c.image) || pdf || safeUrl(c.link);
      var by = [ tx(c.issuer), c.year ].filter(Boolean).join(", ");
      var inner = [ thumb(c, icon("award", "cover__icon")), h("span", {
        class: "card__badges"
      }, pdf ? h("span", {
        class: "badge badge--pdf"
      }, icon("fileText"), ui("pdf")) : null), h("span", {
        class: "card__body"
      }, h("span", {
        class: "card__title",
        text: tx(c.title)
      }), by ? h("span", {
        class: "card__text",
        text: by
      }) : null) ];
      return h("li", null, proof ? h("button", {
        type: "button",
        class: "card",
        "aria-haspopup": "dialog",
        onclick: function() {
          openViewer("cert", c);
        }
      }, inner) : h("div", {
        class: "card card--static"
      }, inner));
    }))));
  }
  var SMALL = window.matchMedia ? window.matchMedia("(max-width: 760px), (pointer: coarse)") : {
    matches: false
  };
  function openViewer(kind, it) {
    var dlg = $("#viewer");
    var img = safeUrl(it.image), pdf = safeUrl(it.file), link = safeUrl(it.link), yt = youtubeId(it.video);
    var media = [];
    if (yt) media.push("video");
    if (pdf) media.push("pdf");
    if (img && !(pdf && it.imageAuto)) media.push("image");
    var stage = h("div", {
      class: "viewer__stage"
    });
    var current = media[0] || "none";
    function expandBtn() {
      return h("button", {
        type: "button",
        class: "viewer__expand",
        onclick: toggleWide,
        "aria-pressed": String(dlg.classList.contains("viewer--wide"))
      }, icon(dlg.classList.contains("viewer--wide") ? "minimize" : "maximize"), h("span", {
        text: ui(dlg.classList.contains("viewer--wide") ? "shrink" : "expand")
      }));
    }
    function toggleWide() {
      dlg.classList.toggle("viewer--wide");
      show(current);
    }
    function show(m) {
      current = m;
      stage.className = "viewer__stage viewer__stage--" + m;
      var body;
      if (m === "video") {
        if (!/^https?:$/.test(window.location.protocol)) {
          body = h("a", {
            class: "viewer__ytlink",
            href: "https://www.youtube.com/watch?v=" + yt,
            target: "_blank",
            rel: "noopener noreferrer"
          }, h("img", {
            src: "https://i.ytimg.com/vi/" + yt + "/hqdefault.jpg",
            alt: ""
          }), h("span", {
            class: "card__play",
            "aria-hidden": "true"
          }, icon("play")), h("span", {
            class: "viewer__ytnote",
            text: ui("videoLocal")
          }));
        } else {
          body = h("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + yt + "?rel=0",
            title: tx(it.title) || ui("video"),
            class: "viewer__video",
            allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen",
            allowfullscreen: true,
            referrerpolicy: "strict-origin-when-cross-origin"
          });
        }
      } else if (m === "pdf") {
        if (SMALL.matches) {
          body = h("a", {
            class: "viewer__tap",
            href: pdf,
            target: "_blank",
            rel: "noopener noreferrer"
          }, img ? h("img", {
            src: img,
            alt: ""
          }) : icon("fileText", "cover__icon"), h("span", {
            class: "viewer__tapnote"
          }, icon("fileText"), ui("tapPdf")));
        } else {
          body = [ h("iframe", {
            src: pdf + "#view=FitH",
            title: tx(it.title),
            class: "viewer__pdf"
          }), expandBtn() ];
        }
      } else if (m === "image") {
        body = [ h("button", {
          type: "button",
          class: "viewer__imglink",
          "aria-label": ui(dlg.classList.contains("viewer--wide") ? "shrink" : "expand"),
          onclick: toggleWide
        }, h("img", {
          src: img,
          alt: tx(it.title)
        })), expandBtn() ];
      } else {
        body = icon(kind === "cert" ? "award" : "fileText", "cover__icon");
      }
      stage.replaceChildren.apply(stage, [].concat(body));
      tabs && Array.prototype.forEach.call(tabs.children, function(b) {
        b.setAttribute("aria-selected", String(b.dataset.m === m));
      });
    }
    var tabs = media.length > 1 ? h("div", {
      class: "viewer__tabs",
      role: "tablist",
      "aria-label": tx(it.title)
    }, media.map(function(m) {
      return h("button", {
        type: "button",
        role: "tab",
        "data-m": m,
        onclick: function() {
          show(m);
        }
      }, icon(m === "video" ? "play" : m === "pdf" ? "fileText" : "image"), ui(m === "video" ? "video" : m === "pdf" ? "document" : "imageTab"));
    })) : null;
    var meta = kind === "work" ? [ it.pair ? h("bdi", {
      text: it.pair
    }) : null, tx(it.category), tx(it.type) ] : [ tx(it.issuer), it.year ? String(it.year) : null ];
    dlg.classList.remove("viewer--wide");
    dlg.replaceChildren(h("button", {
      class: "viewer__close",
      type: "button",
      "aria-label": ui("close"),
      onclick: function() {
        dlg.close();
      }
    }, icon("x")), h("div", {
      class: "viewer__media"
    }, tabs, stage), h("div", {
      class: "viewer__info"
    }, h("p", {
      class: "viewer__meta"
    }, meta.filter(Boolean).map(function(m, i) {
      return [ i ? h("span", {
        class: "dot",
        "aria-hidden": "true"
      }) : null, m ];
    })), h("h2", {
      id: "viewerTitle",
      text: tx(it.title)
    }), has(it.summary) ? h("p", {
      class: "viewer__lead",
      text: tx(it.summary)
    }) : null, has(it.description) ? h("div", {
      class: "prose"
    }, paragraphs(tx(it.description))) : null, h("p", {
      class: "viewer__actions"
    }, yt ? h("a", {
      class: "btn btn--accent",
      href: "https://www.youtube.com/watch?v=" + yt,
      target: "_blank",
      rel: "noopener noreferrer"
    }, icon("play"), ui("openYoutube")) : null, pdf ? h("a", {
      class: "btn " + (yt ? "btn--ghost" : "btn--accent"),
      href: pdf,
      target: "_blank",
      rel: "noopener noreferrer"
    }, icon("fileText"), ui("openPdf")) : null, link ? h("a", {
      class: "btn btn--ghost",
      href: link,
      target: "_blank",
      rel: "noopener noreferrer"
    }, icon("external"), ui("openLink")) : null)));
    show(current);
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function linkLabel(l) {
    if (l.label) return l.label;
    if (SOCIAL[l.type]) return SOCIAL[l.type].name;
    if (l.type === "proz") return "ProZ.com";
    return String(l.url).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  }
  function renderContact() {
    var c = DATA.contact || {};
    var p = DATA.profile || {};
    var email = String(c.email || "").trim();
    var phone = String(c.phone || "").trim();
    var links = arr(c.links).filter(function(l) {
      return safeUrl(l.url);
    });
    var deco = svg("svg", {
      viewBox: "0 0 600 600",
      class: "contact__star",
      "aria-hidden": "true"
    });
    deco.append(svg("polygon", {
      points: star8(300, 300, 300, 230)
    }));
    $("#contact").replaceChildren(deco, h("div", {
      class: "wrap contact"
    }, h("h2", {
      class: "contact__title",
      id: "contact-title",
      text: ui("titles.contact")
    }), email ? h("p", {
      class: "contact__mail"
    }, h("a", {
      href: "mailto:" + email,
      dir: "ltr"
    }, email), h("button", {
      type: "button",
      class: "copy",
      onclick: copyEmail
    }, icon("copy"), h("span", {
      "aria-live": "polite",
      text: ui("copy")
    }))) : null, phone ? h("p", {
      class: "contact__phone"
    }, h("a", {
      href: "tel:" + phone.replace(/[^\d+]/g, ""),
      dir: "ltr"
    }, icon("phone"), phone)) : null, links.length ? h("ul", {
      class: "contact__links"
    }, links.map(function(l) {
      var label = linkLabel(l);
      return h("li", null, h("a", {
        href: safeUrl(l.url),
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": label
      }, socialIcon(l.type), h("span", {
        text: label
      })));
    })) : null, h("p", {
      class: "contact__foot",
      text: "© " + (new Date).getFullYear() + " " + tx(p.name)
    })));
  }
  function copyEmail(e) {
    var b = e.currentTarget, label = b.querySelector("span");
    var email = String((DATA.contact || {}).email || "");
    function done() {
      label.textContent = ui("copied");
      setTimeout(function() {
        label.textContent = ui("copy");
      }, 2e3);
    }
    function fallback() {
      var ta = h("textarea", {
        style: "position:fixed;opacity:0"
      });
      ta.value = email;
      document.body.append(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (err) {}
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(done, fallback); else fallback();
  }
  function sectionOrder() {
    var conf = arr(DATA.meta && DATA.meta.sections), out = [];
    conf.forEach(function(x) {
      if (x && SECTIONS.indexOf(x.id) !== -1 && out.indexOf(x.id) === -1 && x.show !== false) out.push(x.id);
    });
    if (!conf.length) return SECTIONS.slice();
    SECTIONS.forEach(function(k) {
      if (!conf.some(function(x) {
        return x && x.id === k;
      })) out.push(k);
    });
    return out;
  }
  function visibility() {
    var c = DATA.contact || {};
    var order = sectionOrder();
    var v = {
      about: has((DATA.about || {}).bio),
      languages: arr(DATA.languages).some(function(l) {
        return has(l.name);
      }),
      services: arr(DATA.services).some(function(s) {
        return has(s.title);
      }),
      work: arr(DATA.projects).some(function(p) {
        return has(p.title);
      }),
      journey: arr(DATA.education).concat(arr(DATA.experience)).some(function(e) {
        return has(e.title);
      }),
      certificates: arr(DATA.certificates).some(function(x) {
        return has(x.title);
      }),
      contact: !!(c.email || c.phone || arr(c.links).length)
    };
    SECTIONS.forEach(function(k) {
      if (order.indexOf(k) === -1) v[k] = false;
    });
    return v;
  }
  function renderAll() {
    var p = DATA.profile || {};
    var theme = DATA.meta && THEMES.indexOf(DATA.meta.theme) !== -1 ? DATA.meta.theme : "majorelle";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var title = [ tx(p.name), tx(p.title) ].filter(Boolean).join(", ") || "Portfolio";
    document.title = title;
    var desc = tx(p.tagline) || tx((DATA.about || {}).bio).split(/\n/)[0];
    var m = $('meta[name="description"]');
    if (m && desc) m.setAttribute("content", desc);
    var og = $('meta[property="og:title"]');
    if (og) og.setAttribute("content", title);
    var vis = visibility();
    var order = sectionOrder();
    renderHeader(vis, order);
    renderHero(vis);
    var fns = {
      about: renderAbout,
      languages: renderLanguages,
      services: renderServices,
      work: renderWork,
      journey: renderJourney,
      certificates: renderCertificates
    };
    var main = $("#main"), contact = $("#contact"), shown = 0;
    order.forEach(function(k) {
      var el = document.getElementById(k);
      main.insertBefore(el, contact);
      el.hidden = !vis[k];
      if (vis[k]) {
        fns[k]();
        el.classList.toggle("sec--tint", shown % 2 === 1);
        shown++;
      } else el.replaceChildren();
    });
    SECTIONS.forEach(function(k) {
      if (order.indexOf(k) === -1) {
        var el = document.getElementById(k);
        el.hidden = true;
        el.replaceChildren();
      }
    });
    contact.hidden = !vis.contact;
    if (vis.contact) renderContact(); else contact.replaceChildren();
    observe();
  }
  function observe() {
    observers.forEach(function(o) {
      o.disconnect();
    });
    observers = [];
    if (!("IntersectionObserver" in window)) return;
    var secObs = new IntersectionObserver(function(entries) {
      entries.forEach(function(en) {
        if (en.isIntersecting) {
          activeId = en.target.id === "top" ? "" : en.target.id;
          markNav();
        }
      });
    }, {
      rootMargin: "-40% 0px -55% 0px"
    });
    $$("main > section").forEach(function(s) {
      if (!s.hidden) secObs.observe(s);
    });
    var heroObs = new IntersectionObserver(function(entries) {
      $("#header").classList.toggle("is-past-hero", !entries[0].isIntersecting);
    }, {
      rootMargin: "-80px 0px 0px 0px"
    });
    heroObs.observe($("#top"));
    observers.push(secObs, heroObs);
  }
  function markNav() {
    $$("#navLinks a").forEach(function(a) {
      if (a.getAttribute("data-id") === activeId) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
  }
  function setLang(next) {
    if (LANGS.indexOf(next) === -1 || next === lang) return;
    var anchor = null, ratio = 0;
    $$("main > section").forEach(function(s) {
      if (!s.hidden && s.getBoundingClientRect().top <= window.innerHeight * .3) anchor = s;
    });
    if (anchor) {
      var r = anchor.getBoundingClientRect();
      ratio = Math.max(0, -r.top) / (r.height || 1);
    }
    lang = next;
    if (!PREVIEW) store.set("esrft-lang", lang); else window.parent.postMessage({
      type: "esrft:lang",
      lang: lang
    }, MSG_ORIGIN);
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("lang", lang);
      window.history.replaceState(null, "", u.toString());
    } catch (e) {}
    renderAll();
    if (anchor) {
      var el = document.getElementById(anchor.id);
      window.scrollTo({
        top: el.offsetTop + ratio * el.offsetHeight,
        behavior: "instant"
      });
    }
  }
  function initialLang() {
    var fromUrl = null;
    try {
      fromUrl = new URL(window.location.href).searchParams.get("lang");
    } catch (e) {}
    var c = [ fromUrl, PREVIEW ? null : store.get("esrft-lang"), DATA.meta && DATA.meta.defaultLanguage, "fr" ];
    for (var i = 0; i < c.length; i++) if (c[i] && LANGS.indexOf(c[i]) !== -1) return c[i];
    return "fr";
  }
  function openMenu() {
    document.body.classList.add("menu-open");
    $("#menuBtn").setAttribute("aria-expanded", "true");
    $("#menuBtn").setAttribute("aria-label", ui("close"));
  }
  function closeMenu() {
    document.body.classList.remove("menu-open");
    $("#menuBtn").setAttribute("aria-expanded", "false");
    $("#menuBtn").setAttribute("aria-label", ui("menu"));
  }
  function startShell() {
    var cur = {
      lang: initialLang(),
      phone: false
    };
    var last = null, frameReady = false;
    document.documentElement.classList.add("pv");
    document.title = "Aperçu";
    var frame = h("iframe", {
      class: "pv__frame",
      title: "Aperçu du portfolio",
      src: "index.html?preview=1&lang=" + cur.lang
    });
    var stage = h("div", {
      class: "pv__stage"
    }, frame);
    var deviceBtns = [ [ "desktop", "Ordinateur" ], [ "phone", "Téléphone" ] ].map(function(d) {
      return h("button", {
        type: "button",
        "data-device": d[0],
        onclick: function() {
          cur.phone = d[0] === "phone";
          paint();
        }
      }, d[1]);
    });
    var langBtns = LANGS.map(function(l) {
      return h("button", {
        type: "button",
        lang: l === "ar" ? "ar" : null,
        "data-lang": l,
        onclick: function() {
          cur.lang = l;
          paint();
          if (frameReady) frame.contentWindow.postMessage({
            type: "esrft:setlang",
            lang: l
          }, MSG_ORIGIN);
        }
      }, l === "ar" ? "ع" : l.toUpperCase());
    });
    function paint() {
      deviceBtns.forEach(function(b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-device") === "phone" === cur.phone));
      });
      langBtns.forEach(function(b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === cur.lang));
      });
      stage.classList.toggle("is-phone", cur.phone);
    }
    function forward() {
      if (!frameReady || !last) return;
      var msg = {};
      Object.keys(last).forEach(function(k) {
        msg[k] = last[k];
      });
      msg.lang = cur.lang;
      frame.contentWindow.postMessage(msg, MSG_ORIGIN);
    }
    document.body.replaceChildren(h("div", {
      class: "pv__bar"
    }, h("div", {
      class: "pv__seg",
      role: "group",
      "aria-label": "Taille d'écran"
    }, deviceBtns), h("div", {
      class: "pv__seg",
      role: "group",
      "aria-label": "Langue"
    }, langBtns)), window.opener ? stage : h("p", {
      class: "pv__msg",
      text: "Cet aperçu n'est plus relié au tableau de bord. Fermez cet onglet, puis cliquez de nouveau sur « Aperçu » dans le tableau de bord."
    }));
    paint();
    if (!window.opener) return;
    window.addEventListener("message", function(e) {
      if (!e.data || !trusted(e)) return;
      if (e.source === window.opener && e.data.type === "esrft:preview") {
        if (LANGS.indexOf(e.data.lang) !== -1) {
          cur.lang = e.data.lang;
          paint();
        }
        last = e.data;
        forward();
      } else if (e.source === frame.contentWindow) {
        if (e.data.type === "esrft:ready") {
          frameReady = true;
          forward();
        } else if (e.data.type === "esrft:lang" && LANGS.indexOf(e.data.lang) !== -1) {
          cur.lang = e.data.lang;
          paint();
        }
      }
    });
    window.opener.postMessage({
      type: "esrft:ready"
    }, MSG_ORIGIN);
    window.addEventListener("pagehide", function() {
      try {
        window.opener.postMessage({
          type: "esrft:bye"
        }, MSG_ORIGIN);
      } catch (e) {}
    });
  }
  function start() {
    if (SHELL) {
      startShell();
      return;
    }
    lang = initialLang();
    renderAll();
    bindLangMenu();
    $("#menuBtn").addEventListener("click", function() {
      document.body.classList.contains("menu-open") ? closeMenu() : openMenu();
    });
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") closeMenu();
    });
    var dlg = $("#viewer");
    dlg.addEventListener("click", function(e) {
      if (e.target === dlg) dlg.close();
    });
    window.addEventListener("scroll", function() {
      $("#header").classList.toggle("is-scrolled", window.scrollY > 8);
    }, {
      passive: true
    });
    if (!reduce && !PREVIEW) requestAnimationFrame(function() {
      document.body.classList.add("is-ready");
    }); else document.body.classList.add("is-ready", "no-intro");
    if (PREVIEW) {
      var blobUrls = {};
      var attachFiles = function(d, files) {
        if (!files || typeof files !== "object") return;
        Object.keys(files).forEach(function(path) {
          var f = files[path];
          if (!f || !(f.blob instanceof Blob) || f.blob.type !== "application/pdf") return;
          var key = String(f.at) + ":" + f.blob.size;
          if (!blobUrls[path] || blobUrls[path].key !== key) {
            if (blobUrls[path]) URL.revokeObjectURL(blobUrls[path].url);
            blobUrls[path] = {
              key: key,
              url: URL.createObjectURL(f.blob)
            };
          }
        });
        var swap = function(o, k) {
          if (o && o[k] && blobUrls[o[k]] && files[o[k]]) o[k] = blobUrls[o[k]].url;
        };
        arr(d.projects).forEach(function(x) {
          swap(x, "file");
        });
        arr(d.certificates).forEach(function(x) {
          swap(x, "file");
        });
        if (d.cv) LANGS.forEach(function(l) {
          swap(d.cv, l);
        });
      };
      window.addEventListener("message", function(e) {
        if (e.source !== window.parent || !e.data || !trusted(e)) return;
        if (e.data.type === "esrft:setlang") {
          setLang(e.data.lang);
          return;
        }
        if (e.data.type !== "esrft:preview") return;
        var d = e.data.data;
        if (!d || typeof d !== "object") return;
        var y = window.scrollY;
        attachFiles(d, e.data.files);
        DATA = d;
        [ [ "flags", FLAGS ], [ "social", SOCIAL ] ].forEach(function(pair) {
          var src = e.data[pair[0]];
          if (src && typeof src === "object") Object.keys(src).forEach(function(k) {
            var v = src[k];
            if (pair[0] === "flags" ? typeof v === "string" && /^<svg[\s>]/.test(v) && !/<script|\son\w+=/i.test(v) : v && typeof v.d === "string" && typeof v.name === "string") pair[1][k] = v;
          });
        });
        if (e.data.lang && LANGS.indexOf(e.data.lang) !== -1) lang = e.data.lang;
        renderAll();
        window.scrollTo({
          top: y,
          behavior: "instant"
        });
      });
      window.parent.postMessage({
        type: "esrft:ready"
      }, MSG_ORIGIN);
    }
  }
  window.ESRFT_PORTFOLIO = {
    setData: function(d) {
      if (d && typeof d === "object") {
        DATA = d;
        renderAll();
      }
    },
    setLang: setLang
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();