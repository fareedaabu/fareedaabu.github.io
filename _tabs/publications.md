---
title: Publications
icon: fas fa-book
order: 2
permalink: /publications/
---

<div class="section-links">
  <a href="https://scholar.google.com/citations?hl=en&amp;user=Kgj16FMAAAAJ">Google Scholar</a>
  <a href="https://orcid.org/0009-0002-2633-5311">ORCID</a>
</div>

<div id="orcid-publications" data-orcid="0009-0002-2633-5311">
  <div class="publication-list">
    {% for paper in site.data.publications %}
    <article class="publication-entry" data-doi="{{ paper.doi }}">
      <h3 class="publication-title"><a href="https://doi.org/{{ paper.doi }}">{{ paper.title }}</a></h3>
      <p class="publication-authors">{% for author in paper.authors %}{% if author contains 'Abu-Juam' %}<strong>{{ author }}</strong>{% else %}{{ author }}{% endif %}{% if paper.equal_contributors contains author %}<sup>*</sup>{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
      {% if paper.equal_contributors.size > 0 %}<p class="publication-contribution text-muted">*Equal contribution.</p>{% endif %}
      <p class="publication-meta">{{ paper.venue }} · {{ paper.year }} <span class="publication-type">{{ paper.type }}</span></p>
      <div class="publication-links"><a href="https://doi.org/{{ paper.doi }}">Paper</a></div>
    </article>
    {% endfor %}
  </div>
</div>

<p id="orcid-status" class="text-muted" role="status" aria-live="polite"></p>
<noscript>For the latest publications, visit my <a href="https://orcid.org/0009-0002-2633-5311">ORCID record</a>.</noscript>

<script src="{{ '/assets/js/publications.js' | relative_url }}" defer></script>

<!-- ## Talks & posters

See [Conferences & Talks]({{ '/#conferences' | relative_url }}) for recent presentations. -->

<!-- Add links to slides or posters when available. -->
