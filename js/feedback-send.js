/* Reusable feedback sender for client presentations.
   Posts feedback to a form-to-email service (Web3Forms by default) using window.FEEDBACK_CONFIG.
   Resolves { ok: true } only when the service confirms delivery; otherwise { ok: false, reason }.
   reason: "not-configured" | "too-soon" | "network" | "rejected". Never reports success it did not receive.
   Spam protection: a hidden honeypot field (botcheck) that Web3Forms rejects when filled, a short pause
   required between submissions, and length limits on every field. */
(function () {
  "use strict";
  const cfg = () => window.FEEDBACK_CONFIG || {};
  function isConfigured() { const c = cfg(); return !!(c.endpoint && c.accessKey); }
  const clip = (v, n) => String(v == null ? "" : v).slice(0, n);
  let lastOk = 0;
  // reviewer: name; fields: ordered object of label -> text; opts.botcheck: honeypot value (true = bot)
  async function sendFeedback(reviewer, fields, opts = {}) {
    const c = cfg();
    if (!isConfigured()) return { ok: false, reason: "not-configured" };
    if (Date.now() - lastOk < 15000) return { ok: false, reason: "too-soon" };
    const extra = {};
    Object.keys(fields).slice(0, 40).forEach((k) => { extra[clip(k, 120)] = clip(fields[k], 4000); });
    const body = {
      access_key: c.accessKey,
      subject: clip(`${c.subject || "Presentation feedback"}${reviewer ? " from " + reviewer : ""}`, 200),
      from_name: clip(c.project || "Client presentation", 120),
      botcheck: !!opts.botcheck,
      Project: clip(c.project || "Client presentation", 120),
      Reviewer: clip(reviewer || "Not provided", 120),
      ...extra,
      Page: clip(location.href.split("?")[0].split("#")[0] + (location.hash || ""), 300)
    };
    let res, data = {};
    try {
      res = await fetch(c.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
      try { data = await res.json(); } catch (e) { data = {}; }
    } catch (e) {
      return { ok: false, reason: "network" };
    }
    if (res.ok && data.success === true) { lastOk = Date.now(); return { ok: true }; }
    return { ok: false, reason: "rejected", message: data.message || "" };
  }
  window.FeedbackSend = { sendFeedback, isConfigured };
})();
