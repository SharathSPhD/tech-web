/**
 * What the butterfly leads to: `chapters` open on /2026, `areas` are the
 * homepage hexagons, each of which flies into a page.
 * x, y and r are in the 720-unit space of the logo artwork, so each hotspot
 * sits on a real hexagon or flower. A link starting with / is a page on this
 * site and is prefixed with the site base when rendered.
 */
export interface Chapter {
  id: string;
  name: string;
  x: number;
  y: number;
  r: number;
  hex: boolean;
  color: string;
  title: string;
  intro: string;
  items: { title: string; text: string; links: { label: string; href: string }[] }[];
  cta?: { label: string; href: string };
}

export const chapters: Chapter[] = [
  {
    "id": "neo-fm",
    "name": "neo-fm",
    "x": 555,
    "y": 155,
    "r": 27,
    "hex": true,
    "color": "#7a3b1e",
    "title": "Make a wish. It becomes a song.",
    "intro": "neo-fm is your own radio station, and our first product. Say what you wish for and it writes, sings and plays it, in Kannada, Hindi, Tamil, Telugu, Marathi, Malayalam or English. All of its music is AI-generated.",
    "items": [],
    "cta": {
      "label": "Listen at neo-fm.com",
      "href": "https://www.neo-fm.com"
    }
  },
  {
    "id": "applied-ai",
    "name": "Applied AI",
    "x": 189,
    "y": 383,
    "r": 27,
    "hex": true,
    "color": "#17627a",
    "title": "The machine proposes. A person decides.",
    "intro": "Two systems that grew out of consulting work in Indian legal AI.",
    "items": [
      {
        "title": "Prabhāsa-Nyāya",
        "text": "Models for Indian criminal law. Given the facts of a matter, they check each element the offence requires and show which are met. It is a screening aid: a lawyer makes the decision.",
        "links": []
      },
      {
        "title": "Pravrudhi",
        "text": "Improves a language-model system overnight on your own hardware. It proposes changes, tests each one in a sandbox and lists the ones worth keeping. In the morning you accept or reject them.",
        "links": []
      }
    ]
  },
  {
    "id": "inside-models",
    "name": "Inside models",
    "x": 458,
    "y": 363,
    "r": 29,
    "hex": false,
    "color": "#6a4a22",
    "title": "What happens inside a model when it answers?",
    "intro": "Finding the parts of a language model that drive its behaviour, and using them to make it safer.",
    "items": [
      {
        "title": "Active Circuit Discovery",
        "text": "An active-inference agent finds the features behind a model’s answer. Peer-reviewed in Symmetry, with Mominul Ahsan and Majid Latifi.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.3390/sym18061043"
          },
          {
            "label": "Talk",
            "href": "https://www.youtube.com/watch?v=U9Z0TIeq1Fc"
          }
        ]
      },
      {
        "title": "Refusal as a Broken Symmetry",
        "text": "What AI jailbreaks, hypnosis and vaśīkaraṇa have in common, measured inside the model.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.20944/preprints202607.0139.v1"
          },
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/prayoga"
          }
        ]
      },
      {
        "title": "Prabodha",
        "text": "Hardens a model against jailbreaks. In early tests it halved attack success on Gemma-2-2B without refusing more safe requests.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/prabodha"
          }
        ]
      },
      {
        "title": "Recognition-Gated Steering",
        "text": "A specification for steering a model only when it recognises the need.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.20944/preprints202607.0895.v1"
          }
        ]
      },
      {
        "title": "Pratyabhijñā World Model",
        "text": "A small world model imagines, and a frozen 120B language model speaks for it.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/pratyabhijna-world-model"
          }
        ]
      }
    ]
  },
  {
    "id": "reasoning",
    "name": "Reasoning",
    "x": 281,
    "y": 277,
    "r": 29,
    "hex": false,
    "color": "#17627a",
    "title": "Old logic, new models",
    "intro": "Indian theories of knowledge, grammar and meaning, tested on small modern models.",
    "items": [
      {
        "title": "Pramana",
        "text": "Teaches language models to reason in the six phases of Navya-Nyāya logic, from doubt to verdict.",
        "links": [
          {
            "label": "Paper",
            "href": "https://arxiv.org/abs/2604.04937"
          },
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/pramana"
          }
        ]
      },
      {
        "title": "Prabhāsa-BabyLM",
        "text": "A 114M-parameter model that tests whether Pāṇini’s grammar helps small models learn. 3rd on the BabyLM 2026 Strict track, with Harikishore Tadigotla.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.20944/preprints202608.2220.v1"
          },
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/prabhasa-babylm"
          }
        ]
      },
      {
        "title": "Vākya-Vallarī",
        "text": "All 1,796 verses of Bhartṛhari’s Vākyapadīya as a navigable corpus, formalised in Lean 4.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/vakya-vallari"
          }
        ]
      },
      {
        "title": "Praṇava",
        "text": "A speech-centred audio language model that looks for where meaning emerges from sound.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/pranava"
          }
        ]
      },
      {
        "title": "Vyāpti Probe",
        "text": "Tests whether a model reasons, or only copies the form of reasoning.",
        "links": [
          {
            "label": "Dataset",
            "href": "https://huggingface.co/datasets/qbz506/vyapti-probe-benchmark"
          }
        ]
      }
    ]
  },
  {
    "id": "agent-tools",
    "name": "Agent tools",
    "x": 516,
    "y": 447,
    "r": 27,
    "hex": true,
    "color": "#1a5a74",
    "title": "Keeping AI agents on track",
    "intro": "Open-source plugins for people who work with coding agents.",
    "items": [
      {
        "title": "AttractorFlow",
        "text": "Uses dynamical-systems theory to notice when an agent is stuck, drifting or converging.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/attractor-flow"
          }
        ]
      },
      {
        "title": "Pratyakṣa",
        "text": "A context system that keeps long agent sessions in order.",
        "links": [
          {
            "label": "Paper",
            "href": "https://zenodo.org/records/19680692"
          },
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/pratyaksha-context-eng-harness"
          }
        ]
      },
      {
        "title": "TRIZ Engine",
        "text": "Forty inventive principles for resolving design contradictions.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/triz-engine"
          }
        ]
      },
      {
        "title": "Pratyabhijñā Creative Engine",
        "text": "Drafts, judges and refines creative work through a cascade of recognition.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/pratyabhijna"
          }
        ]
      },
      {
        "title": "OpenClaw Swarm",
        "text": "Competing teams of agents on fully local models.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/openclaw-swarm"
          }
        ]
      }
    ]
  },
  {
    "id": "worlds-and-games",
    "name": "Worlds and games",
    "x": 453,
    "y": 277,
    "r": 29,
    "hex": false,
    "color": "#4a3a86",
    "title": "From power plants to pricing",
    "intro": "World models, control and game theory, with a little thermodynamics.",
    "items": [
      {
        "title": "sCO2RL",
        "text": "Reinforcement learning runs a CO₂ power cycle in a digital twin. It beat a tuned PID controller by 30–39% in steady, load-following and ambient tests. PID still won in severe transients.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/RLpower"
          }
        ]
      },
      {
        "title": "DreamPrice",
        "text": "Learns a retail pricing policy by imagining the outcome first.",
        "links": [
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/dreamprice"
          },
          {
            "label": "Demo",
            "href": "https://huggingface.co/spaces/qbz506/dreamprice-demo"
          }
        ]
      },
      {
        "title": "CINS",
        "text": "Designs an aerofoil in one pass by treating it as constrained root-finding.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.20944/preprints202608.0845.v1"
          },
          {
            "label": "App",
            "href": "https://cins-inverse-design.vercel.app"
          },
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/CINS"
          }
        ]
      },
      {
        "title": "strataq",
        "text": "Quantal response equilibria, their geometry and their dissipation in one library.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.20944/preprints202608.1509.v1"
          },
          {
            "label": "Code",
            "href": "https://github.com/SharathSPhD/sage"
          }
        ]
      },
      {
        "title": "The Irreversibility Plane",
        "text": "Response asymmetry and dissipation turn out to be independent coordinates of a strategic system.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.20944/preprints202608.1558.v1"
          }
        ]
      },
      {
        "title": "Cost of Changing Incentives",
        "text": "What it costs, in thermodynamic terms, to move a game to new rules.",
        "links": [
          {
            "label": "Paper",
            "href": "https://doi.org/10.20944/preprints202608.1550.v1"
          }
        ]
      }
    ]
  },
  {
    "id": "words-and-art",
    "name": "Words and art",
    "x": 278,
    "y": 363,
    "r": 29,
    "hex": false,
    "color": "#5a3c6e",
    "title": "A book, a poem and a talk",
    "intro": "",
    "items": [
      {
        "title": "The Proven Word",
        "text": "A machine-verified reading of Bhartṛhari’s Vākyapadīya, the classic on how words mean. On Kindle, Apple Books and Google Play, and now in print.",
        "links": [
          {
            "label": "Where to buy",
            "href": "/publishing/the-proven-word/"
          }
        ]
      },
      {
        "title": "TechnekART",
        "text": "A daffodil poem became a song. That experiment pointed the way to neo-fm.",
        "links": [
          {
            "label": "TechNektar on YouTube",
            "href": "https://www.youtube.com/playlist?list=PLDVuUgaLkOL1O58tGrO9MZ0RCqO3fxq43"
          }
        ]
      },
      {
        "title": "ModelStream talk",
        "text": "Active Circuit Discovery, presented at the Active Inference Institute.",
        "links": [
          {
            "label": "Watch",
            "href": "https://www.youtube.com/watch?v=U9Z0TIeq1Fc"
          }
        ]
      }
    ]
  }
];

export const areas = [
  { id: 'products', name: 'Products', href: '/products/', x: 555, y: 155, r: 27, hex: true, color: '#17627a' },
  { id: 'consulting', name: 'Consulting', href: '/consulting/', x: 189, y: 383, r: 27, hex: true, color: '#17627a' },
  { id: 'research', name: 'Research', href: '/research/', x: 281, y: 277, r: 29, hex: false, color: '#17627a' },
  { id: 'open-source', name: 'Open source', href: '/open-source/', x: 516, y: 447, r: 27, hex: true, color: '#17627a' },
  { id: 'publishing', name: 'Publishing', href: '/publishing/', x: 453, y: 277, r: 29, hex: false, color: '#17627a' },
  { id: '2026', name: '2026 in flight', href: '/2026/', x: 458, y: 363, r: 29, hex: false, color: '#17627a' },
];
