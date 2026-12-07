---
layout: archive
title: "Curriculum Vitae"
title_pt: "Currículo"
permalink: /cv/
lead: "Education, positions, expertise, and a complete list of publications, talks and teaching."
lead_pt: "Formação, cargos, áreas de atuação e a lista completa de publicações, palestras e atividades de ensino."
redirect_from:
  - /resume
---
{% include base_path %}
{% assign pubs = site.publications | sort: 'date' | reverse %}
{% assign talks = site.talks | sort: 'date' | reverse %}
{% assign teaching = site.teaching | sort: 'date' | reverse %}

<p style="margin:-8px 0 40px;display:flex;gap:10px;flex-wrap:wrap">
  <button class="btn btn--ghost btn--sm" type="button" onclick="window.print()"><i class="fa-solid fa-print" aria-hidden="true"></i> {% include t.html en="Print / save as PDF" pt="Imprimir / salvar em PDF" %}</button>
  <a class="btn btn--ghost btn--sm" href="{{ site.author.googlescholar }}"><i class="ai ai-google-scholar" aria-hidden="true"></i> Google Scholar</a>
  <a class="btn btn--ghost btn--sm" href="{{ site.author.orcid }}"><i class="ai ai-orcid" aria-hidden="true"></i> ORCID</a>
</p>

<section class="cv-section">
  <h2><i class="fa-solid fa-briefcase" aria-hidden="true"></i> {% include t.html en="Positions" pt="Cargos" %}</h2>
  <ul class="timeline">
    <li><div class="timeline__when">{% include t.html en="2026 – present" pt="2026 – atual" %}</div><div class="timeline__what">{% include t.html en="Postdoctoral Fellow" pt="Pós-doutorado" %}</div><div class="timeline__where">{% include t.html en="Institute of Physics, University of Brasília (UnB) · Petrobras fellowship" pt="Instituto de Física, Universidade de Brasília (UnB) · Bolsa Petrobras" %}</div></li>
    <li><div class="timeline__when">2024 – 2026</div><div class="timeline__what">{% include t.html en="Postdoctoral Fellow" pt="Pós-doutorado" %}</div><div class="timeline__where">{% include t.html en="Institute of Physics, University of Brasília (UnB) · CAPES fellowship" pt="Instituto de Física, Universidade de Brasília (UnB) · Bolsa CAPES" %}</div></li>
    <li><div class="timeline__when">{% include t.html en="2024 – present" pt="2024 – atual" %}</div><div class="timeline__what">{% include t.html en="Collaborative Researcher" pt="Pesquisador colaborador" %}</div><div class="timeline__where">{% include t.html en="International Center of Physics, University of Brasília (UnB)" pt="Centro Internacional de Física, Universidade de Brasília (UnB)" %}</div></li>
    <li><div class="timeline__when">2015 – 2019</div><div class="timeline__what">{% include t.html en="Graduate Researcher (Ph.D.)" pt="Doutorado" %}</div><div class="timeline__where"><span class="l-en">São Carlos Institute of Physics, University of São Paulo (USP) · CAPES fellowship<br>Structural, energetic and electronic properties of 2D materials.</span><span class="l-pt">Instituto de Física de São Carlos, Universidade de São Paulo (USP) · Bolsa CAPES<br>Propriedades estruturais, energéticas e eletrônicas de materiais 2D.</span></div></li>
    <li><div class="timeline__when">2012 – 2015</div><div class="timeline__what">{% include t.html en="Graduate Researcher (M.Sc.)" pt="Mestrado" %}</div><div class="timeline__where"><span class="l-en">São Carlos Institute of Physics, University of São Paulo (USP) · CNPq fellowship<br>Electronic properties of semiconductors with k·p methods and DFT.</span><span class="l-pt">Instituto de Física de São Carlos, Universidade de São Paulo (USP) · Bolsa CNPq<br>Propriedades eletrônicas de semicondutores com métodos k·p e DFT.</span></div></li>
  </ul>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> {% include t.html en="Education" pt="Formação" %}</h2>
  <ul class="cv-list">
    <li><span class="cv-year">2019</span> <strong>{% include t.html en="Ph.D. in Physics" pt="Doutorado em Física" %}</strong> — {% include t.html en="University of São Paulo (USP)" pt="Universidade de São Paulo (USP)" %}</li>
    <li><span class="cv-year">2015</span> <strong>{% include t.html en="M.Sc. in Physics" pt="Mestrado em Física" %}</strong> — {% include t.html en="University of São Paulo (USP)" pt="Universidade de São Paulo (USP)" %}</li>
    <li><span class="cv-year">2012</span> <strong>{% include t.html en="B.Sc. in Physics" pt="Bacharelado em Física" %}</strong> — {% include t.html en="Federal University of São Carlos (UFSCar)" pt="Universidade Federal de São Carlos (UFSCar)" %}</li>
  </ul>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-flask" aria-hidden="true"></i> {% include t.html en="Expertise" pt="Áreas de atuação" %}</h2>
  <div class="cv-skills">
    <span class="badge">{% include t.html en="Condensed matter physics" pt="Física da matéria condensada" %}</span>
    <span class="badge">{% include t.html en="Density functional theory (DFT)" pt="Teoria do funcional da densidade (DFT)" %}</span>
    <span class="badge">{% include t.html en="k·p effective-mass theory" pt="Teoria k·p de massa efetiva" %}</span>
    <span class="badge">{% include t.html en="Excitons &amp; optical properties" pt="Éxcitons e propriedades ópticas" %}</span>
    <span class="badge">{% include t.html en="High-performance computing" pt="Computação de alto desempenho" %}</span>
    <span class="badge badge--muted">{% include t.html en="2D materials &amp; TMDs" pt="Materiais 2D e TMDs" %}</span>
    <span class="badge badge--muted">{% include t.html en="Semiconductors" pt="Semicondutores" %}</span>
    <span class="badge badge--muted">{% include t.html en="Carbon allotropes" pt="Alótropos de carbono" %}</span>
    <span class="badge badge--muted">{% include t.html en="Perovskites &amp; solar cells" pt="Perovskitas e células solares" %}</span>
    <span class="badge badge--muted">SIESTA · FHI-aims · WanTiBEXOS</span>
  </div>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-book-open" aria-hidden="true"></i> {% include t.html en="Publications" pt="Publicações" %} <span class="badge badge--muted">{{ pubs.size }}</span></h2>
  <ol class="cv-list" reversed style="list-style:none">
    {% for p in pubs %}
    <li class="pub__authors"><span class="cv-year">{{ p.date | date: '%Y' }}</span> {% if p.citation %}{{ p.citation }}{% else %}<strong>{{ p.title }}</strong>, <i>{{ p.venue }}</i>{% endif %} {% if p.paperurl %}<a href="{{ p.paperurl }}">[link]</a>{% endif %}</li>
    {% endfor %}
  </ol>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-microphone" aria-hidden="true"></i> {% include t.html en="Talks &amp; posters" pt="Palestras e pôsteres" %} <span class="badge badge--muted">{{ talks.size }}</span></h2>
  <ul class="cv-list">
    {% for t in talks %}
    <li><span class="cv-year">{{ t.date | date: '%Y' }}</span> <strong><a href="{{ base_path }}{{ t.url }}" style="color:inherit">{{ t.title }}</a></strong> — {% assign _typt = site.data.i18n.talk_types[t.type] | default: t.type %}{% include t.html en=t.type pt=_typt %}, {{ t.venue }}{% if t.location %}, {{ t.location }}{% endif %}</li>
    {% endfor %}
  </ul>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i> {% include t.html en="Teaching" pt="Ensino" %}</h2>
  <ul class="cv-list">
    {% for t in teaching %}
    <li><span class="cv-year">{{ t.date | date: '%Y' }}</span> <strong><a href="{{ base_path }}{{ t.url }}" style="color:inherit">{{ t.title }}</a></strong> — {% assign _typt = site.data.i18n.talk_types[t.type] | default: t.type %}{% include t.html en=t.type pt=_typt %}, {{ t.venue }}</li>
    {% endfor %}
  </ul>
</section>
