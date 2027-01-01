---
layout: page
title: Publications
permalink: /publications/
nav: true
nav_order: 2
---

Peer-reviewed journal articles, manuscripts under review, and work in preparation. For my verified researcher record, please visit [my ORCID profile](https://orcid.org/0009-0001-8833-4130).

<!-- Uncomment once you add your CV PDF / Google Scholar link:
You can also [view my full CV (PDF)](/Mohammad-Shahariar-Kabir-CV.pdf).
-->

{% include bib_search.liquid %}

<div class="publication-year-filter" hidden>
  <label for="publication-year">Publication year</label>
  <select id="publication-year" class="form-control"><option value="">All years</option></select>
  <p id="publication-filter-status" role="status" aria-live="polite"></p>
</div>

<div class="publications publication-gallery">

{% bibliography %}

</div>
