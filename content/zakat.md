---
title: Calculer la zakat sur l'épargne et les biens
description: Le nisab, le taux de 2,5 %, l'année lunaire, ce qui entre dans l'assiette et ce qui en sort, avec un exemple chiffré et une calculatrice.
slug: zakat
layout: article
section: Zakat
date: 2026-12-20
updated: 2026-12-22
checked: 20 décembre 2026
print: yes
faq: yes
priority: 0.9
script: assets/zakat.js
---
<p class="lead">La zakat sur l'épargne se calcule en trois étapes : vérifier que le montant atteint le nisab, attendre que l'année lunaire soit passée sur ce montant, puis sortir 2,5 %. Le plus souvent, l'erreur n'est pas dans le taux mais dans la date : on change de date chaque année, et on ne sait plus où on en est.</p>

<h2>Le nisab</h2>
<p>Le nisab est le seuil en dessous duquel il n'y a pas de zakat. Il est établi par rapport à l'or ou à l'argent : l'équivalent de 85 grammes d'or, ou de 595 grammes d'argent, selon l'avis suivi. En dessous de ce seuil à la date anniversaire, il n'y a pas de zakat à sortir cette année.</p>
<p>Nous ne donnons pas de montant en dirhams, parce qu'il dépend du cours du métal à la date où vous calculez, et un chiffre figé ici serait faux chez vous. La calculatrice ci-dessous n'affiche donc aucun cours : c'est vous qui entrez le prix du gramme relevé le jour de votre calcul, et elle fait le reste.</p>

<section class="calc" id="calculatrice" aria-labelledby="calc-titre">
<h2 id="calc-titre">Calculatrice</h2>
<p class="calc-note">Tout se calcule dans votre navigateur. Aucune valeur n'est envoyée, rien n'est enregistré.</p>
<p class="calc-note">Le prix du métal, c'est vous qui le donnez : un cours figé sur cette page serait faux le lendemain. Relevez le prix du gramme d'or pur (24 carats) le jour de votre calcul, et entrez-le ci-dessous. C'est lui qui fixe le nisab en dirhams.</p>
<div class="calc-grid">
<label for="z-cash">Espèces et comptes courants (DH)<input type="number" id="z-cash" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-savings">Épargne disponible (DH)<input type="number" id="z-savings" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-gold-g">Or : poids en grammes<input type="number" id="z-gold-g" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-gold-k">Or : titre
<select id="z-gold-k">
<option value="0.750">18 carats (750/1000)</option>
<option value="0.875">21 carats (875/1000)</option>
<option value="0.916">22 carats (916/1000)</option>
<option value="0.999">24 carats (999/1000)</option>
</select></label>
<label for="z-silver-g">Argent : poids en grammes<input type="number" id="z-silver-g" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-invest">Placements et actions (DH)<input type="number" id="z-invest" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-recv">Créances que vous comptez recouvrer (DH)<input type="number" id="z-recv" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-stock">Marchandises destinées à la vente (DH)<input type="number" id="z-stock" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-debt">Dettes exigibles, à déduire (DH)<input type="number" id="z-debt" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-gold-price">Prix du gramme d'or pur aujourd'hui (DH)<input type="number" id="z-gold-price" min="0" step="any" inputmode="decimal" placeholder="relevé du jour"></label>
<label for="z-silver-price">Prix du gramme d'argent aujourd'hui (DH), facultatif<input type="number" id="z-silver-price" min="0" step="any" inputmode="decimal" placeholder="relevé du jour"></label>
<label for="z-date">Date anniversaire de votre zakat, facultatif<input type="date" id="z-date"></label>
</div>
<button type="button" id="z-reset">Réinitialiser</button>
<div id="z-out" class="calc-out" aria-live="polite"></div>
</section>

<h2>La date anniversaire</h2>
<p>Choisissez une date dans l'année, notez-la, et gardez-la. C'est la date où vous vérifiez si votre épargne dépasse le nisab. Si elle le dépasse à cette date, vous sortez 2,5 % du montant total.</p>
<p>Ce que l'on change d'une année sur l'autre, c'est le montant. Ce que l'on ne change pas, c'est la date.</p>

<h2>Ce qui entre dans le calcul</h2>
<ul>
<li>L'argent qui dort sur les comptes, y compris les comptes d'épargne.</li>
<li>L'or et l'argent, en bijoux ou en lingots, selon l'avis suivi sur les bijoux d'usage.</li>
<li>Les actions et les parts, à leur valeur du jour.</li>
<li>Ce que vous prêtez et que vous êtes sûr de récupérer.</li>
<li>Ce qui est destiné à être vendu (marchandise), à sa valeur.</li>
</ul>

<h2>Ce qui n'entre pas</h2>
<ul>
<li>Le logement où vous habitez.</li>
<li>La voiture dont vous avez besoin.</li>
<li>Les outils de votre travail.</li>
<li>Les dettes que vous devez : elles se déduisent de ce que vous possédez.</li>
</ul>

<h2>Les erreurs fréquentes</h2>
<ul>
<li>Calculer sur le revenu mensuel au lieu de l'épargne conservée.</li>
<li>Oublier l'or ou les actions dans le calcul.</li>
<li>Changer de date chaque année, et ne plus savoir où en est le cycle.</li>
<li>Sortir la zakat en une fois sans l'avoir prévue dans le budget, ce qui déséquilibre le mois.</li>
<li>Confondre zakat et sadaqa : la première est un droit calculé, la seconde un don libre.</li>
</ul>

<h2>Comment l'intégrer au budget</h2>
<p>La zakat n'est pas un don d'humeur : c'est un montant calculable. Estimez-la à l'avance et mettez de côté chaque mois un douzième. À la date anniversaire, le montant est là, et il ne casse pas la trésorerie du mois.</p>

<h2>Ce que cette page ne donne pas</h2>
<p>Aucun cours et aucun montant tout fait : le nisab en dirhams dépend du prix du jour, et c'est vous qui l'entrez. Aucune réponse non plus aux questions où les avis divergent : celles-là se posent à quelqu'un dont vous connaissez la science. Cette page donne la méthode et le calcul, pas la fatwa.</p>
