// Research content shared by the home page (ResearchSection) and /research/.
// Numbers, awards, and talks come from the CV — update them alongside public/cv.pdf.

export const links = {
  scix: 'https://scixplorer.org/search?q=orcid%3A0000-0003-0777-7392&sort=date+desc',
  scholar: 'https://scholar.google.com/citations?hl=en&user=73UPeecAAAAJ',
  seti: 'https://www.seti.org/people/dingshan-deng/',
  agePro: 'https://agepro.das.uchile.cl',
  ageProAlma: 'https://almascience.eso.org/alma-data/lp/age-pro',
  ageProData: 'https://ke-coco-zhang.github.io/agepro-website/',
  dmost: 'https://alma-dmost.github.io/',
  ageProNews: 'https://lpl.arizona.edu/news/spotlight/revealing-lives-planet-forming-disks',
  agePro3: 'https://scixplorer.org/abs/2025ApJ...989....3D/abstract',
  originsSeminars: 'https://www.youtube.com/@originsseminarsandeostalks4264',
};

// DiskMINT papers cited on /research/.
export const papers = {
  diskmint2023: 'https://scixplorer.org/abs/2023ApJ...954..165D/abstract',
  diskmint2025: 'https://scixplorer.org/abs/2025ApJ...995...98D/abstract',
};

export const stats = [
  { value: '30', label: 'publications' },
  { value: '580', label: 'citations (Nov 2026)' },
];

export const drakeProject =
  'Tracing Planet-building Materials from Gas to Ice with Self-Consistent Thermochemical Models';

export const awards = [
  { name: 'Gerard P. Kuiper Memorial Award', where: 'University of Arizona', year: '2026' },
  { name: 'College of Science Outstanding Scholarship Award', where: 'University of Arizona', year: '2026' },
  { name: 'Galileo Circle Scholarship', where: 'University of Arizona', year: '2024' },
];

export const talks = [
  'UC Berkeley',
  'SETI Institute',
  'MIT',
  'Smithsonian Astrophysical Observatory',
  'University of Michigan',
  'ExoPAG 33',
  'X-Formation Seminar',
  'ESO Garching',
];

// Recorded talks, shown as video cards on /research/.
export const videos = [
  {
    id: 'qxE-9GC9w0o',
    title: 'CO line emission supports large protoplanetary disk masses without much CO depletion',
    event: 'Origins Seminar, 2025',
  },
  {
    id: '20j7DT5Xv7c',
    title: 'Weighing disk masses with CO isotopologues',
    event: 'The Solar System in Context, 2025',
  },
];
