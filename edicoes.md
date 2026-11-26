---
layout: page
title: Arquivo de edições
description: Consulte as edições anuais da revista e acesse seus artigos.
permalink: /edicoes/
---
<section class="page-hero">
  <div class="page-hero-inner">
    <p class="eyebrow">Publicações</p>
    <h1>Arquivo de edições</h1>
    <p class="page-intro">Cada edição reúne pesquisas e reflexões publicadas pela revista.</p>
  </div>
</section>

<section class="content-section archive-section">
  {% assign editions = site.editions | sort: "year" | reverse %}
  {% if editions.size > 0 %}
    <div class="archive-grid">
      {% for edition in editions %}
        <a class="archive-card" href="{{ edition.url | relative_url }}">
          <span class="archive-year">{{ edition.year }}</span>
          <span class="eyebrow">Volume {{ edition.volume | default: edition.year }}{% if edition.number %} · Nº {{ edition.number }}{% endif %}</span>
          <span class="archive-title">{{ edition.title }}</span>
          {% if edition.description or edition.theme %}<span class="archive-description">{{ edition.description | default: edition.theme }}</span>{% endif %}
          <span class="text-link">Ver edição <span aria-hidden="true">→</span></span>
        </a>
      {% endfor %}
    </div>
  {% else %}
    <div class="empty-state">
      <span class="empty-icon" aria-hidden="true">✳</span>
      <div>
        <h2>Nenhuma edição publicada ainda</h2>
        <p>Quando uma edição for publicada, ela aparecerá neste arquivo.</p>
      </div>
    </div>
  {% endif %}
</section>
