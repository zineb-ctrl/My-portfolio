(() => {
  "use strict";
  const KIT_VERSION = "1.5.0";
  const SCHEMA = 1;
  const LANGS = [ "fr", "en", "ar" ];
  const LNAME = {
    fr: "Français",
    en: "English",
    ar: "العربية"
  };
  const LNAME_FR = {
    fr: "français",
    en: "anglais",
    ar: "arabe"
  };
  const LEVELS = [ "A1", "A2", "B1", "B2", "C1", "C2" ];
  const ICONS = window.ESRFT_ICONS || {};
  const ICON_CATALOG = window.ESRFT_ICON_CATALOG || [];
  const SERVICE_ICONS = ICON_CATALOG.reduce((a, [, list]) => a.concat(list.map(x => x[0])), []);
  const FLAGS = window.ESRFT_FLAGS || {};
  const FLAG_NAMES = window.ESRFT_FLAG_NAMES || {};
  const SOCIAL = window.ESRFT_SOCIAL || {};
  const MENU_FLAGS = {
    fr: "fr",
    en: "gb",
    ar: "ma"
  };
  const SECTION_IDS = [ "about", "languages", "services", "work", "journey", "certificates" ];
  const SECTION_NAMES = {
    about: "À propos",
    languages: "Langues",
    services: "Services",
    work: "Réalisations",
    journey: "Parcours (formation et expérience)",
    certificates: "Certificats"
  };
  const SHAPES = {
    arch: {
      label: "Arche",
      w: 400,
      h: 500,
      d: "M55 500V250A165 165 0 1 1 345 250V500Z"
    },
    rect: {
      label: "Rectangle",
      w: 400,
      h: 500,
      d: "M28 0H372A28 28 0 0 1 400 28V472A28 28 0 0 1 372 500H28A28 28 0 0 1 0 472V28A28 28 0 0 1 28 0Z"
    },
    circle: {
      label: "Rond",
      w: 400,
      h: 400,
      d: "M0 200A200 200 0 1 0 400 200A200 200 0 1 0 0 200Z"
    },
    rounded: {
      label: "Carré",
      w: 400,
      h: 400,
      d: "M80 0H320A80 80 0 0 1 400 80V320A80 80 0 0 1 320 400H80A80 80 0 0 1 0 320V80A80 80 0 0 1 80 0Z"
    }
  };
  const PHOTO_SRC = "assets/images/profile-source.jpg";
  const SIZES = {
    photo45: "1000 × 1250 px",
    photo11: "1000 × 1000 px",
    work: "1200 × 900 px",
    cert: "1600 × 1200 px (paysage) ou 1200 × 1600 px (portrait)",
    video: "1280 × 720 px"
  };
  const SOCIAL_TYPES = [ [ "linkedin", "LinkedIn" ], [ "instagram", "Instagram" ], [ "facebook", "Facebook" ], [ "youtube", "YouTube" ], [ "tiktok", "TikTok" ], [ "x", "X (Twitter)" ], [ "threads", "Threads" ], [ "whatsapp", "WhatsApp" ], [ "telegram", "Telegram" ], [ "snapchat", "Snapchat" ], [ "pinterest", "Pinterest" ], [ "behance", "Behance" ], [ "dribbble", "Dribbble" ], [ "github", "GitHub" ], [ "medium", "Medium" ], [ "substack", "Substack" ], [ "proz", "ProZ.com" ], [ "upwork", "Upwork" ], [ "fiverr", "Fiverr" ], [ "malt", "Malt" ], [ "website", "Site web" ], [ "other", "Autre lien" ] ];
  const SOCIAL_HINT = {
    linkedin: "https://www.linkedin.com/in/votre-nom",
    instagram: "@votre_compte ou https://www.instagram.com/votre_compte",
    facebook: "https://www.facebook.com/votre.page",
    youtube: "https://www.youtube.com/@votre-chaine",
    tiktok: "@votre_compte",
    x: "@votre_compte",
    threads: "@votre_compte",
    whatsapp: "+212 6 00 00 00 00",
    telegram: "@votre_compte",
    snapchat: "votre_compte",
    pinterest: "https://www.pinterest.com/votre_compte",
    behance: "https://www.behance.net/votre_compte",
    dribbble: "https://dribbble.com/votre_compte",
    github: "https://github.com/votre_compte",
    medium: "https://medium.com/@votre_compte",
    substack: "https://votre_compte.substack.com",
    proz: "https://www.proz.com/profile/…",
    upwork: "https://www.upwork.com/freelancers/…",
    fiverr: "https://www.fiverr.com/votre_compte",
    malt: "https://www.malt.fr/profile/…",
    website: "https://…",
    other: "https://…"
  };
  const KIT_FILES = [ "index.html", "admin.html", "css/fonts.css", "css/style.css", "css/admin.css", "js/portfolio.js", "js/admin.js", "js/translations.js", "js/icons.js", "js/icon-catalog.js", "js/flags.js", "js/social.js", "js/vendor/jszip.min.js", "js/vendor/pdf.min.js", "js/vendor/pdf.worker.min.js", "assets/images/favicon.svg", "assets/fonts/markazi-text-arabic-wght-normal.woff2", "assets/fonts/markazi-text-latin-wght-normal.woff2", "assets/fonts/markazi-text-latin-ext-wght-normal.woff2", "assets/fonts/ibm-plex-sans-latin-400-normal.woff2", "assets/fonts/ibm-plex-sans-latin-500-normal.woff2", "assets/fonts/ibm-plex-sans-latin-600-normal.woff2", "assets/fonts/ibm-plex-sans-latin-ext-400-normal.woff2", "assets/fonts/ibm-plex-sans-latin-ext-500-normal.woff2", "assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "assets/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", "assets/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", "licences/markazi-text-OFL.txt", "licences/ibm-plex-sans-OFL.txt", "licences/ibm-plex-sans-arabic-OFL.txt", "licences/jszip-MIT-or-GPLv3.md", "licences/lucide-ISC.txt", "licences/pdfjs-Apache-2.0.txt", "licences/country-flag-icons-MIT.txt", "licences/simple-icons-CC0.txt" ];
  const THEMES = [ [ "majorelle", "Majorelle", "Bleu cobalt et safran", [ "#2d47b9", "#f0a73a", "#eef0f9" ] ], [ "chefchaouen", "Chefchaouen", "Bleu ciel et ocre", [ "#2e7ec0", "#e9b44c", "#eaf3fb" ] ], [ "atlas", "Atlas", "Vert cèdre et miel", [ "#1f6e5a", "#d9a13b", "#edf4ef" ] ], [ "grenade", "Grenade", "Rouge grenade et or", [ "#a3384f", "#e2a548", "#f8eef0" ] ], [ "encre", "Encre", "Bleu nuit et or patiné", [ "#1d2c4f", "#b08d57", "#efede6" ] ] ];
  const DASHBOARD_ONLY = [ "admin.html", "css/admin.css", "js/admin.js", "js/icon-catalog.js", "js/flags.js", "js/social.js", "js/vendor/jszip.min.js", "js/vendor/pdf.min.js", "js/vendor/pdf.worker.min.js", "licences/jszip-MIT-or-GPLv3.md", "licences/pdfjs-Apache-2.0.txt" ];
  const SITE_FILES = KIT_FILES.filter(p => !DASHBOARD_ONLY.includes(p));
  const ESSENTIAL = [ "index.html", "css/style.css", "js/portfolio.js", "js/translations.js", "js/icons.js" ];
  const DEMO_NAME = "Yasmine El Amrani";
  const DEMO_NAMES = {
    fr: DEMO_NAME,
    en: DEMO_NAME,
    ar: "ياسمين العمراني"
  };
  const FOLDER = location.pathname.replace(/[^/]*$/, "") || "/";
  const DRAFT_KEY = "esrft-draft:" + FOLDER;
  const PREF_KEY = "esrft-admin-prefs";
  const LANG_CATALOG = [ [ "Arabe", "Arabic", "العربية", "ma" ], [ "Français", "French", "الفرنسية", "fr" ], [ "Anglais", "English", "الإنجليزية", "gb" ], [ "Espagnol", "Spanish", "الإسبانية", "es" ], [ "Allemand", "German", "الألمانية", "de" ], [ "Italien", "Italian", "الإيطالية", "it" ], [ "Portugais", "Portuguese", "البرتغالية", "pt" ], [ "Néerlandais", "Dutch", "الهولندية", "nl" ], [ "Amazighe", "Amazigh", "الأمازيغية", "amazigh" ], [ "Darija marocaine", "Moroccan Arabic (Darija)", "الدارجة المغربية", "ma" ], [ "Turc", "Turkish", "التركية", "tr" ], [ "Russe", "Russian", "الروسية", "ru" ], [ "Chinois", "Chinese", "الصينية", "cn" ], [ "Japonais", "Japanese", "اليابانية", "jp" ], [ "Coréen", "Korean", "الكورية", "kr" ], [ "Persan", "Persian", "الفارسية", "ir" ], [ "Ourdou", "Urdu", "الأردية", "pk" ], [ "Hindi", "Hindi", "الهندية", "in" ], [ "Hébreu", "Hebrew", "العبرية", "il" ], [ "Grec", "Greek", "اليونانية", "gr" ], [ "Polonais", "Polish", "البولندية", "pl" ], [ "Roumain", "Romanian", "الرومانية", "ro" ], [ "Ukrainien", "Ukrainian", "الأوكرانية", "ua" ], [ "Suédois", "Swedish", "السويدية", "se" ], [ "Norvégien", "Norwegian", "النرويجية", "no" ], [ "Danois", "Danish", "الدانماركية", "dk" ], [ "Finnois", "Finnish", "الفنلندية", "fi" ], [ "Tchèque", "Czech", "التشيكية", "cz" ], [ "Hongrois", "Hungarian", "الهنغارية", "hu" ], [ "Bulgare", "Bulgarian", "البلغارية", "bg" ], [ "Serbe", "Serbian", "الصربية", "rs" ], [ "Croate", "Croatian", "الكرواتية", "hr" ], [ "Albanais", "Albanian", "الألبانية", "al" ], [ "Indonésien", "Indonesian", "الإندونيسية", "id" ], [ "Malais", "Malay", "الملايوية", "my" ], [ "Vietnamien", "Vietnamese", "الفيتنامية", "vn" ], [ "Thaï", "Thai", "التايلاندية", "th" ], [ "Swahili", "Swahili", "السواحيلية", "ke" ], [ "Haoussa", "Hausa", "الهوسا", "ng" ], [ "Wolof", "Wolof", "الولوفية", "sn" ], [ "Amharique", "Amharic", "الأمهرية", "et" ], [ "Somali", "Somali", "الصومالية", "so" ], [ "Catalan", "Catalan", "الكتالونية", "" ], [ "Basque", "Basque", "الباسكية", "" ], [ "Kurde", "Kurdish", "الكردية", "" ], [ "Latin", "Latin", "اللاتينية", "" ], [ "Langue des signes", "Sign language", "لغة الإشارة", "" ] ];
  const OLD_LANG_FLAG = {
    ar: "ma",
    fr: "fr",
    en: "gb",
    es: "es",
    de: "de",
    it: "it",
    pt: "pt",
    nl: "nl",
    ru: "ru",
    tr: "tr",
    zh: "cn",
    zgh: "amazigh"
  };
  const P = (fr, en, ar) => ({
    fr: fr,
    en: en,
    ar: ar
  });
  const PRESETS = {
    title: [ [ "Traductrice", P("Traductrice arabe, français et anglais", "Arabic, French and English translator", "مترجمة من العربية والفرنسية والإنجليزية وإليها") ], [ "Traducteur", P("Traducteur arabe, français et anglais", "Arabic, French and English translator", "مترجم من العربية والفرنسية والإنجليزية وإليها") ], [ "Étudiante", P("Étudiante en traduction à l'ESRFT", "Translation student at ESRFT", "طالبة في الترجمة بمدرسة الملك فهد العليا للترجمة") ], [ "Étudiant", P("Étudiant en traduction à l'ESRFT", "Translation student at ESRFT", "طالب في الترجمة بمدرسة الملك فهد العليا للترجمة") ] ],
    location: [ [ "Tanger", P("Tanger, Maroc", "Tangier, Morocco", "طنجة، المغرب") ], [ "Tétouan", P("Tétouan, Maroc", "Tetouan, Morocco", "تطوان، المغرب") ], [ "Rabat", P("Rabat, Maroc", "Rabat, Morocco", "الرباط، المغرب") ], [ "Casablanca", P("Casablanca, Maroc", "Casablanca, Morocco", "الدار البيضاء، المغرب") ], [ "Fès", P("Fès, Maroc", "Fez, Morocco", "فاس، المغرب") ] ],
    category: [ [ "Documents administratifs", P("Documents administratifs", "Administrative documents", "وثائق إدارية") ], [ "Correspondance officielle", P("Correspondance officielle", "Official correspondence", "مراسلات رسمية") ], [ "Textes juridiques", P("Textes juridiques", "Legal texts", "نصوص قانونية") ], [ "Rapports", P("Rapports institutionnels", "Institutional reports", "تقارير مؤسساتية") ], [ "Révision", P("Révision", "Revision", "مراجعة") ], [ "Audiovisuel", P("Traduction audiovisuelle", "Audiovisual translation", "الترجمة السمعية البصرية") ], [ "Exercice académique", P("Exercice académique", "Academic exercise", "تمرين أكاديمي") ] ],
    org: [ [ "ESRFT", P("École Supérieure Roi Fahd de Traduction", "King Fahd School of Translation", "مدرسة الملك فهد العليا للترجمة") ], [ "Université Abdelmalek Essaâdi", P("Université Abdelmalek Essaâdi", "Abdelmalek Essaâdi University", "جامعة عبد المالك السعدي") ] ],
    place: [ [ "Tanger", P("Tanger", "Tangier", "طنجة") ], [ "Tétouan", P("Tétouan", "Tetouan", "تطوان") ] ]
  };
  const SERVICE_PRESETS = [ [ "landmark", P("Traduction administrative", "Administrative translation", "الترجمة الإدارية"), P("Attestations, actes d'état civil, décisions et formulaires de l'administration.", "Certificates, civil status records, decisions and administrative forms.", "الشهادات ووثائق الحالة المدنية والقرارات والاستمارات الإدارية.") ], [ "scale", P("Traduction juridique", "Legal translation", "الترجمة القانونية"), P("Contrats, statuts, règlements intérieurs et textes réglementaires.", "Contracts, articles of association, internal rules and regulations.", "العقود والأنظمة الأساسية والأنظمة الداخلية والنصوص التنظيمية.") ], [ "mail", P("Correspondance officielle", "Official correspondence", "المراسلات الرسمية"), P("Lettres, notes et courriers institutionnels, dans le respect des usages de chaque langue.", "Letters, memos and institutional mail that respect each language's conventions.", "الرسائل والمذكرات والمراسلات المؤسساتية وفق أعراف كل لغة.") ], [ "searchCheck", P("Révision & relecture", "Revision & proofreading", "المراجعة والتدقيق"), P("Contrôle bilingue d'une traduction existante : exactitude, complétude, style.", "Bilingual review of an existing translation: accuracy, completeness, style.", "مراجعة ثنائية اللغة لترجمة قائمة: الدقة والاكتمال والأسلوب.") ], [ "bookA", P("Recherche terminologique", "Terminology research", "البحث المصطلحي"), P("Glossaires et fiches terminologiques pour garder des documents cohérents.", "Glossaries and term records to keep documents consistent.", "مسارد وبطاقات مصطلحية لضمان انسجام الوثائق.") ], [ "fileText", P("Traduction technique", "Technical translation", "الترجمة التقنية"), P("Notices, procédures et documentation technique.", "Manuals, procedures and technical documentation.", "الأدلة والإجراءات والوثائق التقنية.") ], [ "captions", P("Sous-titrage", "Subtitling", "السترجة"), P("Sous-titres de vidéos institutionnelles et pédagogiques.", "Subtitles for institutional and educational videos.", "سترجة الفيديوهات المؤسساتية والتعليمية.") ], [ "mic", P("Interprétation de liaison", "Liaison interpreting", "الترجمة الشفوية التواصلية"), P("Accompagnement linguistique lors de réunions et de rendez-vous.", "Language support during meetings and appointments.", "المرافقة اللغوية خلال الاجتماعات والمواعيد.") ], [ "globe", P("Localisation", "Localisation", "التوطين"), P("Adaptation de sites web et de contenus numériques.", "Adaptation of websites and digital content.", "تكييف المواقع الإلكترونية والمحتويات الرقمية.") ], [ "penLine", P("Transcription", "Transcription", "التفريغ النصي"), P("Transcription d'enregistrements audio et vidéo.", "Transcription of audio and video recordings.", "تفريغ التسجيلات الصوتية والمرئية.") ] ];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const arr = v => Array.isArray(v) ? v : [];
  const str = v => v == null ? "" : String(v);
  const ML = () => ({
    fr: "",
    en: "",
    ar: ""
  });
  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);
  const clone = o => JSON.parse(JSON.stringify(o));
  const today = () => (new Date).toISOString().slice(0, 10);
  let fieldSeq = 0;
  const nid = () => "f" + ++fieldSeq;
  function mlv(v) {
    const o = ML();
    if (typeof v === "string") o.fr = v; else if (v && typeof v === "object") LANGS.forEach(l => {
      if (v[l] != null) o[l] = String(v[l]);
    });
    return o;
  }
  function filled(v) {
    return !!(v && LANGS.some(l => str(v[l]).trim()));
  }
  function tx(v, l) {
    if (!v) return "";
    if (typeof v === "string") return v;
    const d = data && data.meta && data.meta.defaultLanguage || "fr";
    return str(v[l || editLang]).trim() || str(v[d]).trim() || str(v.fr || v.en || v.ar).trim();
  }
  const iso = s => s ? "⁨" + s + "⁩" : "";
  function getPath(o, path) {
    return path.split(".").reduce((a, k) => a == null ? a : a[k], o);
  }
  function setPath(o, path, val) {
    const ks = path.split(".");
    let cur = o;
    ks.slice(0, -1).forEach(k => {
      if (cur[k] == null || typeof cur[k] !== "object") cur[k] = {};
      cur = cur[k];
    });
    cur[ks[ks.length - 1]] = val;
  }
  const ASSET_RE = /^assets\/[a-z0-9/_.-]+\.(jpe?g|png|webp|pdf)$/i;
  function assetPath(v) {
    v = str(v).trim();
    return ASSET_RE.test(v) && v.indexOf("..") === -1 ? v : "";
  }
  function webUrl(v) {
    v = str(v).trim();
    return /^[a-z][a-z0-9+.-]*:/i.test(v) && !/^https?:/i.test(v) ? "" : v;
  }
  function fmtSize(n) {
    return n < 1024 * 1024 ? Math.max(1, Math.round(n / 1024)) + " Ko" : (n / 1024 / 1024).toFixed(1).replace(".", ",") + " Mo";
  }
  function slug(s) {
    return str(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "portfolio";
  }
  function youtubeId(u) {
    const m = /^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#/].*)?$/.exec(str(u).trim());
    return m ? m[1] : "";
  }
  const SOCIAL_HANDLES = [ "instagram", "tiktok", "x", "threads", "telegram", "snapchat", "youtube", "github", "facebook" ];
  function socialUrl(type, v) {
    v = str(v).trim();
    if (!v || /^https?:\/\//i.test(v)) return v;
    const handle = v.replace(/^@/, "").replace(/\s+/g, "");
    switch (type) {
     case "whatsapp":
      {
        const n = v.replace(/[^\d]/g, "").replace(/^00/, "");
        return n.length >= 8 ? "https://wa.me/" + (n.startsWith("0") ? "212" + n.slice(1) : n) : v;
      }

     case "instagram":
      return "https://www.instagram.com/" + handle;

     case "tiktok":
      return "https://www.tiktok.com/@" + handle;

     case "x":
      return "https://x.com/" + handle;

     case "threads":
      return "https://www.threads.net/@" + handle;

     case "telegram":
      return "https://t.me/" + handle;

     case "snapchat":
      return "https://www.snapchat.com/add/" + handle;

     case "youtube":
      return "https://www.youtube.com/@" + handle;

     case "github":
      return "https://github.com/" + handle;

     case "facebook":
      return "https://www.facebook.com/" + handle;

     default:
      return /^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(v) ? "https://" + v : v;
    }
  }
  function flagEl(code, cls) {
    const span = h("span", {
      class: "flag" + (cls ? " " + cls : ""),
      "aria-hidden": "true"
    });
    if (code && FLAGS[code]) span.innerHTML = FLAGS[code]; else span.classList.add("flag--none");
    return span;
  }
  function socialEl(type) {
    const s = SOCIAL[type];
    if (!s) return icon(type === "website" ? "globe" : type === "proz" ? "languages" : "link");
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "i i--brand");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", s.d);
    if (type === "linkedin") path.setAttribute("fill-rule", "evenodd");
    svg.append(path);
    return svg;
  }
  const store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set(k, v) {
      localStorage.setItem(k, v);
    },
    del(k) {
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    }
  };
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v; else if (k === "text") el.textContent = v; else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : v);
    }
    add(el, kids);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) return c.forEach(x => add(el, x));
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  const NS = "http://www.w3.org/2000/svg";
  function icon(name) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "i");
    svg.setAttribute("aria-hidden", "true");
    (ICONS[name] || ICONS.fileText || []).forEach(([t, a]) => {
      const n = document.createElementNS(NS, t);
      Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v));
      svg.append(n);
    });
    return svg;
  }
  function khatam(cls) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 200 200");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", cls);
    const u = document.createElementNS(NS, "use");
    u.setAttribute("href", "#khatam");
    svg.append(u);
    return svg;
  }
  function normalize(d) {
    d = d && typeof d === "object" ? d : {};
    const p = d.profile || {}, a = d.about || {}, c = d.contact || {}, m = d.meta || {};
    const id = x => /^[a-z0-9]{4,14}$/.test(str(x && x.id)) ? x.id : uid();
    const dateVal = v => /^\d{4}(-(0[1-9]|1[0-2]))?$/.test(str(v)) ? str(v) : "";
    const entry = e => {
      let start = dateVal(e.start), end = dateVal(e.end), current = !!e.current;
      if (!start && !end && e.period) {
        const ys = str(e.period).match(/\d{4}/g) || [];
        start = ys[0] || "";
        end = ys.length > 1 ? ys[ys.length - 1] : "";
        current = /aujourd|présent|present|actuel|en cours|الآن/i.test(str(e.period));
      }
      return {
        id: id(e),
        start: start,
        end: end,
        current: current,
        title: mlv(e.title),
        organization: mlv(e.organization),
        place: mlv(e.place),
        description: mlv(e.description)
      };
    };
    return {
      schemaVersion: SCHEMA,
      meta: {
        demo: !!m.demo,
        theme: THEMES.some(t => t[0] === m.theme) ? m.theme : "majorelle",
        sections: normSections(m.sections),
        menuFlags: Object.fromEntries(LANGS.map(l => [ l, FLAGS[m.menuFlags && m.menuFlags[l]] ? m.menuFlags[l] : MENU_FLAGS[l] ])),
        siteUrl: /^https:\/\/[^\s"<>]+$/i.test(str(m.siteUrl).trim()) ? str(m.siteUrl).trim() : "",
        defaultLanguage: LANGS.includes(m.defaultLanguage) ? m.defaultLanguage : "fr",
        updatedAt: str(m.updatedAt),
        lastExport: str(m.lastExport),
        kitVersion: KIT_VERSION
      },
      profile: {
        name: mlv(p.name),
        title: mlv(p.title),
        tagline: mlv(p.tagline),
        photo: assetPath(p.photo),
        showPhoto: p.showPhoto !== false,
        photoShape: SHAPES[p.photoShape] ? p.photoShape : "arch",
        location: mlv(p.location),
        photoCrop: p.photoCrop && typeof p.photoCrop === "object" ? {
          zoom: +p.photoCrop.zoom || 1,
          x: +p.photoCrop.x || 0,
          y: +p.photoCrop.y || 0,
          rot: +p.photoCrop.rot || 0,
          flip: !!p.photoCrop.flip,
          bg: /^#[0-9a-f]{6}$/i.test(str(p.photoCrop.bg)) ? p.photoCrop.bg : "#ffffff"
        } : null
      },
      about: {
        bio: mlv(a.bio)
      },
      languages: arr(d.languages).map(l => {
        let fl = str(l.flag);
        if (!("flag" in l)) fl = OLD_LANG_FLAG[str(l.code).toLowerCase()] || "";
        return {
          id: id(l),
          flag: FLAGS[fl] ? fl : "",
          level: l.level === "native" || LEVELS.includes(l.level) ? l.level : "",
          name: mlv(l.name)
        };
      }),
      services: arr(d.services).map(s => ({
        id: id(s),
        icon: SERVICE_ICONS.includes(s.icon) ? s.icon : "fileText",
        title: mlv(s.title),
        description: mlv(s.description)
      })),
      projects: arr(d.projects).map(x => ({
        id: id(x),
        title: mlv(x.title),
        category: mlv(x.category),
        pair: str(x.pair),
        type: mlv(x.type),
        summary: mlv(x.summary),
        description: mlv(x.description),
        image: assetPath(x.image),
        imageAuto: !!x.imageAuto,
        file: assetPath(x.file),
        link: webUrl(x.link),
        video: str(x.video).trim()
      })),
      education: arr(d.education).map(entry),
      experience: arr(d.experience).map(entry),
      certificates: arr(d.certificates).map(x => ({
        id: id(x),
        title: mlv(x.title),
        issuer: mlv(x.issuer),
        year: str(x.year),
        image: assetPath(x.image),
        imageAuto: !!x.imageAuto,
        file: assetPath(x.file),
        link: webUrl(x.link)
      })),
      cv: {
        fr: assetPath(d.cv && d.cv.fr),
        en: assetPath(d.cv && d.cv.en),
        ar: assetPath(d.cv && d.cv.ar)
      },
      contact: {
        email: str(c.email).trim(),
        phone: str(c.phone).trim(),
        links: arr(c.links).map(l => ({
          id: id(l),
          type: SOCIAL_TYPES.some(t => t[0] === l.type) ? l.type : "other",
          url: webUrl(l.url),
          label: str(l.label)
        }))
      }
    };
  }
  function normSections(v) {
    const out = [];
    arr(v).forEach(x => {
      const sid = x && typeof x === "object" ? x.id : x;
      if (SECTION_IDS.includes(sid) && !out.some(o => o.id === sid)) out.push({
        id: sid,
        show: !(x && x.show === false)
      });
    });
    SECTION_IDS.forEach(sid => {
      if (!out.some(o => o.id === sid)) out.push({
        id: sid,
        show: true
      });
    });
    return out;
  }
  function langFromCatalog(c) {
    return {
      flag: c[3],
      level: "",
      name: P(c[0], c[1], c[2])
    };
  }
  function blankData() {
    return normalize({
      meta: {
        demo: false,
        defaultLanguage: "fr"
      },
      languages: LANG_CATALOG.slice(0, 3).map(langFromCatalog)
    });
  }
  async function demoLeft(d) {
    const parts = [];
    let view = "";
    const fromKit = async p => d.meta.demo && !!p && !await files.get(p);
    const demoFile = p => /(^|\/)demo-/.test(str(p));
    const nameLangs = LANGS.filter(l => [ DEMO_NAMES[l], DEMO_NAME ].includes(str(d.profile.name[l]).trim()));
    if (nameLangs.length) {
      parts.push("le nom");
      view = "identity";
    }
    if (d.profile.showPhoto !== false && d.profile.photo === "assets/images/profile.jpg" && await fromKit(d.profile.photo)) {
      parts.push("la photo");
      view = view || "identity";
    }
    let cvDemo = false;
    for (const l of LANGS) if (await fromKit(d.cv[l])) cvDemo = true;
    const docView = d.projects.some(x => demoFile(x.image) || demoFile(x.file)) ? "projects" : d.certificates.some(x => demoFile(x.image) || demoFile(x.file)) ? "certificates" : cvDemo ? "cv" : "";
    if (docView) {
      parts.push("des documents");
      view = view || docView;
    }
    const join = a => a.length > 1 ? a.slice(0, -1).join(", ") + " et " + a[a.length - 1] : a[0];
    let text = parts.length ? "Ce site contient encore " + join(parts) + " de l'exemple." : "";
    if (nameLangs.length && nameLangs.length < LANGS.length) text += " Le nom de l'exemple reste " + join(nameLangs.map(l => "en " + LNAME_FR[l])) + ".";
    return {
      text: text,
      view: view
    };
  }
  function referencedPaths(d) {
    const out = new Set;
    const addp = v => {
      const p = assetPath(v);
      if (p) out.add(p);
    };
    addp(d.profile.photo);
    d.projects.forEach(x => {
      addp(x.image);
      addp(x.file);
    });
    d.certificates.forEach(x => {
      addp(x.image);
      addp(x.file);
    });
    LANGS.forEach(l => addp(d.cv[l]));
    return Array.from(out);
  }
  const files = {
    db: null,
    mem: new Map,
    async open() {
      try {
        this.db = await new Promise((res, rej) => {
          const r = indexedDB.open("esrft-portfolio", 1);
          r.onupgradeneeded = () => {
            r.result.createObjectStore("files");
            r.result.createObjectStore("kit");
          };
          r.onsuccess = () => res(r.result);
          r.onerror = () => rej(r.error);
        });
      } catch (e) {
        this.db = null;
      }
    },
    key(path) {
      return FOLDER + "|" + path;
    },
    tx(storeName, mode, fn) {
      return new Promise((res, rej) => {
        const t = this.db.transaction(storeName, mode);
        const req = fn(t.objectStore(storeName));
        t.oncomplete = () => res(req && req.result);
        t.onerror = () => rej(t.error);
        t.onabort = () => rej(t.error);
      });
    },
    async get(path, storeName = "files") {
      const k = this.key(path);
      if (!this.db) return this.mem.get(storeName + k) || null;
      try {
        return await this.tx(storeName, "readonly", s => s.get(k)) || null;
      } catch (e) {
        return null;
      }
    },
    async put(path, rec, storeName = "files") {
      const k = this.key(path);
      if (!this.db) {
        this.mem.set(storeName + k, rec);
        return;
      }
      await this.tx(storeName, "readwrite", s => s.put(rec, k));
    },
    async del(path, storeName = "files") {
      const k = this.key(path);
      if (!this.db) {
        this.mem.delete(storeName + k);
        return;
      }
      try {
        await this.tx(storeName, "readwrite", s => s.delete(k));
      } catch (e) {}
    },
    async clearFolder() {
      for (const st of [ "files", "kit" ]) {
        if (!this.db) {
          for (const k of Array.from(this.mem.keys())) if (k.startsWith(st + FOLDER + "|")) this.mem.delete(k);
          continue;
        }
        const keys = await this.tx(st, "readonly", s => s.getAllKeys());
        await this.tx(st, "readwrite", s => {
          keys.filter(k => String(k).startsWith(FOLDER + "|")).forEach(k => s.delete(k));
          return null;
        });
      }
    }
  };
  const thumbs = new Map;
  async function thumbUrl(path) {
    if (!path) return "";
    if (thumbs.has(path)) return thumbs.get(path);
    const rec = await files.get(path);
    const url = rec ? URL.createObjectURL(rec.blob) : path;
    thumbs.set(path, url);
    return url;
  }
  function forgetThumb(path) {
    const u = thumbs.get(path);
    if (u && u.startsWith("blob:")) URL.revokeObjectURL(u);
    thumbs.delete(path);
    dataUrls.delete(path);
  }
  const dataUrls = new Map;
  const blobToDataURL = blob => new Promise((res, rej) => {
    const r = new FileReader;
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(blob);
  });
  function dataURLtoBlob(u) {
    const m = /^data:([a-z/+.-]+);base64,(.*)$/i.exec(u);
    if (!m) return null;
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([ bytes ], {
      type: m[1]
    });
  }
  let data = null;
  let editLang = "fr";
  let current = "identity";
  let welcome = false;
  let folderMap = null;
  const openItems = new Set;
  let saveTimer = 0, previewTimer = 0;
  function prefs() {
    try {
      return JSON.parse(store.get(PREF_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function setPref(k, v) {
    try {
      const p = prefs();
      p[k] = v;
      store.set(PREF_KEY, JSON.stringify(p));
    } catch (e) {}
  }
  function readDraft(key = DRAFT_KEY) {
    try {
      const raw = store.get(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }
  function otherDrafts() {
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("esrft-draft:") && k !== DRAFT_KEY) out.push(k);
      }
    } catch (e) {}
    return out;
  }
  function touch() {
    data.meta.updatedAt = (new Date).toISOString();
    setStatus("busy", "Enregistrement…");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveDraft, 450);
    schedulePreview();
    paintNavDots();
  }
  function saveDraft() {
    try {
      store.set(DRAFT_KEY, JSON.stringify(data));
      const t = (new Date).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
      });
      setStatus("ok", "Brouillon enregistré à " + t + " sur cet ordinateur");
    } catch (e) {
      setStatus("err", "Brouillon non enregistré : téléchargez une sauvegarde");
    }
  }
  function setStatus(kind, text) {
    const el = $("#saveStatus");
    el.className = "save" + (kind === "busy" ? " busy" : kind === "err" ? " err" : "");
    el.textContent = text;
  }
  const VIEWS = [ {
    group: "Mon contenu"
  }, {
    id: "identity",
    label: "Identité",
    icon: "user",
    render: viewIdentity,
    status: () => statusOf([ data.profile.name, data.profile.title ])
  }, {
    id: "about",
    label: "À propos",
    icon: "quote",
    render: viewAbout,
    status: () => statusOf([ data.about.bio ])
  }, {
    id: "languages",
    label: "Langues",
    icon: "languages",
    render: viewLanguages,
    status: () => data.languages.some(l => filled(l.name)) ? data.languages.every(l => l.level && filled(l.name)) ? "ok" : "part" : "empty"
  }, {
    id: "services",
    label: "Services",
    icon: "briefcase",
    render: viewServices,
    status: () => countStatus(data.services)
  }, {
    id: "projects",
    label: "Réalisations",
    icon: "fileText",
    render: viewProjects,
    status: () => countStatus(data.projects)
  }, {
    id: "education",
    label: "Formation",
    icon: "graduationCap",
    render: viewEducation,
    status: () => countStatus(data.education)
  }, {
    id: "experience",
    label: "Expérience",
    icon: "building",
    render: viewExperience,
    status: () => countStatus(data.experience)
  }, {
    id: "certificates",
    label: "Certificats",
    icon: "award",
    render: viewCertificates,
    status: () => countStatus(data.certificates)
  }, {
    id: "cv",
    label: "CV",
    icon: "fileUp",
    render: viewCv,
    status: () => LANGS.some(l => data.cv[l]) ? "ok" : "empty"
  }, {
    id: "contact",
    label: "Contact",
    icon: "mail",
    render: viewContact,
    status: () => data.contact.email ? "ok" : "empty"
  }, {
    group: "Mon site"
  }, {
    id: "settings",
    label: "Réglages",
    icon: "settings",
    render: viewSettings
  }, {
    id: "online",
    label: "Mettre en ligne",
    icon: "globe",
    render: viewOnline
  } ];
  function statusOf(fields) {
    const n = fields.filter(filled).length;
    return n === fields.length ? "ok" : n ? "part" : "empty";
  }
  function countStatus(list) {
    return list.some(x => filled(x.title)) ? "ok" : "empty";
  }
  function renderNav() {
    $("#sideNav").replaceChildren(...VIEWS.map(v => {
      if (v.group) return h("p", {
        class: "side__group",
        text: v.group
      });
      return h("button", {
        class: "nav-item",
        type: "button",
        "data-view": v.id,
        "aria-current": v.id === current ? "page" : null,
        onclick: () => go(v.id)
      }, icon(v.icon), h("span", {
        class: "lbl",
        text: v.label
      }), v.status ? h("span", {
        class: "dot",
        "data-dot": v.id
      }) : null);
    }));
    paintNavDots();
  }
  function paintNavDots() {
    if (welcome) return;
    VIEWS.forEach(v => {
      if (!v.status) return;
      const dot = $(`[data-dot="${v.id}"]`);
      if (!dot) return;
      const s = v.status();
      dot.className = "dot" + (s === "ok" ? " dot--ok" : s === "part" ? " dot--part" : "");
      dot.title = s === "ok" ? "Rempli" : s === "part" ? "À compléter" : "Vide";
    });
    paintProgress();
  }
  function paintProgress() {
    const pct = welcome || !data ? null : completeness().pct;
    $$("#editLang button").forEach(b => {
      const l = b.dataset.lang;
      $(".edit-lang__pct", b).textContent = pct ? pct[l] + " %" : "";
      b.title = pct ? LNAME_FR[l][0].toUpperCase() + LNAME_FR[l].slice(1) + " : " + pct[l] + " % du contenu" : "";
    });
  }
  function go(id, opts = {}) {
    if (welcome) return;
    kbClose();
    const v = VIEWS.find(x => x.id === id) || VIEWS.find(x => x.id === "identity");
    current = v.id;
    $$(".nav-item").forEach(b => {
      if (b.dataset.view === current) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    try {
      history.replaceState(null, "", "#" + current);
    } catch (e) {}
    renderView();
    closeSide();
    if (!opts.keepScroll) window.scrollTo({
      top: 0
    });
    if (!opts.noFocus) $("#view").focus({
      preventScroll: true
    });
  }
  function renderView() {
    const v = VIEWS.find(x => x.id === current);
    $("#pageTitle").textContent = v.label;
    $("#pageEyebrow").textContent = (VIEWS.slice(0, VIEWS.indexOf(v)).reverse().find(x => x.group) || {}).group || "";
    $("#view").replaceChildren(...[].concat(v.render()).filter(Boolean));
  }
  function setEditLang(l) {
    if (!LANGS.includes(l)) return;
    editLang = l;
    setPref("editLang", l);
    if (l !== "ar") kbClose();
    $$("#editLang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    if (!welcome) {
      const y = window.scrollY;
      renderView();
      window.scrollTo({
        top: y
      });
    }
    sendPreview(true);
  }
  function openSide() {
    $("#side").classList.add("open");
    $("#scrim").hidden = false;
    $("#menuBtn").setAttribute("aria-expanded", "true");
  }
  function closeSide() {
    $("#side").classList.remove("open");
    $("#scrim").hidden = true;
    $("#menuBtn").setAttribute("aria-expanded", "false");
  }
  function fieldWrap(def, id, control, extra) {
    return h("div", {
      class: "field" + (def.full ? " full" : "")
    }, h("div", {
      class: "field__head"
    }, h("label", {
      for: id
    }, def.label, def.required ? h("span", {
      class: "req",
      text: " *"
    }) : null), extra || null), def.hint ? h("p", {
      class: "field__hint",
      id: id + "-hint",
      text: def.hint
    }) : null, control);
  }
  function mlField(def, obj, onInput) {
    const id = nid();
    const val = () => {
      let v = getPath(obj, def.key);
      if (!v || typeof v !== "object") {
        v = ML();
        setPath(obj, def.key, v);
      }
      return v;
    };
    const badges = h("div", {
      class: "langs-badges",
      role: "group",
      "aria-label": "Langues de ce champ"
    });
    const paint = () => {
      const v = val();
      badges.replaceChildren(...LANGS.map(l => h("button", {
        type: "button",
        class: "lb" + (str(v[l]).trim() ? " on" : "") + (l === editLang ? " cur" : ""),
        lang: l === "ar" ? "ar" : null,
        title: LNAME[l] + (str(v[l]).trim() ? " : rempli" : " : à traduire"),
        "aria-label": LNAME[l] + (str(v[l]).trim() ? " : rempli" : " : à traduire"),
        onclick: () => setEditLang(l)
      }, l === "ar" ? "ع" : l.toUpperCase())));
    };
    const area = def.type === "mlarea";
    const input = h(area ? "textarea" : "input", {
      id: id,
      class: area ? "textarea" : "input",
      dir: editLang === "ar" ? "rtl" : "ltr",
      lang: editLang,
      "aria-describedby": def.hint ? id + "-hint" : null,
      rows: area ? def.rows || 5 : null,
      type: area ? null : "text"
    });
    input.value = str(val()[editLang]);
    const other = LANGS.filter(l => l !== editLang).map(l => str(val()[l]).trim()).find(Boolean);
    const hint = other ? "À traduire : « " + iso(other.slice(0, 90) + (other.length > 90 ? "…" : "")) + " »" : "";
    const ph = hint || def.placeholder || "";
    input.placeholder = ph && editLang === "ar" ? "⁦" + ph + "⁩" : ph;
    input.addEventListener("input", () => {
      val()[editLang] = input.value;
      paint();
      if (onInput) onInput();
      touch();
    });
    paint();
    const presets = def.presets ? h("div", {
      class: "presets"
    }, h("span", {
      class: "field__hint",
      text: "Suggestions :"
    }), def.presets.map(([label, value]) => h("button", {
      type: "button",
      class: "chip-btn",
      onclick: () => {
        setPath(obj, def.key, clone(value));
        input.value = str(value[editLang]);
        paint();
        if (onInput) onInput();
        touch();
      }
    }, label))) : null;
    let control = input;
    if (editLang === "ar") {
      input.dataset.kb = "1";
      control = h("div", {
        class: "kb-wrap"
      }, input, h("button", {
        type: "button",
        class: "kb-btn",
        title: "Clavier arabe",
        "aria-label": "Clavier arabe",
        "aria-controls": "kbPanel",
        onmousedown: e => e.preventDefault(),
        onclick: () => kbOpenFor(input) ? kbClose() : kbOpen(input)
      }, icon("keyboard")));
    }
    const wrap = fieldWrap(def, id, control, badges);
    if (presets) wrap.append(presets);
    return wrap;
  }
  const KB_ROWS = [ [ [ "ذ", "ّ" ], [ "1", "!" ], [ "2", "@" ], [ "3", "#" ], [ "4", "$" ], [ "5", "%" ], [ "6", "^" ], [ "7", "&" ], [ "8", "*" ], [ "9", ")" ], [ "0", "(" ], [ "-", "_" ], [ "=", "+" ] ], [ [ "ض", "َ" ], [ "ص", "ً" ], [ "ث", "ُ" ], [ "ق", "ٌ" ], [ "ف", "لإ" ], [ "غ", "إ" ], [ "ع", "‘" ], [ "ه", "÷" ], [ "خ", "×" ], [ "ح", "؛" ], [ "ج", ">" ], [ "د", "<" ], [ "\\", "|" ] ], [ [ "ش", "ِ" ], [ "س", "ٍ" ], [ "ي", "]" ], [ "ب", "[" ], [ "ل", "لأ" ], [ "ا", "أ" ], [ "ت", "ـ" ], [ "ن", "،" ], [ "م", "/" ], [ "ك", ":" ], [ "ط", "\"" ] ], [ [ "ئ", "~" ], [ "ء", "ْ" ], [ "ؤ", "}" ], [ "ر", "{" ], [ "لا", "لآ" ], [ "ى", "آ" ], [ "ة", "’" ], [ "و", "," ], [ "ز", "." ], [ "ظ", "؟" ] ] ];
  const KB_MARKS = {
    "َ": "fatha",
    "ً": "tanwin fath",
    "ُ": "damma",
    "ٌ": "tanwin damm",
    "ِ": "kasra",
    "ٍ": "tanwin kasr",
    "ْ": "soukoun",
    "ّ": "chadda"
  };
  let kbPanel = null, kbInput = null, kbShift = false;
  const kbKeep = e => e.preventDefault();
  const kbShow = c => KB_MARKS[c] ? "◌" + c : c;
  function kbOpenFor(input) {
    return !!kbPanel && !kbPanel.hidden && kbInput === input;
  }
  function kbTarget() {
    if (kbInput && kbInput.isConnected) return kbInput;
    const a = document.activeElement;
    return a && a.dataset && a.dataset.kb ? kbInput = a : null;
  }
  function kbBuild() {
    const key = pair => {
      const b = h("button", {
        type: "button",
        class: "kb__key",
        onmousedown: kbKeep,
        onclick: () => kbType(kbShift ? pair[1] : pair[0])
      }, h("span", {
        class: "kb__main",
        dir: "rtl",
        lang: "ar"
      }), h("small", {
        class: "kb__alt",
        dir: "rtl",
        lang: "ar",
        "aria-hidden": "true"
      }));
      b._pair = pair;
      return b;
    };
    kbPanel = h("div", {
      class: "kb",
      id: "kbPanel",
      role: "group",
      "aria-label": "Clavier arabe",
      hidden: true
    }, h("div", {
      class: "kb__head"
    }, h("span", {
      text: "Clavier arabe"
    }), h("button", {
      type: "button",
      class: "kb__close",
      "aria-label": "Fermer le clavier",
      onmousedown: kbKeep,
      onclick: kbClose
    }, icon("x"))), h("div", {
      class: "kb__keys",
      dir: "ltr"
    }, KB_ROWS.map((row, i) => h("div", {
      class: "kb__row kb__row--" + i
    }, row.map(key))), h("div", {
      class: "kb__row kb__row--bottom"
    }, h("button", {
      type: "button",
      class: "kb__key kb__key--fn",
      id: "kbShift",
      "aria-pressed": "false",
      onmousedown: kbKeep,
      onclick: () => {
        kbShift = !kbShift;
        kbPaint();
      }
    }, "Maj"), h("button", {
      type: "button",
      class: "kb__key kb__key--space",
      onmousedown: kbKeep,
      onclick: () => kbType(" ")
    }, "Espace"), h("button", {
      type: "button",
      class: "kb__key kb__key--fn",
      onmousedown: kbKeep,
      onclick: kbBackspace
    }, "Effacer"), h("button", {
      type: "button",
      class: "kb__key kb__key--fn",
      id: "kbEnter",
      onmousedown: kbKeep,
      onclick: () => kbType("\n")
    }, "À la ligne"))));
    document.body.append(kbPanel);
  }
  function kbPaint() {
    if (!kbPanel) return;
    $$(".kb__key", kbPanel).forEach(b => {
      if (!b._pair) return;
      const [n, s] = kbShift ? [ b._pair[1], b._pair[0] ] : b._pair;
      b.querySelector(".kb__main").textContent = kbShow(n);
      b.querySelector(".kb__alt").textContent = kbShow(s);
      b.setAttribute("aria-label", KB_MARKS[n] || n);
    });
    $("#kbShift").setAttribute("aria-pressed", String(kbShift));
    const t = kbTarget();
    $("#kbEnter").hidden = !t || t.tagName !== "TEXTAREA";
  }
  function kbOpen(input) {
    if (!kbPanel) kbBuild();
    kbInput = input;
    kbPanel.hidden = false;
    document.body.classList.add("kb-open");
    kbPaint();
    if (document.activeElement !== input) {
      input.focus({
        preventScroll: true
      });
      input.setSelectionRange(input.value.length, input.value.length);
    }
    requestAnimationFrame(() => {
      const r = input.getBoundingClientRect(), top = kbPanel.getBoundingClientRect().top;
      if (r.bottom > top - 16) window.scrollBy({
        top: r.bottom - top + 32
      });
    });
  }
  function kbClose() {
    if (!kbPanel || kbPanel.hidden) return;
    kbPanel.hidden = true;
    kbShift = false;
    document.body.classList.remove("kb-open");
  }
  function kbEdit(el, text, s, e) {
    el.setRangeText(text, s, e, "end");
    el.dispatchEvent(new Event("input", {
      bubbles: true
    }));
  }
  function kbType(text) {
    const el = kbTarget();
    if (!el || text === "\n" && el.tagName !== "TEXTAREA") return;
    kbEdit(el, text, el.selectionStart, el.selectionEnd);
    if (kbShift) {
      kbShift = false;
      kbPaint();
    }
  }
  function kbBackspace() {
    const el = kbTarget();
    if (!el) return;
    let s = el.selectionStart;
    const e = el.selectionEnd;
    if (s === e) {
      if (!s) return;
      s -= s > 1 && /[\uDC00-\uDFFF]/.test(el.value[s - 1]) ? 2 : 1;
    }
    kbEdit(el, "", s, e);
  }
  function textField(def, obj, onInput) {
    const id = nid();
    const area = def.type === "textarea";
    const input = h(area ? "textarea" : "input", {
      id: id,
      class: area ? "textarea" : "input",
      type: area ? null : def.type === "email" ? "email" : def.type === "url" ? "url" : def.type === "tel" ? "tel" : "text",
      placeholder: def.placeholder || null,
      dir: def.ltr ? "ltr" : null,
      inputmode: def.type === "tel" ? "tel" : null,
      autocomplete: def.type === "email" ? "email" : def.type === "tel" ? "tel" : "off",
      "aria-describedby": def.hint ? id + "-hint" : null
    });
    input.value = str(getPath(obj, def.key));
    const msg = h("p", {
      class: "field__msg",
      hidden: true
    });
    const check = () => {
      const v = input.value.trim();
      let bad = "";
      if (v && def.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) bad = "Cette adresse e-mail ne semble pas valide.";
      if (v && def.type === "url" && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v)) bad = "Le lien doit commencer par https:// (copiez-le depuis la barre d'adresse).";
      msg.hidden = !bad;
      msg.textContent = bad;
      input.classList.toggle("bad", !!bad);
    };
    input.addEventListener("input", () => {
      setPath(obj, def.key, input.value);
      if (onInput) onInput();
      touch();
    });
    input.addEventListener("blur", check);
    check();
    const w = fieldWrap(def, id, input);
    w.append(msg);
    return w;
  }
  function selectField(def, obj, onInput) {
    const id = nid();
    const sel = h("select", {
      id: id,
      class: "select"
    }, def.options.map(([v, l]) => h("option", {
      value: v,
      text: l
    })));
    sel.value = str(getPath(obj, def.key));
    sel.addEventListener("change", () => {
      setPath(obj, def.key, sel.value);
      if (def.onChange) def.onChange(obj, sel.value);
      if (onInput) onInput();
      touch();
    });
    return fieldWrap(def, id, sel);
  }
  function checkField(def, obj, onInput) {
    const id = nid();
    const cb = h("input", {
      id: id,
      type: "checkbox"
    });
    cb.checked = !!getPath(obj, def.key);
    cb.addEventListener("change", () => {
      setPath(obj, def.key, cb.checked);
      if (onInput) onInput();
      touch();
    });
    return h("div", {
      class: "field" + (def.full ? " full" : "")
    }, h("label", {
      class: "check",
      for: id
    }, cb, h("span", null, def.label, def.hint ? h("span", {
      class: "field__hint",
      style: "display:block",
      text: def.hint
    }) : null)));
  }
  const norm = t => str(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function pickBox(title, build, extraFoot) {
    const dlg = $("#dlg");
    dlg.className = "dlg dlg--pick";
    return new Promise(res => {
      let value = null;
      const done = v => {
        value = v;
        dlg.close();
      };
      const search = h("input", {
        type: "search",
        class: "input pick__search",
        placeholder: "Rechercher…",
        "aria-label": "Rechercher"
      });
      const results = h("div", {
        class: "pick__results"
      });
      const paint = () => results.replaceChildren(...[].concat(build(norm(search.value.trim()), done)).filter(Boolean));
      search.addEventListener("input", paint);
      dlg.replaceChildren(h("div", {
        class: "dlg__body"
      }, h("h2", {
        id: "dlgTitle",
        text: title
      }), search, results), h("div", {
        class: "dlg__foot"
      }, extraFoot ? extraFoot(done) : null, h("button", {
        type: "button",
        class: "btn btn--ghost",
        onclick: () => done(null)
      }, "Annuler")));
      dlg.setAttribute("aria-labelledby", "dlgTitle");
      dlg.onclose = () => res(value);
      paint();
      dlg.showModal();
      search.focus();
    });
  }
  function pickIcon(currentIcon) {
    return pickBox("Choisir une icône", (q, done) => {
      const groups = ICON_CATALOG.map(([cat, list]) => {
        const hits = list.filter(([k, kw]) => !q || norm(kw).includes(q) || norm(cat).includes(q));
        if (!hits.length) return null;
        return h("section", {
          class: "pick__group"
        }, h("h3", {
          text: cat
        }), h("div", {
          class: "pick__icons"
        }, hits.map(([k, kw]) => h("button", {
          type: "button",
          class: "pick__icon" + (k === currentIcon ? " is-on" : ""),
          title: kw.split(" ")[0],
          "aria-label": kw.split(" ").slice(0, 3).join(", "),
          onclick: () => done(k)
        }, icon(k)))));
      }).filter(Boolean);
      return groups.length ? groups : h("p", {
        class: "field__hint",
        text: "Aucune icône ne correspond. Essayez un autre mot (ex. justice, santé, vidéo)."
      });
    });
  }
  function pickFlag(current) {
    return pickBox("Choisir un drapeau", (q, done) => {
      const codes = Object.keys(FLAGS).filter(c => !q || norm(FLAG_NAMES[c]).includes(q) || c === q);
      return [ !q ? h("button", {
        type: "button",
        class: "pick__none" + (!current ? " is-on" : ""),
        onclick: () => done("")
      }, flagEl(""), "Sans drapeau") : null, codes.length ? h("div", {
        class: "pick__flags"
      }, codes.map(c => h("button", {
        type: "button",
        class: "pick__flag" + (c === current ? " is-on" : ""),
        onclick: () => done(c)
      }, flagEl(c), h("span", {
        text: FLAG_NAMES[c] || c.toUpperCase()
      })))) : h("p", {
        class: "field__hint",
        text: "Aucun pays ne correspond."
      }) ];
    });
  }
  function pickLanguage() {
    return pickBox("Ajouter une langue", (q, done) => {
      const hits = LANG_CATALOG.filter(c => !q || norm(c[0]).includes(q) || norm(c[1]).includes(q) || c[2].includes(q));
      const used = data.languages.map(l => norm(l.name.fr));
      return hits.length ? h("div", {
        class: "pick__flags"
      }, hits.map(c => h("button", {
        type: "button",
        class: "pick__flag",
        disabled: used.includes(norm(c[0])),
        onclick: () => done(langFromCatalog(c))
      }, flagEl(c[3]), h("span", {
        text: c[0]
      })))) : h("p", {
        class: "field__hint",
        text: "Cette langue n'est pas dans la liste : utilisez « Écrire une autre langue »."
      });
    }, done => h("button", {
      type: "button",
      class: "btn btn--primary",
      onclick: () => done({
        flag: "",
        level: "",
        name: ML()
      })
    }, icon("penLine"), "Écrire une autre langue"));
  }
  function iconField(def, obj) {
    const btn = h("button", {
      type: "button",
      class: "icon-pick"
    });
    const paint = () => btn.replaceChildren(h("span", {
      class: "icon-pick__ico"
    }, icon(obj[def.key])), h("span", {
      text: "Changer d'icône"
    }));
    btn.addEventListener("click", async () => {
      const v = await pickIcon(obj[def.key]);
      if (v) {
        obj[def.key] = v;
        paint();
        touch();
      }
    });
    paint();
    return h("div", {
      class: "field"
    }, h("p", {
      class: "label",
      text: def.label
    }), btn);
  }
  function flagField(def, obj, onInput) {
    const btn = h("button", {
      type: "button",
      class: "icon-pick"
    });
    const paint = () => btn.replaceChildren(flagEl(obj[def.key], "flag--lg"), h("span", {
      text: obj[def.key] ? FLAG_NAMES[obj[def.key]] || "" : "Sans drapeau"
    }), h("small", {
      text: "Changer"
    }));
    btn.addEventListener("click", async () => {
      const v = await pickFlag(obj[def.key]);
      if (v !== null) {
        obj[def.key] = v;
        paint();
        if (onInput) onInput();
        touch();
        if (def.rerender) rerender();
      }
    });
    paint();
    return h("div", {
      class: "field"
    }, h("p", {
      class: "label",
      text: def.label
    }), btn, def.hint ? h("p", {
      class: "field__hint",
      text: def.hint
    }) : null);
  }
  const LIMITS = {
    image: 15,
    pdf: 10
  };
  async function readHead(file, n) {
    return new Uint8Array(await file.slice(0, n).arrayBuffer());
  }
  async function isPdf(file) {
    const b = await readHead(file, 5);
    return String.fromCharCode(...b) === "%PDF-";
  }
  async function isImage(file) {
    const b = await readHead(file, 12);
    const jpg = b[0] === 255 && b[1] === 216, png = b[0] === 137 && b[1] === 80, webp = String.fromCharCode(...b.slice(8, 12)) === "WEBP";
    return jpg || png || webp;
  }
  async function compressImage(file, maxSide, quality = .86) {
    let src;
    try {
      src = await createImageBitmap(file);
    } catch (e) {
      src = await new Promise((res, rej) => {
        const im = new Image;
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = URL.createObjectURL(file);
      });
    }
    const w0 = src.width, h0 = src.height;
    const s = Math.min(1, maxSide / Math.max(w0, h0));
    const c = document.createElement("canvas");
    c.width = Math.round(w0 * s);
    c.height = Math.round(h0 * s);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(src, 0, 0, c.width, c.height);
    return new Promise(res => c.toBlob(b => res(b), "image/jpeg", quality));
  }
  function fileField(def, obj) {
    const id = nid();
    const box = h("div", {
      class: "file"
    });
    const input = h("input", {
      id: id,
      type: "file",
      hidden: true,
      accept: def.accept === "image" ? "image/jpeg,image/png,image/webp" : def.accept === "pdf" ? "application/pdf,.pdf" : "application/pdf,.pdf,image/jpeg,image/png,image/webp"
    });
    async function paint() {
      const path = getPath(obj, def.key);
      const rec = path ? await files.get(path) : null;
      const isImg = path && /\.(jpe?g|png|webp)$/i.test(path);
      const thumb = h("div", {
        class: "file__thumb" + (def.round ? " round" : "")
      });
      if (isImg) {
        const img = h("img", {
          alt: ""
        });
        img.src = await thumbUrl(path);
        img.onerror = () => {
          thumb.replaceChildren(icon("image"));
        };
        thumb.append(img);
      } else thumb.append(icon(path ? "fileText" : def.accept === "image" ? "image" : "fileUp"));
      const info = h("div", {
        class: "file__info"
      }, path ? h("strong", {
        text: rec ? rec.name : path.split("/").pop()
      }) : h("strong", {
        text: "Aucun fichier"
      }), path ? rec ? fmtSize(rec.blob.size) : "Fichier du site" : def.help || (def.accept === "image" ? "JPG, PNG ou WebP." : def.accept === "pdf" ? "Format PDF, 10 Mo maximum." : "PDF ou image (JPG, PNG)."));
      const actions = h("div", {
        class: "file__actions"
      }, h("button", {
        type: "button",
        class: "btn btn--ghost btn--sm",
        onclick: () => input.click()
      }, icon("upload"), path ? "Remplacer" : "Choisir un fichier"), path ? h("button", {
        type: "button",
        class: "btn btn--danger btn--sm",
        onclick: remove
      }, icon("trash"), "Retirer") : null);
      box.replaceChildren(thumb, info, actions, input);
    }
    async function remove() {
      const path = getPath(obj, def.key);
      if (!path) return;
      if (!await files.get(path) && !await confirmBox("Retirer ce fichier ?", "Il disparaîtra du site au prochain téléchargement.", "Retirer")) return;
      await files.del(path);
      forgetThumb(path);
      setPath(obj, def.key, "");
      if (def.afterRemove) await def.afterRemove(obj);
      touch();
      if (def.afterRemove) rerender(); else paint();
      toast("Fichier retiré.");
    }
    async function saveFile(path, blob, name) {
      await files.put(path, {
        blob: blob,
        name: name,
        type: blob.type,
        at: Date.now()
      });
      forgetThumb(path);
      setPath(obj, def.key, path);
    }
    async function take(file) {
      if (!file) return;
      try {
        const asImage = def.accept === "image" || def.accept === "doc" && /^image\//.test(file.type);
        let blob, ext;
        if (asImage) {
          if (file.size > LIMITS.image * 1024 * 1024) throw new Error("Image trop lourde (maximum " + LIMITS.image + " Mo).");
          if (!await isImage(file)) throw new Error("Ce fichier n'est pas une image JPG, PNG ou WebP.");
          blob = await compressImage(file, def.maxSide || 1600);
          ext = "jpg";
        } else {
          if (file.size > LIMITS.pdf * 1024 * 1024) throw new Error("PDF trop lourd (maximum " + LIMITS.pdf + " Mo). Compressez-le avant de l'ajouter.");
          if (!await isPdf(file)) throw new Error(def.accept === "doc" ? "Ce fichier n'est ni un PDF ni une image." : "Ce fichier n'est pas un PDF valide.");
          blob = file.slice(0, file.size, "application/pdf");
          ext = "pdf";
        }
        const old = getPath(obj, def.key);
        const path = def.target(obj, ext);
        if (old && old !== path) {
          await files.del(old);
          forgetThumb(old);
        }
        await saveFile(path, blob, file.name);
        toast("Fichier ajouté : " + file.name);
        if (def.after) {
          await def.after(obj, {
            blob: blob,
            ext: ext,
            path: path
          });
          touch();
          rerender();
        } else {
          touch();
          paint();
        }
      } catch (e) {
        toast(e.message || "Impossible d'ajouter ce fichier.", "err");
      }
    }
    input.addEventListener("change", () => {
      take(input.files[0]);
      input.value = "";
    });
    box.addEventListener("dragover", e => {
      e.preventDefault();
      box.classList.add("drag");
    });
    box.addEventListener("dragleave", () => box.classList.remove("drag"));
    box.addEventListener("drop", e => {
      e.preventDefault();
      box.classList.remove("drag");
      take(e.dataTransfer.files[0]);
    });
    paint();
    return h("div", {
      class: "field" + (def.full ? " full" : "")
    }, h("label", {
      for: id
    }, def.label), def.hint ? h("p", {
      class: "field__hint",
      text: def.hint
    }) : null, box);
  }
  function rerender() {
    const y = window.scrollY;
    renderView();
    window.scrollTo({
      top: y
    });
  }
  let pdfjsReady = null;
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve();
    if (!pdfjsReady) pdfjsReady = new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = "js/vendor/pdf.min.js";
      sc.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "js/vendor/pdf.worker.min.js";
        res();
      };
      sc.onerror = () => {
        pdfjsReady = null;
        rej(new Error("pdf.js introuvable"));
      };
      document.head.append(sc);
    });
    return pdfjsReady;
  }
  async function pdfFirstPage(blob) {
    await loadPdfJs();
    const pdf = await window.pdfjsLib.getDocument({
      data: new Uint8Array(await blob.arrayBuffer()),
      isEvalSupported: false
    }).promise;
    const page = await pdf.getPage(1);
    const v1 = page.getViewport({
      scale: 1
    });
    const vp = page.getViewport({
      scale: 1400 / Math.max(v1.width, v1.height)
    });
    const c = document.createElement("canvas");
    c.width = Math.round(vp.width);
    c.height = Math.round(vp.height);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    await page.render({
      canvasContext: ctx,
      viewport: vp
    }).promise;
    pdf.destroy();
    return new Promise(res => c.toBlob(res, "image/jpeg", .84));
  }
  function autoPreview(folder) {
    return async (obj, info) => {
      if (obj.image && !obj.imageAuto) return;
      try {
        const jpg = await pdfFirstPage(info.blob);
        const path = `assets/${folder}/${obj.id}-apercu.jpg`;
        if (obj.image && obj.image !== path) {
          await files.del(obj.image);
          forgetThumb(obj.image);
        }
        await files.put(path, {
          blob: jpg,
          name: "apercu.jpg",
          type: "image/jpeg",
          at: Date.now()
        });
        forgetThumb(path);
        obj.image = path;
        obj.imageAuto = true;
      } catch (e) {
        toast("Aperçu impossible pour ce PDF : ajoutez une image.", "err");
      }
    };
  }
  async function dropAutoPreview(obj) {
    if (obj.imageAuto && obj.image) {
      await files.del(obj.image);
      forgetThumb(obj.image);
      obj.image = "";
      obj.imageAuto = false;
    }
  }
  const BG_SWATCHES = [ "#ffffff", "#f1f2f4", "#e6ebf5", "#f7ecdf", "#1d2c4f", "#111111" ];
  async function loadBitmap(source) {
    try {
      return await createImageBitmap(source);
    } catch (e) {
      return new Promise((res, rej) => {
        const u = URL.createObjectURL(source);
        const im = new Image;
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = u;
      });
    }
  }
  function shapeIcon(key) {
    const S = SHAPES[key];
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `-10 -10 ${S.w + 20} ${S.h + 20}`);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "shape-ico");
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", S.d);
    svg.append(path);
    return svg;
  }
  async function cropImage(source, opts = {}) {
    let bmp;
    try {
      bmp = await loadBitmap(source);
    } catch (e) {
      toast("Impossible de lire cette image.", "err");
      return null;
    }
    let shape = SHAPES[opts.shape] ? opts.shape : "arch";
    const init = opts.crop || {};
    let zoom = init.zoom || 1, x = init.x || 0, y = init.y || 0, rot = init.rot || 0, flip = !!init.flip, bg = init.bg || "#ffffff";
    const canvas = h("canvas", {
      class: "crop__canvas"
    });
    const overlay = document.createElementNS(NS, "svg");
    overlay.setAttribute("class", "crop__overlay");
    overlay.setAttribute("aria-hidden", "true");
    const shade = document.createElementNS(NS, "path");
    shade.setAttribute("fill-rule", "evenodd");
    shade.setAttribute("class", "crop__shade");
    const line = document.createElementNS(NS, "path");
    line.setAttribute("class", "crop__line");
    overlay.append(shade, line);
    const stage = h("div", {
      class: "crop__stage",
      tabindex: "0",
      role: "application",
      "aria-label": "Zone de cadrage : faites glisser la photo. Clavier : flèches pour déplacer, + et − pour zoomer, R pour pivoter."
    }, canvas, overlay);
    const sizeHint = h("p", {
      class: "crop__size"
    });
    function dims() {
      const S = SHAPES[shape];
      return {
        CW: 640,
        CH: Math.round(640 * S.h / S.w)
      };
    }
    function paintOn(c2) {
      const {CW: CW} = dims(), k = c2.width / CW;
      const bw = bmp.width, bh = bmp.height;
      const base = Math.max(c2.width / bw, c2.height / bh);
      const g = c2.getContext("2d");
      g.save();
      g.fillStyle = bg;
      g.fillRect(0, 0, c2.width, c2.height);
      g.translate(c2.width / 2 + x * c2.width, c2.height / 2 + y * c2.height);
      g.rotate(rot * Math.PI / 180);
      g.scale(flip ? -1 : 1, 1);
      g.imageSmoothingQuality = "high";
      const sc = base * zoom;
      g.drawImage(bmp, -bw * sc / 2, -bh * sc / 2, bw * sc, bh * sc);
      g.restore();
      return k;
    }
    function layout() {
      const S = SHAPES[shape], {CW: CW, CH: CH} = dims();
      canvas.width = CW;
      canvas.height = CH;
      stage.style.aspectRatio = S.w + " / " + S.h;
      overlay.setAttribute("viewBox", `0 0 ${S.w} ${S.h}`);
      shade.setAttribute("d", `M0 0H${S.w}V${S.h}H0Z ` + S.d);
      line.setAttribute("d", S.d);
      sizeHint.textContent = "Taille idéale de la photo : " + (S.w === S.h ? SIZES.photo11 + " (carré)" : SIZES.photo45 + " (portrait)") + ".";
      $$(".crop__shapes input", body).forEach(r => {
        r.checked = r.value === shape;
      });
      draw();
    }
    function draw() {
      x = Math.min(.5, Math.max(-.5, x));
      y = Math.min(.5, Math.max(-.5, y));
      zoom = Math.min(5, Math.max(.2, zoom));
      paintOn(canvas);
      zoomR.value = zoom;
      rotR.value = rot;
      rotOut.textContent = Math.round(rot) + "°";
      flipB.setAttribute("aria-pressed", String(flip));
      $$(".crop__bg button", body).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.c === bg)));
      colorIn.value = bg;
    }
    const zoomR = h("input", {
      type: "range",
      min: "0.2",
      max: "5",
      step: "0.01",
      class: "crop__range",
      "aria-label": "Taille de la photo"
    });
    zoomR.addEventListener("input", () => {
      zoom = +zoomR.value;
      draw();
    });
    const rotR = h("input", {
      type: "range",
      min: "-180",
      max: "180",
      step: "1",
      class: "crop__range",
      "aria-label": "Rotation"
    });
    rotR.addEventListener("input", () => {
      rot = +rotR.value;
      draw();
    });
    const rotOut = h("output", {
      class: "crop__deg"
    });
    const turn = d => {
      rot = (rot + d + 540) % 360 - 180;
      draw();
    };
    const flipB = h("button", {
      type: "button",
      class: "btn btn--ghost btn--sm",
      "aria-pressed": "false",
      onclick: () => {
        flip = !flip;
        draw();
      }
    }, icon("flip"), "Miroir");
    const colorIn = h("input", {
      type: "color",
      class: "crop__color",
      "aria-label": "Autre couleur de fond",
      title: "Autre couleur"
    });
    colorIn.addEventListener("input", () => {
      bg = colorIn.value;
      draw();
    });
    const shapeName = "shape-" + nid();
    const body = h("div", {
      class: "crop"
    }, h("div", {
      class: "crop__shapes",
      role: "radiogroup",
      "aria-label": "Forme du cadre"
    }, Object.keys(SHAPES).map(k => {
      const r = h("input", {
        type: "radio",
        name: shapeName,
        value: k
      });
      r.addEventListener("change", () => {
        shape = k;
        layout();
      });
      return h("label", {
        class: "shape-opt"
      }, r, h("span", null, shapeIcon(k), SHAPES[k].label));
    })), h("div", {
      class: "crop__main"
    }, stage, h("div", {
      class: "crop__ctls"
    }, h("div", {
      class: "crop__row"
    }, h("span", {
      class: "label",
      text: "Taille"
    }), h("div", {
      class: "crop__line-ctl"
    }, h("button", {
      type: "button",
      class: "icon-btn",
      "aria-label": "Réduire",
      onclick: () => {
        zoom /= 1.12;
        draw();
      }
    }, icon("zoomOut")), zoomR, h("button", {
      type: "button",
      class: "icon-btn",
      "aria-label": "Agrandir",
      onclick: () => {
        zoom *= 1.12;
        draw();
      }
    }, icon("zoomIn")))), h("div", {
      class: "crop__row"
    }, h("span", {
      class: "label"
    }, "Rotation ", rotOut), h("div", {
      class: "crop__line-ctl"
    }, h("button", {
      type: "button",
      class: "icon-btn",
      "aria-label": "Pivoter d'un quart de tour à gauche",
      onclick: () => turn(-90)
    }, icon("rotateLeft")), rotR, h("button", {
      type: "button",
      class: "icon-btn",
      "aria-label": "Pivoter d'un quart de tour à droite",
      onclick: () => turn(90)
    }, icon("rotateRight")))), h("div", {
      class: "crop__row"
    }, h("span", {
      class: "label",
      text: "Fond"
    }), h("div", {
      class: "crop__bg"
    }, BG_SWATCHES.map(c => h("button", {
      type: "button",
      "data-c": c,
      style: "--c:" + c,
      "aria-label": "Fond " + c,
      onclick: () => {
        bg = c;
        draw();
      }
    })), colorIn)), h("div", {
      class: "crop__row crop__row--btns"
    }, flipB, h("button", {
      type: "button",
      class: "btn btn--ghost btn--sm",
      onclick: () => {
        zoom = 1;
        x = 0;
        y = 0;
        rot = 0;
        flip = false;
        draw();
      }
    }, icon("undo"), "Réinitialiser")), sizeHint)));
    let drag = null;
    stage.addEventListener("pointerdown", e => {
      drag = {
        px: e.clientX,
        py: e.clientY,
        x: x,
        y: y
      };
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("is-drag");
    });
    stage.addEventListener("pointermove", e => {
      if (!drag) return;
      x = drag.x + (e.clientX - drag.px) / stage.clientWidth;
      y = drag.y + (e.clientY - drag.py) / stage.clientHeight;
      draw();
    });
    const stop = () => {
      drag = null;
      stage.classList.remove("is-drag");
    };
    stage.addEventListener("pointerup", stop);
    stage.addEventListener("pointercancel", stop);
    stage.addEventListener("wheel", e => {
      e.preventDefault();
      zoom *= 1 - e.deltaY * .0015;
      draw();
    }, {
      passive: false
    });
    stage.addEventListener("keydown", e => {
      const st = .02;
      if (e.key === "ArrowLeft") x -= st; else if (e.key === "ArrowRight") x += st; else if (e.key === "ArrowUp") y -= st; else if (e.key === "ArrowDown") y += st; else if (e.key === "+" || e.key === "=") zoom *= 1.08; else if (e.key === "-") zoom /= 1.08; else if (e.key === "r" || e.key === "R") turn(e.shiftKey ? -90 : 90); else return;
      e.preventDefault();
      draw();
    });
    layout();
    const choice = await choiceBox("Cadrer la photo", [ h("p", {
      text: "Faites glisser la photo, réglez sa taille et sa rotation. La partie claire est celle qui s'affichera."
    }), body ], [ [ "cancel", "Annuler", "ghost" ], [ "ok", "Valider", "primary" ] ], "dlg--crop");
    if (choice !== "ok") return null;
    const S = SHAPES[shape];
    const out = document.createElement("canvas");
    out.width = 1e3;
    out.height = Math.round(1e3 * S.h / S.w);
    paintOn(out);
    const blob = await new Promise(res => out.toBlob(res, "image/jpeg", .88));
    return {
      blob: blob,
      shape: shape,
      crop: {
        zoom: +zoom.toFixed(3),
        x: +x.toFixed(4),
        y: +y.toFixed(4),
        rot: Math.round(rot),
        flip: flip,
        bg: bg
      }
    };
  }
  function photoField() {
    const prof = data.profile;
    const box = h("div", {
      class: "photo"
    });
    const input = h("input", {
      type: "file",
      hidden: true,
      accept: "image/jpeg,image/png,image/webp",
      id: nid()
    });
    async function source() {
      const src = await files.get(PHOTO_SRC);
      if (src) return src.blob;
      if (prof.photo) {
        const rec = await files.get(prof.photo);
        if (rec) return rec.blob;
        const b = await fetchBlob(prof.photo);
        if (b) return b;
      }
      return null;
    }
    async function open(blob, shape) {
      const res = await cropImage(blob, {
        shape: shape || prof.photoShape,
        crop: prof.photoCrop
      });
      if (!res) return false;
      await files.put("assets/images/profile.jpg", {
        blob: res.blob,
        name: "profile.jpg",
        type: "image/jpeg",
        at: Date.now()
      });
      forgetThumb("assets/images/profile.jpg");
      prof.photo = "assets/images/profile.jpg";
      prof.photoShape = res.shape;
      prof.photoCrop = res.crop;
      touch();
      rerender();
      return true;
    }
    async function take(file) {
      if (!file) return;
      try {
        if (file.size > LIMITS.image * 1024 * 1024) throw new Error("Image trop lourde (maximum " + LIMITS.image + " Mo).");
        if (!await isImage(file)) throw new Error("Ce fichier n'est pas une image JPG, PNG ou WebP.");
        const srcBlob = await compressImage(file, 2400, .9);
        const prevCrop = prof.photoCrop;
        prof.photoCrop = null;
        if (await open(srcBlob)) {
          await files.put(PHOTO_SRC, {
            blob: srcBlob,
            name: file.name,
            type: "image/jpeg",
            at: Date.now()
          });
          toast("Photo enregistrée.");
        } else prof.photoCrop = prevCrop;
      } catch (e) {
        toast(e.message || "Impossible d'ajouter cette photo.", "err");
      }
    }
    async function recrop(shape) {
      const b = await source();
      if (!b) {
        infoBox("Choisissez à nouveau la photo", "La photo d'origine n'est pas disponible sur cet ordinateur. Cliquez sur « Changer de photo » pour la sélectionner de nouveau.");
        return false;
      }
      return open(b, shape);
    }
    async function remove() {
      if (!await confirmBox("Retirer la photo ?", "Vos initiales s'afficheront à la place.", "Retirer")) return;
      await files.del("assets/images/profile.jpg");
      await files.del(PHOTO_SRC);
      forgetThumb("assets/images/profile.jpg");
      prof.photo = "";
      prof.photoCrop = null;
      touch();
      rerender();
    }
    async function paint() {
      const S = SHAPES[prof.photoShape];
      const thumb = h("div", {
        class: "photo__thumb",
        style: `aspect-ratio:${S.w}/${S.h}`
      });
      if (prof.photo) {
        const clipId = "pc" + nid();
        const svg = document.createElementNS(NS, "svg");
        svg.setAttribute("viewBox", `0 0 ${S.w} ${S.h}`);
        const defs = document.createElementNS(NS, "defs"), cp = document.createElementNS(NS, "clipPath");
        cp.setAttribute("id", clipId);
        const pth = document.createElementNS(NS, "path");
        pth.setAttribute("d", S.d);
        cp.append(pth);
        defs.append(cp);
        const img = document.createElementNS(NS, "image");
        img.setAttribute("href", await thumbUrl(prof.photo));
        img.setAttribute("width", S.w);
        img.setAttribute("height", S.h);
        img.setAttribute("preserveAspectRatio", "xMidYMid slice");
        img.setAttribute("clip-path", `url(#${clipId})`);
        svg.append(defs, img);
        thumb.append(svg);
      } else thumb.append(shapeIcon(prof.photoShape));
      box.replaceChildren(thumb, h("div", {
        class: "photo__side"
      }, h("p", {
        class: "photo__state",
        text: prof.photo ? "Photo en place." : "Aucune photo."
      }), h("div", {
        class: "file__actions"
      }, h("button", {
        type: "button",
        class: "btn btn--primary btn--sm",
        onclick: () => input.click()
      }, icon("upload"), prof.photo ? "Changer de photo" : "Choisir une photo"), prof.photo ? h("button", {
        type: "button",
        class: "btn btn--ghost btn--sm",
        onclick: () => recrop()
      }, icon("image"), "Recadrer") : null, prof.photo ? h("button", {
        type: "button",
        class: "btn btn--danger btn--sm",
        onclick: remove
      }, icon("trash"), "Retirer") : null), h("p", {
        class: "field__hint",
        text: "Taille idéale : " + SIZES.photo45 + " (arche, rectangle) ou " + SIZES.photo11 + " (rond, carré). JPG ou PNG."
      })), input);
    }
    input.addEventListener("change", () => {
      take(input.files[0]);
      input.value = "";
    });
    box.addEventListener("dragover", e => {
      e.preventDefault();
      box.classList.add("drag");
    });
    box.addEventListener("dragleave", () => box.classList.remove("drag"));
    box.addEventListener("drop", e => {
      e.preventDefault();
      box.classList.remove("drag");
      take(e.dataTransfer.files[0]);
    });
    paint();
    const shapeName = "shp-" + nid();
    const shapes = h("div", {
      class: "shape-pick",
      role: "radiogroup",
      "aria-label": "Forme du cadre"
    }, Object.keys(SHAPES).map(k => {
      const r = h("input", {
        type: "radio",
        name: shapeName,
        value: k
      });
      r.checked = prof.photoShape === k;
      r.addEventListener("change", async () => {
        const prev = prof.photoShape;
        if (!prof.photo) {
          prof.photoShape = k;
          touch();
          paint();
          return;
        }
        const sameRatio = SHAPES[prev].w / SHAPES[prev].h === SHAPES[k].w / SHAPES[k].h;
        if (sameRatio) {
          prof.photoShape = k;
          touch();
          paint();
          return;
        }
        if (!await recrop(k)) rerender();
      });
      return h("label", {
        class: "shape-opt"
      }, r, h("span", null, shapeIcon(k), SHAPES[k].label));
    }));
    return h("div", {
      class: "stack"
    }, h("div", null, h("p", {
      class: "label",
      text: "Forme du cadre"
    }), shapes), box);
  }
  const MONTHS = [ "janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc." ];
  function periodField(def, obj) {
    const thisYear = (new Date).getFullYear();
    const years = [];
    for (let y = thisYear + 6; y >= 1980; y--) years.push(String(y));
    function part(key, label) {
      const [y0, m0] = str(obj[key]).split("-");
      const idm = nid(), idy = nid();
      const ms = h("select", {
        id: idm,
        class: "select",
        "aria-label": label + " : mois"
      }, h("option", {
        value: "",
        text: "Mois"
      }), MONTHS.map((m, i) => h("option", {
        value: String(i + 1).padStart(2, "0"),
        text: m
      })));
      const ys = h("select", {
        id: idy,
        class: "select",
        "aria-label": label + " : année"
      }, h("option", {
        value: "",
        text: "Année"
      }), years.map(y => h("option", {
        value: y,
        text: y
      })));
      ms.value = m0 || "";
      ys.value = y0 || "";
      const sync = () => {
        obj[key] = ys.value ? ys.value + (ms.value ? "-" + ms.value : "") : "";
        touch();
      };
      ms.addEventListener("change", sync);
      ys.addEventListener("change", sync);
      return h("div", {
        class: "period__part"
      }, h("span", {
        class: "label",
        text: label
      }), h("div", {
        class: "period__sel"
      }, ms, ys));
    }
    const endPart = part("end", "Fin");
    const cb = h("input", {
      type: "checkbox",
      id: nid()
    });
    cb.checked = !!obj.current;
    const paintEnd = () => endPart.classList.toggle("is-off", cb.checked);
    cb.addEventListener("change", () => {
      obj.current = cb.checked;
      paintEnd();
      touch();
    });
    paintEnd();
    return h("div", {
      class: "field full period"
    }, h("p", {
      class: "label",
      text: def.label
    }), h("div", {
      class: "period__grid"
    }, part("start", "Début"), endPart), h("label", {
      class: "check",
      for: cb.id
    }, cb, h("span", {
      text: def.currentLabel || "En cours (pas encore terminé)"
    })));
  }
  function renderField(def, obj, onInput) {
    switch (def.type) {
     case "period":
      return periodField(def, obj);

     case "ml":
     case "mlarea":
      return mlField(def, obj, onInput);

     case "select":
      return selectField(def, obj, onInput);

     case "check":
      return checkField(def, obj, onInput);

     case "icon":
      return iconField(def, obj);

     case "flag":
      return flagField(def, obj, onInput);

     case "file":
      return fileField(def, obj);

     case "video":
      return videoField(def, obj);

     case "social":
      return socialField(def, obj, onInput);

     default:
      return textField(def, obj, onInput);
    }
  }
  const fields = (defs, obj, onInput) => h("div", {
    class: "grid2"
  }, defs.map(d => renderField(d, obj, onInput)));
  function listEditor(cfg) {
    const items = cfg.items || data[cfg.key];
    const wrap = h("div");
    function rerender() {
      const y = window.scrollY;
      renderView();
      window.scrollTo({
        top: y
      });
    }
    const list = items.length ? h("ol", {
      class: "list"
    }, items.map((it, i) => {
      const open = openItems.has(it.id);
      const label = h("span", {
        class: "item__label"
      });
      const paintLabel = () => {
        const t = cfg.label(it);
        label.textContent = t || cfg.empty || "Sans titre";
        label.classList.toggle("empty", !t);
      };
      paintLabel();
      const bodyId = "b-" + it.id;
      const del = async () => {
        if (!await confirmBox("Supprimer « " + (cfg.label(it) || cfg.empty || "cet élément") + " » ?", "Cette action est définitive.")) return;
        for (const k of [ "image", "file" ]) if (it[k]) {
          await files.del(it[k]);
          forgetThumb(it[k]);
        }
        items.splice(items.indexOf(it), 1);
        touch();
        rerender();
        toast("Élément supprimé.");
      };
      const move = dir => {
        const j = i + dir;
        [items[i], items[j]] = [ items[j], items[i] ];
        touch();
        rerender();
      };
      return h("li", {
        class: "item" + (open ? " open" : "")
      }, h("div", {
        class: "item__head"
      }, h("button", {
        type: "button",
        class: "item__toggle",
        "aria-expanded": String(open),
        "aria-controls": bodyId,
        onclick: () => {
          open ? openItems.delete(it.id) : openItems.add(it.id);
          rerender();
        }
      }, cfg.badge ? cfg.badge(it) : null, label, h("span", {
        class: "item__chev"
      }, icon("chevronDown"))), h("button", {
        type: "button",
        class: "icon-btn",
        title: "Monter",
        "aria-label": "Monter",
        disabled: i === 0,
        onclick: () => move(-1)
      }, icon("chevronUp")), h("button", {
        type: "button",
        class: "icon-btn",
        title: "Descendre",
        "aria-label": "Descendre",
        disabled: i === items.length - 1,
        onclick: () => move(1)
      }, icon("chevronDown")), h("button", {
        type: "button",
        class: "icon-btn del",
        title: "Supprimer",
        "aria-label": "Supprimer",
        onclick: del
      }, icon("trash"))), open ? h("div", {
        class: "item__body",
        id: bodyId
      }, fields(cfg.fields(it), it, paintLabel), cfg.after ? cfg.after(it) : null) : null);
    })) : h("p", {
      class: "empty-state",
      text: "Aucun élément pour le moment."
    });
    const addNew = it => {
      it.id = uid();
      items.push(it);
      openItems.add(it.id);
      touch();
      rerender();
      setTimeout(() => {
        const el = $(`#b-${it.id} input, #b-${it.id} textarea`);
        if (el) el.focus();
      }, 30);
    };
    const actions = h("div", {
      class: "list-actions"
    }, h("button", {
      type: "button",
      class: "btn btn--primary",
      onclick: async () => {
        const it = await cfg.create();
        if (it) addNew(it);
      }
    }, icon("plus"), cfg.addLabel || "Ajouter"), cfg.presets ? presetMenu(cfg.presetsLabel || "Ajouter une suggestion", cfg.presets, addNew) : null);
    wrap.append(list, actions);
    return wrap;
  }
  function presetMenu(label, presets, onPick) {
    const pop = h("div", {
      class: "menu__pop",
      hidden: true,
      role: "menu"
    });
    const btn = h("button", {
      type: "button",
      class: "btn btn--ghost",
      "aria-haspopup": "menu",
      "aria-expanded": "false"
    }, icon("bulb"), label);
    const close = () => {
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("click", outside, true);
    };
    const outside = e => {
      if (!pop.contains(e.target) && e.target !== btn) close();
    };
    btn.addEventListener("click", () => {
      pop.hidden = !pop.hidden;
      btn.setAttribute("aria-expanded", String(!pop.hidden));
      if (!pop.hidden) setTimeout(() => document.addEventListener("click", outside, true));
    });
    pop.append(...presets.map(p => h("button", {
      type: "button",
      role: "menuitem",
      onclick: () => {
        close();
        onPick(p.make());
      }
    }, p.icon ? icon(p.icon) : null, p.label)));
    return h("div", {
      class: "menu"
    }, btn, pop);
  }
  const card = (title, iconName, text, ...body) => h("section", {
    class: "card"
  }, h("h2", {
    class: "card__title"
  }, iconName ? icon(iconName) : null, title), text ? h("p", {
    class: "card__text",
    text: text
  }) : null, body.length ? h("div", {
    style: "margin-top:1.25rem"
  }, body) : null);
  const note = (kind, iconName, ...content) => h("div", {
    class: "note" + (kind ? " note--" + kind : "")
  }, icon(iconName), h("div", null, content));
  function completeness() {
    const res = {
      fr: [ 0, 0 ],
      en: [ 0, 0 ],
      ar: [ 0, 0 ]
    };
    (function walk(o) {
      if (!o || typeof o !== "object") return;
      if (Array.isArray(o)) return o.forEach(walk);
      const keys = Object.keys(o);
      if (keys.length === 3 && LANGS.every(l => keys.includes(l)) && filled(o)) {
        LANGS.forEach(l => {
          res[l][1]++;
          if (str(o[l]).trim()) res[l][0]++;
        });
        return;
      }
      keys.forEach(k => {
        if (k !== "meta") walk(o[k]);
      });
    })(data);
    const pct = {};
    LANGS.forEach(l => {
      pct[l] = res[l][1] ? Math.round(res[l][0] / res[l][1] * 100) : 0;
    });
    return {
      pct: pct,
      raw: res
    };
  }
  function viewIdentity() {
    return [ card("Identité", "user", null, fields([ {
      key: "profile.name",
      type: "ml",
      label: "Nom complet",
      required: true,
      placeholder: "Prénom Nom"
    }, {
      key: "profile.title",
      type: "ml",
      label: "Métier",
      presets: PRESETS.title
    }, {
      key: "profile.location",
      type: "ml",
      label: "Ville",
      presets: PRESETS.location
    }, {
      key: "profile.tagline",
      type: "ml",
      label: "Phrase d'accroche",
      full: true,
      hint: "Une phrase, à la première personne.",
      placeholder: "Je traduis…"
    } ], data)), card("Photo", "image", null, photoSwitch()) ];
  }
  function photoSwitch() {
    const prof = data.profile;
    const cb = h("input", {
      type: "checkbox",
      id: "showPhoto"
    });
    cb.checked = prof.showPhoto !== false;
    const body = h("div", {
      class: "photo-switch__body"
    });
    const paint = () => body.replaceChildren(cb.checked ? photoField() : h("p", {
      class: "field__hint",
      text: "Votre site s'affiche sans photo. Votre photo reste enregistrée ici si vous la réactivez."
    }));
    cb.addEventListener("change", () => {
      prof.showPhoto = cb.checked;
      touch();
      paint();
    });
    paint();
    return h("div", {
      class: "stack"
    }, h("label", {
      class: "check photo-switch",
      for: "showPhoto"
    }, cb, h("span", {
      text: "Afficher une photo sur mon site"
    })), body);
  }
  function viewAbout() {
    return [ card("À propos", "quote", null, fields([ {
      key: "about.bio",
      type: "mlarea",
      label: "Présentation",
      full: true,
      rows: 9,
      hint: "Deux courts paragraphes, à la première personne. Laissez une ligne vide entre les paragraphes."
    } ], data)) ];
  }
  const LEVEL_OPTS = [ [ "", "Non précisé" ], [ "native", "Langue maternelle" ] ].concat(LEVELS.map(l => [ l, l + " (" + {
    A1: "débutant",
    A2: "élémentaire",
    B1: "intermédiaire",
    B2: "avancé",
    C1: "autonome",
    C2: "maîtrise"
  }[l] + ")" ]));
  function viewLanguages() {
    return [ card("Langues", "languages", null, listEditor({
      key: "languages",
      badge: l => flagEl(l.flag, "item__flag"),
      label: l => iso(tx(l.name)) + (l.level ? ", " + (l.level === "native" ? "langue maternelle" : l.level) : ""),
      empty: "Nouvelle langue",
      create: pickLanguage,
      addLabel: "Ajouter une langue",
      fields: () => [ {
        key: "name",
        type: "ml",
        label: "Nom de la langue",
        required: true,
        hint: "Écrivez le nom dans chacune des trois langues du site (bouton FR, EN, ع en haut)."
      }, {
        key: "flag",
        type: "flag",
        label: "Drapeau",
        rerender: true
      }, {
        key: "level",
        type: "select",
        label: "Niveau (CECR)",
        options: LEVEL_OPTS
      } ]
    })) ];
  }
  function viewServices() {
    return [ card("Services", "briefcase", null, listEditor({
      key: "services",
      label: sv => iso(tx(sv.title)),
      empty: "Nouveau service",
      badge: sv => h("span", {
        class: "item__ico"
      }, icon(sv.icon)),
      create: () => ({
        icon: "fileText",
        title: ML(),
        description: ML()
      }),
      addLabel: "Ajouter un service",
      presets: SERVICE_PRESETS.map(([ic, t, d]) => ({
        label: t.fr,
        icon: ic,
        make: () => ({
          icon: ic,
          title: clone(t),
          description: clone(d)
        })
      })),
      presetsLabel: "Services courants",
      fields: () => [ {
        key: "title",
        type: "ml",
        label: "Intitulé",
        required: true
      }, {
        key: "icon",
        type: "icon",
        label: "Icône"
      }, {
        key: "description",
        type: "mlarea",
        label: "Description",
        full: true,
        rows: 3
      } ]
    })) ];
  }
  function videoField(def, obj) {
    const w = textField(def, obj, () => paint());
    const out = h("div", {
      class: "video-prev"
    });
    function paint() {
      const v = str(obj.video).trim(), id = youtubeId(v);
      if (!v) {
        out.replaceChildren();
        return;
      }
      out.replaceChildren(id ? h("div", {
        class: "video-prev__ok"
      }, h("img", {
        src: "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg",
        alt: "",
        onerror: e => {
          e.target.remove();
        }
      }), h("span", null, icon("checkCircle"), "Vidéo reconnue.")) : h("p", {
        class: "field__msg",
        text: "Ce lien n'est pas reconnu. Copiez l'adresse de la vidéo depuis YouTube (bouton Partager → Copier)."
      }));
    }
    paint();
    w.append(out);
    return w;
  }
  function viewProjects() {
    return [ note("info", "info", h("strong", {
      text: "Confidentialité. "
    }), "Ne publiez pas un document réel qui contient des données personnelles (noms, numéros, adresses) sans l'accord des personnes concernées. Préférez des exercices, des textes publics ou des documents anonymisés."), card("Réalisations", "fileText", null, listEditor({
      key: "projects",
      label: x => iso(tx(x.title)),
      empty: "Nouvelle réalisation",
      create: () => ({
        title: ML(),
        category: ML(),
        pair: "",
        type: ML(),
        summary: ML(),
        description: ML(),
        image: "",
        imageAuto: false,
        file: "",
        link: "",
        video: ""
      }),
      addLabel: "Ajouter une réalisation",
      fields: () => [ {
        key: "title",
        type: "ml",
        label: "Titre",
        required: true
      }, {
        key: "category",
        type: "ml",
        label: "Catégorie",
        presets: PRESETS.category
      }, {
        key: "pair",
        type: "text",
        label: "Combinaison",
        placeholder: "AR → FR",
        ltr: true
      }, {
        key: "type",
        type: "ml",
        label: "Nature et volume",
        placeholder: "Ex. Exercice de cours, 3 pages"
      }, {
        key: "summary",
        type: "ml",
        label: "Résumé en une phrase",
        full: true
      }, {
        key: "description",
        type: "mlarea",
        label: "Description",
        full: true,
        rows: 5,
        hint: "Contexte, difficultés, choix de traduction. Une ligne vide sépare les paragraphes."
      }, {
        key: "file",
        type: "file",
        accept: "pdf",
        label: "Document PDF",
        target: o => `assets/projects/${o.id}.pdf`,
        after: autoPreview("projects"),
        afterRemove: dropAutoPreview
      }, {
        key: "image",
        type: "file",
        accept: "image",
        label: "Image",
        maxSide: 1600,
        target: o => `assets/projects/${o.id}-image.jpg`,
        hint: "Taille idéale : " + SIZES.work + " (format 4:3). Facultatif si vous ajoutez un PDF ou une vidéo.",
        after: async o => {
          o.imageAuto = false;
        }
      }, {
        key: "video",
        type: "video",
        label: "Vidéo YouTube (facultatif)",
        full: true,
        placeholder: "https://www.youtube.com/watch?v=…",
        ltr: true,
        hint: "Mettez d'abord la vidéo sur YouTube (en « Publique » ou « Non répertoriée »), puis collez son lien."
      }, {
        key: "link",
        type: "url",
        label: "Lien externe (facultatif)",
        full: true,
        placeholder: "https://…",
        ltr: true
      } ]
    })) ];
  }
  function entryFields(kind) {
    return () => [ {
      key: "title",
      type: "ml",
      label: kind === "edu" ? "Diplôme ou formation" : "Poste ou mission",
      required: true,
      full: true
    }, {
      key: "organization",
      type: "ml",
      label: kind === "edu" ? "Établissement" : "Organisme",
      presets: kind === "edu" ? PRESETS.org : null
    }, {
      key: "place",
      type: "ml",
      label: "Ville",
      presets: PRESETS.place
    }, {
      key: "period",
      type: "period",
      label: "Période",
      currentLabel: kind === "edu" ? "Formation en cours" : "Poste actuel"
    }, {
      key: "description",
      type: "mlarea",
      label: "Description (facultatif)",
      full: true,
      rows: 3
    } ];
  }
  function entryLabel(e) {
    const d = v => {
      const [y, m] = str(v).split("-");
      return y ? (m ? MONTHS[+m - 1] + " " : "") + y : "";
    };
    const per = [ d(e.start), e.current ? "aujourd'hui" : d(e.end) ].filter(Boolean).join(" – ");
    return [ per, iso(tx(e.title)) ].filter(Boolean).join(" : ");
  }
  function viewEducation() {
    return [ card("Formation", "graduationCap", null, listEditor({
      key: "education",
      label: entryLabel,
      empty: "Nouvelle formation",
      create: () => ({
        start: "",
        end: "",
        current: false,
        title: ML(),
        organization: ML(),
        place: ML(),
        description: ML()
      }),
      addLabel: "Ajouter une formation",
      fields: entryFields("edu")
    })) ];
  }
  function viewExperience() {
    return [ card("Expérience", "building", null, listEditor({
      key: "experience",
      label: entryLabel,
      empty: "Nouvelle expérience",
      create: () => ({
        start: "",
        end: "",
        current: false,
        title: ML(),
        organization: ML(),
        place: ML(),
        description: ML()
      }),
      addLabel: "Ajouter une expérience",
      fields: entryFields("exp")
    })) ];
  }
  function viewCertificates() {
    return [ card("Certificats", "award", null, listEditor({
      key: "certificates",
      label: c => [ iso(tx(c.title)), c.year ].filter(Boolean).join(", "),
      empty: "Nouveau certificat",
      create: () => ({
        title: ML(),
        issuer: ML(),
        year: "",
        image: "",
        imageAuto: false,
        file: "",
        link: ""
      }),
      addLabel: "Ajouter un certificat",
      fields: () => [ {
        key: "title",
        type: "ml",
        label: "Intitulé",
        required: true,
        full: true
      }, {
        key: "issuer",
        type: "ml",
        label: "Délivré par"
      }, {
        key: "year",
        type: "text",
        label: "Année",
        placeholder: "2025",
        ltr: true
      }, {
        key: "file",
        type: "file",
        accept: "pdf",
        label: "Certificat en PDF",
        target: o => `assets/certificates/${o.id}.pdf`,
        after: autoPreview("certificates"),
        afterRemove: dropAutoPreview
      }, {
        key: "image",
        type: "file",
        accept: "image",
        label: "Ou une image (scan, photo)",
        maxSide: 2e3,
        target: o => `assets/certificates/${o.id}.jpg`,
        hint: "Taille idéale : " + SIZES.cert + ".",
        after: async o => {
          o.imageAuto = false;
        }
      }, {
        key: "link",
        type: "url",
        label: "Lien de vérification (facultatif)",
        placeholder: "https://…",
        ltr: true
      } ]
    })) ];
  }
  function viewCv() {
    return [ card("CV", "fileUp", null, h("div", {
      class: "stack"
    }, LANGS.map(l => fileField({
      key: l,
      type: "file",
      accept: "pdf",
      label: "CV en " + LNAME_FR[l],
      target: () => `assets/cv/cv-${l}.pdf`
    }, data.cv)))) ];
  }
  function viewContact() {
    return [ card("Coordonnées", "mail", "Ces informations sont visibles par tous.", fields([ {
      key: "contact.email",
      type: "email",
      label: "Adresse e-mail",
      placeholder: "prenom.nom@exemple.com",
      ltr: true
    }, {
      key: "contact.phone",
      type: "tel",
      label: "Téléphone (facultatif)",
      placeholder: "+212 6 00 00 00 00",
      ltr: true
    } ], data)), card("Réseaux sociaux et liens", "link", null, listEditor({
      items: data.contact.links,
      badge: l => h("span", {
        class: "item__ico item__ico--brand"
      }, socialEl(l.type)),
      label: l => (iso(l.label) || (SOCIAL_TYPES.find(t => t[0] === l.type) || [ , "Lien" ])[1]) + (l.url ? " (" + l.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") + ")" : ""),
      create: () => ({
        type: "linkedin",
        url: "",
        label: ""
      }),
      addLabel: "Ajouter un réseau ou un lien",
      fields: l => [ {
        key: "type",
        type: "select",
        label: "Plateforme",
        options: SOCIAL_TYPES,
        onChange: () => setTimeout(rerender)
      }, {
        key: "url",
        type: "social",
        label: "Adresse du profil",
        full: true,
        placeholder: SOCIAL_HINT[l.type] || "https://…",
        ltr: true,
        hint: l.type === "whatsapp" ? "Écrivez votre numéro avec l'indicatif (+212…)." : SOCIAL_HANDLES.includes(l.type) ? "Collez le lien de votre profil ou écrivez @votre_compte." : l.type === "linkedin" ? "Collez le lien de votre profil." : "Collez l'adresse complète."
      }, [ "website", "other", "proz" ].includes(l.type) ? {
        key: "label",
        type: "text",
        label: "Nom affiché (facultatif)",
        placeholder: l.type === "proz" ? "ProZ.com" : "Ex. Mon blog"
      } : null ].filter(Boolean)
    })) ];
  }
  function socialField(def, obj, onInput) {
    const w = textField(Object.assign({}, def, {
      type: "text"
    }), obj, onInput);
    const input = $("input", w);
    input.addEventListener("blur", () => {
      const v = socialUrl(obj.type, input.value);
      if (v !== input.value) {
        input.value = v;
        obj.url = v;
        if (onInput) onInput();
        touch();
      }
      const bad = v && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v);
      const msg = $(".field__msg", w);
      msg.hidden = !bad;
      msg.textContent = bad ? "Ce lien ne semble pas valide." : "";
      input.classList.toggle("bad", !!bad);
    });
    return w;
  }
  function themePicker() {
    const name = "theme-" + nid();
    return h("div", {
      class: "themes",
      role: "radiogroup",
      "aria-label": "Couleurs du site"
    }, THEMES.map(([key, label, desc, colors]) => {
      const r = h("input", {
        type: "radio",
        name: name,
        value: key
      });
      r.checked = data.meta.theme === key;
      r.addEventListener("change", () => {
        data.meta.theme = key;
        touch();
      });
      return h("label", {
        class: "theme"
      }, r, h("span", {
        class: "theme__card"
      }, h("span", {
        class: "theme__preview",
        style: `--a:${colors[0]};--p:${colors[1]};--t:${colors[2]}`
      }, h("i"), h("b"), h("em")), h("strong", {
        text: label
      }), h("small", {
        text: desc
      })));
    }));
  }
  function sectionsEditor() {
    const list = data.meta.sections;
    return h("ol", {
      class: "sections"
    }, list.map((sc, i) => {
      const cb = h("input", {
        type: "checkbox",
        id: "sc-" + sc.id
      });
      cb.checked = sc.show;
      cb.addEventListener("change", () => {
        sc.show = cb.checked;
        touch();
      });
      const move = d => {
        [list[i], list[i + d]] = [ list[i + d], list[i] ];
        touch();
        rerender();
      };
      return h("li", {
        class: "sections__row"
      }, h("label", {
        class: "check",
        for: cb.id
      }, cb, h("span", {
        text: SECTION_NAMES[sc.id]
      })), h("button", {
        type: "button",
        class: "icon-btn",
        "aria-label": "Monter « " + SECTION_NAMES[sc.id] + " »",
        disabled: i === 0,
        onclick: () => move(-1)
      }, icon("chevronUp")), h("button", {
        type: "button",
        class: "icon-btn",
        "aria-label": "Descendre « " + SECTION_NAMES[sc.id] + " »",
        disabled: i === list.length - 1,
        onclick: () => move(1)
      }, icon("chevronDown")));
    }));
  }
  function githubUrl(v) {
    v = str(v).trim();
    if (/^[a-z0-9](?:[a-z0-9-]{0,38})$/i.test(v)) return "https://" + v.toLowerCase() + ".github.io/";
    const m = /^(?:https?:\/\/)?([a-z0-9-]+)\.github\.io\/?$/i.exec(v);
    if (m) return "https://" + m[1].toLowerCase() + ".github.io/";
    return /^https:\/\/[^\s"<>]+$/i.test(v) ? v : "";
  }
  function siteUrlField() {
    const id = nid();
    const cur = data.meta.siteUrl;
    const m = /^https:\/\/([a-z0-9-]+)\.github\.io\/?$/i.exec(cur);
    const input = h("input", {
      id: id,
      class: "input",
      type: "text",
      dir: "ltr",
      autocomplete: "off",
      placeholder: "Ex. salma-bennani"
    });
    input.value = m ? m[1] : cur;
    const out = h("p", {
      class: "field__hint"
    });
    const paint = () => {
      const u = githubUrl(input.value);
      const v = input.value.trim();
      if (!v) out.replaceChildren(); else if (u) out.replaceChildren("Adresse de votre site : ", h("strong", {
        dir: "ltr",
        text: u
      })); else out.replaceChildren(h("span", {
        class: "field__msg",
        text: "Identifiant non valide : uniquement des lettres, des chiffres et des tirets."
      }));
    };
    input.addEventListener("input", () => {
      data.meta.siteUrl = githubUrl(input.value);
      paint();
      touch();
    });
    paint();
    return h("div", {
      class: "field"
    }, h("label", {
      for: id
    }, "Votre identifiant GitHub"), h("p", {
      class: "field__hint",
      text: "Celui de votre compte GitHub. Le site n'a pas besoin d'être déjà en ligne."
    }), input, out);
  }
  function viewSettings() {
    return [ card("Couleurs", "sparkles", null, themePicker(), h("p", {
      style: "margin-top:1rem"
    }, h("button", {
      type: "button",
      class: "btn btn--ghost",
      onclick: openPreview
    }, icon("eye"), "Aperçu"))), card("Sections du site", "layoutList", "Décochez une section pour la masquer ; les flèches changent l'ordre.", sectionsEditor()), card("Langues du site", "globe", null, fields([ {
      key: "meta.defaultLanguage",
      type: "select",
      label: "Langue à la première visite",
      options: [ [ "fr", "Français" ], [ "en", "English" ], [ "ar", "العربية" ] ]
    } ], data), h("div", {
      class: "grid3",
      style: "margin-top:1.25rem"
    }, LANGS.map(l => flagField({
      key: l,
      label: "Drapeau du menu : " + LNAME[l]
    }, data.meta.menuFlags)))), card("Adresse du site", "link", null, siteUrlField()) ];
  }
  function checks() {
    const out = [];
    if (!filled(data.profile.name)) out.push([ "err", "Votre nom n'est pas renseigné.", "identity" ]);
    if (!data.contact.email) out.push([ "warn", "Aucune adresse e-mail.", "contact" ]);
    data.projects.forEach(x => {
      if (str(x.video).trim() && !youtubeId(x.video)) out.push([ "warn", "Lien vidéo non reconnu : « " + (iso(tx(x.title)) || "réalisation sans titre") + " ».", "projects" ]);
    });
    return out;
  }
  function githubRepo() {
    const m = /^https:\/\/([a-z0-9-]+)\.github\.io\/?$/i.exec(data.meta.siteUrl);
    return m ? m[1].toLowerCase() + ".github.io" : "";
  }
  function viewOnline() {
    const list = checks();
    const blocking = list.some(x => x[0] === "err");
    const repo = githubRepo();
    const when = data.meta.lastExport ? new Date(data.meta.lastExport) : null;
    const ui = (t, wrap) => h("code", {
      class: wrap ? "wrap" : null,
      text: t
    });
    const step = (title, ...body) => h("li", {
      class: "guide__step"
    }, h("h2", {
      class: "guide__title",
      text: title
    }), body);
    return [ h("ol", {
      class: "card guide"
    }, step("Téléchargez votre site", h("div", {
      class: "guide__actions"
    }, h("button", {
      type: "button",
      class: "btn btn--gold",
      id: "exportBtn",
      disabled: blocking,
      onclick: exportSite
    }, icon("download"), "Télécharger mon site"), when && !isNaN(when) ? h("span", {
      class: "field__hint",
      text: "Dernier téléchargement : " + when.toLocaleDateString("fr-FR") + " à " + when.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
      })
    }) : null), h("div", {
      class: "progress-line",
      id: "exportProgress",
      hidden: true
    }, h("span")), list.length ? h("ul", {
      class: "guide__checks"
    }, list.map(([kind, text, view]) => h("li", {
      class: kind === "err" ? "is-err" : null
    }, icon(kind === "err" ? "alert" : "info"), h("span", null, text, " ", h("a", {
      href: "#" + view,
      onclick: e => {
        e.preventDefault();
        go(view);
      },
      text: "Corriger"
    }))))) : null), step("Décompressez le fichier", h("p", null, "Dans le dossier Téléchargements, faites un clic droit sur le fichier, puis ", ui("Extraire tout"), ".")), step("Déposez-le sur GitHub", h("p", null, "La première fois, créez sur github.com un dépôt public nommé exactement ", ui(repo || "votre-identifiant.github.io", true), "."), h("p", null, "Dans le dépôt : ", ui("Add file"), " → ", ui("Upload files"), " (la première fois, le lien ", ui("uploading an existing file"), "). Ouvrez le dossier décompressé, sélectionnez tout avec ", ui("Ctrl + A"), " et faites glisser dans la page : le contenu du dossier, pas le dossier lui-même. Cliquez ensuite sur ", ui("Commit changes"), "."), h("p", null, "La première fois : ", ui("Settings"), " → ", ui("Pages"), ", branche ", ui("main"), ", dossier ", ui("/ (root)"), ", puis ", ui("Save"), "."), h("p", null, "Quelques minutes plus tard, votre site est en ligne à l'adresse ", repo ? h("a", {
      href: "https://" + repo + "/",
      target: "_blank",
      rel: "noopener",
      text: "https://" + repo
    }) : ui("https://votre-identifiant.github.io", true), ". Pour une mise à jour, refaites les étapes 1 à 3.")), step("Gardez une sauvegarde", h("p", {
      text: "Rangez-la sur Google Drive pour reprendre votre portfolio sur un autre ordinateur."
    }), h("div", {
      class: "guide__actions"
    }, h("button", {
      type: "button",
      class: "btn btn--primary",
      onclick: exportBackup
    }, icon("download"), "Télécharger ma sauvegarde"), h("button", {
      type: "button",
      class: "btn btn--ghost",
      onclick: () => $("#importInput").click()
    }, icon("upload"), "Restaurer une sauvegarde")))), h("div", {
      class: "guide-foot"
    }, h("p", {
      text: "Ordinateur partagé : téléchargez d'abord votre sauvegarde."
    }), h("button", {
      type: "button",
      class: "btn btn--danger btn--sm",
      onclick: resetAll
    }, icon("trash"), "Effacer mon brouillon de cet ordinateur")) ];
  }
  function showWelcome() {
    welcome = true;
    kbClose();
    paintProgress();
    document.body.classList.add("is-welcome");
    $("#sideNav").replaceChildren(h("p", {
      class: "side__group",
      text: "Bienvenue"
    }));
    $("#pageTitle").textContent = "Bienvenue";
    $("#pageEyebrow").textContent = "Portfolio ESRFT";
    $("#view").replaceChildren(h("section", {
      class: "hello"
    }, khatam("hello__star"), h("h2", null, "Votre portfolio"), h("p", {
      text: "Votre travail est enregistré dans ce navigateur, sur cet ordinateur."
    })), h("div", {
      class: "welcome"
    }, h("button", {
      type: "button",
      class: "choice",
      onclick: () => start(blankData(), null, "identity")
    }, icon("penLine"), h("strong", {
      text: "Page blanche"
    }), h("span", {
      text: "Vous remplissez tout vous-même."
    })), h("button", {
      type: "button",
      class: "choice",
      onclick: () => start(normalize(window.PORTFOLIO_DATA || {}), null, "identity")
    }, icon("eye"), h("strong", {
      text: "Partir de l'exemple"
    }), h("span", {
      text: "Un portfolio déjà rempli, à modifier."
    })), h("button", {
      type: "button",
      class: "choice",
      onclick: () => $("#importInput").click()
    }, icon("upload"), h("strong", {
      text: "Restaurer une sauvegarde"
    }), h("span", {
      text: "Rechargez votre fichier .json."
    }))));
  }
  function start(d, msg, view) {
    data = d;
    welcome = false;
    document.body.classList.remove("is-welcome");
    saveDraft();
    renderNav();
    go(view || "identity");
    if (msg) toast(msg);
  }
  async function resetAll() {
    if (!await confirmBox("Effacer le brouillon de cet ordinateur ?", "Le contenu non sauvegardé sera perdu.", "Effacer")) return;
    store.del(DRAFT_KEY);
    await files.clearFolder();
    thumbs.clear();
    dataUrls.clear();
    folderMap = null;
    showWelcome();
    toast("Brouillon effacé.");
  }
  let previewWin = null, previewReady = false;
  const MSG_ORIGIN = /^https?:$/.test(location.protocol) ? location.origin : "*";
  async function previewData() {
    const d = clone(data);
    const swap = async (o, k) => {
      const p = o[k];
      if (!p || !/\.(jpe?g|png|webp)$/i.test(p)) return;
      if (!dataUrls.has(p)) {
        const rec = await files.get(p);
        dataUrls.set(p, rec ? await blobToDataURL(rec.blob) : p);
      }
      o[k] = dataUrls.get(p);
    };
    await swap(d.profile, "photo");
    for (const x of d.projects) await swap(x, "image");
    for (const x of d.certificates) await swap(x, "image");
    return d;
  }
  async function previewFiles() {
    const out = {};
    const paths = data.projects.map(x => x.file).concat(data.certificates.map(x => x.file), LANGS.map(l => data.cv[l])).filter(Boolean);
    for (const p of paths) {
      const rec = await files.get(p);
      if (rec && rec.blob) out[p] = {
        blob: rec.blob.type ? rec.blob : new Blob([ rec.blob ], {
          type: "application/pdf"
        }),
        at: rec.at || 0
      };
    }
    return out;
  }
  async function sendPreview(withLang) {
    if (!previewWin || previewWin.closed || !previewReady) return;
    const u = usedIcons(data);
    const msg = {
      type: "esrft:preview",
      data: await previewData(),
      files: await previewFiles(),
      flags: u.flags,
      social: u.social
    };
    if (withLang) msg.lang = editLang;
    try {
      previewWin.postMessage(msg, MSG_ORIGIN);
    } catch (e) {}
  }
  function schedulePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => sendPreview(false), 350);
  }
  function openPreview() {
    if (welcome) return;
    previewReady = false;
    previewWin = window.open("index.html?preview=1&lang=" + editLang, "esrft-apercu");
    if (!previewWin) toast("Le navigateur a bloqué l'ouverture de l'aperçu.", "err");
  }
  function onPreviewMessage(e) {
    if (!previewWin || e.source !== previewWin || !e.data || MSG_ORIGIN !== "*" && e.origin !== MSG_ORIGIN) return;
    if (e.data.type === "esrft:ready") {
      previewReady = true;
      sendPreview(true);
    } else if (e.data.type === "esrft:bye") previewReady = false;
  }
  function dataJs(d) {
    return "window.PORTFOLIO_DATA = " + JSON.stringify(d, null, 2) + ";\n";
  }
  async function fetchBlob(path) {
    if (!/^https?:$/.test(location.protocol)) return null;
    try {
      const r = await fetch(path, {
        cache: "no-store"
      });
      return r.ok ? await r.blob() : null;
    } catch (e) {
      return null;
    }
  }
  async function resolve(paths, kind) {
    const blobs = new Map, missing = [];
    for (const p of paths) {
      let b = null;
      if (kind === "asset") {
        const rec = await files.get(p);
        if (rec) b = rec.blob;
      }
      if (!b && folderMap && folderMap.has(p)) b = folderMap.get(p);
      if (!b && kind === "kit") {
        const rec = await files.get(p, "kit");
        if (rec && rec.v === KIT_VERSION) b = rec.blob;
      }
      if (!b) b = await fetchBlob(p);
      if (b) blobs.set(p, b); else missing.push(p);
    }
    return {
      blobs: blobs,
      missing: missing
    };
  }
  function askFolder() {
    return new Promise(resolveP => {
      const input = $("#dirInput");
      const onPick = async () => {
        input.removeEventListener("change", onPick);
        const list = Array.from(input.files || []);
        input.value = "";
        if (!list.length) return resolveP(false);
        const rel = f => str(f.webkitRelativePath || f.name);
        const all = new Map;
        list.forEach(f => all.set(rel(f), f));
        const prefixes = Array.from(all.keys()).filter(p => /(^|\/)admin\.html$/.test(p)).map(p => p.slice(0, p.length - "admin.html".length)).filter(pre => [ "index.html", "js/admin.js", "js/portfolio.js", "data/portfolio.js" ].every(f => all.has(pre + f))).sort((a, b) => a.length - b.length);
        if (!prefixes.length) {
          await infoBox("Dossier non reconnu", "Ce dossier n'est pas celui du portfolio. Choisissez ce dossier : " + folderLabel());
          return resolveP(false);
        }
        let prefix = "";
        for (const pre of prefixes) {
          const version = ((await all.get(pre + "js/admin.js").text()).match(/KIT_VERSION\s*=\s*"([^"]+)"/) || [])[1];
          if (version === KIT_VERSION) {
            prefix = pre;
            break;
          }
        }
        if (!prefix) {
          await infoBox("Ancienne copie du portfolio", "Ce dossier contient une autre version du portfolio. Choisissez le dossier d'où vous avez ouvert cette page : " + folderLabel());
          return resolveP(false);
        }
        const map = new Map;
        all.forEach((f, r) => {
          if (r.startsWith(prefix)) map.set(r.slice(prefix.length), f);
        });
        folderMap = map;
        for (const p of KIT_FILES) if (map.has(p)) {
          try {
            await files.put(p, {
              blob: map.get(p),
              name: p,
              v: KIT_VERSION
            }, "kit");
          } catch (e) {}
        }
        for (const p of referencedPaths(data)) if (map.has(p) && !await files.get(p)) {
          try {
            await files.put(p, {
              blob: map.get(p),
              name: p.split("/").pop()
            });
          } catch (e) {}
        }
        resolveP(true);
      };
      input.addEventListener("change", onPick);
      input.click();
    });
  }
  function folderLabel() {
    let f = FOLDER;
    try {
      f = decodeURIComponent(FOLDER);
    } catch (e) {}
    if (/^\/[A-Za-z]:\//.test(f)) f = f.slice(1).replace(/\//g, "\\");
    return f.replace(/[\\/]$/, "");
  }
  async function needFolderDialog() {
    return choiceBox("Dossier du portfolio", [ h("p", null, "Choisissez ce dossier, puis validez : ", h("strong", {
      dir: "ltr",
      text: folderLabel()
    })), h("p", {
      text: "Si le navigateur demande « Importer … fichiers sur ce site ? », acceptez : les fichiers sont seulement lus sur votre ordinateur."
    }) ], [ [ "cancel", "Annuler", "ghost" ], [ "ok", "Choisir le dossier", "primary" ] ]);
  }
  const esc = v => str(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function siteBase() {
    const u = data.meta.siteUrl;
    return u ? u.replace(/\/?$/, "/") : "";
  }
  function shareTexts(d) {
    const l = d.meta.defaultLanguage;
    const t = v => tx(v, l);
    const title = [ t(d.profile.name), t(d.profile.title) ].filter(Boolean).join(", ") || "Portfolio";
    let desc = t(d.profile.tagline) || t(d.about.bio).split(/\n/)[0] || "";
    if (desc.length > 200) desc = desc.slice(0, 197).replace(/\s+\S*$/, "") + "…";
    return {
      title: title,
      desc: desc,
      lang: l
    };
  }
  function siteIndexHtml(html, d, hasShareImg) {
    const {title: title, desc: desc, lang: lang} = shareTexts(d);
    const base = siteBase();
    const locale = {
      fr: "fr_FR",
      en: "en_GB",
      ar: "ar_MA"
    }[lang];
    const head = [ "  \x3c!--og--\x3e", `  <title>${esc(title)}</title>`, `  <meta name="description" content="${esc(desc)}">`, `  <meta property="og:type" content="profile">`, `  <meta property="og:title" content="${esc(title)}">`, desc ? `  <meta property="og:description" content="${esc(desc)}">` : null, `  <meta property="og:locale" content="${locale}">`, base ? `  <meta property="og:url" content="${esc(base)}">` : null, base ? `  <link rel="canonical" href="${esc(base)}">` : null, base && hasShareImg ? `  <meta property="og:image" content="${esc(base)}assets/images/partage.jpg">` : null, base && hasShareImg ? `  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">` : null, `  <meta name="twitter:card" content="${base && hasShareImg ? "summary_large_image" : "summary"}">`, "  \x3c!--/og--\x3e" ].filter(Boolean).join("\n");
    let out = html.replace(/  <!-- partage:debut[\s\S]*?<!-- partage:fin -->|  <!--og-->[\s\S]*?<!--\/og-->/, head);
    out = out.replace(/<html lang="[a-z]+" dir="[a-z]+"/, `<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}"`);
    out = out.replace(/<script src="js\/flags\.js"><\/script>\s*<script src="js\/social\.js"><\/script>/, '<script src="js/site-icons.js"><\/script>');
    return out;
  }
  function usedIcons(d) {
    const fl = {}, so = {};
    d.languages.forEach(l => {
      if (FLAGS[l.flag]) fl[l.flag] = FLAGS[l.flag];
    });
    LANGS.forEach(l => {
      const c = d.meta.menuFlags[l];
      if (FLAGS[c]) fl[c] = FLAGS[c];
    });
    d.contact.links.forEach(l => {
      if (SOCIAL[l.type]) so[l.type] = SOCIAL[l.type];
    });
    return {
      flags: fl,
      social: so
    };
  }
  function siteIconsJs(d) {
    const u = usedIcons(d);
    return "window.ESRFT_FLAGS = " + JSON.stringify(u.flags) + ";\nwindow.ESRFT_SOCIAL = " + JSON.stringify(u.social) + ";\n";
  }
  async function shareImage(d, photoBlob) {
    const theme = THEMES.find(t => t[0] === d.meta.theme) || THEMES[0];
    const [accent, pop] = theme[3];
    const W = 1200, H = 630;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");
    try {
      await Promise.all([ document.fonts.load('600 80px "Markazi"'), document.fonts.load('500 30px "Plex"'), document.fonts.load('600 80px "Markazi"', "ع") ]);
    } catch (e) {}
    const rtl = d.meta.defaultLanguage === "ar";
    g.fillStyle = accent;
    g.fillRect(0, 0, W, H);
    const star = (cx, cy, R, r) => {
      g.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = Math.PI / 8 * i - Math.PI / 2, rad = i % 2 ? r : R;
        g.lineTo(cx + rad * Math.cos(a), cy + rad * Math.sin(a));
      }
      g.closePath();
    };
    const noPic = d.profile.showPhoto === false;
    const S = SHAPES[d.profile.photoShape] || SHAPES.arch;
    const ph = 470, pw = noPic ? 0 : ph * S.w / S.h, px = rtl ? 90 : W - 90 - pw, py = (H - ph) / 2;
    const k = ph / S.h;
    g.fillStyle = "rgba(255,255,255,.07)";
    star(noPic ? rtl ? 230 : W - 230 : px + pw / 2, H / 2, 320, 246);
    g.fill();
    if (!noPic) {
      const shapePath = (dx, dy) => {
        const p2 = new Path2D;
        p2.addPath(new Path2D(S.d), new DOMMatrix([ k, 0, 0, k, px + dx, py + dy ]));
        return p2;
      };
      g.strokeStyle = pop;
      g.lineWidth = 4;
      g.stroke(shapePath(16, 16));
      g.save();
      g.clip(shapePath(0, 0));
      if (photoBlob) {
        const bmp = await loadBitmap(photoBlob);
        const sc = Math.max(pw / bmp.width, ph / bmp.height);
        g.drawImage(bmp, px + (pw - bmp.width * sc) / 2, py + (ph - bmp.height * sc) / 2, bmp.width * sc, bmp.height * sc);
      } else {
        g.fillStyle = "rgba(255,255,255,.12)";
        g.fillRect(px, py, pw, ph);
        const parts = tx(d.profile.name, "fr").split(/\s+/).filter(Boolean);
        g.fillStyle = "#fff";
        g.font = '600 140px "Markazi", Georgia, serif';
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(((parts[0] || "")[0] || "") + ((parts.length > 1 ? parts[parts.length - 1][0] : "") || ""), px + pw / 2, py + ph / 2 + 10);
      }
      g.restore();
    }
    const {lang: lang} = shareTexts(d);
    const name = tx(d.profile.name, lang), role = tx(d.profile.title, lang);
    const tx0 = rtl ? W - 90 : 90, maxW = noPic ? W - 90 * 2 - 120 : W - pw - 90 * 2 - 70;
    g.direction = rtl ? "rtl" : "ltr";
    g.textAlign = "start";
    g.textBaseline = "alphabetic";
    const wrap = (text, font, size, maxLines) => {
      let fs = size, lines;
      for (;fs >= size * .6; fs -= 4) {
        g.font = font.replace("{s}", fs);
        lines = [];
        let cur = "";
        text.split(/\s+/).forEach(w => {
          const t = cur ? cur + " " + w : w;
          if (g.measureText(t).width > maxW && cur) {
            lines.push(cur);
            cur = w;
          } else cur = t;
        });
        if (cur) lines.push(cur);
        if (lines.length <= maxLines) break;
      }
      return {
        lines: lines.slice(0, maxLines),
        fs: fs
      };
    };
    const n = wrap(name, '600 {s}px "Markazi", Georgia, serif', 92, 2);
    const r = role ? wrap(role, '500 {s}px "Plex", "Segoe UI", sans-serif', 34, 3) : {
      lines: [],
      fs: 0
    };
    const total = n.lines.length * n.fs * 1.02 + (r.lines.length ? 28 + r.lines.length * r.fs * 1.35 : 0);
    let yy = (H - total) / 2 + n.fs * .8;
    g.fillStyle = "#fff";
    g.font = '600 ' + n.fs + 'px "Markazi", Georgia, serif';
    n.lines.forEach(ln => {
      g.fillText(ln, tx0, yy);
      yy += n.fs * 1.02;
    });
    if (r.lines.length) {
      yy += 4;
      g.fillStyle = pop;
      g.fillRect(rtl ? tx0 - 64 : tx0, yy - 6, 64, 5);
      yy += 28 + r.fs * .8;
      g.fillStyle = "rgba(255,255,255,.88)";
      g.font = '500 ' + r.fs + 'px "Plex", "Segoe UI", sans-serif';
      r.lines.forEach(ln => {
        g.fillText(ln, tx0, yy);
        yy += r.fs * 1.35;
      });
    }
    return new Promise(res => c.toBlob(res, "image/jpeg", .86));
  }
  async function exportSite() {
    const btn = $("#exportBtn"), bar = $("#exportProgress");
    if (typeof JSZip !== "function") return infoBox("Fichier manquant", "Le fichier js/vendor/jszip.min.js est introuvable. Utilisez une copie complète du kit.");
    const progress = p => {
      if (bar) {
        bar.hidden = false;
        bar.firstChild.style.width = Math.round(p * 100) + "%";
      }
    };
    const demo = await demoLeft(data);
    if (demo.text) {
      const v = await choiceBox("Contenu de l'exemple", [ h("p", {
        text: demo.text
      }) ], [ [ "go", "Télécharger quand même", "ghost" ], [ "fix", "Corriger", "primary" ] ]);
      if (v !== "go") {
        if (v === "fix") go(demo.view);
        return;
      }
    }
    btn.disabled = true;
    try {
      progress(.05);
      const siteData = clone(data);
      if (siteData.profile.showPhoto === false) {
        siteData.profile.photo = "";
        siteData.profile.photoCrop = null;
      }
      const assets = referencedPaths(siteData);
      let kit = await resolve(SITE_FILES, "kit");
      let ast = await resolve(assets, "asset");
      if ((kit.missing.length || ast.missing.length) && !folderMap) {
        if (await needFolderDialog() !== "ok") return;
        if (!await askFolder()) return;
        kit = await resolve(SITE_FILES, "kit");
        ast = await resolve(assets, "asset");
      }
      const looksRight = async (p, needle) => !kit.blobs.has(p) || (await kit.blobs.get(p).text()).includes(needle);
      if (!await looksRight("index.html", "js/portfolio.js")) {
        for (const p of KIT_FILES) await files.del(p, "kit");
        folderMap = null;
        return infoBox("Fichiers d'un autre projet", "Les fichiers lus ne sont pas ceux du portfolio. Cliquez de nouveau sur « Télécharger mon site » et choisissez ce dossier : " + folderLabel());
      }
      const essentialMissing = kit.missing.filter(p => ESSENTIAL.includes(p));
      if (essentialMissing.length) {
        folderMap = null;
        return infoBox("Fichiers du site introuvables", "Ces fichiers indispensables manquent : " + essentialMissing.join(", ") + ". Vérifiez que vous avez choisi le bon dossier, ou repartez d'une copie complète du kit.");
      }
      const exportData = clone(siteData);
      exportData.meta.kitVersion = KIT_VERSION;
      exportData.meta.demo = false;
      if (ast.missing.length) {
        const ok = await choiceBox("Fichiers introuvables", [ h("p", {
          text: "Ces fichiers sont introuvables et ne seront pas inclus :"
        }), h("ul", null, ast.missing.map(p => h("li", {
          text: p
        }))) ], [ [ "cancel", "Annuler", "ghost" ], [ "ok", "Continuer sans eux", "primary" ] ]);
        if (ok !== "ok") return;
        const drop = (o, k) => {
          if (ast.missing.includes(o[k])) o[k] = "";
        };
        drop(exportData.profile, "photo");
        exportData.projects.forEach(x => {
          drop(x, "image");
          drop(x, "file");
        });
        exportData.certificates.forEach(x => drop(x, "file"));
        LANGS.forEach(l => drop(exportData.cv, l));
      }
      progress(.3);
      let share = null;
      if (siteBase()) {
        try {
          share = await shareImage(exportData, exportData.profile.photo ? ast.blobs.get(exportData.profile.photo) : null);
        } catch (e) {
          console.warn(e);
        }
      }
      progress(.35);
      const zip = new JSZip;
      kit.blobs.forEach((b, p) => zip.file(p, b));
      zip.file("index.html", siteIndexHtml(await kit.blobs.get("index.html").text(), exportData, !!share));
      zip.file("js/site-icons.js", siteIconsJs(exportData));
      if (share) zip.file("assets/images/partage.jpg", share);
      zip.file(".nojekyll", "");
      zip.file("data/portfolio.js", dataJs(exportData));
      ast.blobs.forEach((b, p) => zip.file(p, b));
      const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: {
          level: 6
        }
      }, m => progress(.35 + m.percent / 100 * .6));
      const name = "mon-portfolio-" + slug(tx(data.profile.name, "fr")) + "-" + today() + ".zip";
      download(blob, name);
      progress(1);
      data.meta.lastExport = (new Date).toISOString();
      saveDraft();
      const missingKit = kit.missing.filter(p => !ESSENTIAL.includes(p));
      if (missingKit.length) await infoBox("Site téléchargé", "Le fichier " + name + " a été téléchargé, mais ces fichiers secondaires manquent dans le kit : " + missingKit.join(", ") + "."); else toast("Site téléchargé : " + name);
    } catch (e) {
      console.error(e);
      infoBox("Le téléchargement a échoué", "Une erreur inattendue s'est produite (" + (e && e.message ? e.message : "inconnue") + "). Réessayez ; si le problème persiste, téléchargez une sauvegarde et contactez la personne qui vous a remis le kit.");
    } finally {
      btn.disabled = false;
      setTimeout(() => {
        if (bar) bar.hidden = true;
      }, 1200);
      paintNavDots();
      if (current === "online") rerender();
    }
  }
  function download(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = h("a", {
      href: url,
      download: name,
      style: "display:none"
    });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 6e4);
  }
  async function exportBackup() {
    const paths = referencedPaths(data);
    if (await files.get(PHOTO_SRC)) paths.push(PHOTO_SRC);
    let res = await resolve(paths, "asset");
    if (res.missing.length && !folderMap && location.protocol === "file:") {
      const v = await choiceBox("Inclure vos fichiers ?", [ h("p", {
        text: "Certains fichiers (photo, CV…) se trouvent dans votre dossier de portfolio. Pour les inclure dans la sauvegarde, choisissez ce dossier."
      }) ], [ [ "skip", "Sauvegarder sans eux", "ghost" ], [ "ok", "Choisir le dossier", "primary" ] ]);
      if (v === "ok" && await askFolder()) res = await resolve(paths, "asset"); else if (v !== "skip") return;
    }
    const filesOut = {};
    for (const [p, b] of res.blobs) filesOut[p] = await blobToDataURL(b);
    const payload = {
      format: "esrft-portfolio-backup",
      version: 1,
      kitVersion: KIT_VERSION,
      savedAt: (new Date).toISOString(),
      data: data,
      files: filesOut
    };
    const blob = new Blob([ JSON.stringify(payload) ], {
      type: "application/json"
    });
    download(blob, "sauvegarde-portfolio-" + slug(tx(data.profile.name, "fr")) + "-" + today() + ".json");
    toast("Sauvegarde téléchargée" + (res.missing.length ? " (" + res.missing.length + " fichier(s) non inclus)" : "") + ".");
  }
  async function importBackup(file) {
    if (!file) return;
    try {
      if (file.size > 80 * 1024 * 1024) throw new Error("Fichier trop volumineux.");
      let text = await file.text();
      if (/\.js$/i.test(file.name) || /^\s*(\/\*[\s\S]*?\*\/\s*)?window\.PORTFOLIO_DATA\s*=/.test(text)) {
        const m = /window\.PORTFOLIO_DATA\s*=\s*([\s\S]*?);?\s*$/.exec(text.trim());
        if (!m) throw new Error("Fichier non reconnu.");
        text = m[1];
      }
      let obj;
      try {
        obj = JSON.parse(text);
      } catch (e) {
        throw new Error("Ce fichier n'est pas une sauvegarde valide (format illisible).");
      }
      const isBackup = obj && obj.format === "esrft-portfolio-backup";
      const d = isBackup ? obj.data : obj;
      if (!d || typeof d !== "object" || !(d.profile || d.languages)) throw new Error("Ce fichier ne contient pas de données de portfolio.");
      if (!welcome && !await confirmBox("Restaurer cette sauvegarde ?", "Le contenu actuel du tableau de bord sera remplacé par celui du fichier « " + file.name + " ».", "Restaurer")) return;
      const nd = normalize(d);
      let count = 0;
      if (isBackup && obj.files && typeof obj.files === "object") {
        for (const [p, u] of Object.entries(obj.files)) {
          if (!assetPath(p) || typeof u !== "string") continue;
          if (!/^data:(image\/(jpeg|png|webp)|application\/pdf);base64,/.test(u)) continue;
          const b = dataURLtoBlob(u);
          if (!b || b.size > 20 * 1024 * 1024) continue;
          await files.put(p, {
            blob: b,
            name: p.split("/").pop(),
            at: Date.now()
          });
          forgetThumb(p);
          count++;
        }
      }
      start(nd, "Sauvegarde restaurée" + (count ? " (" + count + " fichier(s))" : "") + ".", "identity");
    } catch (e) {
      infoBox("Restauration impossible", e.message || "Fichier non reconnu.");
    }
  }
  function choiceBox(title, body, buttons, extraClass) {
    const dlg = $("#dlg");
    dlg.className = "dlg" + (extraClass ? " " + extraClass : "");
    return new Promise(res => {
      let value = null;
      dlg.replaceChildren(h("div", {
        class: "dlg__body"
      }, h("h2", {
        id: "dlgTitle",
        text: title
      }), body), h("div", {
        class: "dlg__foot"
      }, buttons.map(([v, l, kind]) => h("button", {
        type: "button",
        class: "btn btn--" + (kind || "ghost"),
        onclick: () => {
          value = v;
          dlg.close();
        }
      }, l))));
      dlg.setAttribute("aria-labelledby", "dlgTitle");
      dlg.onclose = () => res(value);
      dlg.showModal();
      const last = dlg.querySelector(".dlg__foot .btn:last-child");
      if (last) last.focus();
    });
  }
  async function confirmBox(title, text, okLabel) {
    return await choiceBox(title, [ h("p", {
      text: text
    }) ], [ [ "no", "Annuler", "ghost" ], [ "yes", okLabel || "Confirmer", "primary" ] ]) === "yes";
  }
  function infoBox(title, text) {
    return choiceBox(title, [ h("p", {
      text: text
    }) ], [ [ "ok", "Compris", "primary" ] ]);
  }
  function toast(msg, kind) {
    const t = h("div", {
      class: "toast" + (kind === "err" ? " err" : ""),
      role: kind === "err" ? "alert" : "status"
    }, icon(kind === "err" ? "alert" : "checkCircle"), h("span", {
      text: msg
    }));
    $("#toasts").append(t);
    setTimeout(() => t.remove(), kind === "err" ? 6e3 : 3200);
  }
  async function init() {
    await files.open();
    $$("#editLang button").forEach(b => b.addEventListener("click", () => setEditLang(b.dataset.lang)));
    $("#menuBtn").addEventListener("click", () => $("#side").classList.contains("open") ? closeSide() : openSide());
    $("#scrim").addEventListener("click", closeSide);
    $("#previewBtn").addEventListener("click", openPreview);
    $("#importInput").addEventListener("change", e => {
      importBackup(e.target.files[0]);
      e.target.value = "";
    });
    document.addEventListener("keydown", e => {
      if (e.key !== "Escape") return;
      if (kbPanel && !kbPanel.hidden) kbClose(); else closeSide();
    });
    document.addEventListener("focusin", e => {
      if (e.target.dataset && e.target.dataset.kb) {
        kbInput = e.target;
        kbPaint();
      }
    });
    window.addEventListener("message", onPreviewMessage);
    const pref = prefs();
    editLang = LANGS.includes(pref.editLang) ? pref.editLang : "fr";
    $$("#editLang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === editLang)));
    setStatus("ok", "Prêt");
    if (!files.db) toast("Votre navigateur ne permet pas de conserver les fichiers entre deux sessions : pensez à télécharger une sauvegarde avant de fermer.", "err");
    const site = window.PORTFOLIO_DATA;
    let draft = readDraft();
    if (!draft) {
      const others = otherDrafts();
      if (others.length) {
        const d = readDraft(others[0]);
        const who = d && d.profile && d.profile.name ? d.profile.name.fr || d.profile.name.en || "" : "";
        const v = await choiceBox("Brouillon trouvé", [ h("p", {
          text: "Un brouillon" + (who ? " au nom de « " + who + " »" : "") + " existe dans un autre dossier de portfolio sur cet ordinateur (le dossier a peut-être été déplacé ou renommé). Voulez-vous le reprendre ici ?"
        }) ], [ [ "no", "Non, ignorer", "ghost" ], [ "yes", "Reprendre ce brouillon", "primary" ] ]);
        if (v === "yes" && d) draft = d;
      }
    }
    if (draft) {
      data = normalize(draft);
      if (site && !(site.meta && site.meta.demo) && site.meta && site.meta.updatedAt && site.meta.updatedAt > data.meta.updatedAt) {
        const v = await choiceBox("Votre site est plus récent que ce brouillon", [ h("p", {
          text: "Les données de votre site (data/portfolio.js) ont été modifiées après votre dernier brouillon sur cet ordinateur. Lesquelles voulez-vous utiliser ?"
        }) ], [ [ "draft", "Garder mon brouillon", "ghost" ], [ "site", "Utiliser les données du site", "primary" ] ]);
        if (v === "site") data = normalize(site);
      }
      saveDraft();
    } else if (site && site.meta && !site.meta.demo) {
      data = normalize(site);
      saveDraft();
    } else {
      showWelcome();
      return;
    }
    renderNav();
    const hash = location.hash.replace("#", "");
    go(VIEWS.some(v => v.id === hash) ? hash : "identity", {
      noFocus: true
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();