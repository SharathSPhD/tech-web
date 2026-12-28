/** Public repositories shown at /open-source/. `page` is a /research/ slug. */
export interface Repo { name: string; repo: string; text: string; group: string; page?: string }
const r = (group: string) => (name: string, repo: string, text: string, page?: string): Repo => ({ name, repo, text, group, page });
const agents = r('Agent tools'), safety = r('AI safety'), lang = r('Language and reasoning'), eng = r('Engineering and games'), data = r('Causality and data');
export const repos: Repo[] = [
  agents('AttractorFlow', 'attractor-flow', 'Uses dynamical-systems theory to notice when a coding agent is stuck, drifting or converging.'),
  agents('TRIZ Engine', 'triz-engine', 'Forty inventive principles for resolving design contradictions, as a Claude Code plugin.'),
  agents('Pratyakṣa', 'pratyaksha-context-eng-harness', 'Keeps long Claude Code sessions in order, with typed retrieval and checks for hallucination.'),
  agents('Pratyabhijñā Creative Engine', 'pratyabhijna', 'Drafts, judges and refines creative work through a cascade of recognition.'),
  agents('OpenClaw Swarm', 'openclaw-swarm', 'Runs teams of agents with set roles, sandboxed tools and a live dashboard.'),
  agents('OAK', 'oak', 'Submit an analytical problem and a team of local agents builds a working app.'),
  agents('ACORN', 'acorn', 'A sibling of OAK with a self-healing service that watches over the agents.'),
  agents('AttractorFlow SWE-bench', 'attractor-flow-swe-bench', 'Tests AttractorFlow guidance on real software-engineering tasks.'),
  agents('AttractorFlow plugin benchmark', 'attractor-flow-plugin-bench', 'Measures the AttractorFlow plugin on code-evolution tasks.'),
  agents('Strange Wiggum', 'strange-wiggum', 'Pits a simple repeat-until-done agent loop against AttractorFlow.'),
  agents('Context engineering harness', 'context-engineering-harness', 'Reproducible experiments on how language models use long context.'),
  agents('LLM SEO Lab', 'llm-seo-lab', 'Experiments in getting content cited by AI assistants.'),
  safety('Active Circuit Discovery', 'ActiveCIrcuitDiscovery', 'Finds the features that drive a model’s answer.', 'active-circuit-discovery'),
  safety('Prayoga', 'prayoga', 'The experiments behind Refusal as a Broken Symmetry.', 'refusal-symmetry'),
  safety('Prabodha', 'prabodha', 'Hardens a model against jailbreaks from the inside.', 'prabodha'),
  safety('MIabstraction', 'MIabstraction', 'Tests whether a transformer has layers of abstraction, as software does.'),
  lang('Pramana', 'pramana', 'Teaches language models to reason in the six phases of Navya-Nyāya.', 'pramana'),
  lang('Prabhāsa-BabyLM', 'prabhasa-babylm', 'A small language model that tests whether Pāṇini’s grammar helps learning.', 'prabhasa-babylm'),
  lang('Praṇava', 'pranava', 'A speech-centred audio language model.', 'pranava'),
  lang('Vākya-Vallarī', 'vakya-vallari', 'Bhartṛhari’s Vākyapadīya, formalised in Lean 4.', 'vakya-vallari'),
  lang('Pratyabhijñā World Model', 'pratyabhijna-world-model', 'A creative world model paired with a large language model.', 'pratyabhijna-world-model'),
  lang('Panini data toolkit', 'panini-data-toolkit', 'Generates Sanskrit sentences with exact parses, and loads Sanskrit text collections.'),
  lang('Kundali', 'kundali', 'Classical jyotiṣa as tested software, with Lean 4 proofs.'),
  eng('sCO2RL', 'RLpower', 'Reinforcement learning runs a CO₂ power cycle in a digital twin.', 'sco2rl'),
  eng('CINS', 'CINS', 'Designs an aerofoil in one constrained solve.', 'cins'),
  eng('strataq', 'sage', 'Solves pricing, auction, routing and electricity-market games.', 'strataq'),
  eng('Kinetic AI', 'game-llm', 'Game-theoretic training methods for language models.'),
  eng('Oscillatory Odyssey', 'oscillatory-odyssey', 'Interactive simulations of vibration, waves and resonance.'),
  data('DreamPrice', 'dreamprice', 'Learns retail pricing by imagining the outcome first.', 'dreamprice'),
  data('Pricing Intelligence Lab', 'pidem', 'Nineteen interactive lessons on pricing analytics.'),
  data('Coffee Causality', 'coffee_causality', 'Causal inference taught through one coffee shop.'),
  data('ccmMul', 'ccmMul', 'Convergent cross mapping: who is really driving whom in a time series.'),
];
export const repoGroups = [...new Set(repos.map((x) => x.group))];
