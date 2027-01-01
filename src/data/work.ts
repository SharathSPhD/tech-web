/** Research projects with a page of their own at /research/<slug>/. */
export interface Link { label: string; href: string }
export interface Work {
  slug: string;
  name: string;
  /** Page heading: what it does, in plain words. */
  title: string;
  /** Search result title and description. */
  seoTitle: string;
  description: string;
  theme: ThemeId;
  problem: string;
  approach: string;
  findings: string[];
  figure?: { src: string; alt: string };
  links: Link[];
  related: string[];
  service: 'ai' | 'deep-tech' | 'fintech';
}
export const themes = [
  { id: 'safety', name: 'Inside models and AI safety', intro: 'Finding the parts of a language model that drive its behaviour, and using them to make it safer.' },
  { id: 'reasoning', name: 'Reasoning and language', intro: 'Indian theories of knowledge, grammar and meaning, tested on small modern models.' },
  { id: 'worlds', name: 'World models, control and games', intro: 'Systems that imagine, plan and act, from power plants to pricing.' },
] as const;
export type ThemeId = (typeof themes)[number]['id'];
const gh = (r: string): Link => ({ label: 'Code on GitHub', href: `https://github.com/SharathSPhD/${r}` });
const doi = (d: string, label = 'Read the paper'): Link => ({ label, href: `https://doi.org/${d}` });
const pre = (n: string) => doi(`10.20944/preprints${n}.v1`, 'Read the preprint');

export const works: Work[] = [
  {
    slug: 'active-circuit-discovery', name: 'Active Circuit Discovery', theme: 'safety', service: 'ai',
    title: 'Finding the features that drive a model’s answer',
    seoTitle: 'Active Circuit Discovery: mechanistic interpretability with active inference',
    description: 'An active-inference agent that finds which internal features causally drive a language model’s answer. Peer-reviewed in Symmetry, with open code and a talk.',
    problem: 'Attribution graphs can show thousands of features that might explain a model’s answer. Testing each one by intervention is slow, so it matters which you test first.',
    approach: 'An active-inference agent (a POMDP) reads the attribution graph, chooses the next feature to intervene on, measures how much the answer changes, and updates its beliefs. It is built on Anthropic’s circuit-tracer and tested on Gemma-2-2B and Llama-3.2-1B.',
    findings: ['On Gemma-2-2B the agent reached 82% of the ideal score in 20 tests per prompt, against 57% for random choice.', 'On Llama-3.2-1B it did about as well as random, so the advantage does not carry over to every model.', 'Features chosen by the analysis were barely easier to steer than random ones. That is a caution for work that treats steering as proof of understanding.'],
    figure: { src: 'figures/acd.png', alt: 'Active Circuit Discovery: an active-inference agent working over an attribution graph' },
    links: [{ label: 'Explore the interactive essay', href: 'https://sharathsphd.github.io/ActiveCIrcuitDiscovery/' }, doi('10.3390/sym18061043'), { label: 'Read the University of York post', href: 'https://blogs.york.ac.uk/computer-science-online-showcase/2026/10/26/where-should-i-look-next-borrowing-a-theory-of-the-brain-to-reverse-engineer-language-models/' }, gh('ActiveCIrcuitDiscovery'), { label: 'Run it in Colab', href: 'https://colab.research.google.com/github/SharathSPhD/ActiveCIrcuitDiscovery/blob/main/notebooks/01_circuit_discovery_gemma.ipynb' }, { label: 'Watch the talk', href: 'https://www.youtube.com/watch?v=U9Z0TIeq1Fc' }],
    related: ['refusal-symmetry', 'prabodha'],
  },
  {
    slug: 'refusal-symmetry', name: 'Refusal as a Broken Symmetry', theme: 'safety', service: 'ai',
    title: 'Why language models refuse, and how that breaks',
    seoTitle: 'Refusal as a Broken Symmetry: how LLM jailbreaks suppress refusal',
    description: 'Refusal in language models is a direction you can measure, remove and dose. Research linking AI jailbreaks, hypnosis and vaśīkaraṇa.',
    problem: 'Jailbreaks talk a model out of its own safety training. To defend against them, you need to know what they switch off inside the model.',
    approach: 'We measured the internal direction that carries refusal, removed it, added it back in graded doses, and compared model families. The study then asks how far the comparison with hypnosis and the Indian idea of vaśīkaraṇa really holds.',
    findings: ['Refusal is a measurable direction that can be removed and dosed, with a dose-response fit of R² = 0.996 on Gemma-2-2B.', 'A shared core is necessary for refusal across model families.', 'The comparison with hypnosis is functional. The work makes no claim about machine consciousness.'],
    figure: { src: 'figures/prayoga.png', alt: 'Geometry of the refusal direction across model families' },
    links: [pre('202607.0139'), { label: 'Explore the research site', href: 'https://sharathsphd.github.io/prayoga/' }, gh('prayoga')],
    related: ['prabodha', 'active-circuit-discovery'],
  },
  {
    slug: 'prabodha', name: 'Prabodha', theme: 'safety', service: 'ai',
    title: 'Hardening a language model against jailbreaks',
    seoTitle: 'Prabodha: jailbreak defence for language models',
    description: 'Prabodha hardens a language model against jailbreaks from the inside, reinforcing refusal only when it recognises an attack. Try the live workbench.',
    problem: 'Blunt defences make a model refuse more of everything, including safe questions. People then stop trusting it.',
    approach: 'Prabodha watches the model’s internal activity. When it recognises the signature of a harmful request it reinforces refusal, and otherwise it leaves the model alone. You bring your own model.',
    findings: ['In early tests on Gemma-2-2B it halved attack success, from 0.50 to 0.25.', 'It did so without refusing any more of the safe requests in the test.', 'Of four small models tested, it helped two, did nothing useful for one and made one worse. Test it on your own model first.'],
    figure: { src: 'figures/prabodha.png', alt: 'Prabodha architecture: recognition-gated steering of a frozen language model' },
    links: [{ label: 'Try the live workbench', href: 'https://prabodha-live.vercel.app' }, gh('prabodha'), pre('202607.0895')],
    related: ['refusal-symmetry', 'active-circuit-discovery'],
  },
  {
    slug: 'pramana', name: 'Pramana', theme: 'reasoning', service: 'ai',
    title: 'Teaching language models to doubt before they answer',
    seoTitle: 'Pramana: Navya-Nyāya logic for LLM reasoning',
    description: 'Pramana fine-tunes language models to reason in the six phases of Navya-Nyāya, the Indian school of logic: doubt, evidence, argument, test, fallacy check, verdict.',
    problem: 'Step-by-step answers from a language model can look like reasoning without checking anything.',
    approach: 'Pramana fine-tunes small open models to follow the six phases of Navya-Nyāya logic. The model names its doubt, lists its evidence, builds a five-part argument, tests the opposite case, checks for fallacies and only then gives a verdict.',
    findings: ['Trained versions of Llama-3.2-3B and DeepSeek-R1-Distill follow the six-phase method.', 'The final phase may end in “not enough evidence”, which is a valid answer.'],
    figure: { src: 'figures/pramana.png', alt: 'Pramana training metrics across the six reasoning phases' },
    links: [{ label: 'Read the paper', href: 'https://arxiv.org/abs/2604.04937' }, gh('pramana'), { label: 'Read the essay', href: 'https://technektar.substack.com/p/ancient-epistemology-for-modern-ai-b9c' }],
    related: ['prabhasa-babylm', 'vakya-vallari'],
  },
  {
    slug: 'prabhasa-babylm', name: 'Prabhāsa-BabyLM', theme: 'reasoning', service: 'ai',
    title: 'Can Pāṇini’s grammar teach a small model to learn faster?',
    seoTitle: 'Prabhāsa-BabyLM: does Sanskrit grammar help a small language model?',
    description: 'A 114M-parameter language model built from scratch to test whether Pāṇini’s Sanskrit grammar helps a model learn. Ranked 3rd on the BabyLM 2026 Strict track.',
    problem: 'Large models learn from far more text than any child hears. The BabyLM challenge asks what a model can learn from a child-sized amount.',
    approach: 'We built the model from scratch and gave it hints from Pāṇini’s grammar: where words divide into meaningful parts, and which role each word plays in a sentence. Every claim was tested against a matched control over several training runs.',
    findings: ['Ranked 3rd on the BabyLM 2026 Strict track.', 'Under matched controls, the grammar-specific parts made no measurable difference. The ranking came from fixing the training schedule and completing the full evaluation.'],
    figure: { src: 'figures/babylm-leaderboard.png', alt: 'Prabhāsa entries on the BabyLM 2026 leaderboard' },
    links: [pre('202608.2220'), gh('prabhasa-babylm'), { label: 'See the leaderboard', href: 'https://huggingface.co/spaces/BabyLM-community/BabyLM-Leaderboard-2026' }],
    related: ['pramana', 'pranava'],
  },
  {
    slug: 'pranava', name: 'Praṇava', theme: 'reasoning', service: 'ai',
    title: 'Where does sound become meaning?',
    seoTitle: 'Praṇava (Śabda-ALM): a speech-centred audio language model',
    description: 'A speech-centred audio language model on a Sanskrit core, built to test where meaning emerges from sound. Open code and research site.',
    problem: 'Text models start from words already cut into pieces. Speech arrives as one continuous sound, and meaning has to emerge from it.',
    approach: 'Praṇava builds an audio language model on a Sanskrit base and adds a lens that looks, layer by layer, for the point where sound turns into meaning. The idea comes from Bhartṛhari’s account of sphoṭa.',
    findings: ['The lens places the emergence of meaning around layer 13 of the model, about 11 times above chance.', 'An early sign that speech models handle meaning more holistically than text models did not survive a larger repeat, and the project says so.'],
    links: [{ label: 'Explore the research site', href: 'https://sharathsphd.github.io/pranava/' }, { label: 'Try it live', href: 'https://pranava-zeta.vercel.app' }, gh('pranava')],
    related: ['vakya-vallari', 'prabhasa-babylm'],
  },
  {
    slug: 'vakya-vallari', name: 'Vākya-Vallarī', theme: 'reasoning', service: 'ai',
    title: 'A classic on language, checked by machine',
    seoTitle: 'Vākya-Vallarī: Bhartṛhari’s Vākyapadīya formalised in Lean 4',
    description: 'A living digital edition of Bhartṛhari’s Vākyapadīya, with accepted readings proved consistent in Lean 4. The research behind The Proven Word.',
    problem: 'Commentators have argued for centuries over what the verses of the Vākyapadīya mean. It is hard to tell which readings are consistent.',
    approach: 'Each verse gets a formal contract drawn from the commentary. The Lean 4 proof checker then confirms that the accepted reading satisfies it and that rejected readings do not.',
    findings: ['Covers all 1,796 verses, with an original English translation and commentary.', '286 verses are marked as contested.', 'The proofs show that a reading is consistent. Whether the contract is faithful to Bhartṛhari stays a question for human readers.'],
    links: [gh('vakya-vallari')],
    related: ['pramana', 'pranava'],
  },
  {
    slug: 'pratyabhijna-world-model', name: 'Pratyabhijñā World Model', theme: 'worlds', service: 'ai',
    title: 'One model imagines, another speaks',
    seoTitle: 'Pratyabhijñā World Model: a creative world model paired with an LLM',
    description: 'A small trainable world model holds the creative state while a frozen 120B language model puts it into words. A research prototype with open results.',
    problem: 'A language model has no lasting inner state for a creative piece beyond the text it has already written.',
    approach: 'A Dreamer-style world model holds that state, with memory and a sleep-like consolidation step. A learned bridge passes it to a frozen 120B language model, which does the writing.',
    findings: ['Inside the world model, the active-inference planner earned far more reward than the standard baseline.', 'A test of how much the bridge changes the final text came back negative, so the coupling is the next thing to improve.'],
    figure: { src: 'figures/pwm.png', alt: 'A trace from the Pratyabhijñā World Model' },
    links: [{ label: 'Explore the research site', href: 'https://sharathsphd.github.io/pratyabhijna-world-model/' }, gh('pratyabhijna-world-model')],
    related: ['dreamprice', 'prabodha'],
  },
  {
    slug: 'sco2rl', name: 'sCO2RL', theme: 'worlds', service: 'deep-tech',
    title: 'Teaching an AI to run a power plant',
    seoTitle: 'sCO2RL: reinforcement learning control of a supercritical CO₂ power cycle',
    description: 'Deep reinforcement learning controls a supercritical CO₂ Brayton cycle in a digital twin, beating a tuned PID controller by 30% to 39% in normal running.',
    problem: 'Steel furnaces throw away heat that a supercritical-CO₂ cycle could turn into power. The cycle is hard to control because the gas changes behaviour sharply near its critical point.',
    approach: 'A reinforcement-learning controller trains inside a digital twin built in OpenModelica, using real gas properties, and is compared with a tuned PID controller.',
    findings: ['It scored 30% higher than the PID controller in steady running and load following, and 39% higher under changing ambient conditions.', 'PID still won in severe transients, which had little training time.', 'Neither controller broke a safety limit in 140 test runs, and a decision takes under a tenth of a millisecond.'],
    figure: { src: 'figures/sco2rl.png', alt: 'sCO2RL architecture: a learning controller in a digital-twin loop' },
    links: [gh('RLpower'), { label: 'Read the story', href: 'https://technektar.substack.com/p/teaching-an-ai-to-run-a-power-plant' }],
    related: ['cins', 'dreamprice'],
  },
  {
    slug: 'cins', name: 'CINS', theme: 'worlds', service: 'deep-tech',
    title: 'Give it the pressure, get back the wing',
    seoTitle: 'CINS: inverse aerofoil design without an optimiser',
    description: 'CINS turns inverse aerofoil design into one constrained Newton solve. Give it a target pressure distribution and it returns the shape. Try the live app.',
    problem: 'Designing an aerofoil to match a target pressure usually means guessing a shape, solving the flow and repeating until it fits.',
    approach: 'CINS describes the shape so that its surface is linear in the unknowns, then adds those unknowns to the flow solver’s own equations. Flow and shape are solved together, and limits such as area or edge radius become exact equations.',
    findings: ['Shape and flow converge together in roughly 5 to 15 iterations.', 'Given an aerofoil’s own pressure distribution, it recovers the original shape almost exactly in 6 iterations.', 'Current results are for single aerofoils. Blade rows are the next stage.'],
    links: [{ label: 'Try the live app', href: 'https://cins-inverse-design.vercel.app' }, pre('202608.0845'), gh('CINS')],
    related: ['sco2rl', 'strataq'],
  },
  {
    slug: 'dreamprice', name: 'DreamPrice', theme: 'worlds', service: 'fintech',
    title: 'A model that dreams the outcome before it sets the price',
    seoTitle: 'DreamPrice: a causal world model for retail pricing',
    description: 'DreamPrice learns retail pricing from historical sales by imagining outcomes first, with causal methods to separate price effects from everything else. Try the demo.',
    problem: 'Past sales data mixes the effect of price with promotions, seasons and competitors. Trying prices on real customers to find out is expensive.',
    approach: 'DreamPrice learns a world model of demand from the historical Dominick’s supermarket data. It uses instrumental variables to isolate the effect of price, then trains a cautious pricing policy inside the model’s imagination.',
    findings: ['Forecast error stays level from one week to 25 weeks ahead.', 'Swapping its memory module for an older design cut the return by more than a quarter.', 'It has been tested on historical data from 93 stores, not in a live shop.'],
    links: [{ label: 'Try the demo', href: 'https://huggingface.co/spaces/qbz506/dreamprice-demo' }, gh('dreamprice'), { label: 'Read the essay', href: 'https://medium.com/@sharath.ai.colab/dreamprice-an-ai-that-learns-to-price-by-dreaming-e9b1e99eea0d' }],
    related: ['strataq', 'pratyabhijna-world-model'],
  },
  {
    slug: 'strataq', name: 'strataq', theme: 'worlds', service: 'fintech',
    title: 'What happens when everyone else reacts too?',
    seoTitle: 'strataq: a Python library for pricing, auctions and strategic games',
    description: 'strataq is a Python library that solves pricing, auction, routing, allocation and electricity-market problems where rivals respond. Install it from PyPI.',
    problem: 'A price, a bid or a toll changes how everyone else behaves. Models that ignore those reactions give the wrong answer.',
    approach: 'strataq solves for quantal response equilibria, in which people usually, but not always, choose their best option. One interface covers pricing, auctions, routing, allocation and electricity markets.',
    findings: ['Install it with pip install strataq, or call it over HTTP.', 'Two companion papers use it to measure how far a strategic system is from equilibrium, and what it costs to change its incentives.'],
    links: [gh('sage'), pre('202608.1509'), { ...pre('202608.1558'), label: 'The Irreversibility Plane' }, { ...pre('202608.1550'), label: 'The Cost of Changing Incentives' }],
    related: ['dreamprice', 'cins'],
  },
];

/** Every 2026 paper and preprint, newest theme order. `page` links to the project page. */
export const papers: { title: string; venue: string; href: string; page?: string }[] = [
  { title: 'Active Circuit Discovery', venue: 'Symmetry 18(6), 1043. Peer-reviewed', href: 'https://doi.org/10.3390/sym18061043', page: 'active-circuit-discovery' },
  { title: 'Refusal as a Broken Symmetry', venue: 'Preprint 202607.0139', href: 'https://doi.org/10.20944/preprints202607.0139.v1', page: 'refusal-symmetry' },
  { title: 'Recognition-Gated Steering', venue: 'Preprint 202607.0895', href: 'https://doi.org/10.20944/preprints202607.0895.v1', page: 'prabodha' },
  { title: 'Pramana', venue: 'arXiv 2604.04937', href: 'https://arxiv.org/abs/2604.04937', page: 'pramana' },
  { title: 'Prabhāsa-BabyLM', venue: 'Preprint 202608.2220', href: 'https://doi.org/10.20944/preprints202608.2220.v1', page: 'prabhasa-babylm' },
  { title: 'Pratyakṣa', venue: 'Zenodo 19680692', href: 'https://zenodo.org/records/19680692' },
  { title: 'CINS', venue: 'Preprint 202608.0845', href: 'https://doi.org/10.20944/preprints202608.0845.v1', page: 'cins' },
  { title: 'strataq', venue: 'Preprint 202608.1509', href: 'https://doi.org/10.20944/preprints202608.1509.v1', page: 'strataq' },
  { title: 'The Irreversibility Plane', venue: 'Preprint 202608.1558', href: 'https://doi.org/10.20944/preprints202608.1558.v1', page: 'strataq' },
  { title: 'The Cost of Changing Incentives', venue: 'Preprint 202608.1550', href: 'https://doi.org/10.20944/preprints202608.1550.v1', page: 'strataq' },
  { title: 'sCO2RL', venue: 'Manuscript with code', href: 'https://github.com/SharathSPhD/RLpower', page: 'sco2rl' },
  { title: 'DreamPrice', venue: 'Manuscript with code', href: 'https://github.com/SharathSPhD/dreamprice', page: 'dreamprice' },
];
