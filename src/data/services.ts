export interface Service {
  slug: 'ai' | 'deep-tech' | 'fintech';
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  intro: string;
  /** What a client might say when they arrive. */
  asks: string[];
  offers: { name: string; text: string }[];
}
export const servicesIntro = {
  title: 'Bring us the hard problem',
  sub: 'Engagements run from a two-day teardown to a multi-month build. We prototype fast, ship tested work, and leave you the code and the reasoning.',
};
export const services: Service[] = [
  {
    slug: 'ai', name: 'AI', title: 'AI consulting for models you need to trust',
    seoTitle: 'AI consulting: fine-tuning, interpretability and LLM safety',
    description: 'Consulting in domain fine-tuning, foundation-model research, mechanistic interpretability, jailbreak hardening and agent tooling. London and Bengaluru, worldwide.',
    summary: 'Fine-tuned and purpose-built models, safety audits, and agents that stay on track.',
    intro: 'We build, tune and take apart language models. That includes models trained from scratch, models specialised for one field, and audits of the ones you already run.',
    asks: ['Our model is good in general and poor at our work.', 'We cannot explain why it gave that answer.', 'People can talk it out of its safety rules.', 'Our agents lose the thread on long tasks.'],
    offers: [
      { name: 'Domain fine-tuning and reasoning', text: 'Specialise an open model for your field, including models that must show each step.' },
      { name: 'Foundation-model research', text: 'Design and train small models from scratch when an existing one will not do.' },
      { name: 'Interpretability audits and red-teaming', text: 'Find what drives a model’s behaviour, test how it breaks, and harden it against jailbreaks.' },
      { name: 'Agent tooling', text: 'Plugins, skills and MCP servers for Claude Code and other coding agents.' },
    ],
  },
  {
    slug: 'deep-tech', name: 'Deep-tech engineering', title: 'Engineering consulting for machines that must work',
    seoTitle: 'Turbomachinery, aerodynamics and control engineering consulting',
    description: 'Consulting in aerodynamics, turbomachinery, supercritical CO₂ cycles, digital twins, reinforcement-learning control and predictive maintenance.',
    summary: 'Aerodynamics, turbomachinery, energy cycles, digital twins and control.',
    intro: 'Decades of work on turbines, power cycles and flight systems, joined with modern machine learning. We work from the physics first and add learning where it earns its place.',
    asks: ['We need a blade or cycle design we can defend.', 'Our controller struggles when conditions change.', 'Simulations take too long to explore the options.', 'Machines fail before anyone sees the warning.'],
    offers: [
      { name: 'Aerodynamics, turbomachinery and energy cycles', text: 'Analysis and design for turbines, compressors and power cycles, including supercritical CO₂.' },
      { name: 'Control for industrial systems', text: 'Optimal and learning-based control, tested against the controller you already have.' },
      { name: 'Digital twins and surrogate models', text: 'Fast models that stand in for slow simulations.' },
      { name: 'Predictive maintenance and monitoring', text: 'Early warning from the data your machines already produce.' },
    ],
  },
  {
    slug: 'fintech', name: 'Fintech and causal analytics', title: 'Decisions that deliver value',
    seoTitle: 'Causal inference and decision analytics consulting for fintech',
    description: 'Consulting in causal inference, world models for decisions and time-series analytics, for teams that need to know what will happen if they act.',
    summary: 'Causal inference, world models and time-series analytics for better decisions.',
    intro: 'Dashboards show what happened. We help you find out why, and what is likely to happen if you act.',
    asks: ['Did the campaign work, or was it the season?', 'What happens if we change this policy?', 'Our forecast is accurate and still no use for deciding.', 'We need to explain the model to the board.'],
    offers: [
      { name: 'Causal inference', text: 'Separate cause from coincidence in the data you already hold.' },
      { name: 'World models and decision intelligence', text: 'Try a decision in simulation before you make it for real.' },
      { name: 'Time-series analytics', text: 'Find which signals lead, which follow, and which are noise.' },
      { name: 'Technical explainers', text: 'Turn a hard result into something a board or a customer can use.' },
    ],
  },
];
export const faqs = [
  { q: 'What does TechNektar do?', a: 'TechNektar is an independent research and engineering consultancy. We work in artificial intelligence, deep-tech engineering and fintech, and we take research through to working, tested systems.' },
  { q: 'How long is a typical project?', a: 'Anything from a two-day teardown of a problem to a build that runs for several months.' },
  { q: 'What do we get at the end?', a: 'Tested work, the code, and the reasoning behind it, so your team can carry on without us.' },
  { q: 'Where are you based?', a: 'London in the United Kingdom and Bengaluru in India. We take on projects worldwide.' },
  { q: 'Our problem sits between two fields. Is that a fit?', a: 'Yes, that is a specialty. A hard problem inside a single field is just as welcome.' },
];
