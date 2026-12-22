/* Mizaniya: zakat calculator. Client side only, nothing leaves the page.
   The metal price is never hard-coded: the visitor enters the price of the day. */
(function () {
  var ids = ["z-cash", "z-savings", "z-gold-g", "z-gold-k", "z-silver-g", "z-invest",
             "z-recv", "z-stock", "z-debt", "z-gold-price", "z-silver-price", "z-date"];
  var el = {}, i;
  for (i = 0; i < ids.length; i++) { el[ids[i]] = document.getElementById(ids[i]); }
  if (!el["z-cash"]) { return; }

  var out = document.getElementById("z-out");
  var reset = document.getElementById("z-reset");
  var AR = (document.documentElement.lang || "fr").indexOf("ar") === 0;
  var LOC = AR ? "ar-MA" : "fr-MA";

  var T = AR ? {
    net: "الصافي الخاضع للزكاة",
    goldNisab: "النصاب بالذهب (85 غراما)",
    silverNisab: "النصاب بالفضة (595 غراما)",
    above: "فوق النصاب",
    below: "تحت النصاب",
    situation: "الوضع",
    aboveGold: "فوق نصاب الذهب",
    aboveSilver: "فوق نصاب الفضة",
    gap: "الفارق عن النصاب",
    missing: "ينقص للوصول إلى النصاب",
    due: "الزكاة الواجبة (2,5 بالمئة)",
    monthly: "ما يعادل شهريا",
    needGold: "أدخل سعر غرام الذهب الخالص لحساب النصاب بالدرهم.",
    needSilverPrice: "أدخل سعر غرام الفضة لتقييم الفضة التي تدخل في الحساب.",
    onlySilver: "أنت فوق نصاب الفضة وتحت نصاب الذهب: الزكاة تجب على قول الفضة لا على قول الذهب. اختيار القول يعود إليك.",
    detail: "تفصيل الحساب",
    cash: "النقد والحسابات",
    savings: "المدخرات المتاحة",
    gold: "الذهب",
    silver: "الفضة",
    invest: "الاستثمارات والأسهم",
    recv: "الديون المرجوة",
    stock: "بضاعة للبيع",
    debt: "ديون مستحقة تُخصم",
    pure: "غرام ذهب خالص",
    months: "الأشهر المتبقية إلى تاريخ الحول",
    perMonth: "تدخر شهريا",
    empty: "أدخل مبالغك أعلاه، وسيظهر الحساب هنا.",
    noPrice: "لا نضع سعرا جاهزا: السعر المثبت في الصفحة يصبح خاطئا في الغد. السعر الذي تدخله هو الذي يحدد النصاب بالدرهم."
  } : {
    net: "Patrimoine net zakatable",
    goldNisab: "Nisab or (85 g)",
    silverNisab: "Nisab argent (595 g)",
    above: "au-dessus du nisab",
    below: "en dessous du nisab",
    situation: "Situation",
    aboveGold: "au-dessus du nisab or",
    aboveSilver: "au-dessus du nisab argent",
    gap: "Écart au nisab",
    missing: "Il manque pour atteindre le nisab",
    due: "Zakat due (2,5 %)",
    monthly: "Équivalent par mois",
    needGold: "Entrez le prix du gramme d'or pur pour obtenir le nisab en dirhams.",
    needSilverPrice: "Entrez le prix du gramme d'argent pour valoriser l'argent saisi.",
    onlySilver: "Au-dessus du nisab argent, en dessous du nisab or : la zakat est due selon l'avis de l'argent, pas selon celui de l'or. Le choix de l'avis vous revient.",
    detail: "Détail du calcul",
    cash: "Espèces et comptes",
    savings: "Épargne disponible",
    gold: "Or",
    silver: "Argent",
    invest: "Placements et actions",
    recv: "Créances à recouvrer",
    stock: "Marchandises destinées à la vente",
    debt: "Dettes exigibles déduites",
    pure: "g d'or pur",
    months: "Mois restants jusqu'à la date anniversaire",
    perMonth: "À mettre de côté chaque mois",
    empty: "Entrez vos montants ci-dessus, le calcul s'affiche ici.",
    noPrice: "Aucun cours n'est affiché ici : un cours figé sur cette page serait faux le lendemain. Le prix que vous entrez est celui qui fixe le nisab en dirhams."
  };

  function num(id) {
    var v = parseFloat(String(el[id].value || "").replace(",", "."));
    return isFinite(v) && v > 0 ? v : 0;
  }
  function dh(v) {
    var s;
    try { s = new Intl.NumberFormat(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v); }
    catch (e) { s = v.toFixed(2); }
    return s + (AR ? " درهم" : " DH");
  }
  function row(label, value, cls) {
    return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + label + '</th><td>' + value + '</td></tr>';
  }

  function render() {
    var goldG = num("z-gold-g");
    var fineness = parseFloat(el["z-gold-k"].value) || 1;
    var goldPure = goldG * fineness;
    var goldPrice = num("z-gold-price");
    var silverG = num("z-silver-g");
    var silverPrice = num("z-silver-price");
    var goldVal = goldPure * goldPrice;
    var silverVal = silverG * silverPrice;
    var parts = [
      [T.cash, num("z-cash")],
      [T.savings, num("z-savings")],
      [T.gold + (goldG ? " (" + goldG.toFixed(2) + " g, " + goldPure.toFixed(2) + " " + T.pure + ")" : ""), goldVal],
      [T.silver + (silverG ? " (" + silverG.toFixed(2) + " g)" : ""), silverVal],
      [T.invest, num("z-invest")],
      [T.recv, num("z-recv")],
      [T.stock, num("z-stock")]
    ];
    var gross = 0, j;
    for (j = 0; j < parts.length; j++) { gross += parts[j][1]; }
    var debt = num("z-debt");
    var net = gross - debt;

    var html = "";
    var notes = [];
    if (net <= 0 && goldPrice === 0 && silverPrice === 0) {
      out.innerHTML = '<p class="calc-empty">' + T.empty + '</p><p class="calc-note">' + T.noPrice + "</p>";
      return;
    }

    var goldNisab = goldPrice ? 85 * goldPrice : 0;
    var silverNisab = silverPrice ? 595 * silverPrice : 0;
    var aboveGold = goldNisab ? net >= goldNisab : null;
    var aboveSilver = silverNisab ? net >= silverNisab : null;
    var due = 0, verdict = "", usedNisab = 0, missing = 0;

    if (aboveGold === true) {
      due = net * 0.025;
      usedNisab = goldNisab;
      verdict = T.aboveGold;
    } else if (aboveSilver === true) {
      due = net * 0.025;
      usedNisab = silverNisab;
      verdict = T.aboveSilver;
      if (aboveGold === false) { notes.push(T.onlySilver); }
    } else if (aboveGold === false || aboveSilver === false) {
      verdict = T.below;
      var known = [];
      if (goldNisab) { known.push(goldNisab); }
      if (silverNisab) { known.push(silverNisab); }
      if (known.length) { missing = Math.min.apply(null, known) - net; }
    }

    html += "<table class=\"calc-table\">";
    html += row(T.net, dh(net));
    if (goldPrice) { html += row(T.goldNisab, dh(goldNisab)); }
    if (silverPrice) { html += row(T.silverNisab, dh(silverNisab)); }
    if (verdict) { html += row(T.situation, verdict); }
    if (usedNisab) { html += row(T.gap, dh(net - usedNisab)); }
    if (missing > 0) { html += row(T.missing, dh(missing)); }
    if (due > 0) {
      html += row(T.due, "<strong>" + dh(due) + "</strong>");
      html += row(T.monthly, dh(due / 12));
    }
    html += "</table>";

    if (goldG > 0 && !goldPrice) { notes.push(T.needGold); }
    if (silverG > 0 && !silverPrice) { notes.push(T.needSilverPrice); }

    var d = el["z-date"].value;
    if (d && due > 0) {
      var t = new Date(d + "T00:00:00");
      var now = new Date();
      var months = (t.getFullYear() - now.getFullYear()) * 12 + (t.getMonth() - now.getMonth());
      if (months > 0) {
        html += "<p class=\"calc-note\">" + T.months + " : " + months + ". " + T.perMonth + " : " + dh(due / months) + ".</p>";
      }
    }

    html += "<details class=\"calc-detail\"><summary>" + T.detail + "</summary><table class=\"calc-table\">";
    for (j = 0; j < parts.length; j++) { html += row(parts[j][0], dh(parts[j][1])); }
    if (debt) { html += row(T.debt, "− " + dh(debt)); }
    html += row(T.net, dh(net));
    html += "</table></details>";

    for (j = 0; j < notes.length; j++) { html += '<p class="calc-note">' + notes[j] + "</p>"; }
    out.innerHTML = html;
  }

  for (i = 0; i < ids.length; i++) {
    if (el[ids[i]]) {
      el[ids[i]].addEventListener("input", render);
      el[ids[i]].addEventListener("change", render);
    }
  }
  if (reset) {
    reset.addEventListener("click", function () {
      for (var k = 0; k < ids.length; k++) {
        if (!el[ids[k]]) { continue; }
        if (el[ids[k]].tagName === "SELECT") { el[ids[k]].selectedIndex = 0; }
        else { el[ids[k]].value = el[ids[k]].type === "number" ? "0" : ""; }
      }
      render();
    });
  }
  render();
})();
