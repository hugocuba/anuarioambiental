---
layout: page
title: Edições
description: Consulte as edições anuais publicadas no Anuário de Pesquisas Ambientais da Etec de Caraguatatuba.
permalink: /edicoes/
---
<section class="page-header">
  <div class="page-header-inner">
    <h1>Edições</h1>
    <p class="page-intro">Consulte as edições publicadas e acesse o sumário de cada volume.</p>
  </div>
</section>

<section class="content-section">
  {% assign editions = site.editions | sort: "year" | reverse %}
  {% if editions.size > 0 %}
    <div class="edition-catalog">
      {% for edition in editions %}
        {% assign edition_articles = site.articles | where: "edition_year", edition.year %}
        <article class="edition-entry">
          <a class="folio-thumb" href="{{ edition.url | relative_url }}" aria-hidden="true" tabindex="-1">
            <img src="{{ '/assets/brand/caec-symbol-white.svg' | relative_url }}" width="28" height="28" alt="">
            <span class="folio-thumb-year">{{ edition.year }}</span>
          </a>
          <div class="edition-entry-body">
            <p class="edition-meta-line">Volume {{ edition.volume | default: edition.year }}{% if edition.number %}, nº {{ edition.number }}{% endif %} ({{ edition_articles.size }} artigo{% unless edition_articles.size == 1 %}s{% endunless %})</p>
            <h2><a href="{{ edition.url | relative_url }}">{{ edition.title }}</a></h2>
            {% if edition.description or edition.theme %}
              <p class="edition-description">{{ edition.description | default: edition.theme }}</p>
            {% endif %}
            <a class="text-link" href="{{ edition.url | relative_url }}">Abrir edição</a>
          </div>
        </article>
      {% endfor %}
    </div>
  {% else %}
    <div class="empty-state">
      <h2>Nenhuma edição publicada ainda</h2>
      <p>Quando uma edição for publicada, ela aparecerá neste arquivo.</p>
    </div>
  {% endif %}
</section>
