---
layout: archive
title: "Curriculum Vitae"
permalink: /cv/
lead: "Education, positions, expertise, and a complete list of publications, talks and teaching."
redirect_from:
  - /resume
---
{% include base_path %}
{% assign pubs = site.publications | sort: 'date' | reverse %}
{% assign talks = site.talks | sort: 'date' | reverse %}
{% assign teaching = site.teaching | sort: 'date' | reverse %}

<p style="margin:-8px 0 40px;display:flex;gap:10px;flex-wrap:wrap">
  <button class="btn btn--ghost btn--sm" type="button" onclick="window.print()"><i class="fa-solid fa-print" aria-hidden="true"></i> Print / save as PDF</button>
  <a class="btn btn--ghost btn--sm" href="{{ site.author.googlescholar }}"><i class="ai ai-google-scholar" aria-hidden="true"></i> Google Scholar</a>
  <a class="btn btn--ghost btn--sm" href="{{ site.author.orcid }}"><i class="ai ai-orcid" aria-hidden="true"></i> ORCID</a>
</p>

<section class="cv-section">
  <h2><i class="fa-solid fa-briefcase" aria-hidden="true"></i> Positions</h2>
  <ul class="timeline">
    <li><div class="timeline__when">2026 – present</div><div class="timeline__what">Postdoctoral Fellow</div><div class="timeline__where">Institute of Physics, University of Brasília (UnB) · Petrobras fellowship</div></li>
    <li><div class="timeline__when">2024 – 2026</div><div class="timeline__what">Postdoctoral Fellow</div><div class="timeline__where">Institute of Physics, University of Brasília (UnB) · CAPES fellowship</div></li>
    <li><div class="timeline__when">2024 – present</div><div class="timeline__what">Collaborative Researcher</div><div class="timeline__where">International Center of Physics, University of Brasília (UnB)</div></li>
    <li><div class="timeline__when">2015 – 2019</div><div class="timeline__what">Graduate Researcher (Ph.D.)</div><div class="timeline__where">São Carlos Institute of Physics, University of São Paulo (USP) · CAPES fellowship<br>Structural, energetic and electronic properties of 2D materials.</div></li>
    <li><div class="timeline__when">2012 – 2015</div><div class="timeline__what">Graduate Researcher (M.Sc.)</div><div class="timeline__where">São Carlos Institute of Physics, University of São Paulo (USP) · CNPq fellowship<br>Electronic properties of semiconductors with k·p methods and DFT.</div></li>
  </ul>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Education</h2>
  <ul class="cv-list">
    <li><span class="cv-year">2019</span> <strong>Ph.D. in Physics</strong> — University of São Paulo (USP)</li>
    <li><span class="cv-year">2015</span> <strong>M.Sc. in Physics</strong> — University of São Paulo (USP)</li>
    <li><span class="cv-year">2012</span> <strong>B.Sc. in Physics</strong> — Federal University of São Carlos (UFSCar)</li>
  </ul>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-flask" aria-hidden="true"></i> Expertise</h2>
  <div class="cv-skills">
    <span class="badge">Condensed matter physics</span>
    <span class="badge">Density functional theory (DFT)</span>
    <span class="badge">k·p effective-mass theory</span>
    <span class="badge">Excitons &amp; optical properties</span>
    <span class="badge">High-performance computing</span>
    <span class="badge badge--muted">2D materials &amp; TMDs</span>
    <span class="badge badge--muted">Semiconductors</span>
    <span class="badge badge--muted">Carbon allotropes</span>
    <span class="badge badge--muted">Perovskites &amp; solar cells</span>
    <span class="badge badge--muted">SIESTA · FHI-aims · WanTiBEXOS</span>
  </div>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-book-open" aria-hidden="true"></i> Publications <span class="badge badge--muted">{{ pubs.size }}</span></h2>
  <ol class="cv-list" reversed style="list-style:none">
    {% for p in pubs %}
    <li class="pub__authors"><span class="cv-year">{{ p.date | date: '%Y' }}</span> {% if p.citation %}{{ p.citation }}{% else %}<strong>{{ p.title }}</strong>, <i>{{ p.venue }}</i>{% endif %} {% if p.paperurl %}<a href="{{ p.paperurl }}">[link]</a>{% endif %}</li>
    {% endfor %}
  </ol>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-microphone" aria-hidden="true"></i> Talks &amp; posters <span class="badge badge--muted">{{ talks.size }}</span></h2>
  <ul class="cv-list">
    {% for t in talks %}
    <li><span class="cv-year">{{ t.date | date: '%Y' }}</span> <strong><a href="{{ base_path }}{{ t.url }}" style="color:inherit">{{ t.title }}</a></strong> — {{ t.type }}, {{ t.venue }}{% if t.location %}, {{ t.location }}{% endif %}</li>
    {% endfor %}
  </ul>
</section>

<section class="cv-section">
  <h2><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i> Teaching</h2>
  <ul class="cv-list">
    {% for t in teaching %}
    <li><span class="cv-year">{{ t.date | date: '%Y' }}</span> <strong><a href="{{ base_path }}{{ t.url }}" style="color:inherit">{{ t.title }}</a></strong> — {{ t.type }}, {{ t.venue }}</li>
    {% endfor %}
  </ul>
</section>
