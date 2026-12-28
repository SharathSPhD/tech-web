export interface CaseStudy {
  slug: string;
  meta: string;
  title: string;
  blurb: string;
  links: { label: string; href: string }[];
  figure: string;
  figureAlt: string;
}

/** Engineering work from before TechNektar, shown on the consulting pages. */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'aero-turbine',
    meta: 'arXiv 2407.11210',
    title: 'Turbine blades, wind-tunnel proven',
    blurb:
      'A cross-border collaboration with Politecnico di Milano put an advanced turbine cascade through a full wind-tunnel campaign, validating blade designs that became a revenue-generating product line.',
    links: [
      { label: 'Read the paper', href: 'https://doi.org/10.48550/arXiv.2407.11210' },
      {
        label: 'Read the case study',
        href: 'https://www.technektar.dev/case-studies/connected-example.html',
      },
    ],
    figure: 'figures/aero-turbine.jpg',
    figureAlt: 'Wind-tunnel testing of an advanced turbine cascade at Politecnico di Milano',
  },
  {
    slug: 'predictive-maintenance',
    meta: 'national contest · 1st place',
    title: 'Predicting turbine failure without failure data',
    blurb:
      'VIGnAN, a GAN and LSTM system that synthesizes failure signatures to flag aero gas-turbine issues up to 500 operating hours early. First place, Dare to Dream 2.0 national innovation contest.',
    links: [
      {
        label: 'Read the case study',
        href: 'https://www.technektar.dev/case-studies/improver-innovator-gan.html',
      },
    ],
    figure: 'figures/predictive-maintenance.jpg',
    figureAlt: 'GAN–LSTM hybrid architecture for gas-turbine failure prediction',
  },
  {
    slug: 'gyroscope',
    meta: 'space missions',
    title: 'The gyroscope insight behind landmark missions',
    blurb:
      'A years-long impasse in advanced gyroscope development broke when a previously unrecognized dynamic interaction was identified, giving new theory that flew on lunar and Mars missions.',
    links: [
      {
        label: 'Read the case study',
        href: 'https://www.technektar.dev/case-studies/critical-thinker-isro.html',
      },
    ],
    figure: 'figures/gyroscope.jpg',
    figureAlt: 'Satellite missions enabled by the gyroscope innovation',
  },
  {
    slug: 'remote-monitoring',
    meta: 'industrial IoT',
    title: 'Remote monitoring that pays for itself',
    blurb:
      'A steam-turbine remote condition-monitoring platform: real-time health visibility, trend analysis and early warnings that cut unplanned downtime by up to 30% and lifted service renewals 40%.',
    links: [
      {
        label: 'Read the case study',
        href: 'https://www.technektar.dev/case-studies/connected-turbine-monitoring.html',
      },
    ],
    figure: 'figures/remote-monitoring.jpg',
    figureAlt: 'Remote turbine condition-monitoring platform dashboard',
  },
];

export const deeptechPublications = {
  kicker: 'Peer-reviewed · 2017–2021',
  title: 'Published research & a patent',
  items: [
    'EOS-based analytical optimization of the sCO₂ Brayton cycle — <em>J. Supercritical Fluids</em>, 2021',
    '10 MW recompression sCO₂ cycle for tropical climates — <em>Applied Thermal Engineering</em>, 2021',
    'Novel sCO₂ axial turbine design — <em>ASME Turbo Expo</em>, 2019',
    'Novel cycles for waste-heat recovery — <em>Indian Patent</em>, 2019',
  ],
  scholar: {
    label: 'All publications on Google Scholar ↗',
    href: 'https://scholar.google.com/citations?user=dcyu5ucAAAAJ&hl=en',
  },
};

export const deeptechExperience = [
  {
    title: 'Decades in industry',
    body: 'Aero gas-turbine diagnostics & prognostics at General Electric; inertial-navigation avionics for launch vehicles at the Vikram Sarabhai Space Centre, Indian Space Research Organisation.',
  },
  {
    title: 'Postdoctoral research',
    body: "sCO₂ turbomachinery for industrial waste-heat recovery at City, University of London; multi-institution European consortium leadership.",
  },
  {
    title: 'University research & teaching',
    body: "Research and student supervision at the Indian Institute of Science and City St George's, University of London, bridging research and industry practice.",
  },
];
