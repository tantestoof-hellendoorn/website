// Tante Stoof – kleine scripts voor de homepage. De pagina werkt ook zonder dit bestand.

// 0. Menuknop op mobiel
(function () {
  var knop = document.querySelector(".menu-knop");
  var kop = document.querySelector(".kop");
  if (!knop || !kop) return;
  knop.addEventListener("click", function () {
    var open = kop.classList.toggle("open");
    knop.setAttribute("aria-expanded", open ? "true" : "false");
    knop.textContent = open ? "Sluiten" : "Menu";
  });
  kop.querySelectorAll(".menu a").forEach(function (a) {
    a.addEventListener("click", function () {
      kop.classList.remove("open"); knop.setAttribute("aria-expanded", "false"); knop.textContent = "Menu";
    });
  });
})();

// 0a. Menuregels voor een seizoen: data-seizoen="MM-DD MM-DD" (eerste en laatste dag). Buiten tantestoof.nl (testsite) altijd zichtbaar.
(function () {
  var dag = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(new Date()).slice(5); // MM-DD
  var test = !/(^|\.)tantestoof\.nl$/.test(location.hostname);
  document.querySelectorAll("[data-seizoen]").forEach(function (li) {
    var s = li.getAttribute("data-seizoen").split(" ");
    li.hidden = !test && (dag < s[0] || dag > s[1]);
  });
})();

// 0b. Vaste menubalk: paars na het scrollen; op mobiel weg bij omlaag, terug bij omhoog scrollen
(function () {
  var kop = document.querySelector(".kop");
  if (!kop) return;
  var mobiel = window.matchMedia("(max-width: 1080px)");
  var vorige = window.scrollY, bezig = false;
  function bijwerken() {
    var y = window.scrollY;
    kop.classList.toggle("vast", y > 40);
    var omlaag = y > vorige + 4, omhoog = y < vorige - 4;
    if (!mobiel.matches || y < 200 || kop.classList.contains("open")) kop.classList.remove("weg");
    else if (omlaag) kop.classList.add("weg");
    else if (omhoog) kop.classList.remove("weg");
    if (omlaag || omhoog) vorige = y;
    bezig = false;
  }
  window.addEventListener("scroll", function () {
    if (!bezig) { bezig = true; requestAnimationFrame(bijwerken); }
  }, { passive: true });
  bijwerken();
})();

// 1. Hero-video: alleen starten als de bezoeker geen "minder beweging" of "databesparing" heeft aanstaan.
(function () {
  var video = document.querySelector("[data-hero]");
  if (!video) return;
  var rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var zuinig = navigator.connection && navigator.connection.saveData;
  if (rustig || zuinig) { video.remove(); return; } // de poster-foto blijft staan
  video.preload = "auto";
  video.load();
  var p = video.play();
  if (p && p.catch) p.catch(function () { /* autoplay geweigerd: poster blijft zichtbaar */ });
})();

// 1a. Filmpjes in het drieluik: meteen starten (staan bovenaan), behalve bij "minder beweging" of databesparing.
(function () {
  var films = document.querySelectorAll("video[data-luik]");
  if (!films.length) return;
  var rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var zuinig = navigator.connection && navigator.connection.saveData;
  films.forEach(function (v) {
    if (rustig || zuinig) { v.remove(); return; }       // de foto eronder blijft staan
    v.addEventListener("playing", function () { v.classList.add("speelt"); });
    v.preload = "auto";
    var p = v.play();
    if (p && p.catch) p.catch(function () { /* autoplay geweigerd: foto blijft zichtbaar */ });
  });
})();

// 1b. Filmpjes verderop pas laden en afspelen als ze in beeld komen (scheelt data op mobiel)
(function () {
  var films = document.querySelectorAll("video[data-inbeeld]");
  var rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!films.length || rustig || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (items) {
    items.forEach(function (i) {
      var v = i.target;
      if (i.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.4 });
  films.forEach(function (v) {
    io.observe(v);
    v.addEventListener("click", function () { v.paused ? v.play() : v.pause(); }); // tik = pauze/verder
  });
})();

// 2. "Nu bij Tante": toont wat er op dit moment te doen is (Nederlandse tijd).
//    Tijden komen van de kaarten; pas ze hier aan als ze veranderen.
(function () {
  var wanneer = document.querySelector("[data-nu-wanneer]");
  var wat = document.querySelector("[data-nu-wat]");
  if (!wanneer || !wat) return;

  var delen = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date());
  var d = {}; delen.forEach(function (x) { d[x.type] = x.value; });
  var dag = d.weekday;                          // Mon, Tue, ... Sun
  var t = parseInt(d.hour, 10) * 60 + parseInt(d.minute, 10);
  var weekend = dag === "Fri" || dag === "Sat" || dag === "Sun";
  var zondag = dag === "Sun";
  var u = function (h, m) { return h * 60 + (m || 0); };

  // Keuken: ma t/m do tot 20:00, vr t/m zo tot 22:00 (bevestigd door de eigenaar, 9-12-2026)
  var keukenDicht = weekend ? "22:00" : "20:00";
  var a, b;
  if (t < u(10)) { a = "Nog even geduld"; b = "Vandaag open van 10:00 tot 22:00, keuken tot " + keukenDicht; }
  else if (t >= u(22)) { a = "We zijn dicht"; b = "Morgen weer open vanaf 10:00"; }
  else if (t < u(zondag ? 11 : 12)) { a = "We zijn open"; b = "De lunch begint om " + (zondag ? "11:00" : "12:00") + ", keuken open tot " + keukenDicht; }
  else if (t < u(14)) { a = "Nu: lunch"; b = "Broodjes, salades en Flammkuchen tot 14:00"; }
  else if (t < u(16)) { a = "Nu: borrel"; b = weekend ? "Om 16:00 begint de proeverij" : "Bitterballen, nacho's en de Stoofplank. Keuken open tot 20:00"; }
  else if (weekend) { a = "Nu: proeverij"; b = "Onbeperkt proeven, € 49,50 per persoon. Reserveren aanbevolen"; }
  else if (t < u(20)) { a = "We zijn open"; b = "De keuken is open tot 20:00"; }
  else { a = "Keuken gesloten"; b = "De bar is nog open tot 22:00 voor een drankje"; }

  wanneer.textContent = a;
  wat.textContent = b;
  // Tijdens de proeverij zegt de balk het al; dan de extra regel weglaten
  var proef = document.querySelector("[data-nu-proef]");
  if (proef && weekend && t >= u(16) && t < u(22)) proef.hidden = true;
})();

// 3. Oranje "Reserveer"-knoppen: de Taurus-module (blauwe knop rechtsonder) kan niet van buitenaf
//    worden geopend. Daarom wijzen onze knoppen ernaar: de blauwe knop licht op met een tekstballon.
//    Zonder Taurus-module (of zonder JavaScript) gaat de link gewoon naar de pagina reserveren/.
(function () {
  var ballon;
  function wijs(e) {
    var taurus = document.getElementById("iframeTaurus");
    if (!taurus) return;                       // module niet geladen: normale link volgen
    e.preventDefault();
    if (!ballon) {
      ballon = document.createElement("div");
      ballon.className = "reserveer-ballon";
      ballon.setAttribute("role", "status");
      document.body.appendChild(ballon);
    }
    ballon.textContent = "Klik hier op Reserveer en kies je datum, aantal personen en tijd.";
    ballon.classList.remove("zichtbaar"); void ballon.offsetWidth; ballon.classList.add("zichtbaar");
    taurus.classList.remove("wijs"); void taurus.offsetWidth; taurus.classList.add("wijs");
    clearTimeout(wijs.t);
    wijs.t = setTimeout(function () { ballon.classList.remove("zichtbaar"); taurus.classList.remove("wijs"); }, 6000);
  }
  document.querySelectorAll('a[href$="reserveren/"]').forEach(function (a) { a.addEventListener("click", wijs); });
})();

// 4. Feestenpagina: "Dit wil ik aanvragen" vult het formulier alvast in.
(function () {
  var keuze = document.getElementById("kies-arrangement");
  if (!keuze) return;
  document.querySelectorAll("[data-kies]").forEach(function (a) {
    a.addEventListener("click", function () {
      keuze.value = a.getAttribute("data-kies");
      var groep = keuze.selectedOptions[0] && keuze.selectedOptions[0].parentNode.label;
      var soort = keuze.form.elements["Soort"];
      if (groep && soort && !soort.value) {
        soort.value = groep === "Catering" ? "Catering thuis of op het werk"
                    : groep === "Kinderfeestjes" ? "Kinderfeestje" : "Feest in de bar of het restaurant";
      }
    });
  });
})();

// 5. Aanvraagformulier: opent een nette e-mail aan info@tantestoof.nl met alles ingevuld.
//    Tijdelijk, tot er hosting is die een formulier zelf kan versturen.
(function () {
  var form = document.getElementById("aanvraag-formulier");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var regels = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && el.value) regels.push(el.name + ": " + el.value);
    });
    var onderwerp = "Aanvraag: " + (form.elements["Arrangement"].value || form.elements["Soort"].value);
    window.location.href = "mailto:info@tantestoof.nl?subject=" + encodeURIComponent(onderwerp) +
      "&body=" + encodeURIComponent(regels.join("\n"));
  });
})();

// 6. Mededeling van de zaak: op computer, laptop en tablet (vanaf 768 px breed) een pop-up,
//    op mobiel een regel bovenaan de oranje balk (alleen op de homepage, daar staat die balk).
//    Aanpassen: alleen het blok MELDING hieronder. Uitzetten: aan: false.
(function () {
  var MELDING = {
    aan: true,
    vanaf: "2026-12-09",   // eerste dag (JJJJ-MM-DD)
    tot: "",               // laatste dag; leeg = geen einddatum
    alleenTest: true,      // true = alleen op het testadres, nooit op tantestoof.nl
    elkBezoek: true,       // true = bij elk bezoek; false = één keer per bezoeker
    titel: "Hallo Julia en Joyce,",
    tekst: "Veel plezier met het afbouwen, verbeteren en veranderen van de site. Ik zie het eindresultaat met vertrouwen tegemoet.",
    afzender: "Groeten Mark",
    knop: null             // bijv. { tekst: "Bekijk het kerstbuffet", link: "/kerst/" }
  };

  var m = MELDING;
  if (!m.aan || document.body.hasAttribute("data-zonder-mededeling")) return; // o.a. niet op de bestelpagina voor kerst
  if (m.alleenTest && /(^|\.)tantestoof\.nl$/.test(location.hostname)) return;
  var vandaag = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(new Date()); // JJJJ-MM-DD
  if ((m.vanaf && vandaag < m.vanaf) || (m.tot && vandaag > m.tot)) return;
  if (m.knop && location.pathname.indexOf(m.knop.link) === 0) return; // niet op de pagina waar hij naar wijst
  var sleutel = "melding:" + m.titel + m.vanaf;
  try { if (!m.elkBezoek && localStorage.getItem(sleutel)) return; } catch (e) {}
  function gezien() { try { if (!m.elkBezoek) localStorage.setItem(sleutel, "1"); } catch (e) {} }

  if (!window.matchMedia("(min-width: 768px)").matches) {
    // Mobiel: regel in de oranje balk
    var balk = document.querySelector(".nu .wrap");
    if (!balk) return;
    var regel = document.createElement("p");
    regel.className = "nu-melding";
    regel.textContent = m.titel + " " + m.tekst + " " + m.afzender;
    if (m.knop) {
      var l = document.createElement("a"); l.href = m.knop.link; l.textContent = m.knop.tekst;
      regel.appendChild(document.createTextNode(" ")); regel.appendChild(l);
    }
    balk.insertBefore(regel, balk.firstChild);
    gezien();
    return;
  }

  // Computer, laptop en tablet: pop-up na een paar seconden
  var venster = document.createElement("dialog");
  venster.className = "melding";
  venster.setAttribute("aria-labelledby", "melding-titel");
  var sluit = document.createElement("button");
  sluit.type = "button"; sluit.className = "melding-sluit"; sluit.setAttribute("aria-label", "Sluiten"); sluit.textContent = "×";
  var h = document.createElement("h2"); h.id = "melding-titel"; h.textContent = m.titel;
  var p = document.createElement("p"); p.textContent = m.tekst;
  var v = document.createElement("p"); v.className = "melding-afzender"; v.textContent = m.afzender;
  venster.append(sluit, h, p, v);
  if (m.knop) {
    var k = document.createElement("a"); k.className = "knop knop-gloed"; k.href = m.knop.link; k.textContent = m.knop.tekst;
    venster.appendChild(k);
  }
  document.body.appendChild(venster);
  sluit.addEventListener("click", function () { venster.close(); });
  venster.addEventListener("click", function (e) { if (e.target === venster) venster.close(); }); // klik naast het venster
  venster.addEventListener("close", gezien);
  setTimeout(function () {
    if (typeof venster.showModal === "function") venster.showModal(); else venster.setAttribute("open", "");
  }, 2500);
})();
