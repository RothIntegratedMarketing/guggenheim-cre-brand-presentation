/* ==========================================================================
   Brand Applications Preview (internal).
   Every application is plain HTML/SVG styled only with design tokens, so the
   color selector (data-theme) and type selector (data-type) re-render all
   boards. Boards export to PNG with html-to-image.
   ========================================================================== */
(function () {
  const G = window.GCRE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  // Client presentation mode (present.html): no notes, no export, no demo
  // flags, and unverified fields (titles, office address, offering line,
  // dates, placeholder letters) are left out rather than shown as final.
  const PRESENT = document.body.classList.contains("pv");

  /* ---------- Content (sources noted) ---------- */
  // Forest Hills Shopping Center: Nov 12 2026 leasing brochure (pp. 1–8)
  const FH = {
    name: "Forest Hills Shopping Center",
    addr: "13520–13620 Euclid Ave", city: "Cleveland, OH 44112",
    range: "3,459 – 12,944 SF", total: "21,007 SF", gla: "66,515 SF",
    overview: "Forest Hills Shopping Center is a 66,515 SF neighborhood retail center strategically located at the signalized intersection of Euclid and Superior Avenues in East Cleveland. Featuring an established tenant mix, 207 parking spaces and more than 303,000 residents within five miles, the center offers 21,007 SF of retail availability across three spaces.",
    statement: "Three retail spaces for lease along Euclid Avenue between Superior Avenue and Forest Hills Boulevard.",
    highlights: [
      ["Established tenant mix", "Rainbow, Pizza Hut, Metro by T-Mobile and Shoe Time"],
      ["Signalized intersection", "Prominent frontage at Euclid and Superior Avenues"],
      ["Convenient access", "207 parking spaces and nearby public transit"],
      ["Dense trade area", "303,000+ residents and 126,000+ employees within five miles"]
    ],
    tenants: [
      ["13520-A", "Team T.U.F.F. Combat & Fitness", "3,295"], ["13520-B", "PLS Check Cashers", "2,232"],
      ["13534", "Former Foot Locker", "4,160"], ["13544", "Available", "4,604", 1], ["13546", "Space Cadet", "3,998"],
      ["13550", "Rainbow", "9,555"], ["13560", "The Standpoint", "4,000"], ["13570", "Metro by T-Mobile", "1,453"],
      ["13592-B", "Pizza Hut", "1,183"], ["13592-A", "Yoshi Hibachi", "782"], ["13598", "Available", "12,944", 1],
      ["13604", "Available", "3,459", 1], ["13612", "Shoe Time", "7,280"], ["13618", "Best Steak and Gyro", "7,540"]
    ],
    demo: [["Population", "15,730", "147,804", "303,279"], ["Households", "7,579", "68,390", "136,933"],
      ["Median HH income", "$52,005", "$77,127", "$83,192"], ["Employees", "3,113", "48,653", "126,144"]],
    points: [
      ["Established retail corridor", "Located at the signalized intersection of Euclid Avenue and Superior Avenue, with prominent commercial frontage and 207 surface parking spaces."],
      ["Regional employment access", "Conveniently positioned near University Circle, Cleveland Clinic and University Hospitals, connecting the center to major healthcare, educational and employment destinations."],
      ["Dense residential market", "More than 303,000 residents and 136,000 households within five miles, providing access to a substantial surrounding consumer market."]
    ],
    brokerIds: ["dean-august", "barry-rothschild", "steven-roth", "steve-hagen"],
    foot: "Forest Hills Shopping Center | 13520-13620 Euclid Ave Cleveland, OH 44112"
  };
  const brokers = FH.brokerIds.map((id) => G.getBroker(id)).filter(Boolean);
  const card = G.getBroker("steven-roth");
  const OFFICE = ["30775 Bainbridge Road, Suite 210", "Solon, Ohio 44139"]; // brochure footer; verify
  const URL = "guggenheiminc.com";
  const FC = G.getProperty("marketplace-at-four-corners");
  const LOGO = { pos: "assets/brand/hires-horizontal-positive.png", rev: "assets/brand/hires-horizontal-reversed.png" };
  const logo = (kind, cls = "") => `<div class="logo ${cls}"><img src="${LOGO[kind]}" alt="Guggenheim Commercial Real Estate Group"></div>`;
  const demo = (text, pos = "left:16px;top:16px") => (PRESENT ? "" : `<div class="demo" style="${pos}">${text}</div>`);
  const ph = (src, alt) => `<div class="ph"><img src="${src}" alt="${alt}" crossorigin="anonymous"></div>`;

  /* ---------- Site plan SVG (Forest Hills, brochure p. 5) ---------- */
  function sitePlanSVG() {
    const SP = window.GCRE_SITEPLAN;
    const byId = Object.fromEntries(FH.tenants.map((t) => [t[0], t]));
    const bbox = (pts) => { const a = pts.trim().split(/\s+/).map((p) => p.split(",").map(Number)); const xs = a.map((p) => p[0]), ys = a.map((p) => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
    const wrap = (txt, max) => { const out = []; let line = ""; txt.split(" ").forEach((w) => { if ((line + " " + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + " " + w).trim(); }); if (line) out.push(line); return out; };
    let suites = "", labels = "";
    SP.suites.forEach((s) => {
      const cls = s.status === "avail" ? "is-avail" : s.status === "unl" ? "is-unl" : "";
      suites += `<polygon class="sp-suite ${cls}" points="${s.points}"/>`;
      const t = byId[s.id]; if (!t || s.id.startsWith("13592")) return;
      const b = bbox(s.points), w = b.x1 - b.x0, cx = (b.x0 + b.x1) / 2, av = !!t[3];
      const short = b.y1 - b.y0 < 60;
      labels += `<text class="sp-t sp-t--n ${av ? "sp-t--av" : ""}" x="${cx}" y="${b.y0 + 8.5}" text-anchor="middle" font-size="5.8">${t[0]}</text>`;
      if (av) {
        // Available: label + square footage, as large as the suite allows
        const narrow = w < 30;
        if (narrow) {
          const cy = b.y0 + (b.y1 - b.y0) / 2 + 6;
          labels += `<text class="sp-t sp-t--av sp-t--avh" font-size="9.4" text-anchor="middle" transform="translate(${cx - 4.6} ${cy}) rotate(-90)">AVAILABLE</text>`;
          labels += `<text class="sp-t sp-t--av sp-t--avsf" font-size="8.2" text-anchor="middle" transform="translate(${cx + 5.6} ${cy}) rotate(-90)">${t[2]} SF</text>`;
        } else {
          const cy = b.y0 + (b.y1 - b.y0) * 0.6;
          labels += `<text class="sp-t sp-t--av sp-t--avh" font-size="10.4" text-anchor="middle" x="${cx}" y="${cy}">AVAILABLE</text>`;
          labels += `<text class="sp-t sp-t--av sp-t--avsf" font-size="9.6" text-anchor="middle" x="${cx}" y="${cy + 11.5}">${t[2]} SF</text>`;
        }
        return;
      }
      labels += `<text class="sp-t sp-t--sf" x="${cx}" y="${b.y0 + 14.8}" text-anchor="middle" font-size="4.6">${t[2]} SF</text>`;
      const name = t[1];
      if (w < 30 && !short) {
        const cy = b.y0 + (b.y1 - b.y0) / 2 + 10;
        const lines = wrap(name, 16);
        const off = -(lines.length - 1) * 4.2;
        lines.forEach((ln, i) => { labels += `<text class="sp-t" font-size="7" text-anchor="middle" transform="translate(${cx + off + i * 8.4} ${cy}) rotate(-90)">${ln}</text>`; });
      } else {
        const lines = wrap(name, short ? 11 : 12);
        const fs = short ? 5.4 : 7.2, lh = fs * 1.18;
        const cy = short ? b.y0 + 24 : b.y0 + (b.y1 - b.y0) / 2 + 4 - (lines.length - 1) * lh / 2;
        lines.forEach((ln, i) => { labels += `<text class="sp-t" font-size="${fs}" text-anchor="middle" x="${cx}" y="${cy + i * lh}">${ln}</text>`; });
      }
    });
    const callout = (x1, y1, x2, y2, bx, by, bw, txt) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" class="sp-sig" style="stroke:var(--a-deep);stroke-width:.5"/><rect x="${bx}" y="${by}" width="${bw}" height="11" fill="#fff" style="stroke:var(--a-deep);stroke-width:.5"/><text class="sp-t" font-size="5" x="${bx + bw / 2}" y="${by + 7.5}" text-anchor="middle">${txt}</text>`;
    const signal = (x, y) => `<rect class="sp-sig" x="${x}" y="${y}" width="7.2" height="19"/>${[3.9, 9.5, 15.1].map((d) => `<circle cx="${x + 3.6}" cy="${y + d}" r="1.9" fill="#fff" opacity=".85"/>`).join("")}`;
    const bus = (x, y) => `<circle class="sp-bus" cx="${x}" cy="${y}" r="5.4"/><text x="${x}" y="${y + 1.6}" text-anchor="middle" font-size="4" fill="#fff" style="font-family:var(--font-ui);font-weight:700">BUS</text>`;
    const outline = "97.85,174.99 488.1,174.99 488.1,273.19 107.67,273.19";
    return `<svg viewBox="24 76 524 318" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Forest Hills Shopping Center site plan">
      <rect class="sp-pave" x="24" y="76" width="524" height="318"/>
      ${SP.base}
      ${suites}<polygon class="sp-outline" points="${outline}"/>
      ${labels}
      ${callout(312.3, 175, 300, 141, 256, 130, 88, "13592-A · Yoshi Hibachi · 782 SF")}
      ${callout(321, 175, 368, 146, 350, 135, 86, "13592-B · Pizza Hut · 1,183 SF")}
      <text class="sp-road" font-size="7.4" x="200" y="95" text-anchor="middle">Euclid Avenue</text>
      <text class="sp-road" font-size="7.4" text-anchor="middle" transform="translate(522 258) rotate(-90)">Forest Hills Blvd</text>
      <text class="sp-road" font-size="7.4" text-anchor="middle" transform="translate(37 314) rotate(-90)">Superior Avenue</text>
      ${signal(61.6, 152.9)}${signal(506.3, 86.9)}${bus(262.4, 113.7)}${bus(89.6, 226)}
      <g transform="translate(532 92)"><path d="M0 -9 L4 4 L0 1.5 L-4 4 Z" style="fill:var(--a-deep)"/><text y="14" text-anchor="middle" font-size="6.5" class="sp-t" style="font-weight:700">N</text></g>
    </svg>`;
  }

  /* ---------- Trade area SVG (Forest Hills, brochure pp. 6–7) ---------- */
  function tradeSVG() {
    const T = window.GCRE_TRADEAREA;
    const [sx, sy] = T.site;
    const shields = T.shields.map((s) => { const w = s.t.length * 4.6 + 7; return `<g class="ta-sh" transform="translate(${s.x} ${s.y})"><rect x="${-w / 2}" y="-6.5" width="${w}" height="13" rx="${s.k === "i" ? 2.5 : 0}"/><text text-anchor="middle" y="3">${s.t}</text></g>`; }).join("");
    const skip = new Set(["East Cleveland"]);
    const labels = T.labels.filter((l) => !skip.has(l.t)).map((l) => {
      const parts = l.r === 3 && l.t.includes(" ") ? l.t.split(" ") : [l.t];
      return `<text class="ta-lbl r${l.r}" x="${l.x}" y="${l.y}" text-anchor="middle">${parts.map((p, i) => `<tspan x="${l.x}" dy="${i ? 10 : 0}">${p}</tspan>`).join("")}</text>`;
    }).join("");
    const bx = sx - 214, by = sy - 92;
    return `<svg viewBox="0 0 ${T.w} ${T.h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estimated 5, 10 and 15 minute drive times to Forest Hills Shopping Center">
      <rect class="ta-land" width="${T.w}" height="${T.h}"/>
      <path class="ta-i15" d="${T.iso[15]}"/><path class="ta-i10" d="${T.iso[10]}"/><path class="ta-i5" d="${T.iso[5]}"/>
      <path class="ta-lake" d="${T.lake}"/>
      <path class="ta-pr" d="${T.pr}"/><path class="ta-mw" d="${T.mw}"/>
      ${labels}
      <text class="ta-lake-l" x="${T.lakeLabel[0]}" y="${T.lakeLabel[1]}" text-anchor="middle">LAKE ERIE</text>
      ${shields}
      <g class="ta-call"><line x1="${bx + 150}" y1="${by + 25}" x2="${sx}" y2="${sy}"/><rect x="${bx}" y="${by}" width="164" height="25"/>
        <text class="t1" x="${bx + 8}" y="${by + 11.5}">FOREST HILLS SHOPPING CENTER</text><text class="t2" x="${bx + 8}" y="${by + 20}">13520–13620 EUCLID AVENUE</text></g>
      <rect class="ta-site" x="${sx - 5}" y="${sy - 5}" width="10" height="10" transform="rotate(45 ${sx} ${sy})"/>
      <g transform="translate(${T.w - 26} 30)"><path d="M0 -12 L5.5 5 L0 1.8 L-5.5 5 Z" style="fill:var(--a-deep)"/><text class="ta-n" y="17" text-anchor="middle">N</text></g>
    </svg>`;
  }

  /* ---------- Applications ---------- */
  const avail = FH.tenants.filter((t) => t[3]);
  const H = (txt, cls = "", hs = "") => `<h1 class="head ${cls}"${hs ? ` style="--hs:${hs}"` : ""}>${txt}</h1>`;

  const APPS = [
    { id: "business-cards", group: "Priority", title: "Business cards",
      meta: "3.5 × 2 in, front and back. Supplied 2026 logo files placed unaltered. Layout unchanged this round (held until the property applications and color system are approved); colors and type follow the selectors. Title and office address are demonstration content to confirm.",
      boards: [
        { id: "front", label: "Front", w: 1050, h: 600, pr: 3, dw: "420px", dmax: "640px", html: () => `
          <div class="ab card-front">
            ${logo("pos")}
            <div class="who"><div class="head">${card.name}</div>${PRESENT ? "" : `<div class="lbl acc-ink">${card.title}</div>`}</div>
            <div class="lines"><span class="stat">${card.phone}</span>${card.email}<br>${URL}${PRESENT ? "" : `<br>${OFFICE.join(" · ")}`}</div>
            <div class="rail"></div>
            ${demo("Demo · title & address to confirm", "left:16px;bottom:16px")}
          </div>` },
        { id: "back", label: "Back", w: 1050, h: 600, pr: 3, dw: "420px", dmax: "640px", html: () => `
          <div class="ab card-back">${logo("rev")}<div class="url lbl">${URL}</div></div>` }
      ] },
    { id: "brochure", group: "Priority", title: "Commercial property brochure",
      meta: "11 × 8.5 in landscape: cover and property overview page. Blue foundation (deep column, primary-blue figures band), photography carries the page, accent limited to the For Lease tag and the lead figure. Figures, copy and photography from the Nov 12 2026 Forest Hills brochure.",
      boards: [
        { id: "cover", label: "Cover", w: 1100, h: 850, pr: 3, dw: "100%", dmax: "1100px", html: () => `
          <div class="ab bro-cover">
            ${ph("assets/apps/fh-aerial.jpg", "Aerial view of Forest Hills Shopping Center")}
            <div class="scrim"></div>
            ${logo("rev")}
            <div class="tag lbl">For lease</div>
            <div class="ttl"><div class="lbl acc-lite">Retail for lease · Euclid Avenue</div>${H("Forest Hills<br>Shopping Center", "fitw")}<div class="addr lbl">${FH.addr} · ${FH.city}</div></div>
            <div class="figs">
              <div><div class="lbl">Total available</div><div class="stat">${FH.total}</div></div>
              <div><div class="lbl">Gross leasable area</div><div class="stat">${FH.gla}</div></div>
              <div class="wide"><div class="lbl">Three suites</div><div class="stat">${FH.range}</div></div>
            </div>
            <div class="brokers">${brokers.map((b) => `<div><span class="lbl">${b.name}</span><span class="stat">${b.phone}</span></div>`).join("")}</div>
          </div>` },
        { id: "overview", label: "Property overview (p. 2)", w: 1100, h: 850, pr: 3, dw: "100%", dmax: "1100px", html: () => `
          <div class="ab bro-ov">
            ${ph("assets/apps/fh-storefront.jpg", "Forest Hills Shopping Center storefronts")}
            <div class="facts">
              <div><div class="lbl">Total available</div><div class="stat">${FH.total}</div></div>
              <div><div class="lbl">Gross leasable area</div><div class="stat">${FH.gla}</div></div>
              <div><div class="lbl">Parking spaces</div><div class="stat">207</div></div>
              <div><div class="lbl">5-mile population</div><div class="stat">303,279</div></div>
            </div>
            <div class="copy"><div class="lbl acc-ink">Property overview</div>${H("Established<br>retail center")}<p>${FH.overview}</p></div>
            <div class="hl">${FH.highlights.map((h, i) => `<div><div class="stat">0${i + 1}</div><div class="lbl">${h[0]}</div><p>${h[1]}</p></div>`).join("")}</div>
            <div class="foot"><span>${FH.foot}</span><span>02</span></div>
          </div>` }
      ] },
    { id: "site-plan", group: "Priority", title: "Traditional retail site plan",
      meta: "Two-dimensional leasing plan. Geometry, suite divisions, tenants and parking unchanged from brochure p. 5. Available suites carry the direction's highlight color with white or dark labels for contrast; leased suites stay white. Illustrative, not to scale.",
      boards: [
        { id: "page", label: "Site plan page", w: 1100, h: 850, pr: 3, dw: "100%", dmax: "1100px", html: () => `
          <div class="ab sp-page">
            <div class="top"><div><div class="lbl">${FH.name} · ${FH.addr}</div>${H("Site plan")}</div>${logo("rev")}</div>
            <div class="plan">${sitePlanSVG()}</div>
            <div class="avail">${avail.map((t) => `<div><div class="lbl">Suite ${t[0]}</div><div class="stat">${t[2]} SF</div><div class="st">Available</div></div>`).join("")}</div>
            <div class="legend"><span><i style="background:var(--a-avail);border-color:var(--a-avail)"></i>Available</span><span><i style="background:#fff"></i>Leased / existing tenant</span><span><i style="background:color-mix(in srgb, var(--a-soft) 40%, #fff)"></i>Common / unassigned</span><span><i class="bus"></i>Transit stop</span></div>
            <p class="note">Site plan not to scale. Suite sizes and tenants from the Nov 12 2026 Forest Hills brochure. Availability subject to change; confirm with the listing brokers.</p>
            <div class="side"><div class="lbl acc-ink">Tenant roster</div>
              <table class="tt"><thead><tr><th>Suite</th><th>Tenant</th><th>SF</th></tr></thead><tbody>
              ${FH.tenants.map((t) => `<tr class="${t[3] ? "is-av" : ""}"><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td></tr>`).join("")}</tbody></table>
              <div class="tot"><div class="lbl acc-ink">Total available</div><div class="stat">${FH.total}</div></div></div>
          </div>` }
      ] },
    { id: "trade-area", group: "Priority", title: "Trade area and demographic map",
      meta: "Same vector map and drive-time data as before. Drive-time areas run through the direction's blues; the accent marks only the site. Demographics: Crexi 2026 estimates as printed in the brochure.",
      boards: [
        { id: "page", label: "Market overview page", w: 1100, h: 850, pr: 3, dw: "100%", dmax: "1100px", html: () => `
          <div class="ab ta-page">
            <div class="col"><div class="lbl acc-lite">Market overview</div>${H("Established<br>Cleveland retail<br>corridor")}</div>
            <div class="big on-dark"><div class="lbl">Within five miles</div>
              <div class="two"><div><div class="stat">303,279</div><div class="lbl">Residents</div></div><div><div class="stat">126,144</div><div class="lbl">Employees</div></div></div></div>
            <div class="dt on-dark"><table><thead><tr><th></th><th>1 mile</th><th>3 miles</th><th>5 miles</th></tr></thead><tbody>
              ${FH.demo.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table>
              <div class="src">Source: Crexi, 2026 estimates.</div></div>
            <div class="map">${tradeSVG()}</div>
            <div class="key"><div class="lbl">Estimated drive time to ${FH.name}</div>
              <div class="sw"><span><i style="background:var(--a-rich);opacity:.86"></i>5 minutes</span><span><i style="background:color-mix(in srgb, var(--a-soft) 62%, #fff);box-shadow:inset 0 0 0 1px var(--a-medium)"></i>10 minutes</span><span><i style="background:color-mix(in srgb, var(--a-soft) 24%, #fff);box-shadow:inset 0 0 0 2px var(--a-bright)"></i>15 minutes</span><span><b></b>Site</span></div></div>
            <div class="pts">${FH.points.map((p) => `<div><div class="lbl">${p[0]}</div><p>${p[1]}</p></div>`).join("")}</div>
            <div class="fine">Drive times are modeled estimates from OpenStreetMap road data (Valhalla routing, no live traffic); actual travel times vary. Map data © OpenStreetMap contributors.</div>
          </div>` }
      ] },
    { id: "marketing-graphic", group: "Priority", title: "Property marketing graphic",
      meta: "1080 × 1350 (4:5) for social, email and paid campaigns. Photography leads; the property name sits on a deep-blue panel cut into the image, with availability by suite in a primary-blue column. Accent limited to the Now Leasing tag.",
      boards: [
        { id: "social", label: "4:5 graphic", w: 1080, h: 1350, pr: 2, dw: "480px", dmax: "620px", html: () => `
          <div class="ab mk">
            ${ph("assets/apps/fh-street-wide.jpg", "Forest Hills Shopping Center from Euclid Avenue")}
            <div class="scrim"></div>
            ${logo("rev")}
            <div class="tag lbl">Now leasing</div>
            <div class="main"><div class="lbl acc-lite">Euclid Avenue · Cleveland</div>${H("Forest Hills<br>Shopping Center", "fitw")}<div class="addr lbl">${FH.addr}</div><div class="url lbl">${URL}</div></div>
            <div class="av"><div class="lbl">Retail available</div><div class="stat">${FH.total}</div>
              <div class="rows">${avail.map((t) => `<div><span class="lbl">Suite ${t[0]}</span><span class="stat">${t[2]} SF</span></div>`).join("")}</div></div>
          </div>` }
      ] },
    { id: "leasing-sign", group: "Priority", title: "Commercial leasing sign",
      meta: "8 × 4 ft roadside panel on one 72px grid. Deep-blue field: FOR LEASE, use and size range, logo. White field: two direct phone numbers at roadside size and the URL. Broker phones from the Nov 2026 brochure.",
      boards: [
        { id: "sign", label: "8 × 4 ft panel", w: 1440, h: 720, pr: 3, dw: "100%", dmax: "1100px", html: () => `
          <div class="ab sg">
            <div class="l">
              ${H("For lease", "st fitw")}
              <div class="use lbl">Retail space · three suites</div>
              <div class="ty stat">${FH.range}</div>
              ${logo("rev")}
            </div>
            <div class="r"><div class="h lbl">Leasing information</div>
              ${[card, G.getBroker("barry-rothschild")].map((b) => `<div class="who"><div class="lbl">${b.name}</div><div class="stat">${b.phone}</div></div>`).join("")}
              <div class="url lbl">${URL}</div></div>
          </div>` }
      ] },
    { id: "presentation-cover", group: "Secondary", title: "Corporate presentation cover",
      meta: "1920 × 1080 widescreen. Property name, city and photography from the listing data; the title line and date are demonstration content.",
      boards: [
        { id: "cover", label: "16:9 cover", w: 1920, h: 1080, pr: 2, dw: "100%", dmax: "1200px", html: () => `
          <div class="ab pc">
            ${ph("assets/photos/hero-fourcorners.jpg", FC ? FC.name : "Property aerial")}
            ${logo("pos")}
            <div class="ttl"><div class="lbl acc-ink">${PRESENT ? `For ${FC ? FC.deal : "sale"}` : "Investment offering"}</div>${H(FC ? FC.name.replace(" at ", " at<br>") : "Property Name", "fitw")}
              <div class="meta"><span class="lbl">${FC ? `${FC.city}, Ohio` : "City, Ohio"}</span>${PRESENT ? "" : `<span class="lbl" style="opacity:.6">December 2026</span>`}</div></div>
            ${demo("Demo · title line & date", "left:120px;top:40px")}
          </div>` }
      ] },
    { id: "stationery", group: "Secondary", title: "Corporate stationery",
      meta: "Letterhead (8.5 × 11 in), #10 envelope (9.5 × 4.125 in) and presentation folder front (9 × 12 in). Layout held this round; colors and type follow the selectors. Letter text and recipient are placeholders; office address to confirm.",
      boards: [
        { id: "letterhead", label: "Letterhead", w: 850, h: 1100, pr: 3, dw: "360px", dmax: "520px", html: () => `
          <div class="ab lh">
            ${logo("pos")}
            <div class="addr lbl">${OFFICE[0]}<br>${OFFICE[1]}<br>${URL}</div>
            <div class="body"><p>December 1, 2026</p><p>Recipient Name<br>Company<br>Street Address<br>City, State ZIP</p>
              <p>Dear Recipient,</p>
              <p>This letterhead is shown with placeholder text to demonstrate margins, reading measure and typographic hierarchy. The body copy is set in the selected type direction's text face at a comfortable size for printed correspondence.</p>
              <p>The layout keeps the supplied logo at a fixed position and leaves generous space for the letter itself. Contact details sit in a single compact block.</p>
              <div class="sig">Sincerely,<b class="nm">${card.name}</b>${card.title}</div></div>
            <div class="bar lbl"><span>Guggenheim Commercial Real Estate Group</span><span>${URL}</span></div>
            ${demo("Demo · placeholder letter, address to confirm", "right:16px;bottom:80px")}
          </div>` },
        { id: "envelope", label: "#10 envelope", w: 950, h: 412, pr: 3, dw: "520px", dmax: "700px", html: () => `
          <div class="ab env">
            ${logo("pos")}
            <div class="ret lbl">${OFFICE[0]}<br>${OFFICE[1]}</div>
            <div class="to">Recipient Name<br>Company<br>Street Address<br>City, State ZIP</div>
            <div class="flap"></div>
          </div>` },
        { id: "folder", label: "Presentation folder", w: 900, h: 1200, pr: 3, dw: "360px", dmax: "500px", html: () => `
          <div class="ab fo">
            ${ph("assets/photos/barrington-aerial.jpg", "Barrington Town Center aerial")}
            ${logo("rev")}
            <div class="lbl u">${URL}</div>
          </div>` }
      ] }
  ];


  /* ---------- Client presentation mode ---------- */
  if (PRESENT) {
    const SLIDES = [
      ["brochure/cover", "Property brochure · cover"], ["brochure/overview", "Property brochure · overview"],
      ["site-plan/page", "Retail site plan"], ["trade-area/page", "Trade area and demographics"],
      ["marketing-graphic/social", "Property marketing graphic"], ["leasing-sign/sign", "Leasing sign"],
      ["business-cards/front", "Business card · front"], ["business-cards/back", "Business card · back"],
      ["presentation-cover/cover", "Presentation cover"], ["stationery/folder", "Presentation folder"]
    ];
    const def = (key) => { const [aid, bid] = key.split("/"); return APPS.find((x) => x.id === aid).boards.find((x) => x.id === bid); };
    const themes = G.themes.filter((t) => t.id).concat(G.themes.filter((t) => !t.id));
    const types = G.types.filter((t) => t.id !== "v1");
    const qs = new URLSearchParams(location.search);
    let i = Math.max(0, Math.min(SLIDES.length - 1, (parseInt(qs.get("s"), 10) || 1) - 1));
    if (document.documentElement.getAttribute("data-type") === "v1") G.setType(G.defaultType);

    const elColor = $("#pvColor"), elType = $("#pvType"), stage = $("#pvStage"), elIdx = $("#pvIndex");
    elColor.innerHTML = themes.map((t, n) => `<button data-theme="${t.id}" title="${t.name}"><span>${t.id ? String(n + 1).padStart(2, "0") : "Now"}</span><i>${t.spec.p.concat(t.spec.s.slice(0, 1), t.spec.a.slice(0, 1)).map((c) => `<b style="background:${c}"></b>`).join("")}</i></button>`).join("");
    elType.innerHTML = types.map((t) => `<button data-type="${t.id}"><span>${t.name.split(" · ")[0]}</span>${t.name.split(" · ")[1]}</button>`).join("");
    elIdx.innerHTML = SLIDES.map((sl, n) => `<button data-s="${n}" title="${sl[1]}">${String(n + 1).padStart(2, "0")}</button>`).join("");

    function sync() {
      const th = document.documentElement.getAttribute("data-theme") || "";
      const ty = document.documentElement.getAttribute("data-type");
      $$("#pvColor button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.theme === th)));
      $$("#pvType button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.type === ty)));
      $$("#pvIndex button").forEach((b) => b.setAttribute("aria-current", String(+b.dataset.s === i)));
      const tn = themes.findIndex((t) => t.id === th);
      $("#pvColorName").textContent = (th ? String(tn + 1).padStart(2, "0") + " · " : "") + themes[tn].name;
      $("#pvSlideName").textContent = SLIDES[i][1];
      $("#pvCount").textContent = `${String(i + 1).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}`;
      const u = new window.URL(location.href); u.searchParams.set("theme", th); u.searchParams.set("typo", ty); u.searchParams.set("s", i + 1);
      history.replaceState(null, "", u);
    }
    function show() {
      const b = def(SLIDES[i][0]);
      stage.innerHTML = `<div class="pv-box"><div class="bp-fit" data-board="${SLIDES[i][0]}" style="width:${b.w}px;height:${b.h}px">${b.html()}</div></div>`;
      const ab = stage.querySelector(".ab"); ab.style.width = b.w + "px"; ab.style.height = b.h + "px";
      size(); document.fonts.ready.then(() => { fitText(); size(); }); sync();
    }
    function size() {
      const b = def(SLIDES[i][0]), box = stage.querySelector(".pv-box"); if (!box) return;
      const sc = Math.min(stage.clientWidth / b.w, stage.clientHeight / b.h);
      box.style.width = Math.round(b.w * sc) + "px"; box.style.height = Math.round(b.h * sc) + "px";
      box.firstElementChild.style.transform = `scale(${sc})`;
    }
    const go = (n) => { i = (n + SLIDES.length) % SLIDES.length; show(); };
    elColor.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { G.setTheme(b.dataset.theme); sync(); } });
    elType.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { G.setType(b.dataset.type); show(); } });
    elIdx.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go(+b.dataset.s); });
    $("#pvPrev").addEventListener("click", () => go(i - 1));
    $("#pvNext").addEventListener("click", () => go(i + 1));
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
    });
    addEventListener("resize", size);
    show();
    return;
  }

  /* ---------- Render ---------- */
  const main = $("#bpMain");
  const nav = $("#bpIndex");
  let n = 0, lastGroup = "";
  APPS.forEach((a) => {
    n++;
    const num = String(n).padStart(2, "0");
    if (a.group !== lastGroup) { nav.insertAdjacentHTML("beforeend", `<h6>${a.group === "Priority" ? "Priority" : "Secondary"}</h6>`); lastGroup = a.group; }
    nav.insertAdjacentHTML("beforeend", `<a href="#${a.id}"><span>${num}</span>${a.title}</a>`);
    main.insertAdjacentHTML("beforeend", `
      <section class="bp-app" id="${a.id}">
        <div class="bp-app__head"><div><h2><small>${num}</small>${a.title}</h2><p class="bp-app__meta">${a.meta}</p></div>
          ${a.boards.length > 1 ? `<button class="bp-btn bp-btn--ghost" data-export-all="${a.id}">Export all ${a.boards.length} PNGs</button>` : ""}</div>
        <div class="bp-boards">${a.boards.map((b) => `
          <div class="bp-board" data-key="${a.id}/${b.id}" style="--dw:${b.dw};--dmax:${b.dmax}">
            <div class="bp-board__bar"><span><b>${b.label}</b> · ${b.w * b.pr} × ${b.h * b.pr} px PNG</span><span><a href="brand.html?solo=${a.id}/${b.id}" target="_blank" rel="noopener">View alone ↗</a><button class="bp-btn" data-export="${a.id}/${b.id}">Export PNG</button></span></div>
            <div class="bp-fitbox" data-w="${b.w}" data-h="${b.h}"><div class="bp-fit" data-board="${a.id}/${b.id}" style="width:${b.w}px;height:${b.h}px"></div></div>
          </div>`).join("")}</div>
      </section>`);
  });
  const boardDef = (key) => { const [aid, bid] = key.split("/"); const a = APPS.find((x) => x.id === aid); return { a, b: a.boards.find((x) => x.id === bid) }; };
  function renderAll() {
    $$(".bp-fit").forEach((el) => {
      const { b } = boardDef(el.dataset.board);
      el.innerHTML = b.html();
      const ab = el.firstElementChild; ab.style.width = b.w + "px"; ab.style.height = b.h + "px";
    });
    fit();
    document.fonts.ready.then(fitText);
  }
  // Shrink single-line figures that would overflow their column (type systems differ in width)
  function fitText() {
    $$(".bp-fit .stat, .bp-fit .head.fitw").forEach((el) => {
      el.style.fontSize = "";
      let fs = parseFloat(getComputedStyle(el).fontSize), i = 0;
      while (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && i++ < 40) { fs *= 0.96; el.style.fontSize = fs + "px"; }
    });
  }
  function fit() {
    $$(".bp-fitbox").forEach((box) => {
      const w = +box.dataset.w, h = +box.dataset.h;
      if (document.body.classList.contains("bp-solo") && box.closest(".is-solo")) {
        const s = Math.min(innerWidth / w, innerHeight / h);
        box.style.width = Math.round(w * s) + "px"; box.style.margin = "0 auto";
        box.style.height = Math.round(h * s) + "px"; box.firstElementChild.style.transform = `scale(${s})`;
        return;
      }
      const s = Math.min(1, box.clientWidth / w);
      box.style.height = Math.round(h * s) + "px";
      box.firstElementChild.style.transform = `scale(${s})`;
    });
  }
  new ResizeObserver(fit).observe(main);

  /* ---------- Controls ---------- */
  const selT = $("#bpTheme"), selY = $("#bpType"), sw = $("#bpSw");
  selT.innerHTML = G.themes.map((t) => `<option value="${t.id}">${t.name}</option>`).join("");
  selY.innerHTML = G.types.map((t) => `<option value="${t.id}">${t.name}</option>`).join("");
  function syncControls() {
    const th = document.documentElement.getAttribute("data-theme") || "";
    const ty = document.documentElement.getAttribute("data-type") || "";
    selT.value = th; selY.value = ty;
    const t = G.themes.find((x) => x.id === th) || G.themes[0];
    sw.innerHTML = t.sw.map((c) => `<i style="background:${c}" title="${c}"></i>`).join("");
    const spec = $("#bpSpec");
    if (spec) spec.innerHTML = [["p", "Primary"], ["s", "Secondary"], ["a", "Accent"], ["n", "Neutral"]].map(([k, name]) =>
      `<div class="bp-spec__g"><h6>${name}</h6><div>${t.spec[k].map((c) => `<button class="bp-spec__c" data-hex="${c}" title="Copy ${c}"><i style="background:${c}"></i>${c}</button>`).join("")}</div></div>`).join("");
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".bp-spec__c"); if (!c) return;
    try { navigator.clipboard.writeText(c.dataset.hex); toast(`Copied ${c.dataset.hex}`); } catch (err) {}
  });
  selT.addEventListener("change", () => { G.setTheme(selT.value); syncControls(); fontCSS = {}; document.fonts.ready.then(fitText); });
  selY.addEventListener("change", () => { G.setType(selY.value); syncControls(); renderAll(); });
  const demoBox = $("#bpDemo");
  const demoOn = G.store.get("gcre-demo-tags") !== "0";
  demoBox.checked = demoOn; document.body.classList.toggle("no-demo", !demoOn);
  demoBox.addEventListener("change", () => { document.body.classList.toggle("no-demo", !demoBox.checked); G.store.set("gcre-demo-tags", demoBox.checked ? "1" : "0"); });

  /* ---------- Export ---------- */
  const toast = (msg, ms = 2600) => { const t = $("#bpToast"); t.textContent = msg; t.classList.add("is-on"); clearTimeout(toast._t); if (ms) toast._t = setTimeout(() => t.classList.remove("is-on"), ms); };
  let fontCSS = {};
  const slug = () => {
    const th = document.documentElement.getAttribute("data-theme") || "current";
    const ty = document.documentElement.getAttribute("data-type") || "precision";
    return `${th}_type-${ty}`;
  };
  async function exportBoard(key) {
    if (!window.htmlToImage) { toast("Export library didn't load. Check the internet connection and reload."); return; }
    if (location.protocol === "file:") { toast("PNG export needs the local server: python3 -m http.server 8420", 5000); return; }
    const { a, b } = boardDef(key);
    const node = $(`.bp-fit[data-board="${key}"]`).firstElementChild;
    await document.fonts.ready;
    const typeKey = document.documentElement.getAttribute("data-type") || "v1";
    if (!fontCSS[typeKey]) fontCSS[typeKey] = await htmlToImage.getFontEmbedCSS(node);
    const url = await htmlToImage.toPng(node, { pixelRatio: b.pr, width: b.w, height: b.h, fontEmbedCSS: fontCSS[typeKey], style: { transform: "none" } });
    const link = document.createElement("a");
    link.download = `GCRE_${a.id}_${b.id}_${slug()}.png`;
    link.href = url; document.body.appendChild(link); link.click(); link.remove();
    return link.download;
  }
  document.addEventListener("click", async (e) => {
    const one = e.target.closest("[data-export]"), all = e.target.closest("[data-export-all]");
    if (!one && !all) return;
    const btn = one || all; btn.disabled = true;
    try {
      if (one) { toast("Rendering PNG…", 0); const f = await exportBoard(one.dataset.export); if (f) toast(`Saved ${f}`); }
      else {
        const a = APPS.find((x) => x.id === all.dataset.exportAll);
        for (const b of a.boards) { toast(`Rendering ${b.label}…`, 0); await exportBoard(`${a.id}/${b.id}`); }
        toast(`Saved ${a.boards.length} PNGs`);
      }
    } catch (err) { console.error(err); toast("Export failed: " + (err && err.message ? err.message : err), 6000); }
    btn.disabled = false;
  });

  const solo = new URLSearchParams(location.search).get("solo");
  if (solo) {
    document.body.classList.add("bp-solo");
    const bd = $(`.bp-board[data-key="${solo}"]`);
    if (bd) { bd.classList.add("is-solo"); bd.closest(".bp-app").classList.add("is-solo"); }
  }
  syncControls();
  renderAll();
  document.fonts.ready.then(fit);
  window.GCRE_APPS = { APPS, exportBoard, renderAll };
})();
