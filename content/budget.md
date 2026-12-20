---
title: Faire son budget mensuel : la méthode en quatre colonnes
description: Comment construire un budget mensuel avec un revenu marocain, exemple complet à 7 000 MAD, calculatrice et erreurs à éviter.
slug: budget
layout: article
section: Budget
date: 2026-12-20
updated: 2026-12-20
checked: 20 décembre 2026
print: yes
faq: yes
priority: 0.9
---
<p class="lead">Un budget n'est pas une liste de privations. C'est une décision prise une fois par mois, à froid, au lieu d'être prise trente fois par mois dans un magasin. La méthode ci-dessous tient sur une feuille et prend vingt minutes.</p>

<h2>Les quatre colonnes</h2>
<p>Prenez une feuille et écrivez quatre colonnes : <strong>charge fixe</strong>, <strong>charge variable</strong>, <strong>épargne</strong>, <strong>reste</strong>. Tout ce que vous dépensez entre dans l'une des quatre, et rien n'en sort.</p>
<ul>
<li><strong>Charges fixes :</strong> loyer, école, assurances, abonnements, remboursements. Elles tombent chaque mois au même montant.</li>
<li><strong>Charges variables :</strong> courses, transport, téléphone, santé, sorties. Elles changent, et c'est là qu'on agit.</li>
<li><strong>Épargne :</strong> un montant décidé à l'avance, mis de côté le jour de la paie, pas à la fin du mois.</li>
<li><strong>Reste :</strong> ce qui demeure après les trois autres. S'il est négatif, le budget est faux ou le revenu ne suffit pas, et il faut traiter les deux cas séparément.</li>
</ul>

<h2>Un exemple complet à 7 000 MAD</h2>
<div class="table-wrap"><table><thead><tr><th>Poste</th><th>Montant</th><th>Part du revenu</th></tr></thead><tbody>
<tr><td>Loyer et charges</td><td>2 000 MAD</td><td>29 %</td></tr>
<tr><td>Courses (alimentation, maison)</td><td>1 500 MAD</td><td>21 %</td></tr>
<tr><td>Transport</td><td>400 MAD</td><td>6 %</td></tr>
<tr><td>Électricité, eau, gaz</td><td>350 MAD</td><td>5 %</td></tr>
<tr><td>Téléphone et internet</td><td>150 MAD</td><td>2 %</td></tr>
<tr><td>École et fournitures</td><td>300 MAD</td><td>4 %</td></tr>
<tr><td>Santé</td><td>200 MAD</td><td>3 %</td></tr>
<tr><td>Divers et sorties</td><td>400 MAD</td><td>6 %</td></tr>
<tr><td><strong>Épargne</strong></td><td><strong>1 000 MAD</strong></td><td><strong>14 %</strong></td></tr>
<tr><td><strong>Reste</strong></td><td><strong>700 MAD</strong></td><td><strong>10 %</strong></td></tr>
</tbody></table></div>
<p>Le total des charges est de 5 300 MAD, l'épargne de 1 000, et il reste 700. Ce reste n'est pas un bonus : c'est la marge qui absorbe l'imprévu, et s'il n'est pas dépensé, il rejoint l'épargne en fin de mois.</p>

<h2>Calculatrice</h2>
<div class="calc">
<label for="rev">Revenu net mensuel (MAD)</label><input id="rev" type="number" min="0" step="100" value="7000">
<label for="fix">Total des charges fixes (MAD)</label><input id="fix" type="number" min="0" step="100" value="3000">
<label for="var">Total des charges variables (MAD)</label><input id="var" type="number" min="0" step="100" value="2300">
<label for="ep">Épargne prévue (MAD)</label><input id="ep" type="number" min="0" step="100" value="1000">
<button onclick="calcBudget()">Calculer</button>
<output id="out">—</output>
</div>
<script>
function calcBudget(){
  var r=parseFloat(document.getElementById('rev').value)||0;
  var f=parseFloat(document.getElementById('fix').value)||0;
  var v=parseFloat(document.getElementById('var').value)||0;
  var e=parseFloat(document.getElementById('ep').value)||0;
  var reste=r-f-v-e;
  var msg;
  if(reste<0){msg="Budget en déséquilibre : il manque "+Math.abs(reste).toFixed(0)+" MAD. Réduisez d'abord les charges variables, puis l'épargne, jamais l'inverse.";}
  else if(reste<r*0.05){msg="Marge très faible ("+reste.toFixed(0)+" MAD). Un imprévu passe directement sur l'épargne.";}
  else {msg="Marge de "+reste.toFixed(0)+" MAD, soit "+(reste/r*100).toFixed(0)+" % du revenu. Correcte.";}
  document.getElementById('out').textContent="Charges totales : "+(f+v).toFixed(0)+" MAD ("+((f+v)/r*100).toFixed(0)+" % du revenu). Épargne : "+(e/r*100).toFixed(0)+" %. "+msg;
}
</script>

<h2>Trois règles qui font la différence</h2>
<p><strong>Épargner le jour de la paie, pas à la fin du mois.</strong> Ce qui reste à la fin du mois est, statistiquement, proche de zéro. Le montant part le premier jour, comme une charge fixe.</p>
<p><strong>Un seul compte pour les charges, un autre pour l'épargne.</strong> Deux comptes, et l'argent d'épargne n'est plus à portée de main. Cela ne coûte rien et change tout.</p>
<p><strong>Réviser le budget quand la vie change, pas chaque semaine.</strong> Un budget refait tous les trois jours n'est plus un budget, c'est de l'anxiété organisée.</p>

<h2>Erreurs fréquentes</h2>
<ul>
<li>Budgéter un revenu qu'on n'a pas encore reçu, au lieu du revenu moyen des trois derniers mois.</li>
<li>Oublier les dépenses annuelles (rentrée scolaire, Aïd, assurance) et les découvrir en une seule fois.</li>
<li>Compter l'épargne comme un reste. Ce n'est pas un reste, c'est une ligne.</li>
<li>Emprunter pour couvrir un déséquilibre mensuel régulier : le déséquilibre revient, la dette reste.</li>
</ul>

<h2>Questions fréquentes</h2>
<h3>Quelle part du revenu faut-il consacrer au logement ?</h3>
<p>Un repère courant, et seulement un repère, est de rester sous 30 % du revenu net. Au-delà, la marge de manœuvre mensuelle devient très mince, et le moindre imprévu se transforme en dette.</p>
<h3>Faut-il épargner quand on a des dettes ?</h3>
<p>Oui, mais une petite somme seulement, pour ne pas recourir à une nouvelle dette au premier imprévu. Le reste va au remboursement, en commençant par la dette la plus coûteuse ou la plus urgente. Voir la page <a href="/dettes/">dettes</a>.</p>
