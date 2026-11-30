---
title: Projects
icon: fab fa-github
order: 2.5
permalink: /projects/
---

Software for computational biology and protein interaction screening.

<div class="project-grid">
  <article class="project-card">
    <div class="project-eyebrow">Featured software <span class="project-status">Early release</span></div>
    <p class="project-subtitle">Proteome-scale interaction screening with AlphaFold 3</p>
    <h3 class="project-logo-heading"><a class="project-logo-link" href="https://github.com/fareedaabu/latentPPI"><img class="project-logo" src="{{ '/assets/img/latentPPI_logo_final.png' | relative_url }}" alt="latentPPI" width="2500" height="834"></a></h3>
    
    <p>Screen a target protein against an entire proteome without running full AlphaFold 3 on every pair. latentPPI scores each candidate from AlphaFold 3's internal representations early in the prediction, then spends full prediction only on the most promising pairs. You choose how many pairs move forward, trading compute for recall.</p>
    <p class="project-detail">A configurable pipeline for running whole-proteome screens on Slurm clusters.</p>
    <div class="project-tags"><span>AlphaFold 3</span><span>Protein interactions</span><span>Machine learning</span></div>
    <div class="project-links">
      <a href="https://github.com/fareedaabu/latentPPI">GitHub</a>
      <a href="https://github.com/fareedaabu/latentPPI#readme">Documentation</a>
      <a href="https://github.com/fareedaabu/latentPPI/tree/main/examples/toy_screen">Example screen</a>
    </div>
  </article>
</div>

<p class="all-projects"><a href="https://github.com/fareedaabu?tab=repositories">View all repositories on GitHub</a></p>
