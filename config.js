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
    { name: "Shiva Bisht", handle: "shivabisht_", code: "SHIVA100", bio: "", photo: "shiva.jpg", show: true },
    { name: "Anand Kumar", handle: "trainfuelrecover", code: "TFR100", bio: "", photo: "", show: true }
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
        "SHIVA100": "https://rzp.io/rzp/nyr27-shiva100-medal",
        "TFR100": "https://rzp.io/rzp/nyr27-tfr100"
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
      communityUrl: "https://chat.whatsapp.com/K4EFBI8ShYrJo9ff3ziJRL"
    }
    /* To add an event, copy the block above, put a comma after the
       previous block's closing brace, and change the name and links. */
  }
};


/* ============================================================
   PRICE, DATES + COUNTDOWN  (edit these lines)
   All times are India time (IST, +05:30), whatever the visitor's phone says.
   ============================================================ */
var OFFER = {
  start:          "2026-12-23T00:00:00+05:30", // Christmas price starts showing
  end:            "2026-12-26T23:59:59+05:30", // Christmas price ends (26 Dec, 11:59 PM)
  christmasPrice: 699,                         // medal entry during the offer
  regularPrice:   699,                         // medal entry after the offer (stays ₹699)
  oldPrice:       899,                         // earlier price, shown crossed out (set to 0 to hide it)
  codeDiscount:   100,                         // creator code: ₹100 off medal entries
  runStart:       "2026-12-31T00:00:00+05:30", // the run window opens
  regClose:       "2027-01-03T23:59:59+05:30", // registrations close: buttons switch to "Registrations closed" by themselves
  runEnd:         "2027-01-14T23:59:59+05:30"  // the run window closes; bar disappears after this
};

/* After the closing time every Register button turns into "Registrations closed" */
(function () {
  var n = Date.now(), live = /(^|\.)onepercentevents\.in$/.test(location.hostname);
  try { var q = new URLSearchParams(location.search).get("testnow"); if (!live && q && !isNaN(Date.parse(q))) n = Date.parse(q); } catch (e) {}
  if (n > Date.parse(OFFER.regClose)) ONEPERCENT.events["new-year-run-2027"].status = "closed";
})();

/* THE 1% WALL: LEVEL 1 FINISHERS
   Only people who ticked "Yes, you can feature me" on the run form. To add someone, put their name
   in quotes, with a comma, under the distance they finished. To take someone off, delete their name. */
var WALL = {"42K": ["Dharm Patel", "Saurabh Topno"], "21K": ["Bishal Roy", "Daring Durga", "Hansraj Meena", "Hardik Tiwari", "Jaydevsinh Solanki", "Karamjeet Singh", "Mayank Srivastava", "Md Kaif", "Narendra Pal", "Puneet Dhankad", "Rishabh Kumar", "Ruchir Davda", "Vansh Rao", "Vinayak Gupta", "Vitasta Abrol"], "10K": ["Aangan Sah", "Abdullah Hassan", "Abhishek Kisan", "Adarsh Ramesh", "Aditi Chavan", "Aditya Verma", "Ankur Rajain", "Anmol Gupta", "Arib Mohd Shamim Patangwala", "Arun Singh", "Ashish Ranjan", "Ashlesha Sawarkar", "Ayushka Sahu", "Chiranjeeb Mohan", "Deekshith Dsouza", "Dhairya Rathore", "Dhruv Pant", "Dibyaakansha Adhikari", "Dr. Ajay Bade", "Ekansh Juneja", "Farhan Haider", "Gagandeep Jitender Gogia", "Gaurav Sharma", "Harish", "Harsh Priyadarshi", "Hrideepta Ramchiary", "K Prasad Pai", "Katifa Mannat", "Kavita Singh", "Khushal Dudhagara", "Khushal Sharma", "Kumar Sanjay", "Lakshay Gupta", "M Giridhar Bhandary", "Manisha Kailash Mogle", "Mausam Kumari", "Meka Sriram", "Mohit Goyal", "Muanthang Gualnam", "Nagashree Bhat", "Nidhi M Chauhan", "Nishchal Pawankumar Banthia", "Om Bhalodiya", "Pavithra Nalval Suresh", "Pooja Tomar", "Prachi Dhargawe", "Pratham Kurhade", "Preeti Sehrawat", "Premkumar Locharla", "Priya Sehra", "Purrvesh Shah", "Rina E. Veronica", "Risabh Shah", "Rohith K", "Rudra Pratap Singh Chauhan", "S Sujith", "Saksham Vohra", "Sanidhya Bhupesh", "Satyam Wahi", "Shahrukh Khan Patan", "Shailesh Thapa", "Shrinkhala Kushwaha", "Simran Mehta", "Smarth Vij", "Smitali Babu Mokashi", "Sonali Bhujade", "Sourav Banerjee", "Srishti Sahani", "Suraj Belwal", "Tukaram Ashok Chavan", "Vaibhav Dalvi", "Velappan S G", "Vicky Kumar", "Vipul Uppal", "Youngstar Singh"], "5K": ["Aayush Kumar Gupta", "Abhinandan M", "Abigail Tinjamnem Haokip", "Acsarus", "Akshay Dinesh Sharma", "Akshay Shetty", "Anannya Arup Ganguly", "Anoop Verma", "Avijit Mandal", "Chinmayee Kharche", "Debarshi Saha", "Deepak Vasntrao Mote", "Deepanshu Jakhar", "Deepshikha", "Dhruvi Ranwala", "Dhyaan Patel", "Dipannita Mistri", "Divesh Bangera", "Farhan Khan", "Guruprasad S", "Hammad Ali", "Harjeet Singh", "Harsh Datir", "Harsh Peeru", "Himanshu K Nanda", "Iliyas Salim Shikalgar", "Karan N. Shah", "Kartik Shirsat", "Krishna Bansal", "Luckyrajsinh Vaghela", "Madhavananda M", "Manu Shukla", "Mayur G Hegde", "Mayur Gandhi", "Megha Bhattacharya", "Melroy Fernandes", "Mini Bhardwaj", "Mitika Desai", "Muhammed Numaan Khan", "Murshid Ahmed Khan", "Muskan Yunus Memon", "Naman Kansal", "Niharika Mahajan", "Parth Kotkar", "Pavanadithya Karnan", "Pawankumar Patel", "Pinki Naskar", "Pradhumnya Khanayat", "Pranav Suhas", "Pratik Shivaji Gole", "Pratik Somani", "Pratik Subhash Putran", "Pururaj Singh Dandotia", "Rajath R Pai", "Rakshith Reddy", "Ritesh Vishwanath Potekar", "Ritik Chawre", "Rudra Pandit", "Rukkaiya Khatoon", "Sai Bharath", "Saloni Shenoy", "Sanidhya Dhurve", "Sara Syed", "Sarvjeet Kaur", "Saurabh Sharma", "Sharukh Ali Syed", "Shashikiran", "Shiva Bisht", "Shivam Dewanjee", "Shivani Singh", "Shreya Dash", "Shrikant Sharma", "Siddhant Pravin Chavan", "Sneha Jain", "Sridharan S", "Srijan Mohan", "Sujit Basak", "Sunrit Banerjee", "Supriya R", "Surya Teja Allam", "Tanisha Singh", "Tejpreet Singh", "Tushar Kothari", "Varun Jajodia", "Vedant Bhoj", "Vishal Kumar Jha", "Vishnu", "Vishwesh Tripathi", "Vivan Gaur", "Yash Kumar Burnwal", "Yash Saxena", "Ziya Vohra"], "3K": ["Aayush Sharma", "Ankit Gupta", "Anoop Agrahari", "Anurag Agarwal", "Ashutosh Agarwal", "Ayan Tripathi", "Bala Ganesh", "Delfina Deianira", "Devang Choudhary", "Disha Sahu", "Gauri K Jayan", "Heer Rathour", "Indrani Dutta", "Ishani Dutta", "J Balaji Yuwan Prakash", "Jeneesh Patel", "Karthikeyan K", "Kedar Sanjay Jadhav", "Komal Nalawade", "Lekhashree G", "Mahin Vaidya", "Muskan Kothari", "Nida Noushad Alekar", "Nikhil Ravi", "Ramitha V", "Reetika Malhotra", "Sarthak Saluja", "Shivam Tapwal", "Sumukh A C", "Vaishnavi Singh"]};

/* Snow effect on the pink sections: true = on, false = off */
var SNOW = true;
/* Firework lines behind the headline: true = on, false = off */
var FIREWORKS = true;

/* Runner names shown under the Register button, one at a time, every 5 seconds.
   First names only, with the distance. Add or remove lines by hand.
   Leave the list empty  ( var RUNNERS = []; )  to hide the line. */
var RUNNERS = [
    { name: "Akshay", distance: "21K" },
    { name: "Vansh", distance: "21K" },
    { name: "Kanishk", distance: "5K" },
    { name: "Preet", distance: "5K" },
    { name: "Shashikiran", distance: "5K" },
    { name: "Dhairya", distance: "10K" },
    { name: "Narendra", distance: "21K" },
    { name: "Bhoomika", distance: "5K" },
    { name: "Avinash", distance: "10K" },
    { name: "Suraj", distance: "10K" },
    { name: "Sushmitha", distance: "3K" },
    { name: "Shri", distance: "5K" },
    { name: "Debjoyti", distance: "5K" },
    { name: "Pulkit", distance: "5K" },
    { name: "Kartik", distance: "5K" },
    { name: "Ayushka", distance: "10K" },
    { name: "Gagandeep", distance: "10K" },
    { name: "Ashwini", distance: "5K" },
    { name: "Phani", distance: "5K" },
    { name: "Yuvaraj", distance: "3K" },
    { name: "Ishani", distance: "3K" },
    { name: "Afsana", distance: "5K" },
    { name: "Ashutosh", distance: "10K" },
    { name: "Mayur", distance: "5K" },
    { name: "Payal", distance: "5K" },
    { name: "Purvesh", distance: "10K" },
    { name: "Adilkhan", distance: "5K" },
    { name: "Sakshi", distance: "3K" },
    { name: "Dibyaakansha", distance: "10K" },
    { name: "Rudra", distance: "5K" },
    { name: "Griselle", distance: "5K" },
    { name: "Tejpreet", distance: "5K" },
    { name: "Acsarus", distance: "5K" },
    { name: "Lanu", distance: "10K" },
    { name: "Dharm", distance: "42K" },
    { name: "Kartik", distance: "10K" },
    { name: "Chinmayee", distance: "5K" },
    { name: "Mudit", distance: "5K" },
    { name: "Akanksha", distance: "5K" },
    { name: "Kisholay", distance: "5K" },
    { name: "Rishabh", distance: "21K" },
    { name: "Dhruv", distance: "10K" },
    { name: "Aditya", distance: "5K" },
    { name: "Smit", distance: "42K" },
    { name: "Sneha", distance: "10K" },
    { name: "Shatrughan", distance: "5K" },
    { name: "Ashutosh", distance: "3K" },
    { name: "Arpita", distance: "5K" },
    { name: "Muhammed", distance: "5K" },
    { name: "Panya", distance: "10K" },
    { name: "Deep", distance: "10K" },
    { name: "Aakash", distance: "10K" },
    { name: "Satyam", distance: "10K" },
    { name: "Velappan", distance: "10K" },
    { name: "Jimit", distance: "10K" },
    { name: "Abhishek", distance: "10K" },
    { name: "Rehan", distance: "10K" },
    { name: "Hammad", distance: "5K" },
    { name: "Denzil", distance: "5K" },
    { name: "Udit", distance: "5K" }
];


/* ---------- Christmas offer: clock, prices, top bar, sticky button, runner names ---------- */
(function () {
  var T = function (x) { return Date.parse(x); };
  var LIVE_HOSTS = ["onepercentevents.in", "www.onepercentevents.in"];
  var isLive = LIVE_HOSTS.indexOf(location.hostname) !== -1;
  // Test clock (preview only, never on the live site): ?testnow=2026-12-26T23:59:30+05:30
  var shift = 0;
  try {
    var tn = new URLSearchParams(location.search).get("testnow") || (window.OP_TESTNOW || "");
    if (tn && !isLive && !isNaN(T(tn))) shift = T(tn) - Date.now();
  } catch (e) {}
  function now() { return Date.now() + shift; }
  window.OP_setTestNow = function (iso) { if (isLive) return; shift = iso ? T(iso) - Date.now() : 0; window.OP_tick && window.OP_tick(true); };
  function xmasOn() { var n = now(); return n >= T(OFFER.start) && n <= T(OFFER.end); }
  window.OP_medalPrice = function () { return xmasOn() ? OFFER.christmasPrice : OFFER.regularPrice; };
  window.OP_xmasOn = xmasOn;
  /* "Closes tomorrow / tonight" line, always the true closing time */
  function closeNote() { var n = now(); return n >= T("2027-01-03T00:00:00+05:30") ? "Closes tonight, 11:59 PM" : n >= T("2027-01-02T00:00:00+05:30") ? "Closes tomorrow, 11:59 PM" : "Registrations close 3 Jan"; }
  function phase() {
    var n = now();
    if (n < T(OFFER.start)) return "pre";
    if (n <= T(OFFER.end)) return "xmas";
    if (n < T(OFFER.runStart)) return "soon";
    if (n <= T(OFFER.regClose)) return "live";
    if (n <= T(OFFER.runEnd)) return "closed";
    return "over";
  }
  function pad(x) { return (x < 10 ? "0" : "") + x; }
  function left(ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    return (d ? d + "d " : "") + h + "h " + pad(m) + "m " + pad(sec) + "s";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var ev = (ONEPERCENT.events || {})["new-year-run-2027"] || {};
    var onEvent = location.pathname.indexOf("new-year-run-2027") !== -1;
    /* floating Register bar on every page (phones), except the thank-you page */
    if (!document.querySelector(".sbar") && location.pathname.indexOf("thanks") === -1) {
      var fb = document.createElement("div");
      fb.className = "sbar on"; fb.id = "sbar";
      fb.innerHTML = '<div><b data-medal-price>₹' + OFFER.regularPrice + '</b><span class="pnote">New Year Run 2027</span></div><a class="btn" data-event="new-year-run-2027" href="' + (ev.paymentUrl || "new-year-run-2027.html") + '">Register now</a>';
      document.body.appendChild(fb); document.body.classList.add("has-sbar");
    }
    var hasBottomBar = !!document.querySelector(".sbar, .mbar");

    /* firework lines, drawn once behind the headline */
    var hero = document.querySelector(".hero");
    if (hero && FIREWORKS && now() < T("2027-01-04T00:00:00+05:30")) {
      var ns = '<svg class="fw" viewBox="0 0 200 200" aria-hidden="true">', bursts = [["f1", 14], ["f2", 11], ["f3", 16]], out = "";
      bursts.forEach(function (b) {
        var r = "";
        for (var a = 0; a < b[1]; a++) { var th = a / b[1] * 2 * Math.PI, L = a % 2 ? 92 : 74, c = Math.cos(th), s = Math.sin(th); r += '<line pathLength="100" x1="' + (100 + c * 22).toFixed(1) + '" y1="' + (100 + s * 22).toFixed(1) + '" x2="' + (100 + c * L).toFixed(1) + '" y2="' + (100 + s * L).toFixed(1) + '"/>'; }
        out += ns.replace('"fw"', '"fw ' + b[0] + '"') + r + '</svg>';
      });
      hero.insertAdjacentHTML("afterbegin", out);
    }

    /* snow only: hide the Christmas tree and the string of lights in the top bar */
    var st = document.createElement("style");
    st.textContent = ".snowonly .ubar-t::before,.snowonly .ubar-in::before,.snowonly .ubar-in::after{display:none!important}.snowonly .ubar{background-image:none!important;animation:none!important;padding-bottom:0!important}";
    document.head.appendChild(st);

    /* top bar */
    var bar = document.createElement("div");
    bar.className = "ubar" + (hasBottomBar ? " ubar-mob-nobtn" : "");
    bar.id = "ubar";
    bar.innerHTML = '<div class="ubar-in"><span class="ubar-t"></span><a class="ubar-btn" data-event="new-year-run-2027" href="' + (ev.paymentUrl || "new-year-run-2027.html") + '">Register now</a></div>';
    document.body.insertBefore(bar, document.body.firstChild);
    var txt = bar.querySelector(".ubar-t"), btn = bar.querySelector(".ubar-btn");
    function setH() { document.documentElement.style.setProperty("--ubar-h", bar.hidden ? "0px" : bar.offsetHeight + "px"); }

    /* prices shown on the event page */
    var heroB = document.querySelector(".hero .mrow b"), sbarB = document.querySelector(".sbar b");
    var notes = document.querySelectorAll(".pnote"), amtM = document.getElementById("amtMedal"), medalNote = document.getElementById("medalNote");
    var note0 = medalNote ? medalNote.textContent : "", sbarNote2 = document.querySelector(".sbar .pnote");
    window.OP_renderPrices = function () {
      var x = xmasOn(), box = document.querySelector("[data-codes]");
      var coded = box && box.classList.contains("ok");
      var reg = OFFER.regularPrice, pay = window.OP_medalPrice() - (coded ? OFFER.codeDiscount : 0), was = Math.max(OFFER.oldPrice || 0, reg), off = was - pay;
      var html = off > 0
        ? '<span class="pnew">₹' + pay + '</span><s class="pold">₹' + was + '</s><em class="poff">₹' + off + ' OFF</em>'
        : '<span class="pnew">₹' + reg + '</span>';
      if (heroB) heroB.innerHTML = html;
      if (sbarB) sbarB.innerHTML = html;
      if (amtM) amtM.innerHTML = html;
      document.querySelectorAll("[data-medal-price]").forEach(function (e) { e.innerHTML = html; });
      notes.forEach(function (n) { if (n !== sbarNote2) n.textContent = x ? "Save ₹" + (reg - OFFER.christmasPrice) + " till 26 Dec" : closeNote(); });
      if (medalNote) medalNote.textContent = x ? "Christmas price till 26 Dec, 11:59 PM. Then ₹" + reg + "." : note0;
    };


    var lastNote = "";

    var lastPhase = null, lastX = null, sbarNote = document.querySelector(".sbar .pnote");
    window.OP_tick = function (force) {
      var p = phase(), n = now(), x = xmasOn();
      if (p === "pre" || p === "over") { bar.hidden = true; }
      else {
        bar.hidden = false;
        if (p === "xmas") {
          var ms0 = T(OFFER.end) - n;
          txt.innerHTML = '<span class="ub-l">Save ₹' + (OFFER.regularPrice - OFFER.christmasPrice) + ': Christmas price </span><span class="ub-s">Save ₹' + (OFFER.regularPrice - OFFER.christmasPrice) + ' · </span><b>₹' + OFFER.christmasPrice + '</b> ends in <b class="cd">' + left(ms0) + '</b>';
          var sx = Math.max(0, Math.floor(ms0 / 1000)), parts = { d: Math.floor(sx / 86400), h: pad(Math.floor(sx % 86400 / 3600)), m: pad(Math.floor(sx % 3600 / 60)), s: pad(sx % 60) };
          document.querySelectorAll("[data-cd]").forEach(function (e) { e.textContent = parts[e.getAttribute("data-cd")]; });
          if (sbarNote) sbarNote.textContent = "Ends in " + left(ms0).replace(/ \d+s$/, "");
        }
        else if (p === "soon") {
          var ms = T(OFFER.runStart) - n, days = Math.ceil(ms / 86400000);
          txt.innerHTML = ms > 86400000 ? 'The door opens in <b>' + days + ' days</b>' : 'The door opens in <b>' + left(ms).replace(/ \d+s$/, "") + '</b>';
        }
        else if (p === "live") {
          var J1 = T("2027-01-01T00:00:00+05:30"), J2 = T("2027-01-02T00:00:00+05:30"), J3 = T("2027-01-03T00:00:00+05:30");
          txt.innerHTML = n < J1 ? 'Last day of 2026. <b>The door is open.</b>' : n < J2 ? 'Happy New Year. <b>Day 1. Go finish.</b>' : n < J3 ? 'Registrations close <b>tomorrow, 11:59 PM</b>' : '<b>Last day.</b> Closes <b>tonight, 11:59 PM</b>';
        }
        else if (p === "closed") txt.innerHTML = 'The run is live. Finish your run by <b>14 Jan</b>.';
        btn.style.display = (p === "closed") ? "none" : "";
      }
      var openNow = p === "soon" || p === "live";
      var cn = openNow ? closeNote() : ""; if (cn !== lastNote) { lastNote = cn; window.OP_renderPrices(); if (cn && sbarNote) sbarNote.textContent = cn; setH(); }
      document.querySelectorAll(".nybox").forEach(function (e) { e.hidden = !openNow; });
      if (openNow) {
        var q = Math.max(0, Math.floor((T(OFFER.regClose) - n) / 1000)), cd = { d: Math.floor(q / 86400), h: pad(Math.floor(q % 86400 / 3600)), m: pad(Math.floor(q % 3600 / 60)), s: pad(q % 60) };
        document.querySelectorAll("[data-cd]").forEach(function (e) { e.textContent = cd[e.getAttribute("data-cd")]; });
      }
      if (p === "closed" || p === "over") {
        document.querySelectorAll("[data-close-note]").forEach(function (e) { e.textContent = p === "closed" ? "Registrations are closed. Registered runners can finish any day up to 14 January." : "This challenge is over. Follow us for the next one."; });
        notes.forEach(function (e) { e.textContent = "Registrations closed"; }); if (medalNote) medalNote.textContent = "Registrations closed on 3 January.";
      }
      /* Snow stays on until the run window ends. The Christmas tree and lights show only during the Christmas offer. */
      document.documentElement.classList.toggle("xmas", p === "xmas" || (SNOW && p !== "pre" && p !== "over"));
      document.documentElement.classList.toggle("snowonly", p !== "xmas");
      var sb = document.getElementById("sbar"); if (sb) sb.classList.toggle("off", p === "closed" || p === "over"); if (sb) document.body.classList.toggle("has-sbar", p !== "closed" && p !== "over");
      if (p !== "xmas" && sbarNote && sbarNote.textContent.indexOf("Ends in") === 0) sbarNote.textContent = "Registrations close 3 Jan";
      if (p !== lastPhase || force) { setH(); lastPhase = p; }
      if (x !== lastX || force) { lastX = x; window.OP_renderPrices(); }
    };
    window.OP_tick(true);
    setInterval(window.OP_tick, 1000);
    window.addEventListener("resize", setH);

    /* sticky Register button at the bottom on phones: hide it while the main Register button is on screen */
    var sbar = document.querySelector(".sbar"), main = document.querySelector(".hero .hero-cta");
    if (sbar) sbar.classList.add("on"); // always visible on phones

    /* runner names */
    var wall = document.getElementById("runners");
    if (wall && RUNNERS.length) {
      var e2 = function (v) { return String(v).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); };
      var chips = function (list) { var h = list.map(function (r) { return '<span class="rw-chip"><b>' + e2(r.name) + '</b> ' + e2(r.distance) + '</span>'; }).join(""); return h + h; };
      var half = Math.ceil(RUNNERS.length / 2);
      document.getElementById("rwA").innerHTML = chips(RUNNERS.slice(0, half));
      document.getElementById("rwB").innerHTML = chips(RUNNERS.slice(half));
      wall.hidden = false;
    }
    var lines = document.querySelectorAll(".runline");
    if (lines.length && RUNNERS.length) {
      var order = RUNNERS.slice();
      for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
      var k = 0;
      var esc = function (t) { return String(t).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); };
      var show = function () {
        var r = order[k % order.length]; k++;
        lines.forEach(function (l) { l.classList.remove("in"); });
        setTimeout(function () { lines.forEach(function (l) { l.innerHTML = '<span class="dot"></span><b>' + esc(r.name) + '</b> is running the ' + esc(r.distance); l.classList.add("in"); }); }, 250);
      };
      lines.forEach(function (l) { l.hidden = false; }); show(); setInterval(show, 5000);
    }

    /* test panel: preview copies only, never on the live site */
    if (!isLive) {
      var tp = document.createElement("div");
      tp.className = "op-test";
      tp.innerHTML = '<b class="op-tg">Test clock ▾</b><div class="op-bs">' +
        ['Real time|', '2 Jan|2027-01-02T10:00:00+05:30', '3 Jan (last day)|2027-01-03T20:00:00+05:30', '4 Jan (closed)|2027-01-04T10:00:00+05:30']
          .map(function (o) { var a = o.split("|"); return '<button type="button" data-t="' + a[1] + '">' + a[0] + '</button>'; }).join("") + '</div>';
      document.body.appendChild(tp);
      tp.addEventListener("click", function (e) { if (e.target.closest(".op-tg")) { tp.classList.toggle("open"); return; } var b = e.target.closest("button"); if (b) { window.OP_setTestNow(b.getAttribute("data-t")); tp.querySelectorAll("button").forEach(function (x) { x.classList.toggle("sel", x === b); }); } });
    }
  });
})();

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
  var medalNow = function () { return window.OP_medalPrice ? window.OP_medalPrice() : 699; };
  var heroB = document.querySelector(".hero .mrow b"), barB = document.querySelector(".sbar b");
  var heroB0 = heroB ? heroB.innerHTML : "", barB0 = barB ? barB.innerHTML : "";
  function reset() {
    box.classList.remove("ok");
    if (window.OP_renderPrices) window.OP_renderPrices(); else { if (heroB) heroB.innerHTML = heroB0; if (barB) barB.innerHTML = barB0; amtM.innerHTML = "₹699"; }
    if (amtE) amtE.innerHTML = "₹299";
    box.classList.remove("ok", "bad");
    if (ev.status === "open" && ev.paymentUrl) {
      document.querySelectorAll(".prices [data-event], .sbar [data-event], .hero-cta[data-event], .ubar [data-event]").forEach(function (a) { a.href = (a.getAttribute("data-plan") === "cert" && ev.certUrl) ? ev.certUrl : ev.paymentUrl; });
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
    /* Codes switched off during the Christmas price (their Razorpay page wasn't changed). Add or remove codes here. */
    var OFF_DURING_XMAS = ["SARTHAK100"];
    if (OFF_DURING_XMAS.indexOf(code) !== -1 && OFFER.regularPrice < 899) {
      reset(); box.classList.add("bad");
      try { sessionStorage.removeItem("opCode"); } catch (e) {}
      msg.textContent = "This code can't be used right now. The current price of ₹699 is already lower.";
      return;
    }
    if (!codes[code]) {
      reset(); box.classList.add("bad");
      msg.textContent = "This code isn't active yet. Please try again later or register at the regular price.";
      return;
    }
    box.classList.remove("bad"); box.classList.add("ok");
    input.value = code;
    if (amtE) amtE.innerHTML = "₹249<s>₹299</s>";
    if (window.OP_renderPrices) window.OP_renderPrices();
    msg.innerHTML = "<b>" + code + " applied.</b> ₹100 off.";
    var url = codes[code];
    if (url) {
      document.querySelectorAll(".prices [data-event], .sbar [data-event], .hero-cta[data-event], .ubar [data-event]").forEach(function (a) {
        if (/^Register/.test(a.textContent)) a.href = (a.getAttribute("data-plan") === "cert") ? ((ev.certCodes || {})[code] || url) : url;
      });
    }
    try { sessionStorage.setItem("opCode", code); } catch (e) {}
    if (!quiet && typeof gtag === "function") gtag("event", "code_applied", { code: code });
  }
  btn.addEventListener("click", function () { apply(input.value); });
  input.addEventListener("input", function () {
    if (!input.value.trim()) { reset(); msg.textContent = "Enter your code for ₹100 off."; }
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


/* ---------- the 1% Wall ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("wallNames");
  if (!box || typeof WALL === "undefined") return;
  box.innerHTML = Object.keys(WALL).map(function (d) {
    return '<div class="wl-g"><h3>' + d + '</h3><ul>' + WALL[d].map(function (n) { return "<li>" + n.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</li>"; }).join("") + "</ul></div>";
  }).join("");
  var sec = box.closest(".wall"), b = document.getElementById("wallMore");
  if (b) b.addEventListener("click", function () {
    var open = sec.classList.toggle("open");
    b.setAttribute("aria-expanded", open); b.textContent = open ? "Show fewer names" : "See every name";
    if (!open) sec.scrollIntoView({ behavior: "smooth" });
  });
});
