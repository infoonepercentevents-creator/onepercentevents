/* ============================================================
   One Percent Events — website settings
   Edit the lines below, save, and re-upload. Nothing else needed.
   ============================================================ */
var ONEPERCENT = {


  /* Creators shown on the website (homepage and event page).
     show: true shows the card. photo: put a square image in the same folder
     (for example "vishal.jpg") and write its name here, or leave "" for initials. */
  creators: [
    { name: "Vishal Seth",   handle: "runfitevolve",  code: "VISHAL100",    bio: "", photo: "vishal.jpg", show: true },
    { name: "Manali Kumari", handle: "lift.momentum", code: "MANALI100",    bio: "", photo: "manali.jpg", show: true },
    { name: "Neel Pahuja",   handle: "neelcoaches",   code: "STRAVAMAXING", bio: "", photo: "neel.jpg", show: true },
    { name: "Anirudha Mane", handle: "_.anirudha7._", code: "ANIRUDHA100",  bio: "", photo: "anirudha.jpg", show: true },
    { name: "Vrinda Malhotra", handle: "unfiltered_.vrinda", code: "VRINDA100", bio: "", photo: "vrinda.jpg", show: true },
    { name: "Guruprasad S",  handle: "endurance.guru", code: "GURU100", bio: "", photo: "guru.jpg", show: true },
    { name: "Sunder Singh Bora", handle: "mindovermiles_100", code: "BORA100", bio: "", photo: "bora.jpg", show: true },
    { name: "Gopal Rajpurohit", handle: "gr.fitne_ss", code: "GR100", bio: "", photo: "gopal.jpg", show: true },
    { name: "Pooja Tomar", handle: "Poojat_unfiltered", code: "POOJA100", bio: "", photo: "pooja.jpg", show: true },
    { name: "Gaurav Sharma", handle: "gauravrunning_", code: "GAURAV100", bio: "", photo: "gaurav.jpg", show: true },
    { name: "Rajath R Pai", handle: "Oddlypaiii", code: "PAI100", bio: "", photo: "rajath.jpg", show: true },
    { name: "Amit Kumar", handle: "amittfits", code: "AMIT100", bio: "", photo: "amit.jpg", show: true },
    { name: "Shiva Bisht", handle: "shivabisht_", code: "SHIVA100", bio: "", photo: "shiva.jpg", show: true }
  ],

  /* One block per event. The name in quotes must match the event page. */
  events: {
    "new-year-run-2027": {
      // "waitlist" = buttons say "Join the waitlist" and open waitlistUrl
      // "open"     = buttons say "Register now" and open paymentUrl
      // "closed"   = buttons say "Registrations closed" and do nothing
      // "soon"     = buttons say "Get notified" and open notifyUrl (Instagram)
      status: "open",
      notifyUrl: "https://instagram.com/onepercentevents.in",
      waitlistUrl: "/new-year-run-2027.html#join",
      // Paste your Razorpay page link between the quotes when approved:
      paymentUrl: "https://rzp.io/rzp/nyr27-medal",
      // Certificate-only page (used by the "Certificate only" button):
      certUrl: "https://rzp.io/rzp/nyr27-cert",
      // Creator codes. Each code points to that creator's discounted payment page (paste the link when it's ready).
      codes: {
        "VISHAL100": "https://rzp.io/rzp/nyr27-vishal100",
        "MANALI100": "https://rzp.io/rzp/nyr27-manali100",
        "STRAVAMAXING": "https://rzp.io/rzp/nyr27-stravamaxing",
        "ANIRUDHA100": "https://rzp.io/rzp/nyr27-anirudha100",
        "VRINDA100": "https://rzp.io/rzp/nyr27-vrinda100-medal",
        "GURU100": "https://rzp.io/rzp/nyr27-guru100",
        "BORA100": "https://rzp.io/rzp/nyr27-bora100",
        "GR100": "https://rzp.io/rzp/nyr27-gr100",
        "FIRST100": "https://rzp.io/rzp/nyr27-first100",
        "SARTHAK100": "https://rzp.io/rzp/nyr27-sarthak100",
        "POOJA100": "https://rzp.io/rzp/nyr27-pooja100",
        "GAURAV100": "https://rzp.io/rzp/nyr27-gaurav100-medal",
        "PAI100": "https://rzp.io/rzp/nyr27-pai100-medal",
        "AMIT100": "https://rzp.io/rzp/nyr27-amit100-medal",
        "SHIVA100": "https://rzp.io/rzp/nyr27-shiva100-medal"
        // Add more like this once a creator's Razorpay page is live:
      },
      // Certificate-only pages for codes (the "Certificate only" button uses these; codes not listed here use the page above):
      certCodes: {
        "VRINDA100": "https://rzp.io/rzp/nyr27-vrinda100-cert",
        "GAURAV100": "https://rzp.io/rzp/nyr27-gaurav100-cert",
        "PAI100": "https://rzp.io/rzp/nyr27-pai100-cert",
        "AMIT100": "https://rzp.io/rzp/nyr27-amit100-cert",
        "SHIVA100": "https://rzp.io/rzp/nyr27-shiva100-cert"
      },
      // Run submission form link, added before 31 Dec:
      submitRunUrl: "",
      // WhatsApp community invite link (shown on the thank-you page after payment):
      communityUrl: "https://chat.whatsapp.com/Hkaf6NHApOr8s38bfGt970"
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
    if (s === "open" && el.getAttribute("data-plan") === "cert" && ev.certUrl) url = ev.certUrl;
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
  var heroB = document.querySelector(".hero .mrow b"), barB = document.querySelector(".sbar b");
  var heroB0 = heroB ? heroB.innerHTML : "", barB0 = barB ? barB.innerHTML : "";
  function reset() {
    if (heroB) heroB.innerHTML = heroB0;
    if (barB) barB.innerHTML = barB0;
    amtM.innerHTML = early ? "₹699<s>₹899</s>" : "₹899";
    amtE.innerHTML = "₹299";
    box.classList.remove("ok", "bad");
    if (ev.status === "open" && ev.paymentUrl) {
      document.querySelectorAll(".prices [data-event], .sbar [data-event], .hero-cta[data-event]").forEach(function (a) { a.href = (a.getAttribute("data-plan") === "cert" && ev.certUrl) ? ev.certUrl : ev.paymentUrl; });
    }
    try { sessionStorage.removeItem("opCode"); } catch (e) {}
  }
  function apply(raw, quiet) {
    var code = String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
    if (!code) return;
    if (!Object.prototype.hasOwnProperty.call(codes, code)) {
      reset(); box.classList.add("bad");
      msg.textContent = "Code not found. Check the spelling, or register at the regular price.";
      return;
    }
    if (!codes[code]) {
      reset(); box.classList.add("bad");
      msg.textContent = "This code isn't active yet. Please try again later or register at the regular price.";
      return;
    }
    box.classList.remove("bad"); box.classList.add("ok");
    input.value = code;
    amtM.innerHTML = "₹" + (medal - 100) + "<s>₹" + medal + "</s>";
    amtE.innerHTML = "₹249<s>₹299</s>";
    var codePrice = "₹" + (medal - 100) + " <s>₹" + medal + "</s>";
    if (heroB) heroB.innerHTML = codePrice;
    if (barB) barB.innerHTML = codePrice;
    msg.innerHTML = "<b>" + code + " applied.</b> ₹100 off medal entries, ₹50 off certificate entries.";
    var url = codes[code];
    if (url) {
      document.querySelectorAll(".prices [data-event], .sbar [data-event], .hero-cta[data-event]").forEach(function (a) {
        if (/^Register/.test(a.textContent)) a.href = (a.getAttribute("data-plan") === "cert") ? ((ev.certCodes || {})[code] || url) : url;
      });
    }
    try { sessionStorage.setItem("opCode", code); } catch (e) {}
    if (!quiet && typeof gtag === "function") gtag("event", "code_applied", { code: code });
  }
  btn.addEventListener("click", function () { apply(input.value); });
  input.addEventListener("input", function () {
    if (!input.value.trim()) { reset(); msg.textContent = "Enter your coupon code for ₹100 off medal entries or ₹50 off certificate entries."; }
  });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); apply(input.value); } });
  var q = new URLSearchParams(location.search).get("code"), saved = null;
  try { saved = sessionStorage.getItem("opCode"); } catch (e) {}
  if (q || saved) apply(q || saved, true);
});


/* ---------- creators section ---------- */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-creators]").forEach(function (box) {
    var ev = (ONEPERCENT.events || {})[box.getAttribute("data-creators")] || {};
    var codes = ev.codes || {};
    var list = (ONEPERCENT.creators || []).filter(function (c) { return c.show && codes[c.code]; });
    var sec = box.closest("section");
    if (!list.length) { if (sec) sec.style.display = "none"; return; }
    var onEvent = location.pathname.indexOf("new-year-run-2027") !== -1;
    function esc(t) { return String(t || "").replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
    box.innerHTML = list.map(function (c) {
      var ini = c.name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
      var av = c.photo ? '<img src="' + esc(c.photo) + '" alt="' + esc(c.name) + '" loading="lazy">' : esc(ini);
      var href = (onEvent ? "" : "new-year-run-2027.html") + "?code=" + encodeURIComponent(c.code) + "#code";
      return '<div class="creator"><div class="av">' + av + '</div><div class="info"><h3>' + esc(c.name) + '</h3>' +
        '<a class="handle" href="https://instagram.com/' + esc(c.handle) + '" target="_blank" rel="noopener">@' + esc(c.handle) + '</a>' +
        (c.bio ? '<p class="bio">' + esc(c.bio) + '</p>' : '') +
        '<a class="use" href="https://instagram.com/' + esc(c.handle) + '" target="_blank" rel="noopener">Follow on Instagram →</a></div></div>';
    }).join("");
    if (onEvent) {
      box.querySelectorAll("[data-code]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          var inp = document.getElementById("codeInput"), b = document.getElementById("codeApply");
          if (!inp || !b) return;
          e.preventDefault(); inp.value = a.getAttribute("data-code"); b.click();
          document.getElementById("code").scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }
  });
});
