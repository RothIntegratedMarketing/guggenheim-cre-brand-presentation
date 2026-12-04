/* Guggenheim brand presentation (presentation.html).
   Copy comes from the Dec 3, 2026 Canva deck "Guggenheim CREG_Color Explorations". Hex values match
   the website tokens (js/app.js G.themes). Images are listed in js/presentation-data.js, built by
   tools/build_presentation_assets.py from the finished boards, mood boards and mockups. */
(function () {
  "use strict";
  const A = window.GP_ASSETS || {};
  const REVIEW = "https://rothintegratedmarketing.github.io/guggenheim-cre-client-review/";
  const SITE = /github\.io$/.test(location.hostname) ? REVIEW : "./";
  const FEEDBACK_TO = (window.FEEDBACK_CONFIG || {}).fallbackEmail || ""; // email draft fallback, set at publish time (js/feedback-config.js)
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem("gcre-pres-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("gcre-pres-" + k, JSON.stringify(v)); } catch (e) {} }
  };
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;
  const ARROW = '<svg viewBox="0 0 20 12" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  // spam honeypot: hidden from people, filled in only by bots (Web3Forms rejects those submissions)
  const HONEY = (id) => `<label class="gp-hp" aria-hidden="true">Leave this box unchecked <input type="checkbox" id="${id}" tabindex="-1" autocomplete="off"></label>`;

  /* ---------- Color directions ---------- */
  const D = [
    { id: "tonal-blues", name: "Tonal Architectural Blues", sys: "Layered blues",
      tag: "A coordinated palette for timeless spaces built to endure",
      desc: "A refined evolution of the established blue identity. Deep navy and signature blue provide continuity, while layered lighter blues bring clarity, energy and flexibility to property marketing.",
      rule: "Direct, recognizable and versatile across digital and print, maintaining continuity with the established brand while introducing greater visual depth and flexibility.",
      photo: { u: "1621831337128-35676ca30868", by: "Kenrick Baksh", alt: "Curved blue glass office facade" },
      spec: { p: ["#061526", "#003B71"], s: ["#4B98D8", "#A6C9E8"], a: ["#0071CE"], n: ["#EAF3FA"] },
      names: { "#061526": "Midnight Navy", "#003B71": "Heritage Blue", "#0071CE": "Signature Blue", "#4B98D8": "Architectural Blue", "#A6C9E8": "Glacier Blue", "#EAF3FA": "Pale Ice" } },
    { id: "slate", name: "Titanium Blue", sys: "Steel and titanium",
      tag: "Precise. Refined. Contemporary.",
      desc: "Inspired by premium automotive finishes, brushed metal and architectural glass, this direction pairs carbon and midnight tones with steel blue, titanium and silver-white for a confident, understated identity.",
      rule: "Make steel and titanium blue visible as leading colors, not simply accents.",
      photo: { u: "1759898897021-9f706f5768dc", by: "Ryunosuke Kikuno", alt: "Angular titanium panel facade" },
      spec: { p: ["#10151E", "#101F38"], s: ["#243E60", "#466B96"], a: ["#829DBB"], n: ["#BBC9DA", "#E8EDF4"] },
      names: { "#10151E": "Carbon", "#101F38": "Midnight Steel", "#243E60": "Steel Blue", "#466B96": "Titanium Blue", "#829DBB": "Brushed Titanium", "#BBC9DA": "Silver Mist", "#E8EDF4": "Silver White" } },
    { id: "atmos-indigo", name: "Atmospheric Indigo", sys: "Light and reflection",
      tag: "Immersive. Expressive. Progressive.",
      desc: "Rich indigo, metallic sapphire and luminous ice blue introduce depth and movement. Selective atmospheric transitions add an expressive digital character without compromising clarity.",
      rule: "Use atmospheric transitions selectively; preserve clean white space and strong contrast.",
      photo: { u: "1602150137620-510810591dff", by: "Gary Ellis", alt: "Sapphire glass and metal curve" },
      spec: { p: ["#11131E", "#293567"], s: ["#40558B", "#063C70", "#94BDD4"], a: ["#1979BC"], n: ["#F5F7FA"] },
      names: { "#11131E": "Ink", "#293567": "Indigo", "#40558B": "Atmospheric Indigo", "#063C70": "Sapphire", "#1979BC": "Metallic Blue", "#94BDD4": "Ice Blue", "#F5F7FA": "Architectural White" } },
    { id: "indigo", name: "Midnight Blue & Indigo", sys: "Deep tonal contrast",
      tag: "Distinctive. Modern. Assured.",
      desc: "A darker, violet-influenced interpretation of blue pairs midnight ink with indigo and a restrained periwinkle accent. The result is a sophisticated alternative to conventional corporate blue.",
      rule: "Let indigo and periwinkle create a recognizable digital accent.",
      photo: { u: "1448630360428-65456885c650", by: "Étienne Beauregard-Riverin", alt: "Dark stone facade against a deep blue sky" },
      spec: { p: ["#0B1430", "#142450"], s: ["#233C78", "#3F5FA8", "#B5C2E2"], a: ["#737FAF", "#A6B0D4", "#555F88"], n: ["#E6EAF5", "#F6F7FB"] },
      names: { "#0B1430": "Midnight Ink", "#142450": "Deep Midnight", "#233C78": "Royal Indigo", "#3F5FA8": "Indigo Blue", "#B5C2E2": "Lavender Mist", "#737FAF": "Periwinkle", "#A6B0D4": "Soft Periwinkle", "#555F88": "Slate Indigo", "#E6EAF5": "Indigo Haze", "#F6F7FB": "Cloud White" } },
    { id: "blue-gold", name: "Blue & Gold", sys: "Metallic warmth",
      tag: "Established. Prestigious. Warm.",
      desc: "Deep blue and restrained metallic gold balance institutional credibility with warmth and distinction. Cream and champagne tones provide a softer editorial foundation.",
      rule: "Use gold for emphasis and wayfinding, with darker tones for readable text.",
      photo: { u: "1547916721-7469af15e2a3", by: "DJ Johnson", alt: "Downtown Cleveland skyline in warm evening light" },
      spec: { p: ["#0A1A33", "#133766"], s: ["#24508E", "#3B6FB6", "#B9CBE3"], a: ["#C4A25A", "#D9BC7C"], n: ["#E9EEF5", "#F7F8FA"] },
      names: { "#0A1A33": "Deep Navy", "#133766": "Institutional Blue", "#24508E": "Heritage Blue", "#3B6FB6": "Signature Blue", "#B9CBE3": "Pale Sky", "#C4A25A": "Metallic Gold", "#D9BC7C": "Champagne", "#E9EEF5": "Cool Mist", "#F7F8FA": "Gallery White" } },
    { id: "copper", name: "Blue & Copper", sys: "Material warmth",
      tag: "Grounded. Tactile. Refined.",
      desc: "Copper introduces a warmer, material-led counterpoint to the established blue identity. The contrast evokes metal, masonry and natural architectural finishes.",
      rule: "Use copper for warm, material accents in print, signage and wayfinding, with blue carrying the identity.",
      photo: { u: "1619218070141-bcfeb8b93074", by: "Mark Tryapichnikov", alt: "Dark grid facade with a copper panel" },
      spec: { p: ["#0B1426", "#1C2E4F"], s: ["#2F4A74", "#4A6B9A", "#BAC7DA"], a: ["#B8743E", "#D39462"], n: ["#E8ECF1", "#F6F6F5"] },
      names: { "#0B1426": "Midnight", "#1C2E4F": "Deep Harbor", "#2F4A74": "Masonry Blue", "#4A6B9A": "Weathered Blue", "#BAC7DA": "Pale Slate", "#B8743E": "Copper", "#D39462": "Burnished Copper", "#E8ECF1": "Cool Stone", "#F6F6F5": "Plaster White" } },
    { id: "brick", name: "Midnight Navy & Brick", sys: "Urban materials",
      tag: "Bold. Urban. Grounded.",
      desc: "Midnight navy and a distinctive brick accent create a confident, grounded expression inspired by urban commercial corridors and enduring building materials.",
      rule: "Use brick for selective high-impact statements, availability and navigational cues.",
      photo: { u: "1786561367243-74b293e93d2c", by: "Tasha Kostyuk", alt: "Historic brick building with a glass addition" },
      spec: { p: ["#0B1220", "#1A2B45"], s: ["#2C4366", "#48648C", "#B6C3D5"], a: ["#B4502F", "#D9785A"], n: ["#E7EAEF", "#F6F6F4"] },
      names: { "#0B1220": "Midnight Navy", "#1A2B45": "Night Navy", "#2C4366": "Corridor Blue", "#48648C": "Steel Slate", "#B6C3D5": "Concrete Mist", "#B4502F": "Brick", "#D9785A": "Terracotta", "#E7EAEF": "Limestone", "#F6F6F4": "Mortar White" } },
    { id: "teal", name: "Blue & Teal", sys: "Mineral color",
      tag: "Fresh. Innovative. Connected.",
      desc: "Deep petrol blue and mineral teal introduce a fresh, contemporary expression while preserving the blue foundation of the identity. Pale cool neutrals balance the stronger tones.",
      rule: "Explore teal as a clear, contemporary accent for maps and digital interaction.",
      photo: { u: "1623051786552-e46ef84e6c07", by: "the blowup", alt: "Teal glass office building" },
      spec: { p: ["#071A2E", "#0E3358"], s: ["#1D4F80", "#2F6FA6", "#B2CBE0"], a: ["#2E9E92", "#6CC3B5"], n: ["#E4EDF3", "#F5F8FA"] },
      names: { "#071A2E": "Deep Petrol", "#0E3358": "Petrol Blue", "#1D4F80": "Harbor Blue", "#2F6FA6": "Lake Blue", "#B2CBE0": "Pale Lake", "#2E9E92": "Mineral Teal", "#6CC3B5": "Sea Glass", "#E4EDF3": "Cool Mist", "#F5F8FA": "Ice White" } },
    { id: "editorial", name: "Editorial Architectural", sys: "Editorial restraint",
      tag: "Timeless. Considered. Authoritative.",
      desc: "An editorial approach pairs layered navy with muted gold and warm stone neutrals. The restrained balance supports investment marketing, corporate storytelling and considered typography.",
      rule: "Prioritize typography, natural photography and generous negative space.",
      photo: { src: "assets/photos/editorial/about-balconies-1400.jpg", by: "Supplied stock", alt: "Sculptural white balconies" },
      spec: { p: ["#0A1A33", "#283A55"], s: ["#3E5677", "#95A5B5"], a: ["#C9A85A", "#D8BC7A"], n: ["#E6E8E7", "#FAF9F5"] },
      names: { "#0A1A33": "Editorial Navy", "#283A55": "Layered Navy", "#3E5677": "Slate Blue", "#95A5B5": "Stone Blue", "#C9A85A": "Muted Gold", "#D8BC7A": "Soft Gold", "#E6E8E7": "Warm Stone", "#FAF9F5": "Paper White" } }
  ];
  D.forEach((d, i) => { d.num = String(i + 1).padStart(2, "0"); d.sw = [...d.spec.p, ...d.spec.s, ...d.spec.a, ...d.spec.n]; });
  const CURRENT = { id: "", name: "Current Guggenheim Identity", sw: ["#07142A", "#123F7A", "#1F5CA8", "#5E93D6", "#A9C8EE", "#7FB2F0", "#9CC4F5", "#E9EEF4", "#F5F7FA"] };
  const TYPES = [
    { id: "precision", num: "01", name: "Architectural Precision", faces: "Barlow Condensed Regular / Medium + Inter Light 300",
      words: "Confident. Structured. Highly legible.", use: "Established working typography in the Forest Hills property materials. Strong condensed headlines and prominent availability figures." },
    { id: "editorial", num: "02", name: "Editorial Sophistication", faces: "Libre Baskerville + Montserrat",
      words: "Established. Distinguished. Editorial.", use: "A refined serif-led option for investment sales, editorial storytelling and corporate communications." },
    { id: "modern", num: "03", name: "Contemporary Modernism", faces: "Manrope + Source Sans 3",
      words: "Progressive. Geometric. Versatile.", use: "A contemporary architectural system with strong display typography and readable supporting information." }
  ];
  const CATS = [["all", "All Applications"], ["signage", "Signage"], ["brochures", "Property Brochures"], ["siteplans", "Site Plans and Maps"], ["website", "Website"], ["stationery", "Business Cards and Stationery"], ["collateral", "Corporate Collateral"], ["digital", "Digital Marketing"], ["apparel", "Apparel and Lifestyle"], ["fleet", "Fleet and Field"], ["brandboard", "Brand Boards"]];
  const CATNAME = Object.fromEntries(CATS);
  const ORDER = ["brochures", "siteplans", "signage", "digital", "collateral", "stationery", "website", "apparel", "fleet", "brandboard"];

  /* ---------- Helpers ---------- */
  const lum = (hex) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const ink = (hex) => (lum(hex) > .36 ? "#0B1220" : "#FFFFFF");
  const strip = (sw) => `<span class="gp-strip">${sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span>`;
  const photo = (p, w) => (p.src ? p.src : U(p.u, w));
  const srcset = (p) => (p.src ? "" : ` srcset="${U(p.u, 1000)} 1000w, ${U(p.u, 1800)} 1800w, ${U(p.u, 2600)} 2600w" sizes="100vw"`);
  const items = (pid) => (A[pid] || []);
  const dirOf = (pid) => D.find((d) => d.id === pid);
  // gallery registry for the lightbox
  const GAL = {}; let galN = 0;
  // Full compositions (mood boards, Canva pages) are shown whole, sized to fit the viewport;
  // everything else sits in a compact uniform grid. One lightbox sequence per gallery, in visual order.
  const isFeat = (it) => it.kind === "mood" || it.kind === "canva";
  function gallery(list, opts = {}) {
    const feat = opts.feat === false ? [] : list.filter(isFeat), rest = list.filter((it) => !feat.includes(it));
    const all = [...feat, ...rest];
    const key = "g" + (++galN); GAL[key] = all;
    const fig = (it, i, big) => `<figure class="gp-fig${big ? " gp-fig--feat" : ""}"${big ? ` style="--r:${(it.w / it.h).toFixed(4)}"` : ""}><button class="gp-zoom" data-g="${key}" data-i="${i}" aria-label="Enlarge ${it.title}">
        <img src="${it.src}-760.jpg" srcset="${it.src}-760.jpg 760w, ${it.src}-1800.jpg 1800w${it.xl ? `, ${it.src}-2600.jpg 2600w` : ""}" sizes="${big ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 50vw, 280px"}" loading="lazy" decoding="async" alt="${it.title}${it.dir ? ", " + it.dir : ""}"${big ? ` style="aspect-ratio:${(it.w / it.h).toFixed(4)}"` : (it.h / it.w > 1.32 ? ' class="is-top"' : "")}>
        <span class="gp-zoom__i" aria-hidden="true">+</span></button>
        ${opts.caps === false ? "" : `<figcaption>${it.title}${opts.dir && it.dir ? `<span>${it.dir}</span>` : ""}</figcaption>`}</figure>`;
    return (feat.length ? `<div class="gp-moods">${feat.map((it, i) => fig(it, i, true)).join("")}</div>` : "")
      + (rest.length ? `<div class="gp-grid">${rest.map((it, i) => fig(it, feat.length + i, false)).join("")}</div>` : "");
  }
  const band = (title, sub = "", act = "", img = "") => `<section class="gp-band gp-band--page" data-tone="dark">${img}
      <div class="gp-wrap gp-band__in gp-band__row"><div><h1 class="gp-ptitle">${title}</h1>${sub ? `<p class="gp-band__sub">${sub}</p>` : ""}</div>${act ? `<div class="gp-band__act">${act}</div>` : ""}</div></section>`;
  const PV_BTN = `<button class="gp-btn gp-btn--blue gp-btn--pv" data-brand-preview><b>Brand Preview ${ARROW}</b><small>Compare colors and fonts</small></button>`;
  const head = (kicker, title, lede, cls = "") => `<header class="gp-head ${cls} gp-reveal">${kicker ? `<p class="gp-kicker">${kicker}</p>` : ""}<h2 class="gp-h2">${title}</h2>${lede ? `<p class="gp-lede">${lede}</p>` : ""}</header>`;

  /* ---------- Chapters ---------- */
  const CH = [];
  CH.push({ id: "cover", label: "Overview", group: "Overview", render: cover });
  CH.push({ id: "foundation", label: "Brand Foundation", group: "01 Brand Foundation", render: foundation });
  CH.push({ id: "colors", label: "Color Directions", group: "02 Color Exploration", render: colors });
  D.forEach((d) => CH.push({ id: "d-" + d.id, label: d.num + " " + d.name, group: "02 Color Exploration", sub: true, dir: d, render: () => direction(d) }));
  CH.push({ id: "applications", label: "Visual Applications", group: "03 Visual Applications", render: applications });
  CH.push({ id: "typography", label: "Typography Exploration", group: "04 Typography Exploration", render: typography });
  CH.push({ id: "website", label: "Website Preview", group: "05 Website Preview", render: website });
  CH.push({ id: "feedback", label: "Client Feedback", group: "06 Client Feedback", render: feedback });

  // Overview dashboard: every direction and section one click away
  function cover() {
    const secs = [["foundation", "01", "Brand Foundation", "Purpose, continuity and creative direction"],
      ["applications", "03", "Visual Applications", "All applications, filtered by direction and type"],
      ["typography", "04", "Typography Exploration", "Three systems and the side-by-side comparison"],
      ["website", "05", "Interactive Website Preview", "Any color direction with any typography"],
      ["feedback", "06", "Client Feedback", "Preferred colors, typography and comments"]];
    return `<section class="gp-home" data-tone="dark">
      <img class="gp-home__img" src="assets/photos/editorial/hero-glass-facade-2600.jpg" alt="" fetchpriority="high">
      <div class="gp-home__veil"></div>
      <div class="gp-wrap gp-home__in">
        <header class="gp-home__head gp-rise">
          <div><p class="gp-kicker">Prepared by Roth Integrated Marketing <span>|</span> December 2026</p>
          <h1 class="gp-home__title">Brand Color &amp; Typography Exploration</h1></div>
          <p class="gp-home__sub">One established identity. Nine creative directions. Select a direction to review its palette, mood boards and applications.</p>
        </header>
        <p class="gp-home__label gp-rise">02 &nbsp; Color Directions</p>
        <div class="gp-home__grid gp-rise">${D.map((d) => `<a class="gp-dcard" href="#d-${d.id}" style="--d-acc:${d.spec.a[0]}">
          <span class="gp-dcard__sw" aria-hidden="true">${d.sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span>
          <span class="gp-dcard__t"><span class="gp-dcard__n">${d.num}</span><b>${d.name}</b><em>${d.tag}</em></span><span class="gp-dcard__go">${ARROW}</span></a>`).join("")}</div>
        <nav class="gp-home__secs gp-rise" aria-label="Presentation sections">${secs.map(([id, n, l, s]) => `<a href="#${id}"><span>${n}</span><b>${l}</b><em>${s}</em></a>`).join("")}</nav>
      </div>
    </section>`;
  }

  function foundation() {
    const cur = CURRENT.sw;
    return `${band("Brand Foundation", "Evolution without losing identity. The established blue identity stays the anchor while color, tone and typography evolve around it.", "", `<img class="gp-band__img" src="${U("1604173413099-cd2b0493bb7c", 2400)}" alt="" loading="lazy">`)}
    <section class="gp-sec gp-sec--paper">
      <div class="gp-wrap gp-split">
        <div class="gp-reveal">
          <p class="gp-kicker">An Established Identity</p>
          <h3 class="gp-h3">The existing logo remains the anchor of the visual identity.</h3>
          <p class="gp-body">Logo artwork remains unchanged in every direction. Color and typography evolve around it, so recognition built over years of property marketing carries forward.</p>
          <p class="gp-note">Final color and typography decisions will follow client review.</p>
        </div>
        <div class="gp-logos gp-reveal">
          <figure class="gp-logo-card gp-logo-card--light"><img src="assets/brand/hires-horizontal-positive.png" alt="Guggenheim Commercial Real Estate Group primary logo" loading="lazy"><figcaption><b>Primary Logo</b>Use the full logo in neutral or brand-approved colors. Maintain clear space equal to the letter “L” height on all sides.</figcaption></figure>
          <figure class="gp-logo-card gp-logo-card--dark"><img src="assets/brand/hires-horizontal-reversed.png" alt="Guggenheim primary logo, reversed" loading="lazy"><figcaption><b>Reversed</b>For deep blue backgrounds and photography.</figcaption></figure>
          <figure class="gp-logo-card gp-logo-card--mark"><img src="assets/brand/hires-mark-positive.png" alt="Guggenheim G emblem" loading="lazy"><figcaption><b>Secondary Logo</b>Use the alternate mark for compact placements or social media icons.</figcaption></figure>
        </div>
      </div>
    </section>
    <section class="gp-sec">
      <div class="gp-wrap">
        ${head("Purpose", "More Depth. Greater Flexibility.", "A visual system designed for the next generation of commercial real estate marketing.")}
        <div class="gp-three gp-reveal">
          <a class="gp-pillar" href="#colors"><span>01</span><b>Color</b><p>Explore nine distinct expressions of the existing identity, from tonal blues to warm and mineral accents.</p></a>
          <a class="gp-pillar" href="#typography"><span>02</span><b>Typography</b><p>Compare three systems for editorial impact, information and everyday legibility.</p></a>
          <a class="gp-pillar" href="#applications"><span>03</span><b>Application</b><p>Evaluate the system across property listings, maps, brochures, signage, digital interfaces and corporate materials.</p></a>
        </div>
      </div>
    </section>
    <section class="gp-sec gp-sec--paper">
      <div class="gp-wrap gp-split">
        <div class="gp-reveal">
          <p class="gp-kicker">Continuity</p>
          <h3 class="gp-h3">Every direction is blue-led.</h3>
          <p class="gp-body">Each palette keeps a deep blue foundation, so the identity stays recognizable whichever direction is chosen. Accents mark highlights, available space, map markers and calls to action, never large backgrounds.</p>
          <div class="gp-ratio" aria-label="Color distribution"><span style="flex:60">60% <em>Blue foundation and neutrals</em></span><span style="flex:30">30% <em>Supporting blues</em></span><span style="flex:10">10% <em>Accent</em></span></div>
        </div>
        <div class="gp-reveal">
          <p class="gp-kicker">Current Guggenheim Color Palette, for Reference</p>
          <div class="gp-chips">${cur.map((c) => `<button class="gp-chip" data-copy="${c}" style="background:${c};color:${ink(c)}"><span>${c}</span></button>`).join("")}</div>
          <p class="gp-note">Website palette references for comparison; no new direction is client-approved.</p>
        </div>
      </div>
    </section>
    <section class="gp-sec">
      <div class="gp-wrap gp-split">
        <div class="gp-reveal">
          <p class="gp-kicker">Visual Direction</p>
          <h3 class="gp-h3">Imagery Style</h3>
          <p class="gp-body">Photography should feel contemporary, architectural and refined, with cool, neutral undertones, crisp whites, rich blacks and intentional contrast. Use high-resolution imagery that emphasizes architectural detail, clean lines, material textures, natural light and dimensional depth. Maintain authentic colors and realistic finishes, avoiding excessive saturation, heavy filters or overly processed effects.</p>
          <p class="gp-body">The overall aesthetic should convey sophistication, credibility and a modern commercial real estate perspective.</p>
        </div>
        <ul class="gp-list gp-reveal"><li>Cool, neutral color temperatures</li><li>Clean whites and rich blacks</li><li>Defined contrast and natural shadows</li><li>Contemporary architectural perspectives</li><li>Authentic materials and textures</li><li>Sharp, high-resolution photography</li><li>Natural color accuracy</li><li>Minimal visual clutter</li></ul>
      </div>
    </section>
    ${nextBlock("foundation")}`;
  }

  function colors() {
    return `${band("Color Directions", "", PV_BTN)}
    <section class="gp-sec gp-sec--deep">
      <div class="gp-wrap"><div class="gp-tiles">${D.map((d) => `<a class="gp-tile gp-reveal" href="#d-${d.id}" style="--d-deep:${d.spec.p[0]};--d-acc:${d.spec.a[0]}">
        <span class="gp-tile__img"><img src="${photo(d.photo, 900)}" alt="" loading="lazy"></span>
        <span class="gp-tile__body"><span class="gp-tile__num">${d.num}</span><b>${d.name}</b><em>${d.tag}</em>${strip(d.sw)}</span></a>`).join("")}</div></div>
    </section>
    ${nextBlock("colors")}`;
  }

  function swatchCard(d, c, role) {
    return `<button class="gp-sw" data-copy="${c}" style="--c:${c};--t:${ink(c)}" aria-label="${d.names[c] || c} ${c}, copy hex value"><span class="gp-sw__c"><em>${role}</em></span><span class="gp-sw__t"><b>${d.names[c] || ""}</b><code>${c}</code></span></button>`;
  }

  function direction(d) {
    const it = items(d.id).map((x) => ({ ...x, dir: d.name }));
    const moods = it.filter((x) => x.kind === "mood");
    const industry = it.filter((x) => ["board", "concept", "canva"].includes(x.kind) && ["brochures", "siteplans", "signage", "digital", "collateral"].includes(x.cat))
      .sort((a, b) => ORDER.indexOf(a.cat) - ORDER.indexOf(b.cat) || (a.kind === "board" ? -1 : 1));
    const web = it.filter((x) => x.cat === "website").sort((a, b) => (a.kind === "canva" ? -1 : 1) - (b.kind === "canva" ? -1 : 1));
    const brand = [...it.filter((x) => x.cat === "brandboard"), ...it.filter((x) => x.kind === "board" && x.cat === "stationery"), ...it.filter((x) => x.kind === "mockup")];
    const groups = [["Primary", d.spec.p], ["Secondary", d.spec.s], ["Accent", d.spec.a], ["Neutral", d.spec.n]];
    const fb = store.get("dir", {})[d.id] || {};
    const vars = `--d-deep:${d.spec.p[0]};--d-rich:${d.spec.p[1]};--d-acc:${d.spec.a[0]};--d-acc2:${d.spec.a[1] || d.spec.s[d.spec.s.length - 1]};--d-paper:${d.spec.n[d.spec.n.length - 1]};--d-mist:${d.spec.n[0]};--d-acc-ink:${ink(d.spec.a[0])}`;
    return `<div class="gp-dir" style="${vars}">
    <section class="gp-dban" data-tone="dark">
      <img class="gp-dban__img" src="${photo(d.photo, 2200)}"${srcset(d.photo)} alt="${d.photo.alt}">
      <div class="gp-dban__veil"></div>
      <div class="gp-wrap gp-dban__in">
        <div class="gp-rise"><p class="gp-kicker">Color Direction ${d.num} <span>of 09</span></p>
        <h1 class="gp-dban__h">${d.name.replace(" & ", " <span class='amp'>&amp;</span> ")}</h1>
        <p class="gp-dban__tag">${d.tag}</p></div>
        <p class="gp-dban__desc gp-rise">${d.desc}</p>
      </div>
    </section>
    ${moods.length ? `<section class="gp-sec gp-sec--ddeep gp-sec--mood gp-sec--first" id="mood-${d.id}" data-tone="dark"><div class="gp-wrap">
      ${head("", "Mood Boards", "", "gp-head--row")}
      ${gallery(moods)}</div></section>` : ""}
    <section class="gp-sec gp-sec--dpaper${moods.length ? "" : " gp-sec--first"}" id="palette-${d.id}">
      <div class="gp-wrap">
        ${head(d.sys, "Color Palette", "Select a swatch to copy its color code.", "gp-head--row")}
        <div class="gp-groups gp-reveal">${groups.map(([g, list]) => `<div class="gp-group gp-group--${g.toLowerCase()}" style="--n:${list.length}"><p class="gp-group__h">${g}</p><div class="gp-group__sw">${list.map((c) => swatchCard(d, c, g)).join("")}</div></div>`).join("")}</div>
      </div>
    </section>
    <section class="gp-sec gp-sec--dpaper gp-sec--use" id="usage-${d.id}"><div class="gp-wrap">
        <div class="gp-usage gp-reveal">
          <div><p class="gp-kicker">Primary Colors</p><p>Use these colors for dominant design elements, website interfaces, headlines, key messaging and prominent brand applications.</p></div>
          <div><p class="gp-kicker">Secondary Colors</p><p>Use complementary tones for backgrounds, supporting graphics, maps, property information and subtle accents that reinforce the primary brand identity.</p></div>
          <div><p class="gp-kicker">Accent</p><p>Highlights, available space, map markers, rules and calls to action. Roughly 10% of any layout, never a large background.</p></div>
        </div>
        <div class="gp-ratio gp-ratio--dir gp-reveal" aria-label="Recommended color proportion">
          <span style="flex:60;background:${d.spec.p[0]};color:#fff">60% <em>Foundation: ${d.names[d.spec.p[0]]}, ${d.names[d.spec.n[0]]}</em></span>
          <span style="flex:30;background:${d.spec.s[0]};color:${ink(d.spec.s[0])}">30% <em>Supporting</em></span>
          <span style="flex:10;background:${d.spec.a[0]};color:${ink(d.spec.a[0])}">10%</span>
        </div>
        <blockquote class="gp-principle gp-reveal"><p class="gp-kicker">Application Principle</p><p>${d.rule}</p></blockquote>
    </div></section>
    <section class="gp-sec" id="industry-${d.id}"><div class="gp-wrap">
      ${head("", "Commercial Real Estate Applications", "Figures come from Guggenheim listing materials.", "gp-head--row")}
      ${gallery(industry)}</div></section>
    <section class="gp-sec gp-sec--dmist" id="web-${d.id}"><div class="gp-wrap">
      ${head("", "Website", "", "gp-head--row")}
      ${gallery(web)}
      <div class="gp-inline-cta gp-reveal gp-btns"><button class="gp-btn gp-btn--blue" data-site="${d.id}">Preview Website ${ARROW}</button><button class="gp-btn gp-btn--ghost-dk" data-brand-preview="${d.id}">Brand Preview</button></div>
    </div></section>
    <section class="gp-sec" id="brand-${d.id}"><div class="gp-wrap">
      ${head("", "Branding and Marketing Mockups", "", "gp-head--row")}
      ${gallery(brand)}</div></section>
    ${nextBlock("d-" + d.id)}
    </div>`;
  }

  function applications() {
    return `${band("Visual Applications", "", PV_BTN)}
    <section class="gp-sec">
      <div class="gp-wrap">
        <div class="gp-filters gp-reveal">
          <div class="gp-filter" role="group" aria-label="Color direction" id="apDir">
            <button data-dir="all" aria-pressed="true">All Directions</button>
            ${D.map((d) => `<button data-dir="${d.id}" aria-pressed="false" title="${d.name}"><i style="background:linear-gradient(90deg,${d.spec.p[0]} 0 50%,${d.spec.a[0]} 50%)"></i>${d.num}<span> ${d.name}</span></button>`).join("")}
          </div>
          <div class="gp-filter gp-filter--cats" role="group" aria-label="Application type" id="apCat">
            ${CATS.map(([k, l], i) => `<button data-cat="${k}" aria-pressed="${k === "signage"}">${l}</button>`).join("")}
          </div>
        </div>
        <p class="gp-count" id="apCount" aria-live="polite"></p>
        <div id="apGrid"></div>
      </div>
    </section>
    `;
  }

  function renderApps() {
    const dir = $("#apDir [aria-pressed=true]").dataset.dir, cat = $("#apCat [aria-pressed=true]").dataset.cat;
    let list = [];
    D.forEach((d) => { if (dir === "all" || dir === d.id) list.push(...items(d.id).map((x) => ({ ...x, dir: d.name, _o: D.indexOf(d) }))); });
    list = list.filter((x) => x.kind !== "mood" && (cat === "all" || x.cat === cat));
    list.sort((a, b) => ORDER.indexOf(a.cat) - ORDER.indexOf(b.cat) || a.title.localeCompare(b.title) || a._o - b._o);
    $("#apCount").textContent = `${list.length} ${list.length === 1 ? "image" : "images"} · ${cat === "all" ? "All applications" : CATNAME[cat]} · ${dir === "all" ? "All directions" : dirOf(dir).num + " " + dirOf(dir).name}`;
    $("#apGrid").innerHTML = list.length ? gallery(list, { dir: true }) : `<p class="gp-empty">No ${CATNAME[cat].toLowerCase()} in this direction yet. Choose another direction or application type.</p>`;
    reveal($("#apGrid"));
  }

  function typography() {
    const spec = (t) => `<article class="gp-type gp-reveal" data-type="${t.id}">
      <header><span class="gp-type__num">${t.num}</span><h3>${t.name}</h3><p class="gp-type__faces">${t.faces}</p><p class="gp-type__words">${t.words}</p></header>
      <div class="gp-type__card">
        <p class="t-eyebrow">Commercial Real Estate <span>|</span> Northeast Ohio</p>
        <p class="t-head"><span>Local Expertise</span><b>Exceptional Perspective</b></p>
        <p class="t-body">Explore commercial real estate opportunities across Northeast Ohio. Find property information, available spaces and the team representing each listing.</p>
        <p class="t-fig"><b>12,500</b> SF <em>Illustrative availability figure</em></p>
        <p class="t-btns"><span class="t-btn">Talk to a Broker</span><span class="t-btn t-btn--o">For Lease</span></p>
      </div>
      <div class="gp-type__aa" aria-hidden="true"><span class="t-aa1">Aa</span><span class="t-aa2">Aa</span></div>
      <p class="gp-body">${t.use}</p>
      <button class="gp-btn gp-btn--blue" data-site-type="${t.id}">Preview Website ${ARROW}</button>
    </article>`;
    return `${band("Typography Exploration", "", `<button class="gp-btn gp-btn--blue" data-frame="typography">See Typography Comparison ${ARROW}</button>`)}
    <section class="gp-sec gp-sec--paper"><div class="gp-wrap"><div class="gp-types">${TYPES.map(spec).join("")}</div></div></section>
    `;
  }

  function website() {
    const all = [...D, CURRENT];
    return `${band("Website Preview")}
    <section class="gp-sec">
      <div class="gp-wrap">
        <div class="gp-launch gp-reveal" id="wsLaunch">
          <div><p class="gp-ctl-lab">1. Choose a Color Direction</p><div class="gp-filter gp-filter--sw" role="group" aria-label="Color direction" id="wsDir">${all.map((d, i) => `<button data-dir="${d.id}" aria-pressed="${i === 0}" title="${d.name}">${strip(d.sw.slice(0, 5))}<span>${d.num ? d.num + " " : ""}${d.name}</span></button>`).join("")}</div></div>
          <div><p class="gp-ctl-lab">2. Choose Fonts</p><div class="gp-pills" role="group" aria-label="Typography" id="wsType">${TYPES.map((t, i) => `<button data-type="${t.id}" aria-pressed="${i === 0}">${t.num} ${t.name}</button>`).join("")}</div></div>
          <div class="gp-btns"><a class="gp-btn gp-btn--blue" id="wsGo" target="_blank" rel="noopener">Preview Website ${ARROW}</a><button class="gp-btn gp-btn--ghost-dk" id="wsStudio">Brand Preview</button></div>
        </div>
        <div class="gp-device gp-reveal"><div class="gp-device__bar"><i></i><i></i><i></i><span id="wsUrl"></span></div><iframe id="wsFrame" title="Website preview" loading="lazy"></iframe></div>
      </div>
    </section>
    ${nextBlock("website")}`;
  }

  function feedback() {
    const st = store.get("fb", {});
    return `${band("Client Feedback")}
    <section class="gp-sec gp-sec--paper"><div class="gp-wrap gp-fb">
      <div class="gp-fb__block gp-reveal"><p class="gp-kicker">01 &nbsp; Color Directions</p>
        <div class="gp-fb__dirs" id="fbDirs">${D.map((d) => `<div class="gp-fb__dir" data-dir="${d.id}">${strip(d.sw)}<a href="#d-${d.id}"><b>${d.num}</b> ${d.name}</a>
          <div class="gp-rate gp-rate--sm" role="group" aria-label="Rate ${d.name}">${[["preferred", "Preferred"], ["consider", "Consider"], ["no", "Not for Us"]].map(([v, l]) => `<button data-rate="${v}">${l}</button>`).join("")}</div></div>`).join("")}</div>
      </div>
      <div class="gp-fb__block gp-reveal"><p class="gp-kicker">02 &nbsp; Typography</p>
        <div class="gp-fb__types" role="radiogroup" aria-label="Preferred typography">${[...TYPES, { id: "undecided", num: "", name: "Undecided", faces: "Show me more combinations" }].map((t) => `<label class="gp-fb__type"><input type="radio" name="fbType" value="${t.id}"${st.type === t.id ? " checked" : ""}><span><b>${t.num ? t.num + " " : ""}${t.name}</b><em>${t.faces}</em></span></label>`).join("")}</div>
      </div>
      <div class="gp-fb__block gp-reveal"><p class="gp-kicker">03 &nbsp; Comments</p>
        <label class="gp-field"><span>Your name</span><input type="text" id="fbName" autocomplete="name" maxlength="100" value="${(st.name || "").replace(/"/g, "&quot;")}"></label>${HONEY("fbBot")}
        <label class="gp-field"><span>Additional comments</span><textarea id="fbNote" rows="5" maxlength="3000" placeholder="Combinations to explore, colors to adjust, applications to see next">${(st.note || "").replace(/</g, "&lt;")}</textarea></label>
      </div>
      <div class="gp-fb__block gp-fb__send gp-reveal">
        <div class="gp-fb__summary" id="fbSummary"></div>
        <div class="gp-btns"><button class="gp-btn gp-btn--blue gp-fbm__submit" id="fbSubmit">Submit Feedback ${ARROW}</button><button class="gp-btn gp-btn--ghost-dk" id="fbCopy">Copy Feedback</button><button class="gp-btn gp-btn--ghost-dk" id="fbSave">Download Feedback</button></div>
        <p class="gp-fb__state" id="fbState" role="status" hidden><i aria-hidden="true"></i><span></span></p>
        <p class="gp-note">Submit Feedback sends your name, color direction ratings, typography choice and comments to the project team in one message. You can submit again at any time to add to it.</p>
      </div>
    </div></section>
    <section class="gp-sec"><div class="gp-wrap">
      ${head("Next Steps", "From Exploration to Identity")}
      <ol class="gp-steps gp-reveal">
        <li><b>Select preferred color directions</b><span>Narrow the exploration to the strongest options and refine supporting tones.</span></li>
        <li><b>Select typography</b><span>Confirm a primary and secondary typeface system across digital and print.</span></li>
        <li><b>Refine the website prototype</b><span>Review navigation, property search, broker profiles, copy and photography.</span></li>
        <li><b>Finalize brand applications</b><span>Develop the approved visual system across marketing and corporate materials.</span></li>
      </ol>
    </div></section>
    <section class="gp-hero gp-hero--end" data-tone="dark">
      <img class="gp-hero__img" src="${U("1585231645197-67fdd27fcf21", 2200)}" alt="" loading="lazy"><div class="gp-hero__veil"></div>
      <div class="gp-hero__in gp-wrap"><p class="gp-kicker">Guggenheim Commercial Real Estate Group</p><h2 class="gp-h1 gp-h1--end"><span>Honor the Legacy.</span><span>Elevate the Experience.</span></h2>
      <div class="gp-btns"><a class="gp-btn gp-btn--light" href="#cover">Back to Overview</a></div>
      <p class="gp-credits">Photography: Guggenheim listing photography; supplied architectural stock; Unsplash (Kenrick Baksh, Ryunosuke Kikuno, Gary Ellis, Étienne Beauregard-Riverin, DJ Johnson, Mark Tryapichnikov, Tasha Kostyuk, the blowup). Mood boards include third-party creative references for inspiration only. Prepared by Roth Integrated Marketing, December 2026.</p></div>
    </section>`;
  }

  function nextBlock(id) { return ""; }
  function nextBlockOld(id) {
    const i = CH.findIndex((c) => c.id === id), n = CH[i + 1];
    if (!n) return "";
    const d = n.dir;
    return `<a class="gp-next" href="#${n.id}"${d ? ` style="--n-deep:${d.spec.p[0]};--n-acc:${d.spec.a[0]}"` : ""}><span class="gp-wrap"><span class="gp-kicker">Next</span><b>${n.label}</b>${d ? strip(d.sw) : ""}<span class="gp-next__arrow">${ARROW}</span></span></a>`;
  }

  /* ---------- Mount ---------- */
  const main = $("#gp-main");
  main.innerHTML = CH.map((c) => `<section class="gp-ch" id="${c.id}" data-ch="${c.id}" hidden aria-label="${c.label}">${c.render()}</section>`).join("");
  $("#gpMenuList").innerHTML = (() => {
    let html = "", g = "";
    CH.forEach((c) => {
      if (c.group !== g) { if (g) html += "</ul></div>"; g = c.group; html += `<div class="gp-menu__g"><p>${g}</p><ul>`; }
      html += `<li${c.sub ? ' class="sub"' : ""}><a href="#${c.id}">${c.dir ? strip(c.dir.sw) : ""}${c.sub ? c.label : (c.id === "colors" ? "All Nine Directions" : c.label)}</a></li>`;
    });
    return html + "</ul></div>";
  })();

  /* ---------- Routing ---------- */
  let cur = null;
  function go(hash, opts = {}) {
    const raw = (hash || "").replace(/^#/, "");
    const [id, sub] = raw.split("/");
    const c = CH.find((x) => x.id === id) || CH[0];
    const el = document.getElementById(c.id);
    if (cur !== c.id) {
      $$(".gp-ch").forEach((s) => { s.hidden = s !== el; s.classList.remove("is-on"); });
      cur = c.id;
      window.scrollTo(0, 0);
      requestAnimationFrame(() => { el.classList.add("is-on"); reveal(el); });
      const i = CH.indexOf(c);
      $("#gpProgress").style.width = ((i) / (CH.length - 1) * 100) + "%";
      $("#gpNow").textContent = c.label;
      document.body.classList.toggle("is-home", c.id === "cover");
      $$("#gpMenuList a").forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + c.id));
      document.title = (c.id === "cover" ? "" : c.label + " · ") + "Guggenheim · Brand Color & Typography Exploration";
      // previous/next: directions cycle through the nine directions, other pages step through the sections
      const ds = CH.filter((x) => x.dir), k = ds.indexOf(c);
      stepT = c.dir ? [ds[(k + ds.length - 1) % ds.length], ds[(k + 1) % ds.length]] : [CH[i - 1], CH[i + 1]];
      const kind = c.dir ? "Direction" : "Section";
      [["#gpPrev", stepT[0], "Previous"], ["#gpNext", stepT[1], "Next"]].forEach(([sel, t, w]) => {
        const b = $(sel); b.disabled = !t; $("b", b).textContent = `${w} ${kind}`;
        b.setAttribute("aria-label", t ? `${w} ${kind.toLowerCase()}: ${t.label}` : `${w} ${kind.toLowerCase()}`);
      });
      // page bar: page name, and section links on direction pages
      const sect = c.dir ? [["mood", "Mood Boards"], ["palette", "Palette"], ["usage", "Color Usage"], ["industry", "Applications"], ["web", "Website"], ["brand", "Branding"]].filter(([key]) => document.getElementById(key + "-" + c.dir.id)) : [];
      $("#gpPbarLinks").innerHTML = `<b class="gp-pbar__name">${c.dir ? `<span>${c.dir.num}</span> ${c.dir.name}` : c.label}</b>${sect.map(([key, l]) => `<button data-scroll="${key}-${c.dir.id}">${l}</button>`).join("")}`;
      if (c.id === "applications" && !$("#apGrid").innerHTML) renderApps();
      if (c.id === "website") syncSite(true);
      if (c.id === "feedback") syncFeedback();
      lastDir = c.dir ? c.dir.id : lastDir;
      if (!opts.noFocus) main.focus({ preventScroll: true });
    }
    if (sub) { const t = document.getElementById(sub + "-" + (c.dir ? c.dir.id : "")); if (t) setTimeout(() => t.scrollIntoView({ behavior: "smooth" }), 60); }
  }
  let stepT = [], lastDir = "";
  const step = (n) => { const t = stepT[n < 0 ? 0 : 1]; if (t) location.hash = t.id; };
  window.addEventListener("hashchange", () => go(location.hash));
  $("#gpPrev").addEventListener("click", () => step(-1));
  $("#gpNext").addEventListener("click", () => step(1));
  document.addEventListener("keydown", (e) => {
    if (!$("#gpLb").hidden || !$("#gpOv").hidden || !$("#gpFbm").hidden || !$("#gpMenu").hidden || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === "ArrowRight" || e.key === "PageDown" && e.altKey) step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  /* ---------- Menu ---------- */
  const menu = $("#gpMenu"), mbtn = $("#gpMenuBtn");
  const setMenu = (open) => { menu.hidden = !open; mbtn.setAttribute("aria-expanded", String(open)); document.body.classList.toggle("is-menu", open); if (open) $("a[aria-current]", menu)?.focus(); };
  mbtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a") || e.target === menu) setMenu(false); });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-open-menu]")) setMenu(true); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  /* ---------- Bar state ---------- */
  const bar = $("#gpBar");
  const onScroll = () => bar.classList.toggle("is-solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Reveal ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal(root) { $$(".gp-reveal:not(.is-in), .gp-fig:not(.is-in)", root).forEach((el) => (io ? io.observe(el) : el.classList.add("is-in"))); }

  /* ---------- Clicks: copy, scroll, presets, launch ---------- */
  const toast = (msg) => { const t = $("#gpToast"); t.textContent = msg; t.classList.add("is-on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("is-on"), 2200); };
  async function copyText(txt) { try { await navigator.clipboard.writeText(txt); return true; } catch (e) { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (x) {} ta.remove(); return ok; } }
  const siteURL = (theme, type, page = "index.html") => `${SITE}${page}?theme=${encodeURIComponent(theme)}&typo=${encodeURIComponent(type)}`;
  const studioURL = (theme, type) => `studio.html?theme=${encodeURIComponent(theme)}&typo=${encodeURIComponent(type)}`;
  function openFrame(title, url) {
    $("#gpOvTitle").textContent = title; $("#gpOvOpen").href = url; $("#gpOvFrame").src = url;
    $("#gpOv").hidden = false; document.body.classList.add("is-lock"); $("#gpOvClose").focus();
  }
  $("#gpOvClose").addEventListener("click", () => { $("#gpOv").hidden = true; $("#gpOvFrame").src = "about:blank"; document.body.classList.remove("is-lock"); });

  document.addEventListener("click", async (e) => {
    const cp = e.target.closest("[data-copy]");
    if (cp) { const ok = await copyText(cp.dataset.copy); toast(ok ? `Copied ${cp.dataset.copy}` : `Hex value ${cp.dataset.copy}`); return; }
    const sc = e.target.closest("[data-scroll]");
    if (sc) { e.preventDefault(); const t = document.getElementById(sc.dataset.scroll); if (t) t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
    const pr = e.target.closest("[data-preset]");
    if (pr) { const b = $(`#wsDir [data-dir="${pr.dataset.preset}"]`); if (b) press(b); }
    const pt = e.target.closest("[data-preset-type]");
    if (pt) { const b = $(`#wsType [data-type="${pt.dataset.presetType}"]`); if (b) press(b); }
    const pill = e.target.closest(".gp-pills button, .gp-filter button");
    if (pill) { press(pill); if (pill.closest("#apDir, #apCat")) renderApps(); if (pill.closest("#wsDir, #wsType")) syncSite(); return; }
    const st = e.target.closest("[data-site]");
    if (st) { window.open(siteURL(st.dataset.site, siteSel().type), "_blank", "noopener"); return; }
    const stt = e.target.closest("[data-site-type]");
    if (stt) { window.open(siteURL(siteSel().theme, stt.dataset.siteType), "_blank", "noopener"); return; }
    const bp = e.target.closest("[data-brand-preview], #gpBrandPv");
    if (bp) { brandPreview(bp.dataset.brandPreview); return; }
    const la = e.target.closest("[data-launch]");
    if (la) {
      const box = la.closest(".gp-preview"); const theme = box.dataset.dir; const type = $(".gp-pills [aria-pressed=true]", box)?.dataset.type || "precision";
      const name = (dirOf(theme) || CURRENT).name, tn = TYPES.find((t) => t.id === type).name;
      if (la.dataset.launch === "site") window.open(siteURL(theme, type), "_blank", "noopener");
      else openFrame(`Brand Preview · ${name} · ${tn}`, studioURL(theme, type));
      return;
    }
    const fr = e.target.closest("[data-frame='typography']");
    if (fr) { openFrame("Typography Comparison", SITE + "typography.html?intro=0"); return; }
    if (e.target.closest("#wsStudio")) { const { theme, type } = siteSel(); openFrame("Brand Preview · Compare Colors and Fonts", studioURL(theme, type)); return; }
    const z = e.target.closest(".gp-zoom");
    if (z) lbOpen(z.dataset.g, +z.dataset.i);
  });
  // Brand Preview: the live applications studio, opened in the direction being viewed
  function brandPreview(theme) {
    const t = theme || (CH.find((x) => x.id === cur) || {}).dir?.id || lastDir || siteSel().theme;
    openFrame("Brand Preview · Compare Colors and Fonts", studioURL(t, siteSel().type));
  }
  function press(b) { $$("button", b.parentElement).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }

  /* ---------- Website launcher ---------- */
  const siteSel = () => ({ theme: $("#wsDir [aria-pressed=true]").dataset.dir, type: $("#wsType [aria-pressed=true]").dataset.type });
  function syncSite(load) {
    const { theme, type } = siteSel(); const url = siteURL(theme, type);
    $("#wsGo").href = url; $("#wsUrl").textContent = `${(dirOf(theme) || CURRENT).name} · ${TYPES.find((t) => t.id === type).name}`;
    const f = $("#wsFrame"); if (load || f.dataset.url) { if (f.dataset.url !== url) { f.src = url; f.dataset.url = url; } }
  }

  /* ---------- Feedback ---------- */
  function dirFb() { return store.get("dir", {}); }
  function setDirFb(id, patch) { const all = dirFb(); all[id] = { ...(all[id] || {}), ...patch }; store.set("dir", all); }
  document.addEventListener("click", (e) => {
    const r = e.target.closest("[data-rate]"); if (!r) return;
    const box = r.closest("[data-dir]"); const id = box.dataset.dir; const was = r.getAttribute("aria-pressed") === "true";
    setDirFb(id, { rate: was ? "" : r.dataset.rate });
    $$(`[data-dir="${id}"] [data-rate]`).forEach((b) => b.setAttribute("aria-pressed", String(!was && b.dataset.rate === r.dataset.rate)));
    if (!was) toast(`${dirOf(id).name}: ${r.textContent}`);
    if (cur === "feedback") summary();
  });
  document.addEventListener("input", (e) => {
    if (e.target.matches("[data-note]")) setDirFb(e.target.closest("[data-dir]").dataset.dir, { note: e.target.value });
    if (e.target.matches("#fbNote, #fbName, [name=fbType]")) { saveFb(); summary(); }
  });
  document.addEventListener("change", (e) => { if (e.target.matches("[name=fbType]")) { saveFb(); summary(); } });
  function saveFb() { store.set("fb", { type: ($("[name=fbType]:checked") || {}).value || "", note: $("#fbNote").value, name: $("#fbName").value }); }
  function syncFeedback() { const fb = store.get("fb", {}); if ($("#fbNote")) { $("#fbNote").value = fb.note || ""; $("#fbName").value = fb.name || ""; $$("[name=fbType]").forEach((r) => (r.checked = r.value === fb.type)); } const all = dirFb(); $$("#fbDirs [data-dir]").forEach((row) => $$("[data-rate]", row).forEach((b) => b.setAttribute("aria-pressed", String((all[row.dataset.dir] || {}).rate === b.dataset.rate)))); summary(); }
  function text() {
    const all = dirFb(), fb = store.get("fb", {});
    const by = (v) => D.filter((d) => (all[d.id] || {}).rate === v).map((d) => `${d.num} ${d.name}`);
    const t = TYPES.find((x) => x.id === fb.type);
    const notes = D.filter((d) => (all[d.id] || {}).note).map((d) => `- ${d.num} ${d.name}: ${all[d.id].note.trim()}`);
    return [
      "Guggenheim Brand Color & Typography Exploration: Client Feedback",
      fb.name ? `From: ${fb.name}` : "",
      "",
      "PREFERRED COLOR DIRECTIONS", ...(by("preferred").length ? by("preferred").map((x) => "- " + x) : ["- None selected"]),
      "", "TO CONSIDER", ...(by("consider").length ? by("consider").map((x) => "- " + x) : ["- None selected"]),
      "", "NOT FOR US", ...(by("no").length ? by("no").map((x) => "- " + x) : ["- None selected"]),
      "", "TYPOGRAPHY", "- " + (t ? `${t.num} ${t.name} (${t.faces})` : fb.type === "undecided" ? "Undecided" : "Not selected"),
      ...(notes.length ? ["", "NOTES BY DIRECTION", ...notes] : []),
      "", "COMMENTS", fb.note && fb.note.trim() ? fb.note.trim() : "None",
    ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
  }
  function summary() {
    const all = dirFb(); const pref = D.filter((d) => (all[d.id] || {}).rate === "preferred");
    const fb = store.get("fb", {}); const t = TYPES.find((x) => x.id === fb.type);
    $("#fbSummary").innerHTML = `<p class="gp-kicker">Your Selection</p><p><b>${pref.length ? pref.map((d) => d.name).join(", ") : "No preferred color direction yet"}</b></p><p>${t ? t.num + " " + t.name : fb.type === "undecided" ? "Typography undecided" : "No typography selected yet"}</p>`;
  }
  // consolidated feedback: reviewer, every rated direction with its rating and notes, typography, comments
  const RATE_L = { preferred: "Preferred", consider: "Consider", no: "Not for Us" };
  function fbFields() {
    const all = dirFb(), fb = store.get("fb", {}), f = {};
    const rated = D.filter((d) => (all[d.id] || {}).rate || ((all[d.id] || {}).note || "").trim());
    if (!rated.length) f["Color directions"] = "None rated";
    rated.forEach((d) => { const x = all[d.id], n = (x.note || "").trim(); f[`Direction ${d.num} ${d.name}`] = `${RATE_L[x.rate] || "No rating"}${n ? "\nNotes: " + n : ""}`; });
    const t = TYPES.find((x) => x.id === fb.type);
    f["Typography"] = t ? `${t.num} ${t.name} (${t.faces})` : fb.type === "undecided" ? "Undecided" : "Not selected";
    f["Comments"] = (fb.note || "").trim() || "None";
    return f;
  }
  const THANKS = "Thank you! Your feedback has been submitted.";
  // returns { ok } | { fallback } | { error, field }
  async function submitFeedback(btn, bot) {
    const fb = store.get("fb", {}), name = (fb.name || "").trim(), all = dirFb();
    if (!name) return { error: "Please enter your name before submitting.", field: "name" };
    const any = D.some((d) => (all[d.id] || {}).rate || ((all[d.id] || {}).note || "").trim()) || (fb.note || "").trim() || fb.type;
    if (!any) return { error: "Please rate at least one color direction or add a comment before submitting." };
    if (!(window.FeedbackSend && FeedbackSend.isConfigured())) {
      location.href = `mailto:${FEEDBACK_TO}?subject=${encodeURIComponent("Guggenheim brand presentation feedback from " + name)}&body=${encodeURIComponent(text())}`;
      return { fallback: true };
    }
    const label = btn.innerHTML; btn.disabled = true; btn.textContent = "Submitting...";
    const r = await FeedbackSend.sendFeedback(name, fbFields(), { botcheck: bot && bot.checked });
    btn.disabled = false; btn.innerHTML = label;
    if (r.ok) { store.set("fbSent", new Date().toISOString()); return { ok: true }; }
    return { error: r.reason === "too-soon" ? "Your feedback was just submitted. Please wait a few seconds before submitting again." : r.reason === "network" ? "Your feedback could not be submitted. Please check your internet connection and try again. Your answers are still here." : "Your feedback could not be submitted. Please try again in a moment. Your answers are still here." };
  }
  const FALLBACK = "Your email app has opened with your feedback filled in. Press Send there to submit it.";
  document.addEventListener("click", async (e) => {
    const sb = e.target.closest("#fbSubmit");
    if (sb) {
      saveFb(); const r = await submitFeedback(sb, $("#fbBot")), st = $("#fbState");
      st.hidden = false; st.className = "gp-fb__state" + (r.ok ? " is-ok" : r.error ? " is-err" : "");
      $("span", st).textContent = r.ok ? THANKS : r.error || FALLBACK;
      if (r.field === "name") $("#fbName").focus();
      if (r.ok) toast(THANKS);
    }
    if (e.target.closest("#fbCopy")) { saveFb(); const ok = await copyText(text()); toast(ok ? "Feedback copied. Paste it into an email or message." : "Copy is not available in this browser. Use Download as Text."); }
    if (e.target.closest("#fbSave")) {
      saveFb(); const blob = new Blob([text()], { type: "text/plain" }); const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "Guggenheim brand feedback.txt"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      toast("Feedback downloaded as a text file.");
    }
  });

  /* ---------- Feedback modal ---------- */
  const fbm = $("#gpFbm"); let fbmLast = null;
  const RATES = [["preferred", "Preferred"], ["consider", "Consider"], ["no", "Not for Us"]];
  const nameField = () => `<label class="gp-field"><span>Your name</span><input type="text" id="mfName" autocomplete="name" maxlength="100" value="${(store.get("fb", {}).name || "").replace(/"/g, "&quot;")}"></label>${HONEY("mfBot")}`;
  function fbmOpen(showAll) {
    const c = CH.find((x) => x.id === cur) || {}, d = showAll === true ? null : c.dir, all = dirFb();
    $("#gpFbmMsg").hidden = true; $("#gpFbmSubmit").hidden = false; $("#gpFbmFinish").hidden = true; $("#gpFbmAll").hidden = !d;
    if (d) {
      const others = D.filter((x) => x.id !== d.id && (all[x.id] || {}).rate).length;
      const f = all[d.id] || {};
      $("#gpFbmTitle").textContent = `Feedback: ${d.num} ${d.name}`;
      $("#gpFbmBody").innerHTML = `<div class="gp-fbm__dir" data-dir="${d.id}">${strip(d.sw)}
        <p class="gp-fbm__q">How does ${d.name} feel for Guggenheim?</p>
        <div class="gp-rate" role="group" aria-label="Rate ${d.name}">${RATES.map(([v, l]) => `<button data-rate="${v}" aria-pressed="${f.rate === v}">${l}</button>`).join("")}</div>
        <label class="gp-field"><span>Notes on this direction (optional)</span><textarea rows="4" data-note maxlength="3000" placeholder="What works, what you would change">${f.note ? f.note.replace(/</g, "&lt;") : ""}</textarea></label>
        ${nameField()}
        ${others ? `<p class="gp-fbm__also">Your submission also includes your ratings for ${others} other direction${others > 1 ? "s" : ""}.</p>` : ""}</div>`;
    } else {
      const fb = store.get("fb", {});
      $("#gpFbmTitle").textContent = "Give Feedback";
      $("#gpFbmBody").innerHTML = `<p class="gp-fbm__q">Color directions</p>
        <div class="gp-fb__dirs gp-fbm__dirs">${D.map((x) => `<div class="gp-fb__dir" data-dir="${x.id}">${strip(x.sw)}<span><b>${x.num}</b> ${x.name}</span>
          <div class="gp-rate gp-rate--sm" role="group" aria-label="Rate ${x.name}">${RATES.map(([v, l]) => `<button data-rate="${v}" aria-pressed="${(all[x.id] || {}).rate === v}">${l}</button>`).join("")}</div></div>`).join("")}</div>
        <p class="gp-fbm__q">Typography</p>
        <div class="gp-fb__types gp-fbm__types" role="radiogroup" aria-label="Preferred typography">${[...TYPES, { id: "undecided", num: "", name: "Undecided", faces: "Show me more combinations" }].map((t) => `<label class="gp-fb__type"><input type="radio" name="mfType" value="${t.id}"${fb.type === t.id ? " checked" : ""}><span><b>${t.num ? t.num + " " : ""}${t.name}</b><em>${t.faces}</em></span></label>`).join("")}</div>
        <label class="gp-field"><span>Comments (optional)</span><textarea id="mfNote" rows="3" maxlength="3000">${(fb.note || "").replace(/</g, "&lt;")}</textarea></label>
        ${nameField()}`;
    }
    fbmLast = document.activeElement; fbm.hidden = false; document.body.classList.add("is-lock");
    $("#gpFbmClose").focus();
  }
  function fbmClose() { fbm.hidden = true; document.body.classList.remove("is-lock"); if (cur === "feedback") syncFeedback(); if (fbmLast) fbmLast.focus(); }
  const fbmSave = () => { const fb = store.get("fb", {}); store.set("fb", { ...fb, type: ($("[name=mfType]:checked") || {}).value || fb.type || "", note: $("#mfNote") ? $("#mfNote").value : fb.note, name: $("#mfName") ? $("#mfName").value : fb.name }); };
  $("#gpFbBtn").addEventListener("click", () => fbmOpen());
  $("#gpFbmClose").addEventListener("click", fbmClose);
  $("#gpFbmFinish").addEventListener("click", fbmClose);
  $("#gpFbmAll").addEventListener("click", () => { fbmSave(); fbmOpen(true); });
  $("#gpFbmSubmit").addEventListener("click", async (e) => {
    fbmSave(); const r = await submitFeedback(e.currentTarget, $("#mfBot")), msg = $("#gpFbmMsg");
    if (r.ok) {
      $("#gpFbmBody").innerHTML = `<div class="gp-fbm__done"><i aria-hidden="true">&#10003;</i><p>${THANKS}</p></div>`;
      msg.hidden = true; $("#gpFbmSubmit").hidden = true; $("#gpFbmAll").hidden = true; $("#gpFbmFinish").hidden = false; $("#gpFbmFinish").focus();
      return;
    }
    msg.hidden = false; msg.classList.toggle("is-info", !r.error); msg.textContent = r.error || FALLBACK;
    if (r.field === "name") $("#mfName").focus();
  });
  fbm.addEventListener("click", (e) => { if (e.target === fbm) fbmClose(); });
  fbm.addEventListener("input", (e) => { if (e.target.matches("#mfNote, #mfName, [name=mfType]")) fbmSave(); });
  fbm.addEventListener("change", (e) => { if (e.target.matches("[name=mfType]")) fbmSave(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !fbm.hidden) fbmClose(); });

  /* ---------- Lightbox ---------- */
  const lb = $("#gpLb"), lbImg = $("#gpLbImg"), lbStage = $("#gpLbStage");
  let lbList = [], lbI = 0, lbLast = null;
  function lbShow() {
    const it = lbList[lbI];
    lb.classList.remove("is-zoom"); $("#gpLbZoom").textContent = "Zoom";
    lbImg.classList.add("is-loading"); lbImg.src = it.src + "-760.jpg";
    const hi = new Image(); hi.onload = () => { if (lbList[lbI] === it) { lbImg.src = hi.src; lbImg.classList.remove("is-loading"); } }; hi.src = it.src + (it.xl && (window.innerWidth * (window.devicePixelRatio || 1) > 1800 || lb.classList.contains("is-zoom")) ? "-2600.jpg" : "-1800.jpg");
    lbImg.alt = it.title; $("#gpLbTitle").textContent = it.title; $("#gpLbMeta").textContent = it.dir || "";
    $("#gpLbCount").textContent = `${lbI + 1} / ${lbList.length}`;
    $("#gpLbPrev").disabled = lbList.length < 2; $("#gpLbNext").disabled = lbList.length < 2;
  }
  function lbOpen(g, i) { lbList = GAL[g] || []; lbI = i; lbLast = document.activeElement; lb.hidden = false; document.body.classList.add("is-lock"); lbShow(); $("#gpLbClose").focus(); }
  function lbClose() { lb.hidden = true; lbImg.src = ""; document.body.classList.remove("is-lock"); if (lbLast) lbLast.focus(); }
  const lbStep = (n) => { lbI = (lbI + n + lbList.length) % lbList.length; lbShow(); };
  $("#gpLbClose").addEventListener("click", lbClose);
  $("#gpLbX").addEventListener("click", lbClose);
  $("#gpLbPrev").addEventListener("click", () => lbStep(-1));
  $("#gpLbNext").addEventListener("click", () => lbStep(1));
  function toggleZoom(ev) {
    const on = !lb.classList.contains("is-zoom");
    const r = lbImg.getBoundingClientRect(); const fx = ev ? (ev.clientX - r.left) / r.width : .5, fy = ev ? (ev.clientY - r.top) / r.height : .5;
    lb.classList.toggle("is-zoom", on); $("#gpLbZoom").textContent = on ? "Fit to Screen" : "Zoom";
    const it = lbList[lbI];
    if (on && it && it.xl && !/-2600\.jpg$/.test(lbImg.src)) { const hi = new Image(); hi.onload = () => { if (lbList[lbI] === it) lbImg.src = hi.src; }; hi.src = it.src + "-2600.jpg"; }
    if (on) requestAnimationFrame(() => { lbStage.scrollLeft = fx * lbStage.scrollWidth - lbStage.clientWidth / 2; lbStage.scrollTop = fy * lbStage.scrollHeight - lbStage.clientHeight / 2; });
  }
  $("#gpLbZoom").addEventListener("click", () => toggleZoom());
  lbImg.addEventListener("click", (e) => toggleZoom(e));
  lbStage.addEventListener("click", (e) => { if (e.target === lbStage && !lb.classList.contains("is-zoom")) lbClose(); });
  // drag to pan when zoomed
  let drag = null;
  lbStage.addEventListener("pointerdown", (e) => { if (lb.classList.contains("is-zoom") && e.pointerType === "mouse") { drag = { x: e.clientX, y: e.clientY, l: lbStage.scrollLeft, t: lbStage.scrollTop, moved: false }; } });
  window.addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; lbStage.scrollLeft = drag.l - dx; lbStage.scrollTop = drag.t - dy; });
  window.addEventListener("pointerup", () => { if (drag && drag.moved) { lbImg.addEventListener("click", (e) => e.stopImmediatePropagation(), { capture: true, once: true }); } drag = null; });
  // swipe between images when not zoomed
  let sw = null;
  lbStage.addEventListener("touchstart", (e) => { if (!lb.classList.contains("is-zoom") && e.touches.length === 1) sw = e.touches[0].clientX; }, { passive: true });
  lbStage.addEventListener("touchend", (e) => { if (sw === null) return; const dx = e.changedTouches[0].clientX - sw; if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1); sw = null; });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) { if (e.key === "Escape") lbClose(); if (e.key === "ArrowRight") lbStep(1); if (e.key === "ArrowLeft") lbStep(-1); if (e.key === "Tab") { const f = $$("button:not(:disabled)", lb); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } }
    else if (!$("#gpOv").hidden && e.key === "Escape") $("#gpOvClose").click();
  });

  go(location.hash || "#cover", { noFocus: true });
})();
