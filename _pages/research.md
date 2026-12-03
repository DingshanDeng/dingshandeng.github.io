---
title: Research Highlights
permalink: /research/
layout: single
author_profile: true
classes: wide
---

## Research Interests

_How do planets and their building materials originate?_

I study _protoplanetary disks_ -- rotating disks of gas, dust, and ice around young stars that serve as the birthplaces of planets. I combine ALMA and JWST observations with self-consistent thermochemical models and machine-learning inference to measure planet-building material across individual systems and large disk populations. Through this work, I investigate how disk physics, chemistry, and evolution shape the diversity of planetary systems. As a Frank Drake Fellow at the SETI Institute, I am currently focusing on molecular ices and volatile inventories in planet-forming disks.

A major component of my work is developing `DiskMINT`, an open-source Python–Fortran framework for self-consistent thermochemical disk models and the interpretation of ALMA and JWST observations, together with its machine-learning module `DiskMINT-GARDEN` for rapidly inferring gas mass, dust mass, gas-to-dust ratio, and characteristic radius. I also have extensive experience in reducing and analyzing ALMA interferometric data: I am a co-I and data delegee of two ALMA Large Programs, AGE-PRO (Cycle 8) and DMOST (Cycle 12).

**Topics I study include**:

 - Formation and early evolution of planetary systems
 - Physics and chemistry of gas, dust, and molecular ices in protoplanetary disks
 - Synergy of multi-wavelength observations (e.g., ALMA, JWST) for tracing the origins of planetary materials

I am also broadly interested in related areas, including the interstellar and circumstellar gas and dust, the formation and evolution of young stars, and the demographics of exoplanet population.

---

## Recent Research Highlights

<section class="paper-card">
  <div class="paper-card__inner">
    <figure class="paper-card__media">
      <img src="/assets/images/research/DiskMINT-GARDEN_Fig4.png" alt="Gas disk masses of 34 disks inferred with DiskMINT-GARDEN compared with dynamical and DALI estimates">
      <figcaption>Gas disk masses of 34 disks inferred with DiskMINT-GARDEN (orange stars), compared with independent dynamical (blue) and DALI thermochemical (gray) estimates, ordered by increasing C<sup>18</sup>O luminosity. Figure 4 of Deng et al. (2026).</figcaption>
    </figure>

    <div class="paper-card__body">
      <a href="https://ui.adsabs.harvard.edu/abs/2026arXiv260626332D/abstract" class="paper-card__title-link">DiskMINT-GARDEN: Self-consistent Models to Estimate Disk Masses</a>
      <p class="paper-card__subtitle">Dingshan Deng et al. <span aria-hidden="true">·</span> 2026, ApJ, 1006, 136</p>

      <p class="paper-card__excerpt">
        How much gas is available to form planets? Gas mass is one of the most fundamental properties of a protoplanetary disk, yet it is notoriously hard to measure. <strong>DiskMINT-GARDEN</strong> brings the self-consistent DiskMINT models from individual disks to whole disk populations. I built a large grid of DiskMINT models — coupling hydrostatic disk structure, continuum and line radiative transfer, and a reduced CO chemical network with freeze-out, grain-surface conversion, and isotope-selective photodissociation — spanning stellar masses of 0.1–2&nbsp;M<sub>☉</sub>, gas disk masses of 10<sup>-5</sup>–10<sup>-1</sup>&nbsp;M<sub>★</sub>, dust-to-gas ratios of 0.003–0.1, and characteristic radii of 10–300&nbsp;au, each with synthetic ALMA observables. On top of this grid, I trained a machine-learning regression model that rapidly infers the gas disk mass, dust-to-gas ratio, and disk size from dust continuum and C<sup>18</sup>O line observations. Applied to archival ALMA data of 34 disks, DiskMINT-GARDEN recovers gas masses in good agreement with independent dynamical and HD-based estimates. Compared with previous thermochemical models that required large CO or elemental carbon depletion, we show that grain-surface chemistry — especially the conversion of CO into CO<sub>2</sub> ice — can account for the faint CO emission, suggesting that existing data require little additional chemical processing during disk evolution.
      </p>

      <div class="paper-card__actions">
        <a class="btn btn--primary" href="https://ui.adsabs.harvard.edu/abs/2026arXiv260626332D/abstract" target="_blank" rel="noopener">Deng et al. (2026) DiskMINT-GARDEN</a>
        <a class="btn btn--primary" href="https://diskmint.readthedocs.io/en/latest/" target="_blank" rel="noopener">DiskMINT Documentation</a>
        <a class="btn btn--primary" href="/software/" target="_self">Learn More about DiskMINT</a>
      </div>
    </div>
  </div>
</section>

---

<section class="paper-card">
  <div class="paper-card__inner">
    <figure class="paper-card__media">
      <img src="/assets/images/research/Fig_mgas_in_literature.png" alt="Gas disk mass estimates for IM Lup from dust-based, dynamical, and thermochemical methods">
      <figcaption>Gas disk mass of IM Lup estimated with different methods: 100&nbsp;× dust mass, dynamical measurements, and thermochemical models fitting CO isotopologue and N<sub>2</sub>H<sup>+</sup> emission, labeled with the CO depletion factor each model requires. Our DiskMINT models (stars, well-mixed and structured) fit C<sup>18</sup>O alone without CO depletion and are consistent with the dynamical mass within the uncertainties. From Deng et al. (2025).</figcaption>
    </figure>

    <div class="paper-card__body">
      <a href="https://ui.adsabs.harvard.edu/abs/2025ApJ...995...98D/abstract" class="paper-card__title-link">DiskMINT: Self-Consistent Thermochemical Disk Models with Radially Varying Gas and Dust -- Application to the Massive, CO-Rich Disk of IM Lup</a>
      <p class="paper-card__subtitle">Dingshan Deng et al. <span aria-hidden="true">·</span> 2025ApJ...995...98D</p>

      <p class="paper-card__excerpt">
        <strong>DiskMINT</strong> (Disk Models for INdividual Targets) builds self-consistent thermochemical disk models. In this work, we extend DiskMINT to allow spatially decoupled gas and dust distributions. The code computes gas temperatures in thermal equilibrium with dust, solves vertical gas hydrostatic equilibrium, and includes key CO-chemistry processes: selective photodissociation and freeze-out with CO/CO<sub>2</sub> ice conversion. We apply DiskMINT to the IM Lup disk—large and massive, yet previously inferred to show CO depletion up to 100 in thermochemical models. By jointly fitting the multi-wavelength SED, millimeter continuum, and C<sup>18</sup>O radial emission profiles, we obtain a gas disk mass of 0.02–0.08&nbsp;M<sub>☉</sub>, consistent with dynamical estimates within the uncertainties. This approach enables robust gas-mass estimates in lower-mass disks where dynamical constraints are unavailable and in faint systems where rare species such as N<sub>2</sub>H<sup>+</sup> are too weak to detect.
      </p>

      <div class="paper-card__actions">
        <a class="btn btn--primary" href="https://ui.adsabs.harvard.edu/abs/2025ApJ...995...98D/abstract" target="_blank" rel="noopener">See Details on IM Lup Disk in Deng et al. (2025)</a>
        <a class="btn btn--primary" href="/software/" target="_self">Learn More about DiskMINT</a>
      </div>
    </div>
  </div>
</section>

---

<section class="paper-card">
  <div class="paper-card__inner">
    <figure class="paper-card__media">
      <img src="/assets/images/research/AGE-PRO-III.jpg" alt="ALMA continuum and CO isotopologue images of the 10 AGE-PRO Lupus disks">
      <figcaption>ALMA observations of the 10 AGE-PRO disks in Lupus: 234&nbsp;GHz dust continuum and <sup>12</sup>CO, <sup>13</sup>CO, and C<sup>18</sup>O J=2–1 integrated intensity maps for each disk. The synthesized beam is shown at lower left and the peak intensity at lower right of each panel. From Deng et al. (2025), AGE-PRO III.</figcaption>
    </figure>

    <div class="paper-card__body">
      <a href="https://ui.adsabs.harvard.edu/abs/2025ApJ...989....3D/abstract" class="paper-card__title-link">AGE‑PRO III. Dust and Gas Disk Properties in the Lupus Star‑forming Region</a>
      <p class="paper-card__subtitle">Dingshan Deng et al. <span aria-hidden="true">·</span> 2025ApJ...989....3D</p>

      <p class="paper-card__excerpt">
        AGE-PRO (Atacama Large Millimeter/submillimeter Array survey of Gas Evolution in PROtoplanetary disks) is an ALMA Large Program dedicated to study the disk evolution by combining a sample of 30 disks in three different star-forming regions: young Ophicus, mid-age Lupus, and older Upper Sco. I led the data calibration and analysis on the 10 disks in the Lupus star forming region, and the key results are presented in the ApJ focus issue with AGE-PRO. III summarizing the Lupus disks. We find strong correlations of the CO isotopologue line fluxes with continuum flux densities, and a correlation between C<sup>18</sup>O J=2–1 and N<sub>2</sub>H<sup>+</sup> J=3–2 fluxes, indicating similar CO abundances across this sample. We also show that the estimated gas disk masses in AGE-PRO agree with those in Ruaud et al. (2022).
      </p>

      <div class="paper-card__actions">
        <a class="btn btn--primary" href="https://iopscience.iop.org/collections/apj-250623-01-Focus-on-AGE-PRO" target="_blank" rel="noopener">AGE-PRO Focus Issue</a>
        <a class="btn btn--primary" href="https://ui.adsabs.harvard.edu/abs/2025ApJ...989....3D/abstract" target="_blank" rel="noopener">Deng et al. (2025) AGE-PRO. III</a>
        <a class="btn btn--primary" href="https://agepro.das.uchile.cl/data_page">Download Data</a>
      </div>
    </div>
  </div>
</section>

## Selected Publications

<div class="button-row">
  <a class="btn btn--primary btn--large" href="https://ui.adsabs.harvard.edu/search/q=orcid%3A0000-0003-0777-7392&sort=date+desc" target="_blank" rel="noopener">Full Publication List (ads)</a>
</div>

### First Author and Key Contributions

- **Deng, D.**, Gorti, U., Pascucci, I., and Ruaud, M., *2026*, **DiskMINT-GARDEN: Self-consistent Models to Estimate Disk Masses**, *The Astrophysical Journal*, 1006, 136. [ads](https://ui.adsabs.harvard.edu/abs/2026arXiv260626332D/abstract), [Documentation](https://diskmint.readthedocs.io/en/latest/)
- **Deng, D.**, Gorti, U., Pascucci, I., and Ruaud, M., *2025*, **DiskMINT: Self-Consistent Thermochemical Disk Models with Radially Varying Gas and Dust -- Application to the Massive, CO-Rich Disk of IM Lup**, *The Astrophysical Journal*, 995, 98. [ads](https://ui.adsabs.harvard.edu/abs/2025ApJ...995...98D/abstract)
- **Deng, D.**, Vioque, M., Pascucci, I., et al., *2025*, **The ALMA Survey of Gas Evolution of PROtoplanetary Disks (AGE-PRO). III. Dust and Gas Disk Properties in the Lupus Star-forming Region**, *The Astrophysical Journal*. [ads](https://ui.adsabs.harvard.edu/abs/2025ApJ...989....3D/abstract)
- AGE-PRO collaboration (PI: Zhang, K.), including **Deng, D.** as co-I and one of the data delegees, *2025*, **The ALMA Survey of Gas Evolution of PROtoplanetary Disks (AGE-PRO). I-XII.**, *The Astrophysical Journal*, [focus issue](https://iopscience.iop.org/collections/apj-250623-01-Focus-on-AGE-PRO), [AGE-PRO website](https://agepro.das.uchile.cl)
- **Deng, D.**, Pascucci, I., and Fernandes, R., *2025*, **ysoisochrone: A Python package to estimate masses and ages for YSOs**, *The Journal of Open Source Software*. [ads](https://ui.adsabs.harvard.edu/abs/2025JOSS...10.7493D/abstract), [GitHub repo](https://github.com/DingshanDeng/ysoisochrone)
- Xie, C., Pascucci, I., **Deng, D.**, et al., *2025*, **JWST Captures a Sudden Stellar Outburst and Inner Disk Wall Destruction**, *The Astrophysical Journal*, [ads](https://ui.adsabs.harvard.edu/abs/2025ApJ...978...34X/abstract)
- **Deng, D.**, Ruaud, M., Gorti, U., and Pascucci, I., *2023*, **DiskMINT: A Tool to Estimate Disk Masses with CO Isotopologues**, *The Astrophysical Journal*. [ads](https://ui.adsabs.harvard.edu/abs/2023ApJ...954..165D/abstract), [GitHub repo](https://github.com/DingshanDeng/DiskMINT)
- Pascucci, I., Skinner, B.~N., **Deng, D.**, et al. *2023*, **Large Myr-old Disks Are Not Severely Depleted of Gas-phase CO or Carbon**, *The Astrophysical Journal*, [ads](https://ui.adsabs.harvard.edu/abs/2023ApJ...953..183P/abstract)
- Huang, Q., Jiang, B., **Deng, D.**, et al., *2023*, **Estimation of the Flux at 1450 MHz of OB Stars for FAST and SKA**, *The Astronomical Journal*, [ads](https://ui.adsabs.harvard.edu/abs/2023AJ....166...23H/abstract), [VizieR catalog](https://vizier.cds.unistra.fr/viz-bin/VizieR-2)
- **Deng, D.**, Sun, Y., Wang, T., et al., *2022*, **Infrared Excess of a Large OB Star Sample**, *The Astrophysical Journal*. [ads](https://ui.adsabs.harvard.edu/abs/2022ApJ...935..175D/abstract), [VizieR catalog](https://vizier.cds.unistra.fr/viz-bin/VizieR-2)
- Sun, Y., **Deng, D.**, and Yuan, H., *2021*, **Precision of the CSST stellar radial velocities**, *Research in Astronomy and Astrophysics*, [ads](https://ui.adsabs.harvard.edu/abs/2021RAA....21...92S/abstract)
- Yuan, H., **Deng, D.**, and Sun, Y., *2021*, **A star-based method for precise wavelength calibration of the CSST slitless spectroscopic survey**, *Research in Astronomy and Astrophysics*, [ads](https://ui.adsabs.harvard.edu/abs/2021RAA....21...74Y/abstract)
- **Deng, D.**, Sun, Y., Jian, M., et al., *2020*, **Intrinsic Color Indices of Early-type Dwarf Stars**, *The Astronomical Journal*. [ads](https://ui.adsabs.harvard.edu/abs/2020AJ....159..208D/abstract)
