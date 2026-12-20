---
title: Calculer la zakat sur l'épargne et les biens
description: Le nisab, le taux de 2,5 %, l'année lunaire, ce qui entre dans l'assiette et ce qui en sort, avec un exemple chiffré et une calculatrice.
slug: zakat
layout: article
section: Zakat
date: 2026-12-20
updated: 2026-12-20
checked: 20 décembre 2026
print: yes
faq: yes
priority: 0.9
---
<p class="lead">La zakat sur les biens est un calcul, pas une intuition. Trois éléments suffisent : un seuil (le nisab), une durée de possession (une année lunaire), et un taux de 2,5 %. Tout le reste est de la comptabilité.</p>

<div class="notice"><strong>Précision :</strong> cette page présente le calcul tel qu'il est couramment exposé. Les écoles juridiques diffèrent sur certains détails, notamment la valeur du nisab en argent et le traitement de certains biens. Pour votre situation exacte, posez la question à un savant ou à un organisme de zakat reconnu.</div>

<h2>Les trois éléments du calcul</h2>
<h3>1. Le nisab</h3>
<p>Le nisab est le seuil en dessous duquel la zakat n'est pas due. Il est fixé par référence à l'or : <strong>85 grammes</strong> (ou à l'argent : 595 grammes, selon l'avis suivi). Sa valeur en dirhams change donc avec le prix du métal.</p>
<blockquote><p>Nisab en dirhams = 85 g × prix du gramme d'or le jour du calcul.</p></blockquote>
<p>À titre d'illustration seulement : si le gramme d'or vaut 750 MAD, le nisab est de 63 750 MAD. Vérifiez le prix du jour, il bouge.</p>

<h3>2. L'année lunaire (hawl)</h3>
<p>La zakat est due sur une richesse possédée pendant une année lunaire complète, soit environ 354 jours. La méthode la plus simple est de choisir une date dans l'année, une seule, et de refaire le calcul chaque année à cette date.</p>

<h3>3. Le taux</h3>
<p><strong>2,5 %</strong>, soit un quarantième de la somme concernée.</p>

<h2>Ce qui entre dans le calcul</h2>
<ul>
<li>L'argent épargné, sur un compte ou gardé chez soi.</li>
<li>L'or et l'argent détenus comme réserve de valeur, y compris les bijoux selon l'avis suivi.</li>
<li>Les marchandises destinées à la vente, à leur valeur actuelle.</li>
<li>Les créances que vous êtes raisonnablement sûr de recouvrer.</li>
</ul>

<h2>Ce qui n'entre pas</h2>
<ul>
<li>La résidence principale et ce qui sert à vivre.</li>
<li>Les outils et le matériel de travail, y compris le véhicule professionnel.</li>
<li>Les dettes que vous devez : elles se déduisent de ce que vous possédez.</li>
</ul>

<h2>Calculatrice</h2>
<div class="calc">
<label for="ep">Épargne et argent disponible (MAD)</label><input id="ep" type="number" min="0" step="500" value="60000">
<label for="or">Valeur actuelle de l'or et de l'argent détenus (MAD)</label><input id="or" type="number" min="0" step="500" value="0">
<label for="mar">Marchandises destinées à la vente (MAD)</label><input id="mar" type="number" min="0" step="500" value="0">
<label for="det">Dettes que vous devez (MAD)</label><input id="det" type="number" min="0" step="500" value="0">
<label for="nis">Valeur du nisab aujourd'hui (85 g d'or, MAD)</label><input id="nis" type="number" min="0" step="500" value="63750">
<button onclick="calcZakat()">Calculer</button>
<output id="zout">—</output>
</div>
<script>
function calcZakat(){
  var ep=parseFloat(document.getElementById('ep').value)||0;
  var or=parseFloat(document.getElementById('or').value)||0;
  var mar=parseFloat(document.getElementById('mar').value)||0;
  var det=parseFloat(document.getElementById('det').value)||0;
  var nis=parseFloat(document.getElementById('nis').value)||0;
  var base=ep+or+mar-det;
  var out=document.getElementById('zout');
  if(base<nis){out.textContent="Base de calcul : "+base.toFixed(0)+" MAD. Elle est inférieure au nisab ("+nis.toFixed(0)+" MAD) : aucune zakat n'est due, mais l'année lunaire continue de courir.";return;}
  var z=base*0.025;
  out.textContent="Base de calcul : "+base.toFixed(0)+" MAD. Zakat due : "+z.toFixed(0)+" MAD (2,5 %).";
}
</script>

<h2>Un exemple complet</h2>
<p>Yassine possède 45 000 MAD d'épargne, 12 000 MAD d'or, et doit 8 000 MAD à un fournisseur. Le nisab du jour est de 63 750 MAD.</p>
<ul>
<li>Base de calcul : 45 000 + 12 000 − 8 000 = 49 000 MAD.</li>
<li>49 000 est inférieur à 63 750 : aucune zakat n'est due cette année.</li>
</ul>
<p>Si son épargne atteint 60 000 MAD l'année suivante, la base devient 60 000 + 12 000 − 8 000 = 64 000 MAD, soit au-dessus du nisab. La zakat est alors de 64 000 × 2,5 % = <strong>1 600 MAD</strong>.</p>

<h2>Questions fréquentes</h2>
<h3>La zakat se calcule-t-elle sur le salaire du mois ?</h3>
<p>Non, sur ce qui reste et qui est épargné depuis une année lunaire. Un salaire dépensé dans le mois ne génère pas de zakat. C'est l'épargne accumulée qui compte.</p>
<h3>Et si l'épargne dépasse le nisab en cours d'année seulement ?</h3>
<p>Le point de départ de l'année lunaire est la date où la base dépasse le nisab. Beaucoup de gens simplifient en choisissant une date fixe, par exemple le début de Ramadan, et en calculant à cette date chaque année : c'est plus simple et cela évite les oublis.</p>
<h3>Peut-on payer la zakat en plusieurs fois ?</h3>
<p>Oui, l'important est que la somme due soit versée. Beaucoup de familles la versent pendant Ramadan par habitude ; le calendrier du versement ne change pas le calcul.</p>
