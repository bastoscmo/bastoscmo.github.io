---
layout: archive
title: "Software"
permalink: /development/
wide: true
lead: "Open-source tools, scripts and interfaces for computational physics and materials science."
projects:
  - name: "STB-SUITE — Siesta Toolbox"
    icon: terminal
    status: "Active"
    url: /development/siesta-toolbox/
    text: "A Python command-line suite that streamlines SIESTA workflows: automation of multi-step simulations and analysis of band structures, projected DOS, elastic constants, stress–strain curves and more."
    tags: [SIESTA, Python, DFT, CLI]
  - name: "WanTiBEXOS interfaces"
    icon: diagram-project
    status: "In development"
    url: /development/wantibexos/
    text: "Interfaces that convert DFT-derived Hamiltonians into WanTiBEXOS format, enabling Bethe–Salpeter exciton, band-structure and optical-property calculations."
    tags: [Excitons, BSE, Tight-binding]
  - name: "Aims Toolbox"
    icon: toolbox
    status: "In development"
    url: /development/aims-toolbox/
    text: "Utility scripts, analogous to STB, tailored to FHI-aims: input pre-processing and post-processing of all-electron simulation data."
    tags: [FHI-aims, Python, All-electron]
---
{% include base_path %}
<div class="grid grid--3">
  {% for s in page.projects %}
  <div class="card card--link">
    <div class="card__icon"><i class="fa-solid fa-{{ s.icon }}" aria-hidden="true"></i></div>
    <div class="card__meta"><span class="badge{% if s.status != 'Active' %} badge--muted{% endif %}">{{ s.status }}</span></div>
    <h3><a class="stretched" href="{{ base_path }}{{ s.url }}" style="color:inherit">{{ s.name }}</a></h3>
    <p>{{ s.text }}</p>
    <div class="card__footer">{% for t in s.tags %}<span class="badge badge--muted">{{ t }}</span>{% endfor %}</div>
  </div>
  {% endfor %}
</div>

<div class="callout" style="margin-top:32px">
  <div class="callout__label">Source code</div>
  <p>All projects are developed in the open on <a href="https://github.com/{{ site.author.github }}">GitHub</a>. Issues, suggestions and contributions are welcome.</p>
</div>
