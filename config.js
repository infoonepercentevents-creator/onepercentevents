/* ============================================================
   One Percent Events — website settings
   Edit the lines below, save, and re-upload. Nothing else needed.
   ============================================================ */
var ONEPERCENT = {

  /* One block per event. The name in quotes must match the event page. */
  events: {
    "new-year-run-2027": {
      // "waitlist" = buttons say "Join the waitlist" and open waitlistUrl
      // "open"     = buttons say "Register now" and open paymentUrl
      // "closed"   = buttons say "Registrations closed" and do nothing
      // "soon"     = buttons say "Get notified" and open notifyUrl (Instagram)
      status: "soon",
      notifyUrl: "https://instagram.com/onepercentevents.in",
      waitlistUrl: "/new-year-run-2027.html#join",
      // Paste your Razorpay page link between the quotes when approved:
      paymentUrl: "",
      // Creator codes. Each code points to that creator's discounted payment page (paste the link when it's ready).
      codes: {
        "VISHAL100": "",
        "SUMIT100": "",
        "MANALI100": "",
        "NITESH100": ""
      },
      // Run submission form link, added before 31 Dec:
      submitRunUrl: ""
    }
    /* To add an event, copy the block above, put a comma after the
       previous block's closing brace, and change the name and links. */
  }
};

/* ---- no need to edit below this line ---- */
document.addEventListener("DOMContentLoaded", function () {
  var labels = {
    waitlist: ["Join the waitlist", "Opening soon · Join the waitlist"],
    open: ["Register now", "Registrations open"],
    closed: ["Registrations closed", "Registrations closed"],
    soon: ["Get notified on Instagram", "Registrations open soon"]
  };
  document.querySelectorAll("[data-event]").forEach(function (el) {
    var ev = ONEPERCENT.events[el.dataset.event];
    if (!ev) return;
    var s = labels[ev.status] ? ev.status : "waitlist";
    if (el.hasAttribute("data-status")) { el.textContent = labels[s][1]; return; }
    if (el.hasAttribute("data-status-short")) { el.textContent = {waitlist:"Opening soon", open:"Open now", closed:"Closed", soon:"Opening soon"}[s]; return; }
    if (el.hasAttribute("data-submit-run")) { if (ev.submitRunUrl) { el.href = ev.submitRunUrl; el.target = "_blank"; el.rel = "noopener"; } return; }
    el.textContent = (s === "soon" && el.closest(".mbar")) ? "Get notified" : labels[s][0];
    if (s === "closed") { el.removeAttribute("href"); el.setAttribute("aria-disabled", "true"); el.style.opacity = ".55"; el.style.pointerEvents = "none"; return; }
    if (s === "open" && !ev.paymentUrl) { s = "waitlist"; el.textContent = labels.waitlist[0]; }
    var url = s === "open" ? ev.paymentUrl : (s === "soon" ? ev.notifyUrl : ev.waitlistUrl);
    if (location.pathname.indexOf("new-year-run-2027") !== -1 && url.indexOf("#") !== -1) url = url.slice(url.indexOf("#"));
    el.href = url;
    if (/^https?:/.test(url)) { el.target = "_blank"; el.rel = "noopener"; }
    el.addEventListener("click", function () {
      if (typeof gtag === "function") gtag("event", s === "open" ? "register_click" : "cta_click", { event_name_id: el.dataset.event, cta_status: s, cta_text: el.textContent });
    });
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});

/* ---- scroll-in animations and the 100-dot grid ---- */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".dots").forEach(function (g) {
    var lit = 27, html = "";
    for (var i = 0; i < 100; i++) html += '<i class="' + (i === lit ? "one" : "") + '" style="transition-delay:' + (i * 12) + 'ms"></i>';
    g.innerHTML = html;
  });
  var els = document.querySelectorAll("[data-animate], .reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.25 });
  els.forEach(function (e) { io.observe(e); });
});

/* ---- phone menu and sticky join bar ---- */
document.addEventListener("DOMContentLoaded", function () {
  var btn = document.querySelector(".menu-btn"), menu = document.getElementById("mnav");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open);
      menu.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { btn.setAttribute("aria-expanded", "false"); menu.classList.remove("open"); document.body.classList.remove("menu-open"); });
    });
  }
  var bar = document.querySelector(".mbar");
  if (bar) {
    document.body.classList.add("has-mbar");
    var targets = document.querySelectorAll(".hero, #join, .final");
    if ("IntersectionObserver" in window && targets.length) {
      var visible = new Set();
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
        bar.classList.toggle("hide", visible.size > 0);
      }, { threshold: 0.15 });
      targets.forEach(function (t) { io.observe(t); });
    }
  }
});

/* ---------- creator codes ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var box = document.querySelector("[data-codes]");
  if (!box) return;
  var ev = (ONEPERCENT.events || {})[box.getAttribute("data-codes")] || {};
  var codes = ev.codes || {};
  var input = document.getElementById("codeInput"), btn = document.getElementById("codeApply"), msg = document.getElementById("codeMsg");
  var amtM = document.getElementById("amtMedal"), amtE = document.getElementById("amtEcert");
  var early = Date.now() < Date.parse("2026-12-21T00:00:00+05:30");
  var medal = early ? 699 : 899;
  function reset() {
    amtM.innerHTML = early ? "₹699<s>₹899</s>" : "₹899";
    amtE.innerHTML = "₹299";
    box.classList.remove("ok", "bad");
  }
  function apply(raw, quiet) {
    var code = String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
    if (!code) return;
    if (!Object.prototype.hasOwnProperty.call(codes, code)) {
      reset(); box.classList.add("bad");
      msg.textContent = "Code not found. Check the spelling, or register at the regular price.";
      return;
    }
    box.classList.remove("bad"); box.classList.add("ok");
    input.value = code;
    amtM.innerHTML = "₹" + (medal - 100) + "<s>₹" + medal + "</s>";
    amtE.innerHTML = "₹249<s>₹299</s>";
    msg.innerHTML = "<b>" + code + " applied.</b> ₹100 off medal entries, ₹50 off certificate entries.";
    var url = codes[code];
    if (url) {
      document.querySelectorAll(".prices [data-event]").forEach(function (a) {
        if (/^Register/.test(a.textContent)) a.href = url;
      });
    }
    try { sessionStorage.setItem("opCode", code); } catch (e) {}
    if (!quiet && typeof gtag === "function") gtag("event", "code_applied", { code: code });
  }
  btn.addEventListener("click", function () { apply(input.value); });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); apply(input.value); } });
  var q = new URLSearchParams(location.search).get("code"), saved = null;
  try { saved = sessionStorage.getItem("opCode"); } catch (e) {}
  if (q || saved) apply(q || saved, true);
});
