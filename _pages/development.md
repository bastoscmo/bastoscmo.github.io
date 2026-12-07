---
layout: archive
title: "Software"
title_pt: "Software"
permalink: /development/
wide: true
lead: "Open-source tools, scripts and interfaces for computational physics and materials science."
lead_pt: "Ferramentas, scripts e interfaces de código aberto para física computacional e ciência de materiais."
projects:
  - name: "STB-SUITE — Siesta Toolbox"
    icon: terminal
    status: "Active"
    status_pt: "Ativo"
    url: /development/siesta-toolbox/
    text: "A Python command-line suite that streamlines SIESTA workflows: automation of multi-step simulations and analysis of band structures, projected DOS, elastic constants, stress–strain curves and more."
    text_pt: "Uma suíte de linha de comando em Python que agiliza o trabalho com o SIESTA: automatiza simulações com várias etapas e analisa estruturas de bandas, DOS projetada, constantes elásticas, curvas tensão–deformação e mais."
    tags: [SIESTA, Python, DFT, CLI]
  - name: "WanTiBEXOS interfaces"
    icon: diagram-project
    status: "In development"
    status_pt: "Em desenvolvimento"
    url: /development/wantibexos/
    text: "Interfaces that convert DFT-derived Hamiltonians into WanTiBEXOS format, enabling Bethe–Salpeter exciton, band-structure and optical-property calculations."
    text_pt: "Interfaces que convertem Hamiltonianos obtidos por DFT para o formato do WanTiBEXOS, permitindo calcular éxcitons (equação de Bethe–Salpeter), estruturas de bandas e propriedades ópticas."
    tags: [Excitons, BSE, Tight-binding]
  - name: "Aims Toolbox"
    icon: toolbox
    status: "In development"
    status_pt: "Em desenvolvimento"
    url: /development/aims-toolbox/
    text: "Utility scripts, analogous to STB, tailored to FHI-aims: input pre-processing and post-processing of all-electron simulation data."
    text_pt: "Scripts utilitários, análogos ao STB, voltados para o FHI-aims: pré-processamento de entradas e pós-processamento de dados de simulações all-electron."
    tags: [FHI-aims, Python, All-electron]
---
{% include base_path %}
<div class="grid grid--3">
  {% for s in page.projects %}
  <div class="card card--link">
    <div class="card__icon"><i class="fa-solid fa-{{ s.icon }}" aria-hidden="true"></i></div>
    <div class="card__meta"><span class="badge{% if s.status != 'Active' %} badge--muted{% endif %}">{% include t.html en=s.status pt=s.status_pt %}</span></div>
    <h3><a class="stretched" href="{{ base_path }}{{ s.url }}" style="color:inherit">{{ s.name }}</a></h3>
    <p>{% include t.html en=s.text pt=s.text_pt %}</p>
    <div class="card__footer">{% for t in s.tags %}<span class="badge badge--muted">{{ t }}</span>{% endfor %}</div>
  </div>
  {% endfor %}
</div>

<div class="callout" style="margin-top:32px">
  <div class="callout__label">{% include t.html en="Source code" pt="Código-fonte" %}</div>
  <p><span class="l-en">All projects are developed in the open on <a href="https://github.com/{{ site.author.github }}">GitHub</a>. Issues, suggestions and contributions are welcome.</span><span class="l-pt">Todos os projetos são desenvolvidos abertamente no <a href="https://github.com/{{ site.author.github }}">GitHub</a>. Relatos de problemas, sugestões e contribuições são bem-vindos.</span></p>
</div>
