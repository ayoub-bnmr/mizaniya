---
title: حساب الزكاة في المال والمدخرات
description: النصاب، ونسبة 2,5 بالمائة، والحول، وما يدخل في الحساب وما يخرج منه، مع مثال رقمي. معلومات عامة، والحالات الخاصة تُسأل لأهل العلم.
slug: ar/zakat
layout: article
lang: ar
dir: rtl
nav: ar
print_label: طباعة هذه الصفحة
label_checked_sep: " · تحققت المعلومات في "
label_home: الرئيسية
label_updated: آخر تحديث
date: 2026-12-20
updated: 2026-12-22
checked: 20 دجنبر 2026
print: yes
faq: yes
priority: 0.8
script: assets/zakat.js
changefreq: monthly
---
<p class="lead">زكاة المال تُحسب في ثلاث خطوات: تحقق أن المبلغ بلغ النصاب، وانتظر مرور الحول عليه، ثم أخرج 2,5 بالمئة. الخطأ في الغالب ليس في النسبة، بل في التاريخ: من يغيّر تاريخه كل سنة لا يعرف أين هو.</p>

<h2>النصاب</h2>
<p>النصاب هو الحد الذي لا تجب الزكاة تحته. يُحدد بالنسبة للذهب أو الفضة: ما يعادل 85 غراما من الذهب، أو 595 غراما من الفضة، حسب القول المتبع. من كان تحت هذا الحد في تاريخ الحول فلا زكاة عليه تلك السنة.</p>
<p>لا نعطي مبلغا بالدرهم، لأنه يعتمد على سعر المعدن يوم الحساب، وأي رقم مثبت هنا سيكون خاطئا عندك. الحاسبة أسفله لا تعرض أي سعر: أنت تدخل سعر الغرام يوم حسابك، وهي تتولى الباقي.</p>

<section class="calc" id="calculatrice" aria-labelledby="calc-titre">
<h2 id="calc-titre">حاسبة الزكاة</h2>
<p class="calc-note">كل الحساب يتم في متصفحك. لا تُرسل أي قيمة، ولا يُحفظ شيء.</p>
<p class="calc-note">سعر المعدن تعطيه أنت: أي سعر مثبت في الصفحة يصبح خاطئا في الغد. خذ سعر غرام الذهب الخالص (24 قيراطا) يوم الحساب وأدخله أسفله، وهو الذي يحدد النصاب بالدرهم.</p>
<div class="calc-grid">
<label for="z-cash">النقد والحسابات الجارية (درهم)<input type="number" id="z-cash" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-savings">المدخرات المتاحة (درهم)<input type="number" id="z-savings" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-gold-g">الذهب: الوزن بالغرام<input type="number" id="z-gold-g" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-gold-k">العيار
<select id="z-gold-k">
<option value="0.750">18 قيراطا (750/1000)</option>
<option value="0.875">21 قيراطا (875/1000)</option>
<option value="0.916">22 قيراطا (916/1000)</option>
<option value="0.999">24 قيراطا (999/1000)</option>
</select></label>
<label for="z-silver-g">الفضة: الوزن بالغرام<input type="number" id="z-silver-g" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-invest">الاستثمارات والأسهم (درهم)<input type="number" id="z-invest" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-recv">ديون ترجو تحصيلها (درهم)<input type="number" id="z-recv" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-stock">بضاعة معدة للبيع (درهم)<input type="number" id="z-stock" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-debt">ديون مستحقة تُخصم (درهم)<input type="number" id="z-debt" min="0" step="any" inputmode="decimal" value="0"></label>
<label for="z-gold-price">سعر غرام الذهب الخالص اليوم (درهم)<input type="number" id="z-gold-price" min="0" step="any" inputmode="decimal" placeholder="سعر يوم الحساب"></label>
<label for="z-silver-price">سعر غرام الفضة اليوم (درهم)، اختياري<input type="number" id="z-silver-price" min="0" step="any" inputmode="decimal" placeholder="سعر يوم الحساب"></label>
<label for="z-date">تاريخ الحول (اختياري)<input type="date" id="z-date"></label>
</div>
<button type="button" id="z-reset">إعادة التعيين</button>
<div id="z-out" class="calc-out" aria-live="polite"></div>
</section>

<h2>تاريخ الحول</h2>
<p>اختر تاريخا في السنة، اكتبه، والتزم به. هو التاريخ الذي تتحقق فيه إن كان مالك قد بلغ النصاب. وإن بلغه في ذلك التاريخ أخرجت 2,5 بالمئة من المبلغ كله.</p>
<p>ما يتغير من سنة إلى أخرى هو المبلغ. وما لا يتغير هو التاريخ.</p>

<h2>ما يدخل في الحساب</h2>
<ul>
<li>المال الذي في الحسابات، بما فيه حسابات الادخار.</li>
<li>الذهب والفضة، حليا أو سبائك، حسب القول المتبع في حلي الاستعمال.</li>
<li>الأسهم والأنصبة بقيمتها يوم الحساب.</li>
<li>ما تُقرضه وأنت واثق من استرجاعه.</li>
<li>ما هو معروض للبيع (عروض التجارة) بقيمته.</li>
</ul>

<h2>ما لا يدخل</h2>
<ul>
<li>البيت الذي تسكنه.</li>
<li>السيارة التي تحتاجها.</li>
<li>أدوات عملك.</li>
<li>الديون التي عليك: تُخصم مما تملك.</li>
</ul>

<h2>الأخطاء الشائعة</h2>
<ul>
<li>الحساب على المدخول الشهري بدل المال المدخر.</li>
<li>نسيان الذهب أو الأسهم في الحساب.</li>
<li>تغيير التاريخ كل سنة، ثم فقدان دورة الحول.</li>
<li>إخراج الزكاة دفعة واحدة بلا تقدير، فتربك الشهر.</li>
<li>الخلط بين الزكاة والصدقة: الأولى حق محسوب، والثانية عطاء حر.</li>
</ul>

<h2>كيف تُدخل في الميزانية</h2>
<p>الزكاة ليست عطاء مزاجيا: هي مبلغ يمكن حسابه. قدّره مقدما وضع كل شهر جزءا من اثني عشر. في تاريخ الحول يكون المبلغ موجودا، ولا يكسر خزينة الشهر.</p>

<h2>ما لا تعطيه هذه الصفحة</h2>
<p>لا نعطي مبلغا بالدرهم ولا نجيب في المسائل الخلافية: النصاب بالدرهم يعتمد على سعر اليوم، والمسائل التفصيلية تُسأل لمن تعرف علمه. هذه الصفحة تعطي الطريقة، لا الفتوى.</p>
