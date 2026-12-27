// Kerstbestelling. Tijden, prijzen en regels komen van het loket van de kerstapp; hier staat geen enkele prijs.
(() => {
  const LOKET = ["localhost", "127.0.0.1"].includes(location.hostname) ? "http://localhost:8137/gast" : "https://kerst-boeken-proef.markdierink.workers.dev";
  const $ = s => document.querySelector(s), form = $("#k-form"), veld = n => form.elements[n];
  const euro = c => "€ " + (c / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const esc = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const BEL = 'Bel ons gerust op <a href="tel:+31548681046">0548-681046</a>.';
  let I, sleutel = crypto.randomUUID(), bezig = false, gekozen = "";

  const teller = (n, tekst, prijs, max) => `<div class="k-rij"><span>${tekst}${prijs ? ` <small>${prijs}</small>` : ""}</span><div class="k-teller"><button type="button" data-min="${n}" aria-label="${tekst}: één minder">−</button><input name="${n}" type="number" inputmode="numeric" value="0" min="0"${max ? ` max="${max}"` : ""} aria-label="${tekst}"><button type="button" data-plus="${n}" aria-label="${tekst}: één meer">+</button></div></div>`;
  const heel = n => { const v = Number(veld(n)?.value || 0); return Number.isInteger(v) && v >= 0 ? v : NaN; };
  const stand = () => ({ menu: veld("menu").value, dag: Number(veld("dag")?.value || 0), tijd: gekozen, aantal: heel("aantal"), bestek: veld("bestek").checked ? heel("aantal") : 0, friet: heel("friet"), stel: veld("menu").value === "gourmet" ? heel("stel") : 0 });
  const prijs = s => s.menu && s.aantal >= I.min && s.aantal <= I.max ? I.prijs[s.menu][s.aantal] * s.aantal + s.bestek * I.extra.bestek + s.friet * I.extra.friet + s.stel * I.extra.stel : null;
  const vrij = (s, t) => { const x = I.tijden[s.dag]?.[s.menu]?.[t]; return x === 2 || (x === 1 && s.aantal < I.groot); };

  function teken() {
    const s = stand();
    document.querySelectorAll("[data-prijs]").forEach(e => { const p = I.prijs[e.dataset.prijs], laag = Math.min(...p), hoog = Math.max(...p), nu = p[s.aantal]; e.textContent = (nu && s.aantal >= I.min ? euro(nu) : (laag === hoog ? "" : "vanaf ") + euro(laag)) + " p.p."; });
    $("#k-aantal-uitleg").innerHTML = s.aantal > I.max ? `Voor meer dan ${I.max} personen maken we graag een afspraak. ${BEL}` : `Minimaal ${I.min} personen.` + (s.menu === "buffet" ? ` Hoe meer personen, hoe lager de prijs per persoon: ${euro(I.prijs.buffet[4])} tot en met 6, ${euro(I.prijs.buffet[7])} van 7 tot en met 10 en ${euro(I.prijs.buffet[11])} vanaf 11 personen.` : "");
    // dagen die bij dit menu horen
    document.querySelectorAll("[name=dag]").forEach(e => { const kan = !s.menu || !!I.tijden[e.value][s.menu]; e.disabled = !kan; if (!kan && e.checked) { e.checked = false; s.dag = 0; } e.closest("label").classList.toggle("k-uit", !kan); });
    const T = I.tijden[s.dag]?.[s.menu]; $("#k-tijdvak").hidden = !T;
    if (gekozen && (!T || !vrij(s, gekozen))) { gekozen = s.tijd = ""; if (T) fout("tijd", "Deze tijd past niet meer bij je keuze. Kies een andere tijd."); }
    if (T) {
      const focus = document.activeElement?.name === "tijd" ? document.activeElement.value : "";
      $("#k-tijden").innerHTML = Object.keys(T).map(t => `<label><input type="radio" name="tijd" value="${t}"${t === gekozen ? " checked" : ""}${vrij(s, t) ? "" : " disabled"}><span>${t}${vrij(s, t) ? "" : ' <span class="sr-only">vol</span>'}</span></label>`).join("");
      if (focus) form.querySelector(`[name=tijd][value="${focus}"]`)?.focus();
    }
    veld("stel").closest(".k-rij").hidden = s.menu !== "gourmet";
    const p = prijs(s); $("#k-balk").hidden = !s.menu; $("#k-totaal").textContent = p == null ? "Kijk het aantal na" : euro(p);
    const D = s.dag && I.dagen[s.dag].split(/[ ,]+/); // "Zaterdag 25 december, ..." wordt "za 25 dec"
    $("#k-kort").textContent = p == null ? "" : `${I.menus[s.menu]}, ${s.aantal} pers.` + (D ? `, ${D[0].slice(0, 2).toLowerCase()} ${D[1]} ${D[2].slice(0, 3)}` : "") + (s.tijd ? `, ${s.tijd}` : "");
  }
  function fout(n, t) { const e = form.querySelector(`[data-fout="${n}"]`); if (e) e.textContent = t; }
  const PLEK = n => n.startsWith("d_") ? "dieet" : ["friet", "bestek"].includes(n) ? "stel" : n;
  function toonFouten(L) {
    form.querySelectorAll(".k-fout").forEach(e => { e.textContent = ""; }); form.querySelectorAll("[aria-invalid]").forEach(e => e.removeAttribute("aria-invalid"));
    for (const [n, t] of L) { fout(PLEK(n), t); if (veld(n)?.setAttribute) veld(n).setAttribute("aria-invalid", "true"); }
    if (L.length) { const e = form.querySelector(`[data-fout="${PLEK(L[0][0])}"]`), v = veld(L[0][0]); if (v?.focus && !["menu", "dag", "tijd"].includes(L[0][0])) v.focus({ preventScroll: true }); e?.closest("fieldset")?.scrollIntoView({ block: L[0][0] === "naam" || PLEK(L[0][0]) === "dieet" ? "start" : "center" }); }
  }
  function controle(s) {
    const L = [], w = n => veld(n).value.trim();
    if (!s.menu) L.push(["menu", "Kies een menu."]);
    if (!(s.aantal >= I.min)) L.push(["aantal", `Je bestelt voor minimaal ${I.min} personen.`]); else if (s.aantal > I.max) L.push(["aantal", `Online kan tot en met ${I.max} personen. Bel ons voor een grotere groep.`]);
    if (!s.dag) L.push(["dag", "Kies een dag."]); else if (!s.tijd) L.push(["tijd", "Kies een ophaaltijd."]);
    for (const [d, naam] of Object.entries(I.dieet)) { const n = heel(d); if (!(n <= s.aantal)) { L.push([d, `${naam}: vul een aantal in van 0 tot en met ${s.aantal}.`]); break; } }
    if (!(s.friet <= 99)) L.push(["friet", "Friet: vul een aantal in van 0 tot en met 99."]);
    if (!(s.stel <= 5)) L.push(["stel", "Je kunt maximaal 5 gourmetstellen huren."]);
    if (w("naam").length < 2) L.push(["naam", "Vul je naam in."]);
    if (w("tel").replace(/\D/g, "").length < 10) L.push(["tel", "Vul een telefoonnummer van minstens 10 cijfers in."]);
    if (!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(w("email"))) L.push(["email", "Dit e-mailadres klopt niet."]);
    return L;
  }
  const haal = async (pad, o) => { const r = await fetch(LOKET + pad, { signal: AbortSignal.timeout(15000), ...o }); return { ok: r.ok, ...(await r.json()) }; };
  async function ververs() { try { const d = await haal("/info"); if (d.ok) { I = d; return true; } } catch { /* melding hieronder */ } return false; }

  async function stuur() {
    if (bezig) return; const s = stand(), L = controle(s); toonFouten(L); $("#k-melding").innerHTML = ""; if (L.length) return;
    bezig = true; const knop = $("#k-stuur"); knop.disabled = true; knop.textContent = "Even geduld…";
    const v = { ...s, naam: veld("naam").value, tel: veld("tel").value, email: veld("email").value, dieet_tekst: veld("dieet_tekst").value, opmerking: veld("opmerking").value };
    for (const d of Object.keys(I.dieet)) v[d] = heel(d);
    try {
      // Zelfde sleutel bij opnieuw proberen: zo kan een haperende verbinding nooit twee bestellingen opleveren.
      const d = await haal("/boek", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sleutel, prijs: prijs(s), velden: v, website: veld("website").value }) });
      if (d.ok) return klaar(d);
      if (["vol", "prijs"].includes(d.fout)) { await ververs(); if (d.fout === "vol") gekozen = ""; teken(); toonFouten(d.fout === "vol" ? [["tijd", d.tekst]] : []); }
      else if (d.velden) toonFouten(d.velden);
      $("#k-melding").textContent = d.tekst || "Er ging iets mis.";
    } catch { $("#k-melding").innerHTML = "Er is geen verbinding. Probeer het nog een keer; je bestelling wordt nooit dubbel geplaatst. " + BEL; }
    finally { bezig = false; knop.disabled = false; knop.textContent = "Bestelling plaatsen"; }
  }
  function klaar(d) {
    const pp = I.prijs[d.menu][d.aantal], rij = (a, b) => `<div><dt>${a}</dt><dd>${b}</dd></div>`, dieet = Object.entries(I.dieet).filter(([k]) => d[k]).map(([k, n]) => `${d[k]}x ${n.toLowerCase()}`).join(", ");
    $("#k-klaar").innerHTML = `<h2>Bedankt, ${esc(d.naam)}!</h2><p class="sectie-intro">Je ${I.menus[d.menu].toLowerCase()} staat genoteerd. Je bestelnummer is <strong>${d.nr}</strong>.</p>${I.proef ? '<p class="nakijken">Dit was een test. Er is niets echt besteld en je krijgt geen e-mail. Straks krijgt de gast dit overzicht ook in de mail.</p>' : ""}
      <dl>${rij("Ophalen", `${I.dagen[d.dag]} om ${d.tijd}`)}${rij("Waar", "Tante Stoof, Sanatoriumlaan 6, Hellendoorn")}${rij(I.menus[d.menu], `${d.aantal} x ${euro(pp)}`)}${d.bestek ? rij("Borden en bestek", `${d.bestek} x ${euro(I.extra.bestek)}`) : ""}${d.friet ? rij("Friet", `${d.friet} x ${euro(I.extra.friet)}`) : ""}${d.stel ? rij("Gourmetstel huren", `${d.stel} x ${euro(I.extra.stel)}`) : ""}${rij("Totaal", `<strong>${euro(d.totaal)}</strong>`)}${dieet ? rij("Diëten", esc(dieet)) : ""}${d.dieet_tekst ? rij("Uitleg bij dieet", esc(d.dieet_tekst)) : ""}${d.opmerking ? rij("Opmerking", esc(d.opmerking)) : ""}</dl>
      <h3>Betalen</h3><p>Je hoeft nu niets te betalen. Maak het bedrag van tevoren over met je bestelnummer erbij, of betaal bij het ophalen met pin of contant.</p>
      <h3>Iets veranderen?</h3><p>${BEL} Houd je bestelnummer bij de hand.</p><div class="k-knoppen"><button class="knop knop-gloed" type="button" onclick="print()">Overzicht printen</button><button class="knop knop-rand" type="button" id="k-nieuw">Nog een bestelling</button></div>`;
    form.hidden = true; $("#k-klaar").hidden = false; $("#k-klaar").focus({ preventScroll: true }); $("#bestellen").scrollIntoView();
    $("#k-nieuw").onclick = async () => { sleutel = crypto.randomUUID(); gekozen = ""; form.reset(); await ververs(); teken(); $("#k-klaar").hidden = true; form.hidden = false; $("#bestellen").scrollIntoView(); };
  }

  form.addEventListener("click", e => {
    const b = e.target.closest("[data-min],[data-plus]"); if (!b) return; const n = b.dataset.min || b.dataset.plus, v = veld(n), laag = n === "aantal" ? I.min : 0, hoog = n === "aantal" ? I.max : n === "stel" ? 5 : n === "friet" ? 99 : heel("aantal") || I.max;
    v.value = Math.max(laag, Math.min(hoog, (Math.trunc(Number(v.value)) || 0) + (b.dataset.plus ? 1 : -1))); fout(PLEK(n), ""); teken();
  });
  form.addEventListener("change", e => { if (e.target.name === "tijd") gekozen = e.target.value; fout(PLEK(e.target.name || ""), ""); teken(); });
  form.addEventListener("input", e => { if (e.target.type === "number") teken(); });
  form.addEventListener("submit", e => { e.preventDefault(); stuur(); });
  // Terug op de pagina na een tijdje: kijken of de tijden nog kloppen
  document.addEventListener("visibilitychange", async () => { if (!document.hidden && I && !form.hidden && !bezig && await ververs()) teken(); });

  (async () => {
    if (!await ververs()) { $("#k-status").innerHTML = "De vrije tijden konden niet worden opgehaald. Ververs de pagina of bestel telefonisch. " + BEL; return; }
    if (!I.proef) document.querySelectorAll("#k-test, .k-proef").forEach(e => e.remove());
    if (!I.open) { $("#k-status").innerHTML = "Online bestellen kan op dit moment niet. " + BEL; return; }
    $("#k-dagen").innerHTML = Object.entries(I.dagen).map(([d, t]) => { const [a, b] = t.split(", "); return `<label><input type="radio" name="dag" value="${d}"><span><strong>${a}</strong>${b ? `<small>${b}</small>` : "<small>kerstavond</small>"}</span></label>`; }).join("");
    $("#k-dieet").innerHTML = Object.entries(I.dieet).map(([k, n]) => teller(k, n)).join("");
    $("#k-extra").innerHTML = `<label class="k-rij"><span>Borden en bestek voor iedereen <small>${euro(I.extra.bestek)} p.p.</small></span><input type="checkbox" name="bestek"></label>` + teller("friet", "Portie friet", euro(I.extra.friet), 99) + teller("stel", "Gourmetstel huren", `${euro(I.extra.stel)} per stuk, zolang de voorraad strekt`, 5);
    $("#k-status").hidden = true; form.hidden = false; teken();
  })();
})();
